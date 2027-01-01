/*
 * SAVELY — vérification d’adresse e-mail côté serveur (Cloudflare Worker + KV + Durable Objects + Turnstile + EmailJS).
 *
 * Routes :
 *   GET  /health        → état du service
 *   POST /send-code     → Turnstile, limites par e-mail / IP / globale quotidienne, code à 6 chiffres
 *   POST /verify-code   → vérifie le code dans un Durable Object (essais atomiques) et renvoie un jeton signé court
 *   POST /verify-token  → contrôle un jeton émis par /verify-code
 *
 * Secrets attendus (wrangler secret / variables Worker) :
 *   OTP_PEPPER, EMAILJS_PRIVATE_KEY, TURNSTILE_SECRET_KEY
 * Variables publiques :
 *   EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, EMAILJS_PUBLIC_KEY, ALLOWED_ORIGINS, MAX_GLOBAL_PER_DAY
 * Bindings :
 *   OTP_KV (limites par e-mail et par IP), OTP_DO (Durable Object SQLite OtpGate)
 */

const EMAILJS_URL = 'https://api.emailjs.com/api/v1.0/email/send';
const TURNSTILE_VERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';
const DEFAULTS = {
  CODE_TTL: 600,           // 10 minutes
  RESEND_COOLDOWN: 30,     // 30 secondes
  MAX_EMAIL_PER_WINDOW: 3, // 3 envois / 10 min / adresse
  MAX_IP_PER_WINDOW: 20,   // 20 envois / 10 min / IP (plus large pour les réseaux partagés)
  MAX_GLOBAL_PER_DAY: 300, // plafond quotidien global, toutes destinations confondues
  RATE_WINDOW: 600,
  MAX_ATTEMPTS: 5,
  TOKEN_TTL: 300           // jeton de preuve valable 5 min
};

function envInt(env, key, fallback) {
  const n = Number(env && env[key]);
  return Number.isFinite(n) && n > 0 ? Math.floor(n) : fallback;
}

function allowedOrigins(env) {
  return String((env && env.ALLOWED_ORIGINS) || 'https://dev-app91.github.io')
    .split(',').map(function (s) { return s.trim(); }).filter(Boolean);
}

function corsHeaders(origin, env) {
  const list = allowedOrigins(env);
  const ok = origin && list.indexOf(origin) >= 0;
  const headers = {
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY',
    'Referrer-Policy': 'no-referrer',
    'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
    'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
    'Vary': 'Origin'
  };
  if (ok) {
    headers['Access-Control-Allow-Origin'] = origin;
    headers['Access-Control-Allow-Methods'] = 'POST, OPTIONS';
    headers['Access-Control-Allow-Headers'] = 'Content-Type, Authorization';
    headers['Access-Control-Max-Age'] = '86400';
  }
  return { headers: headers, allowed: ok };
}

function jsonResponse(data, status, headers) {
  return new Response(JSON.stringify(data), {
    status: status || 200,
    headers: Object.assign({ 'Content-Type': 'application/json; charset=utf-8' }, headers || {})
  });
}

function fail(code, message, status, headers, extra) {
  return jsonResponse(Object.assign({ ok: false, error: code, message: message }, extra || {}), status, headers);
}

function normEmail(value) {
  return String(value == null ? '' : value).trim().toLowerCase();
}

function validEmail(email) {
  return email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

function nameHasLinkOrAddress(value) {
  const s = String(value || '');
  if (/(?:https?:\/\/|ftp:\/\/|mailto:|www\.)/i.test(s)) return true;
  if (/@/.test(s)) return true;
  const tokens = s.split(/\s+/);
  for (let i = 0; i < tokens.length; i++) {
    const t = tokens[i].replace(/^[\s(\[\{<\"']+|[)\]\}>\"',.;:!?]+$/g, '');
    if (/^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,}(?::\d+)?(?:[/?#].*)?$/i.test(t)) return true;
    if (/^[a-z0-9-]+\.[a-z]{2,}(?:[/?#].*)?$/i.test(t) && /[.\/]/.test(t)) return true;
  }
  return false;
}

function validateName(value) {
  const s = String(value == null ? '' : value).replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim();
  if (s.length < 2 || s.length > 60) return { ok: false, error: 'invalid_name', message: 'Indique un prénom de 2 à 60 caractères.' };
  if (nameHasLinkOrAddress(s)) return { ok: false, error: 'invalid_name', message: 'Le prénom ne peut pas contenir de lien ou d’adresse web.' };
  return { ok: true, name: s };
}

function toHex(bytes) {
  let out = '';
  for (let i = 0; i < bytes.length; i++) out += bytes[i].toString(16).padStart(2, '0');
  return out;
}

function randomHex(byteCount) {
  const bytes = new Uint8Array(byteCount);
  crypto.getRandomValues(bytes);
  return toHex(bytes);
}

function randomCode() {
  const a = new Uint32Array(1);
  crypto.getRandomValues(a);
  return String(100000 + (a[0] % 900000));
}

function b64url(bytes) {
  let bin = '';
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function b64urlText(text) {
  return b64url(new TextEncoder().encode(text));
}

async function sha256Hex(text) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return toHex(new Uint8Array(buf));
}

async function hmacBytes(secret, text) {
  const key = await crypto.subtle.importKey(
    'raw', new TextEncoder().encode(String(secret)),
    { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']
  );
  const sig = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(String(text)));
  return new Uint8Array(sig);
}

async function hmacHex(secret, text) {
  return toHex(await hmacBytes(secret, text));
}

function timingSafeEqual(a, b) {
  const x = String(a || ''), y = String(b || '');
  if (!x.length || x.length !== y.length) return false;
  let diff = 0;
  for (let i = 0; i < x.length; i++) diff |= x.charCodeAt(i) ^ y.charCodeAt(i);
  return diff === 0;
}

async function kvGetJson(kv, key) {
  try {
    const raw = await kv.get(key, { type: 'json' });
    if (raw && typeof raw === 'object') return raw;
  } catch (e) { /* fallback texte ci-dessous */ }
  try {
    const text = await kv.get(key);
    return text ? JSON.parse(text) : null;
  } catch (e2) { return null; }
}

async function kvPutJson(kv, key, value, ttlSeconds) {
  return kv.put(key, JSON.stringify(value), { expirationTtl: Math.max(60, Math.ceil(ttlSeconds)) });
}

async function kvDelete(kv, key) {
  try { await kv.delete(key); } catch (e) {}
}

function rateBlocked(rec, max) {
  if (!rec || !rec.resetAt) return null;
  const now = Date.now();
  if (now >= rec.resetAt) return null;
  if (Number(rec.count) >= max) return Math.max(1, Math.ceil((rec.resetAt - now) / 1000));
  return null;
}

async function bumpRate(kv, key, windowSeconds) {
  const now = Date.now();
  let rec = await kvGetJson(kv, key);
  if (!rec || !rec.resetAt || now >= rec.resetAt) rec = { count: 0, resetAt: now + windowSeconds * 1000 };
  rec.count = (Number(rec.count) || 0) + 1;
  await kvPutJson(kv, key, rec, Math.max(60, Math.ceil((rec.resetAt - now) / 1000) + 30));
  return rec;
}

function configProblem(env) {
  if (!env || !env.OTP_KV) return 'Le stockage KV du service n’est pas configuré.';
  if (!env.OTP_DO) return 'Le stockage durable des essais n’est pas configuré.';
  if (!env.TURNSTILE_SECRET_KEY) return 'La vérification anti-robot n’est pas configurée.';
  if (!env.OTP_PEPPER || String(env.OTP_PEPPER).length < 24) return 'Le secret de signature du service est manquant ou trop court.';
  if (!env.EMAILJS_SERVICE_ID || !env.EMAILJS_TEMPLATE_ID || !env.EMAILJS_PUBLIC_KEY) return 'Le service d’envoi d’e-mails n’est pas configuré.';
  if (!env.EMAILJS_PRIVATE_KEY) return 'La clé privée EmailJS n’est pas configurée.';
  return '';
}

async function sendEmailJS(env, email, name, code, ttlMinutes) {
  const payload = {
    service_id: env.EMAILJS_SERVICE_ID,
    template_id: env.EMAILJS_TEMPLATE_ID,
    user_id: env.EMAILJS_PUBLIC_KEY,
    accessToken: env.EMAILJS_PRIVATE_KEY,
    template_params: {
      to_email: email,
      email: email,
      name: name,
      to_name: name,
      code: code,
      passcode: code,
      time: ttlMinutes + ' minutes'
    }
  };
  let res;
  try {
    res = await fetch(EMAILJS_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
  } catch (e) {
    console.error('SAVELY EmailJS réseau', e && e.message);
    return false;
  }
  if (!res.ok) {
    let detail = '';
    try { detail = (await res.text()).slice(0, 300); } catch (e2) {}
    console.error('SAVELY EmailJS erreur', res.status, detail);
    return false;
  }
  return true;
}

async function readJsonBody(request, maxLength) {
  let raw;
  try { raw = await request.text(); } catch (e) { return null; }
  const limit = Math.max(1000, Number(maxLength) || 12000);
  if (!raw || raw.length > limit) return null;
  try {
    const obj = JSON.parse(raw);
    return obj && typeof obj === 'object' && !Array.isArray(obj) ? obj : null;
  } catch (e2) { return null; }
}

async function verifyTurnstile(env, token, ip) {
  const value = String(token == null ? '' : token).trim();
  if (!value) return { ok: false, error: 'turnstile_required', message: 'Complète la vérification anti-robot avant de demander un code.', status: 400 };
  if (value.length > 2048) return { ok: false, error: 'turnstile_failed', message: 'La vérification anti-robot a échoué. Réessaie.', status: 403 };
  const form = new URLSearchParams();
  form.set('secret', String(env.TURNSTILE_SECRET_KEY));
  form.set('response', value);
  if (ip && ip !== 'unknown') form.set('remoteip', ip);
  let res, data;
  try {
    res = await fetch(TURNSTILE_VERIFY_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: form.toString()
    });
    data = await res.json();
  } catch (e) {
    console.error('SAVELY Turnstile réseau', e && e.message);
    return { ok: false, error: 'turnstile_unavailable', message: 'La vérification anti-robot est momentanément indisponible. Réessaie dans un instant.', status: 503 };
  }
  if (!res.ok || !data || data.success !== true) {
    console.error('SAVELY Turnstile refusé', res && res.status, data && data['error-codes']);
    return { ok: false, error: 'turnstile_failed', message: 'La vérification anti-robot a échoué. Réessaie.', status: 403 };
  }
  if (data.action && data.action !== 'send_code') return { ok: false, error: 'turnstile_failed', message: 'La vérification anti-robot a échoué. Réessaie.', status: 403 };
  return { ok: true };
}

async function callOtp(env, name, path, payload) {
  const id = env.OTP_DO.idFromName(String(name));
  const res = await env.OTP_DO.get(id).fetch('https://otp.internal' + path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload || {})
  });
  let data = null;
  try { data = await res.json(); } catch (e) {}
  if (!data || typeof data !== 'object') data = { ok: false, error: 'do_error', message: 'Le stockage sécurisé du service est indisponible.' };
  return { status: res.status, data: data };
}

async function issueToken(env, emailKey) {
  const ttl = envInt(env, 'TOKEN_TTL', DEFAULTS.TOKEN_TTL);
  const now = Date.now();
  const payload = { sub: emailKey, iat: Math.floor(now / 1000), exp: Math.floor((now + ttl * 1000) / 1000) };
  const body = b64urlText(JSON.stringify(payload));
  const sig = b64url(await hmacBytes(env.OTP_PEPPER, body));
  return { token: body + '.' + sig, expiresIn: ttl };
}

async function verifyToken(env, token) {
  const parts = String(token || '').split('.');
  if (parts.length !== 2) return null;
  const expected = b64url(await hmacBytes(env.OTP_PEPPER, parts[0]));
  if (!timingSafeEqual(parts[1], expected)) return null;
  let payload;
  try {
    let b = parts[0].replace(/-/g, '+').replace(/_/g, '/');
    while (b.length % 4) b += '=';
    const bin = atob(b);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    payload = JSON.parse(new TextDecoder().decode(bytes));
  } catch (e) { return null; }
  if (!payload || !payload.sub || !payload.exp || payload.exp * 1000 < Date.now()) return null;
  return payload;
}

/*
 * Durable Object sérialisé par nom :
 * - un objet par empreinte d’e-mail conserve le code et les essais ;
 * - l’objet « global-daily » conserve le compteur quotidien d’envois.
 * La file interne garantit qu’une requête termine avant la suivante, même en cas d’essais simultanés.
 */
export class OtpGate {
  constructor(ctx, env) {
    this.ctx = ctx;
    this.env = env;
    this.queue = Promise.resolve();
  }

  fetch(request) {
    const run = () => this._handle(request);
    const current = this.queue.then(run, run);
    this.queue = current.catch(function () {});
    return current;
  }

  async _handle(request) {
    const url = new URL(request.url);
    let body = {};
    try { body = await request.json(); } catch (e) {}
    if (!body || typeof body !== 'object') body = {};
    try {
      if (url.pathname === '/issue') {
        const now = Number(body.now) || Date.now();
        const cooldown = Math.max(1, Number(body.cooldown) || DEFAULTS.RESEND_COOLDOWN);
        const previous = await this.ctx.storage.get('code');
        if (previous && previous.sentAt && now - Number(previous.sentAt) < cooldown * 1000) {
          const retryAfter = Math.max(1, Math.ceil((cooldown * 1000 - (now - Number(previous.sentAt))) / 1000));
          return jsonResponse({ ok: false, error: 'cooldown', message: 'Patiente encore ' + retryAfter + ' s avant de demander un nouveau code.', retryAfter: retryAfter }, 429);
        }
        await this.ctx.storage.put('code', {
          hash: String(body.hash || ''),
          salt: String(body.salt || ''),
          expiresAt: Number(body.expiresAt) || (now + DEFAULTS.CODE_TTL * 1000),
          attempts: 0,
          sentAt: now
        });
        return jsonResponse({ ok: true }, 200);
      }

      if (url.pathname === '/clear') {
        await this.ctx.storage.delete('code');
        return jsonResponse({ ok: true }, 200);
      }

      if (url.pathname === '/verify') {
        const now = Number(body.now) || Date.now();
        const email = normEmail(body.email);
        const code = String(body.code == null ? '' : body.code).replace(/\s+/g, '');
        const maxAttempts = envInt(this.env, 'MAX_ATTEMPTS', DEFAULTS.MAX_ATTEMPTS);
        const rec = await this.ctx.storage.get('code');
        if (!rec || !rec.hash || !rec.salt) {
          return jsonResponse({ ok: false, error: 'code_expired', message: 'Ce code a expiré ou n’existe plus. Demande un nouveau code.', remaining: maxAttempts }, 400);
        }
        if (now > Number(rec.expiresAt || 0)) {
          await this.ctx.storage.delete('code');
          return jsonResponse({ ok: false, error: 'code_expired', message: 'Ce code a expiré. Demande un nouveau code.', remaining: maxAttempts }, 400);
        }
        let attempts = Number(rec.attempts) || 0;
        if (attempts >= maxAttempts) {
          await this.ctx.storage.delete('code');
          return jsonResponse({ ok: false, error: 'too_many_attempts', message: 'Trop de tentatives. Demande un nouveau code.', remaining: 0 }, 429);
        }
        const expected = await hmacHex(this.env.OTP_PEPPER, email + '|' + code + '|' + rec.salt);
        if (!timingSafeEqual(expected, rec.hash)) {
          attempts += 1;
          if (attempts >= maxAttempts) {
            await this.ctx.storage.delete('code');
            return jsonResponse({ ok: false, error: 'too_many_attempts', message: 'Trop de tentatives. Demande un nouveau code.', remaining: 0 }, 400);
          }
          await this.ctx.storage.put('code', Object.assign({}, rec, { attempts: attempts }));
          const left = maxAttempts - attempts;
          return jsonResponse({ ok: false, error: 'invalid_code', message: 'Code incorrect. Il te reste ' + left + ' ' + (left > 1 ? 'tentatives' : 'tentative') + '.', remaining: left }, 400);
        }
        await this.ctx.storage.delete('code');
        return jsonResponse({ ok: true }, 200);
      }

      if (url.pathname === '/daily-consume') {
        const now = Number(body.now) || Date.now();
        const limit = Math.max(1, Number(body.limit) || DEFAULTS.MAX_GLOBAL_PER_DAY);
        const dayKey = String(body.dayKey || new Date(now).toISOString().slice(0, 10));
        let daily = await this.ctx.storage.get('daily');
        if (!daily || daily.day !== dayKey) daily = { day: dayKey, count: 0 };
        if (Number(daily.count) >= limit) {
          const d = new Date(now);
          const nextDay = Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate() + 1);
          return jsonResponse({ ok: false, error: 'daily_limit', message: 'La limite quotidienne d’envoi est atteinte. Réessaie demain.', retryAfter: Math.max(1, Math.ceil((nextDay - now) / 1000)) }, 429);
        }
        daily.count = Number(daily.count || 0) + 1;
        await this.ctx.storage.put('daily', daily);
        return jsonResponse({ ok: true, count: daily.count, limit: limit }, 200);
      }

      return jsonResponse({ ok: false, error: 'not_found', message: 'Opération inconnue.' }, 404);
    } catch (e) {
      console.error('SAVELY OtpGate erreur', e && e.message);
      return jsonResponse({ ok: false, error: 'do_error', message: 'Le stockage sécurisé du service est indisponible.' }, 500);
    }
  }
}


/* ---------- SAVELY 1.2 : comptes serveur, rôle admin et assistant IA sécurisé ---------- */
const GOOGLE_JWKS_URL = 'https://www.googleapis.com/oauth2/v3/certs';
const GOOGLE_ISSUERS = ['accounts.google.com', 'https://accounts.google.com'];
let googleJwksCache = null;
let googleJwksCacheUntil = 0;
const DEFAULT_GOOGLE_CLIENT_ID = '106553956966-i7gqsjc5s69joust7eb0u2j0c313devh.apps.googleusercontent.com';

function hexToBytes(hex) {
  const out = new Uint8Array(hex.length / 2);
  for (let i = 0; i < out.length; i++) out[i] = parseInt(hex.substr(i * 2, 2), 16);
  return out;
}

async function pbkdf2Hex(password, saltHex, iterations) {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(String(password)), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', salt: hexToBytes(saltHex), iterations: iterations || 100000, hash: 'SHA-256' }, key, 256);
  return toHex(new Uint8Array(bits));
}

function adminEmail(env) { return normEmail(env && env.ADMIN_EMAIL); }

async function accountKey(email) { return 'acct:' + await sha256Hex(normEmail(email)); }

async function getAccount(env, email) { return kvGetJson(env.OTP_KV, await accountKey(email)); }

async function putAccount(env, acc) {
  acc.email = normEmail(acc.email);
  acc.updatedAt = Date.now();
  await env.OTP_KV.put(await accountKey(acc.email), JSON.stringify(acc));
}

function publicAccount(acc) {
  return { email: acc.email, name: acc.name || '', role: acc.role || 'user', provider: acc.provider || 'password', emailVerified: !!acc.emailVerified, disabled: !!acc.disabled, createdAt: acc.createdAt || 0, lastLoginAt: acc.lastLoginAt || 0, updatedAt: acc.updatedAt || 0 };
}

async function createSession(env, email, role, epoch) {
  const token = randomHex(32);
  const ttl = role === 'admin' ? 7 * 86400 : 14 * 86400;
  await kvPutJson(env.OTP_KV, 'sess:' + await sha256Hex(token), { email: normEmail(email), role: role || 'user', exp: Date.now() + ttl * 1000, epoch: Number(epoch) || 0 }, ttl);
  return token;
}

async function sessionFromRequest(env, request) {
  const auth = request.headers.get('Authorization') || '';
  const m = auth.match(/^Bearer\s+([a-f0-9]{64})$/i);
  if (!m) return null;
  const rec = await kvGetJson(env.OTP_KV, 'sess:' + await sha256Hex(m[1]));
  if (!rec || !rec.email || !rec.exp || rec.exp < Date.now()) return null;
  const acc = await getAccount(env, rec.email);
  if (acc) {
    if (acc.disabled) return null;
    if (Number(rec.epoch || 0) !== Number(acc.sessionEpoch || 0)) return null;
  }
  return rec;
}

async function adminSessionFromRequest(env, request) {
  const sess = await sessionFromRequest(env, request);
  if (!sess || !sess.email) return null;
  const email = normEmail(sess.email);
  const admin = adminEmail(env);
  if (!admin || email !== admin || sess.role !== 'admin') return null;
  const acc = await getAccount(env, email);
  if (!acc || acc.role !== 'admin' || accountRole(env, email) !== 'admin') return null;
  return sess;
}

function base64UrlBytes(value) {
  const s = String(value || '').replace(/-/g, '+').replace(/_/g, '/');
  if (!/^[A-Za-z0-9+/]*={0,2}$/.test(s)) throw new Error('Jeton Google invalide.');
  const padded = s + '='.repeat((4 - (s.length % 4)) % 4);
  const bin = atob(padded);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

async function getGoogleJwks(forceRefresh) {
  const now = Date.now();
  if (!forceRefresh && googleJwksCache && googleJwksCacheUntil > now) return googleJwksCache;
  const res = await fetch(GOOGLE_JWKS_URL, { headers: { Accept: 'application/json' } });
  if (!res.ok) throw new Error('Clés de signature Google indisponibles.');
  const data = await res.json();
  if (!data || !Array.isArray(data.keys)) throw new Error('Clés de signature Google invalides.');
  googleJwksCache = data.keys;
  googleJwksCacheUntil = now + 3600 * 1000;
  return googleJwksCache;
}

async function verifyGoogleCredential(env, credential) {
  if (!credential || typeof credential !== 'string' || credential.length > 4096) throw new Error('Jeton Google manquant.');
  const parts = credential.split('.');
  if (parts.length !== 3) throw new Error('Jeton Google invalide.');
  let header, payload;
  try {
    header = JSON.parse(new TextDecoder().decode(base64UrlBytes(parts[0])));
    payload = JSON.parse(new TextDecoder().decode(base64UrlBytes(parts[1])));
  } catch (e) { throw new Error('Jeton Google invalide.'); }
  if (!header || header.alg !== 'RS256' || !header.kid) throw new Error('Algorithme du jeton Google invalide.');
  let keys = await getGoogleJwks(false);
  let jwk = keys.find(function (k) { return k && k.kid === header.kid; });
  if (!jwk) { keys = await getGoogleJwks(true); jwk = keys.find(function (k) { return k && k.kid === header.kid; }); }
  if (!jwk || jwk.kty !== 'RSA') throw new Error('Clé de signature Google introuvable.');
  let validSignature = false;
  try {
    const key = await crypto.subtle.importKey('jwk', jwk, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify']);
    validSignature = await crypto.subtle.verify('RSASSA-PKCS1-v1_5', key, base64UrlBytes(parts[2]), new TextEncoder().encode(parts[0] + '.' + parts[1]));
  } catch (e) { validSignature = false; }
  if (!validSignature) throw new Error('Signature du jeton Google invalide.');
  if (!payload || typeof payload !== 'object') throw new Error('Contenu du jeton Google invalide.');
  if (GOOGLE_ISSUERS.indexOf(String(payload.iss || '')) < 0) throw new Error('Émetteur du jeton Google invalide.');
  const aud = String(env.GOOGLE_CLIENT_ID || DEFAULT_GOOGLE_CLIENT_ID);
  if (payload.aud !== aud) throw new Error('Ce jeton Google ne correspond pas à SAVELY.');
  const now = Math.floor(Date.now() / 1000);
  const exp = Number(payload.exp);
  if (!Number.isFinite(exp) || exp <= now) throw new Error('Jeton Google expiré.');
  if (payload.nbf != null && Number(payload.nbf) > now + 60) throw new Error('Jeton Google pas encore valide.');
  if (payload.iat != null && Number(payload.iat) > now + 300) throw new Error('Date d’émission du jeton Google invalide.');
  if (payload.email_verified !== true && payload.email_verified !== 'true') throw new Error('Ton adresse Google n’est pas vérifiée.');
  const email = normEmail(payload.email);
  if (!validEmail(email)) throw new Error('Adresse Google invalide.');
  const sub = String(payload.sub || '').trim();
  if (!sub) throw new Error('Identifiant Google manquant.');
  return { sub: sub, email: email, name: String(payload.given_name || payload.name || '').trim().slice(0, 60), picture: typeof payload.picture === 'string' ? payload.picture.slice(0, 500) : '' };
}


const SYNC_MAX_SUBS = 500;
const SYNC_MAX_BYTES = 180000;
const SYNC_STATE_MAX_BYTES = 900000;
function cleanSubForSync(sub) {
  if (!sub || typeof sub !== 'object') return null;
  const name = String(sub.name == null ? '' : sub.name).trim().slice(0, 80);
  if (!name) return null;
  const out = {
    id: String(sub.id || '').slice(0, 80),
    name: name,
    amount: Math.max(0, Math.min(1000000, Number(sub.amount) || 0)),
    frequency: sub.frequency === 'yearly' ? 'yearly' : 'monthly',
    category: String(sub.category || 'Autre').trim().slice(0, 40) || 'Autre',
    nextDate: /^\d{4}-\d{2}-\d{2}$/.test(String(sub.nextDate || '')) ? String(sub.nextDate) : '',
    status: ['active', 'paused', 'cancelled'].indexOf(sub.status) >= 0 ? sub.status : 'active',
    lastUsed: /^\d{4}-\d{2}-\d{2}$/.test(String(sub.lastUsed || '')) ? String(sub.lastUsed) : '',
    note: String(sub.note || '').trim().slice(0, 200)
  };
  return out;
}

function accountRole(env, email) {
  const admin = adminEmail(env);
  return admin && normEmail(email) === admin ? 'admin' : 'user';
}

/* ---------- SAVELY 1.8 : notifications push sécurisées avant paiement ---------- */
const PUSH_MAX_SUBS = 5;
function validPushEndpoint(value) {
  const s = String(value || '');
  if (s.length < 25 || s.length > 1200) return false;
  let u;
  try { u = new URL(s); } catch (e) { return false; }
  if (u.protocol !== 'https:') return false;
  const h = u.hostname.toLowerCase();
  return h === 'fcm.googleapis.com' || h === 'updates.push.services.mozilla.com' || h === 'web.push.apple.com' || /\.push\.apple\.com$/.test(h) || /\.notify\.windows\.com$/.test(h);
}
function cleanPushSub(sub) {
  if (!sub || typeof sub !== 'object') return null;
  const endpoint = String(sub.endpoint || '').trim();
  if (!validPushEndpoint(endpoint)) return null;
  const keys = (sub.keys && typeof sub.keys === 'object') ? sub.keys : {};
  const p256dh = String(sub.p256dh || keys.p256dh || '').trim();
  const auth = String(sub.auth || keys.auth || '').trim();
  if (p256dh.length < 60 || p256dh.length > 200 || auth.length < 16 || auth.length > 100) return null;
  try { if (base64UrlBytes(p256dh).length !== 65 || base64UrlBytes(auth).length < 16) return null; } catch (e) { return null; }
  return { endpoint: endpoint, p256dh: p256dh, auth: auth, addedAt: Date.now() };
}
async function hkdfBits(ikm, salt, info, bits) {
  const base = await crypto.subtle.importKey('raw', ikm, 'HKDF', false, ['deriveBits']);
  const out = await crypto.subtle.deriveBits({ name: 'HKDF', hash: 'SHA-256', salt: salt, info: info }, base, bits);
  return new Uint8Array(out);
}
async function encryptWebPush(payloadText, uaPublicRaw, authSecretRaw) {
  const asKeys = await crypto.subtle.generateKey({ name: 'ECDH', namedCurve: 'P-256' }, false, ['deriveBits']);
  const asPublicRaw = new Uint8Array(await crypto.subtle.exportKey('raw', asKeys.publicKey));
  const uaKey = await crypto.subtle.importKey('raw', uaPublicRaw, { name: 'ECDH', namedCurve: 'P-256' }, false, []);
  const ecdh = new Uint8Array(await crypto.subtle.deriveBits({ name: 'ECDH', public: uaKey }, asKeys.privateKey, 256));
  const prefix = new TextEncoder().encode('WebPush: info');
  const info = new Uint8Array(prefix.length + 1 + 65 + 65);
  info.set(prefix, 0);
  info[prefix.length] = 0;
  info.set(uaPublicRaw, prefix.length + 1);
  info.set(asPublicRaw, prefix.length + 1 + 65);
  const ikm = await hkdfBits(ecdh, authSecretRaw, info, 256);
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const cek = await hkdfBits(ikm, salt, new TextEncoder().encode('Content-Encoding: aes128gcm' + String.fromCharCode(0)), 128);
  const nonce = await hkdfBits(ikm, salt, new TextEncoder().encode('Content-Encoding: nonce' + String.fromCharCode(0)), 96);
  const aesKey = await crypto.subtle.importKey('raw', cek, 'AES-GCM', false, ['encrypt']);
  const raw = new TextEncoder().encode(payloadText);
  const plain = new Uint8Array(raw.length + 1);
  plain.set(raw, 0);
  plain[raw.length] = 2;
  const cipher = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv: nonce, tagLength: 128 }, aesKey, plain));
  const header = new Uint8Array(16 + 4 + 1 + 65);
  header.set(salt, 0);
  new DataView(header.buffer).setUint32(16, 4096, false);
  header[20] = 65;
  header.set(asPublicRaw, 21);
  const body = new Uint8Array(header.length + cipher.length);
  body.set(header, 0);
  body.set(cipher, header.length);
  return body;
}
async function vapidAuthHeader(env, endpoint) {
  const priv = env && env.VAPID_PRIVATE_KEY;
  const pub = env && env.VAPID_PUBLIC_KEY;
  if (!priv || !pub) return null;
  let jwk = priv;
  try { if (typeof priv === 'string') jwk = JSON.parse(priv); } catch (e) { return null; }
  if (!jwk || jwk.kty !== 'EC' || !jwk.d) return null;
  const key = await crypto.subtle.importKey('jwk', jwk, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign']);
  const header = b64urlText(JSON.stringify({ typ: 'JWT', alg: 'ES256' }));
  const payload = b64urlText(JSON.stringify({ aud: new URL(endpoint).origin, exp: Math.floor(Date.now() / 1000) + 12 * 3600, sub: String(env.VAPID_SUBJECT || 'mailto:lefou91310@gmail.com') }));
  const sig = new Uint8Array(await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, key, new TextEncoder().encode(header + '.' + payload)));
  return 'vapid t=' + header + '.' + payload + '.' + b64url(sig) + ', k=' + String(pub).trim();
}
async function sendPushToSub(env, sub, payload) {
  try {
    if (!sub || !validPushEndpoint(sub.endpoint)) return { ok: false, gone: false, error: 'invalid_subscription' };
    const uaPublic = base64UrlBytes(sub.p256dh);
    const authSecret = base64UrlBytes(sub.auth).slice(0, 16);
    const auth = await vapidAuthHeader(env, sub.endpoint);
    if (!auth) return { ok: false, gone: false, error: 'not_configured' };
    const body = await encryptWebPush(JSON.stringify(payload || {}), uaPublic, authSecret);
    const res = await fetch(sub.endpoint, {
      method: 'POST',
      headers: {
        'Authorization': auth,
        'Content-Encoding': 'aes128gcm',
        'Content-Type': 'application/octet-stream',
        'TTL': '86400',
        'Urgency': 'high'
      },
      body: body
    });
    return { ok: !!res.ok, status: res.status, gone: res.status === 404 || res.status === 410 };
  } catch (e) {
    return { ok: false, gone: false, error: 'push_failed' };
  }
}
function isoDayNumber(iso) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso || ''));
  if (!m) return null;
  const y = Number(m[1]), mo = Number(m[2]), d = Number(m[3]);
  if (mo < 1 || mo > 12 || d < 1 || d > 31) return null;
  return Math.round(Date.UTC(y, mo - 1, d) / 86400000);
}
function localDayString(tz, date) {
  try {
    const parts = new Intl.DateTimeFormat('en-CA', { timeZone: tz || 'Europe/Paris', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(date || new Date());
    const o = {};
    for (let i = 0; i < parts.length; i++) o[parts[i].type] = parts[i].value;
    if (o.year && o.month && o.day) return o.year + '-' + o.month + '-' + o.day;
  } catch (e) {}
  return (date || new Date()).toISOString().slice(0, 10);
}
function frDate(iso) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso || ''));
  return m ? m[3] + '/' + m[2] + '/' + m[1] : String(iso || '');
}
function moneyFr(amount, currency) {
  const n = Number(amount) || 0;
  try { return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: currency || 'EUR', maximumFractionDigits: 2 }).format(n); }
  catch (e) { return n.toFixed(2).replace('.', ',') + ' €'; }
}
function paymentReminderItems(state, now, tz, appUrl) {
  state = state || {};
  let limit = 7;
  const rd = state.settings && state.settings.reminderDays;
  if (rd !== undefined && rd !== null && isFinite(Number(rd))) limit = Math.max(0, Math.min(60, Math.round(Number(rd))));
  const today = localDayString(tz, new Date(now || Date.now()));
  const tNum = isoDayNumber(today);
  if (tNum === null) return [];
  const cur = (state.profile && state.profile.currency) || 'EUR';
  const base = String(appUrl || 'https://dev-app91.github.io/savely/').replace(/\/?$/, '/');
  const subs = Array.isArray(state.subscriptions) ? state.subscriptions : [];
  const items = [];
  for (let i = 0; i < subs.length; i++) {
    const sub = subs[i] || {};
    if (sub.status !== 'active') continue;
    const dNum = isoDayNumber(sub.nextDate);
    if (dNum === null) continue;
    const days = dNum - tNum;
    const id = String(sub.id || '');
    const name = String(sub.name || 'Abonnement').slice(0, 80);
    const url = base + 'abonnements.html?open=' + encodeURIComponent(id);
    if (days < 0 && days >= -7) {
      items.push({ key: 'late:' + id + ':' + sub.nextDate, days: days, title: 'Paiement en retard : ' + name, body: 'L’échéance était prévue le ' + frDate(sub.nextDate) + '. Marque-le comme payé s’il est déjà prélevé.', url: url });
    } else if (days >= 0 && days <= limit) {
      const when = days === 0 ? 'aujourd’hui' : (days === 1 ? 'demain' : 'dans ' + days + ' jours');
      items.push({ key: 'pay:' + id + ':' + sub.nextDate, days: days, title: 'Paiement à venir : ' + name, body: moneyFr(sub.amount, cur) + ' sera prélevé ' + when + ' (' + frDate(sub.nextDate) + ').', url: url });
    }
  }
  items.sort(function (a, b) { return a.days - b.days; });
  return items.slice(0, 3);
}
async function addPushIndex(env, owner) {
  const rec = await kvGetJson(env.OTP_KV, 'push:index');
  const owners = (rec && Array.isArray(rec.owners)) ? rec.owners.slice(0) : [];
  if (owners.indexOf(owner) < 0 && owners.length < 5000) owners.push(owner);
  const cursor = (rec && Number(rec.cursor)) || 0;
  await env.OTP_KV.put('push:index', JSON.stringify({ owners: owners, cursor: cursor }));
}
async function removePushIndex(env, owner) {
  const rec = await kvGetJson(env.OTP_KV, 'push:index');
  const owners = (rec && Array.isArray(rec.owners)) ? rec.owners.filter(function (x) { return x !== owner; }) : [];
  await env.OTP_KV.put('push:index', JSON.stringify({ owners: owners, cursor: 0 }));
}
async function runPushForOwner(env, owner, opts) {
  opts = opts || {};
  if (!env || !env.VAPID_PRIVATE_KEY || !env.VAPID_PUBLIC_KEY) return { ok: false, error: 'not_configured' };
  const rec = await kvGetJson(env.OTP_KV, 'push:acct:' + owner);
  if (!rec || !Array.isArray(rec.subs) || !rec.subs.length) return { ok: true, sent: 0 };
  if (opts.immediate) {
    const th = await env.OTP_KV.get('push:throttle:' + owner);
    if (th && Date.now() - Number(th) < 120000) return { ok: true, sent: 0, throttled: true };
    await env.OTP_KV.put('push:throttle:' + owner, String(Date.now()), { expirationTtl: 120 });
  }
  const stateRec = await kvGetJson(env.OTP_KV, 'state:' + owner);
  if (!stateRec || !stateRec.state) return { ok: true, sent: 0 };
  const tz = rec.tz || 'Europe/Paris';
  if (!opts.immediate) {
    let hour = 9;
    try { hour = Number(new Intl.DateTimeFormat('en-GB', { timeZone: tz, hour: '2-digit', hour12: false }).format(new Date())); } catch (e) {}
    if (hour < 8 || hour >= 21) return { ok: true, sent: 0, quiet: true };
  }
  const items = paymentReminderItems(stateRec.state, Date.now(), tz, env.APP_URL || 'https://dev-app91.github.io/savely/');
  if (!items.length) return { ok: true, sent: 0 };
  const sentRec = await kvGetJson(env.OTP_KV, 'push:sent:' + owner);
  const done = (sentRec && sentRec.done && typeof sentRec.done === 'object') ? sentRec.done : {};
  const now = Date.now();
  const cutoff = now - 120 * 86400000;
  Object.keys(done).forEach(function (k) { if (Number(done[k]) < cutoff) delete done[k]; });
  let sent = 0, failed = 0;
  const gone = [];
  for (let i = 0; i < items.length; i++) {
    const item = items[i];
    for (let j = 0; j < rec.subs.length; j++) {
      const sub = rec.subs[j];
      if (!sub || !validPushEndpoint(sub.endpoint)) continue;
      const eid = (await sha256Hex(sub.endpoint)).slice(0, 16);
      const dk = item.key + '|' + eid;
      if (done[dk]) continue;
      const r = await sendPushToSub(env, sub, { title: item.title, body: item.body, url: item.url, key: item.key, tag: item.key });
      if (r.ok) { done[dk] = now; sent++; }
      else { failed++; if (r.gone) gone.push(sub.endpoint); }
    }
  }
  if (sent > 0) {
    const keys = Object.keys(done);
    if (keys.length > 240) { keys.sort(function (a, b) { return Number(done[b]) - Number(done[a]); }); keys.slice(240).forEach(function (k) { delete done[k]; }); }
    await env.OTP_KV.put('push:sent:' + owner, JSON.stringify({ done: done }));
  }
  if (gone.length) {
    rec.subs = rec.subs.filter(function (x) { return gone.indexOf(x.endpoint) < 0; });
    await env.OTP_KV.put('push:acct:' + owner, JSON.stringify(rec));
    if (!rec.subs.length) await removePushIndex(env, owner);
  }
  return { ok: true, sent: sent, failed: failed };
}
async function runScheduledPushes(env) {
  if (!env || !env.VAPID_PRIVATE_KEY || !env.VAPID_PUBLIC_KEY) return;
  const rec = await kvGetJson(env.OTP_KV, 'push:index');
  const owners = (rec && Array.isArray(rec.owners)) ? rec.owners : [];
  if (!owners.length) return;
  const start = (Number(rec.cursor) || 0) % owners.length;
  const batch = Math.min(25, owners.length);
  for (let i = 0; i < batch; i++) {
    const owner = owners[(start + i) % owners.length];
    if (!owner) continue;
    try { await runPushForOwner(env, owner, { immediate: false }); } catch (e) {}
  }
  await env.OTP_KV.put('push:index', JSON.stringify({ owners: owners, cursor: (start + batch) % owners.length }));
}

export const __pushTest = { encryptWebPush: encryptWebPush, vapidAuthHeader: vapidAuthHeader, paymentReminderItems: paymentReminderItems, runPushForOwner: runPushForOwner, runScheduledPushes: runScheduledPushes, cleanPushSub: cleanPushSub, validPushEndpoint: validPushEndpoint };

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const origin = request.headers.get('Origin') || '';
    const cors = corsHeaders(origin, env);
    const headers = cors.headers;

    if (origin && !cors.allowed) {
      return jsonResponse({ ok: false, error: 'origin_not_allowed', message: 'Origine non autorisée.' }, 403, { 'Cache-Control': 'no-store', 'Vary': 'Origin' });
    }

    if (url.pathname === '/health' && request.method === 'GET') {
      return jsonResponse({ ok: true, service: 'savely-email-verification', version: '1.9.0' }, 200, headers);
    }

    if (!origin || !cors.allowed) {
      return fail('origin_required', 'Origine non autorisée.', 403, { 'Cache-Control': 'no-store', 'Vary': 'Origin' });
    }

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: headers });
    }

    if (request.method !== 'POST') {
      return fail('method_not_allowed', 'Méthode non autorisée.', 405, headers);
    }

    const contentType = request.headers.get('Content-Type') || '';
    if (!/^application\/json(?:\s*;|$)/i.test(contentType)) {
      return fail('invalid_content_type', 'Requête invalide.', 415, headers);
    }

    const problem = configProblem(env);
    if (problem) {
      console.error('SAVELY Worker configuration:', problem);
      return fail('server_config', 'Le service de vérification est momentanément indisponible.', 500, headers);
    }


    /* ---------- Comptes serveur sécurisés ---------- */
    if (url.pathname === '/account/register') {
      const body = await readJsonBody(request);
      if (!body) return fail('invalid_json', 'Requête invalide.', 400, headers);
      const email = normEmail(body.email);
      if (!validEmail(email)) return fail('invalid_email', 'Saisis une adresse e-mail valide.', 400, headers);
      const nameCheck = validateName(body.name || email.split('@')[0]);
      if (!nameCheck.ok) return fail(nameCheck.error, nameCheck.message, 400, headers);
      const password = String(body.password || '');
      if (password.length < 10 || password.length > 200) return fail('weak_password', 'Choisis un mot de passe de 10 caractères minimum.', 400, headers);
      const existing = await getAccount(env, email);
      if (existing) return fail('email_taken', 'Un compte existe déjà avec cette adresse. Connecte-toi.', 409, headers);
      if (email !== adminEmail(env)) {
        const proof = await verifyToken(env, body.proofToken);
        const expectedSub = (await sha256Hex(email)).slice(0, 32);
        if (!proof || proof.sub !== expectedSub) return fail('email_not_verified', 'Vérifie ton adresse e-mail avant de créer le compte.', 403, headers);
      }
      const now = Date.now();
      const salt = randomHex(16);
      const hash = await pbkdf2Hex(password, salt, 180000);
      const acc = { email: email, name: nameCheck.name, role: accountRole(env, email), provider: 'password', salt: salt, hash: hash, iterations: 180000, emailVerified: true, createdAt: now, lastLoginAt: now };
      await putAccount(env, acc);
      const token = await createSession(env, email, acc.role, acc.sessionEpoch || 0);
      return jsonResponse({ ok: true, token: token, account: publicAccount(acc) }, 201, headers);
    }

    if (url.pathname === '/account/login') {
      const body = await readJsonBody(request);
      if (!body) return fail('invalid_json', 'Requête invalide.', 400, headers);
      const email = normEmail(body.email);
      const password = String(body.password || '');
      if (!validEmail(email) || !password) return fail('invalid_credentials', 'Adresse e-mail ou mot de passe incorrect.', 401, headers);
      const acc = await getAccount(env, email);
      if (!acc || !acc.hash) return fail('invalid_credentials', 'Adresse e-mail ou mot de passe incorrect.', 401, headers);
      const attemptKey = 'login:rl:' + (await sha256Hex(email + '|' + String(request.headers.get('CF-Connecting-IP') || ''))).slice(0, 32);
      const block = rateBlocked(await kvGetJson(env.OTP_KV, attemptKey), 10);
      if (block) return fail('rate_limited', 'Trop de tentatives. Réessaie dans quelques minutes.', 429, headers, { retryAfter: block });
      const hash = await pbkdf2Hex(password, acc.salt, acc.iterations || 100000);
      if (!timingSafeEqual(hash, acc.hash || '')) { await bumpRate(env.OTP_KV, attemptKey, 600); return fail('invalid_credentials', 'Adresse e-mail ou mot de passe incorrect.', 401, headers); }
      if (acc.disabled) return fail('account_disabled', 'Ce compte est suspendu. Contacte l’administrateur.', 403, headers);
      if ((acc.iterations || 100000) < 180000) {
        try { acc.hash = await pbkdf2Hex(password, acc.salt, 180000); acc.iterations = 180000; acc.rehashedAt = Date.now(); } catch (eRehash) {}
      }
      acc.lastLoginAt = Date.now();
      await putAccount(env, acc);
      const token = await createSession(env, email, acc.role, acc.sessionEpoch || 0);
      return jsonResponse({ ok: true, token: token, account: publicAccount(acc) }, 200, headers);
    }

    if (url.pathname === '/account/google') {
      const body = await readJsonBody(request);
      if (!body) return fail('invalid_json', 'Requête invalide.', 400, headers);
      let profile;
      try { profile = await verifyGoogleCredential(env, body.credential); } catch (e) { return fail('google_token_invalid', e && e.message ? e.message : 'Connexion Google invalide.', 401, headers); }
      let acc = await getAccount(env, profile.email);
      const now = Date.now();
      if (acc && acc.disabled) return fail('account_disabled', 'Ce compte est suspendu. Contacte l’administrateur.', 403, headers);
      if (!acc) {
        acc = { email: profile.email, name: profile.name || profile.email.split('@')[0], role: accountRole(env, profile.email), provider: 'google', googleSub: profile.sub, picture: profile.picture || '', emailVerified: true, createdAt: now, lastLoginAt: now };
      } else {
        acc.provider = 'google'; acc.googleSub = profile.sub; acc.emailVerified = true; acc.lastLoginAt = now;
        if (profile.name && !acc.name) acc.name = profile.name;
        acc.role = accountRole(env, acc.email);
      }
      await putAccount(env, acc);
      const token = await createSession(env, acc.email, acc.role, acc.sessionEpoch || 0);
      return jsonResponse({ ok: true, token: token, account: publicAccount(acc) }, 200, headers);
    }

    if (url.pathname === '/account/logout') {
      const auth = request.headers.get('Authorization') || '';
      const m = auth.match(/^Bearer\s+([a-f0-9]{64})$/i);
      if (m) { try { await env.OTP_KV.delete('sess:' + await sha256Hex(m[1])); } catch (eDel) {} }
      return jsonResponse({ ok: true }, 200, headers);
    }

    if (url.pathname === '/account/me') {
      const sess = await sessionFromRequest(env, request);
      if (!sess) return fail('unauthorized', 'Session serveur requise.', 401, headers);
      const acc = await getAccount(env, sess.email);
      if (!acc) return fail('account_not_found', 'Compte serveur introuvable.', 404, headers);
      return jsonResponse({ ok: true, account: publicAccount(acc) }, 200, headers);
    }


    if (url.pathname === '/sync/state') {
      const sess = await sessionFromRequest(env, request);
      if (!sess) return fail('unauthorized', 'Connecte-toi avec ton compte serveur pour synchroniser tes données.', 401, headers);
      const owner = await sha256Hex(normEmail(sess.email));
      const key = 'state:' + owner;
      const body = await readJsonBody(request, 1000000);
      if (!body) return fail('invalid_json', 'Requête de synchronisation invalide ou trop volumineuse.', 400, headers);
      if (body.action === 'load') {
        const saved = await kvGetJson(env.OTP_KV, key);
        return jsonResponse({ ok: true, state: (saved && saved.state && typeof saved.state === 'object') ? saved.state : null, updatedAt: Number(saved && saved.updatedAt) || 0 }, 200, headers);
      }
      if (body.action === 'save') {
        const state = body.state;
        if (!state || typeof state !== 'object' || Array.isArray(state)) return fail('invalid_state', 'Données à synchroniser invalides.', 400, headers);
        const existing = await kvGetJson(env.OTP_KV, key);
        const baseUpdatedAt = Number(body.baseUpdatedAt) || 0;
        if (existing && Number(existing.updatedAt || 0) > baseUpdatedAt) {
          return jsonResponse({ ok: false, error: 'conflict', message: 'Les données ont changé sur un autre appareil.', state: existing.state || null, updatedAt: Number(existing.updatedAt) || 0 }, 409, headers);
        }
        const now = Math.max(Date.now(), (Number(existing && existing.updatedAt) || 0) + 1);
        const payload = JSON.stringify({ state: state, updatedAt: now, owner: owner });
        if (payload.length > SYNC_STATE_MAX_BYTES) return fail('sync_too_large', 'Tes données sont trop volumineuses à synchroniser.', 413, headers);
        await env.OTP_KV.put(key, payload);
        if (env.VAPID_PRIVATE_KEY && env.VAPID_PUBLIC_KEY) {
          try { ctx.waitUntil(runPushForOwner(env, owner, { immediate: true }).catch(function () {})); } catch (e) {}
        }
        return jsonResponse({ ok: true, updatedAt: now }, 200, headers);
      }
      return fail('invalid_action', 'Action de synchronisation inconnue.', 400, headers);
    }

    /* ---------- Notifications push sécurisées (1.8) ---------- */
    if (url.pathname === '/push/key') {
      const key = String(env.VAPID_PUBLIC_KEY || '').trim();
      if (!key || !env.VAPID_PRIVATE_KEY) return fail('push_not_configured', 'Les notifications push ne sont pas configurées sur le serveur.', 503, headers);
      return jsonResponse({ ok: true, key: key }, 200, headers);
    }

    if (url.pathname === '/push/subscribe') {
      const sess = await sessionFromRequest(env, request);
      if (!sess) return fail('unauthorized', 'Connecte-toi avec ton compte serveur pour recevoir les rappels.', 401, headers);
      const owner = await sha256Hex(normEmail(sess.email));
      const body = await readJsonBody(request, 8000);
      if (!body) return fail('invalid_json', 'Demande d’abonnement invalide.', 400, headers);
      const sub = cleanPushSub(body.subscription);
      if (!sub) return fail('invalid_subscription', 'Abonnement de notification invalide.', 400, headers);
      const tzRaw = String(body.tz || 'Europe/Paris');
      const tz = /^[A-Za-z0-9_+\-\/]{1,64}$/.test(tzRaw) ? tzRaw : 'Europe/Paris';
      let rec = await kvGetJson(env.OTP_KV, 'push:acct:' + owner);
      if (!rec || !Array.isArray(rec.subs)) rec = { subs: [] };
      rec.subs = rec.subs.filter(function (x) { return x && x.endpoint !== sub.endpoint; });
      rec.subs.push(sub);
      if (rec.subs.length > PUSH_MAX_SUBS) rec.subs = rec.subs.slice(rec.subs.length - PUSH_MAX_SUBS);
      rec.tz = tz;
      rec.updatedAt = Date.now();
      await env.OTP_KV.put('push:acct:' + owner, JSON.stringify(rec));
      await addPushIndex(env, owner);
      return jsonResponse({ ok: true, count: rec.subs.length }, 200, headers);
    }

    if (url.pathname === '/push/unsubscribe') {
      const sess = await sessionFromRequest(env, request);
      if (!sess) return fail('unauthorized', 'Session serveur requise.', 401, headers);
      const owner = await sha256Hex(normEmail(sess.email));
      const body = await readJsonBody(request, 4000);
      if (!body) return fail('invalid_json', 'Requête invalide.', 400, headers);
      const endpoint = body.endpoint ? String(body.endpoint).trim() : '';
      let rec = await kvGetJson(env.OTP_KV, 'push:acct:' + owner);
      if (!rec || !Array.isArray(rec.subs)) rec = { subs: [] };
      rec.subs = endpoint ? rec.subs.filter(function (x) { return x && x.endpoint !== endpoint; }) : [];
      rec.updatedAt = Date.now();
      if (rec.subs.length) await env.OTP_KV.put('push:acct:' + owner, JSON.stringify(rec));
      else { await kvDelete(env.OTP_KV, 'push:acct:' + owner); await removePushIndex(env, owner); }
      return jsonResponse({ ok: true, count: rec.subs.length }, 200, headers);
    }

    if (url.pathname === '/push/test') {
      const sess = await sessionFromRequest(env, request);
      if (!sess) return fail('unauthorized', 'Session serveur requise.', 401, headers);
      if (!env.VAPID_PRIVATE_KEY || !env.VAPID_PUBLIC_KEY) return fail('push_not_configured', 'Notifications push non configurées sur le serveur.', 503, headers);
      const owner = await sha256Hex(normEmail(sess.email));
      const rec = await kvGetJson(env.OTP_KV, 'push:acct:' + owner);
      if (!rec || !Array.isArray(rec.subs) || !rec.subs.length) return fail('no_subscription', 'Active d’abord les notifications sur cet appareil.', 400, headers);
      const base = String(env.APP_URL || 'https://dev-app91.github.io/savely/').replace(/\/?$/, '/');
      let sent = 0;
      for (let i = 0; i < rec.subs.length; i++) {
        const r = await sendPushToSub(env, rec.subs[i], { title: 'Test SAVELY', body: 'Les notifications push sécurisées fonctionnent : tu seras prévenu avant chaque paiement.', url: base + 'notifications.html', key: 'test:' + Date.now(), tag: 'savely-test' });
        if (r.ok) sent++;
      }
      if (!sent) return fail('push_failed', 'Le service de notifications n’a pas accepté le message. Réessaie plus tard.', 502, headers);
      return jsonResponse({ ok: true, sent: sent }, 200, headers);
    }

    if (url.pathname === '/sync/subscriptions') {
      const sess = await sessionFromRequest(env, request);
      if (!sess) return fail('unauthorized', 'Connecte-toi avec ton compte serveur pour synchroniser tes abonnements.', 401, headers);
      const key = 'subs:' + await sha256Hex(normEmail(sess.email));
      const body = await readJsonBody(request);
      if (!body) return fail('invalid_json', 'Requête invalide.', 400, headers);
      if (body.action === 'load') {
        const saved = await kvGetJson(env.OTP_KV, key);
        return jsonResponse({ ok: true, subscriptions: (saved && Array.isArray(saved.subscriptions)) ? saved.subscriptions : [], updatedAt: saved && saved.updatedAt || 0 }, 200, headers);
      }
      if (body.action === 'save') {
        if (!Array.isArray(body.subscriptions)) return fail('invalid_subscriptions', 'Liste d’abonnements invalide.', 400, headers);
        if (body.subscriptions.length > SYNC_MAX_SUBS) return fail('too_many_subscriptions', 'Trop d’abonnements à synchroniser.', 413, headers);
        const list = [];
        for (let i = 0; i < body.subscriptions.length; i++) { const c = cleanSubForSync(body.subscriptions[i]); if (c) list.push(c); }
        const payload = JSON.stringify({ subscriptions: list, updatedAt: Date.now(), owner: await sha256Hex(normEmail(sess.email)) });
        if (payload.length > SYNC_MAX_BYTES) return fail('sync_too_large', 'La liste d’abonnements est trop volumineuse à synchroniser.', 413, headers);
        await env.OTP_KV.put(key, payload);
        return jsonResponse({ ok: true, count: list.length, updatedAt: JSON.parse(payload).updatedAt }, 200, headers);
      }
      return fail('invalid_action', 'Action de synchronisation inconnue.', 400, headers);
    }

    if (url.pathname === '/admin/stats' || url.pathname === '/admin/users' || url.pathname === '/admin/overview') {
      const sess = await adminSessionFromRequest(env, request);
      if (!sess) return fail('forbidden', 'Accès administrateur requis.', 403, headers);
      const users = [];
      let cursor;
      for (let page = 0; page < 10; page++) {
        const listed = await env.OTP_KV.list({ prefix: 'acct:', cursor: cursor });
        const keys = (listed && listed.keys) || [];
        for (let i = 0; i < keys.length; i++) {
          const a = await kvGetJson(env.OTP_KV, keys[i].name);
          if (!a) continue;
          const email = normEmail(a.email || '');
          if (!email) continue;
          const owner = await sha256Hex(email);
          const loaded = await Promise.all([
            kvGetJson(env.OTP_KV, 'state:' + owner),
            kvGetJson(env.OTP_KV, 'subs:' + owner),
            kvGetJson(env.OTP_KV, 'push:acct:' + owner)
          ]);
          const stateRec = loaded[0], subsRec = loaded[1], pushRec = loaded[2];
          let count = 0;
          if (stateRec && stateRec.state && Array.isArray(stateRec.state.subscriptions)) count = stateRec.state.subscriptions.length;
          else if (subsRec && Array.isArray(subsRec.subscriptions)) count = subsRec.subscriptions.length;
          users.push(Object.assign(publicAccount(a), {
            subscriptionCount: count,
            stateUpdatedAt: Number(stateRec && stateRec.updatedAt) || 0,
            pushDevices: (pushRec && Array.isArray(pushRec.subs)) ? pushRec.subs.length : 0
          }));
        }
        if (!listed || listed.list_complete || !listed.cursor) break;
        cursor = listed.cursor;
      }
      users.sort(function (a, b) { return (b.lastLoginAt || b.createdAt || 0) - (a.lastLoginAt || a.createdAt || 0); });
      const now = Date.now();
      const stats = {
        accounts: users.length,
        admins: users.filter(function (u) { return u.role === 'admin'; }).length,
        disabledAccounts: users.filter(function (u) { return u.disabled; }).length,
        verifiedAccounts: users.filter(function (u) { return u.emailVerified; }).length,
        googleAccounts: users.filter(function (u) { return u.provider === 'google'; }).length,
        passwordAccounts: users.filter(function (u) { return u.provider !== 'google'; }).length,
        syncedAccounts: users.filter(function (u) { return u.stateUpdatedAt > 0; }).length,
        accountsWithSubscriptions: users.filter(function (u) { return u.subscriptionCount > 0; }).length,
        totalSubscriptions: users.reduce(function (n, u) { return n + u.subscriptionCount; }, 0),
        pushAccounts: users.filter(function (u) { return u.pushDevices > 0; }).length,
        pushDevices: users.reduce(function (n, u) { return n + u.pushDevices; }, 0),
        newLast7Days: users.filter(function (u) { return (u.createdAt || 0) > now - 7 * 86400000; }).length,
        activeLast30Days: users.filter(function (u) { return (u.lastLoginAt || 0) > now - 30 * 86400000; }).length
      };
      if (url.pathname === '/admin/stats') return jsonResponse({ ok: true, stats: stats }, 200, headers);
      if (url.pathname === '/admin/users') return jsonResponse({ ok: true, users: users, count: users.length }, 200, headers);
      const audit = [];
      try {
        const al = await env.OTP_KV.list({ prefix: 'audit:', cursor: undefined });
        const ak = ((al && al.keys) || []).slice(-30).reverse();
        for (let i = 0; i < ak.length; i++) { const rec = await kvGetJson(env.OTP_KV, ak[i].name); if (rec) audit.push(rec); }
        audit.sort(function (a, b) { return (b.at || 0) - (a.at || 0); });
      } catch (eAudit) {}
      return jsonResponse({ ok: true, stats: stats, users: users, count: users.length, recentAudit: audit.slice(0, 20), server: { version: '1.9.0', time: now, pushConfigured: !!(env.VAPID_PRIVATE_KEY && env.VAPID_PUBLIC_KEY), aiConfigured: !!(env.AI && typeof env.AI.run === 'function') } }, 200, headers);
    }

    if (url.pathname === '/admin/set-status') {
      const sess = await adminSessionFromRequest(env, request);
      if (!sess) return fail('forbidden', 'Accès administrateur requis.', 403, headers);
      const body = await readJsonBody(request);
      if (!body) return fail('invalid_json', 'Requête invalide.', 400, headers);
      const email = normEmail(body.email);
      if (!validEmail(email)) return fail('invalid_email', 'Adresse e-mail invalide.', 400, headers);
      if (email === adminEmail(env)) return fail('protected_account', 'Le compte administrateur ne peut pas être suspendu.', 400, headers);
      const acc = await getAccount(env, email);
      if (!acc) return fail('account_not_found', 'Compte introuvable.', 404, headers);
      const disabled = !!body.disabled;
      acc.disabled = disabled;
      acc.statusUpdatedAt = Date.now();
      if (disabled) acc.sessionEpoch = (Number(acc.sessionEpoch) || 0) + 1;
      await putAccount(env, acc);
      try {
        const owner = await sha256Hex(email);
        if (disabled) await removePushIndex(env, owner);
        else { const pr = await kvGetJson(env.OTP_KV, 'push:acct:' + owner); if (pr && Array.isArray(pr.subs) && pr.subs.length) await addPushIndex(env, owner); }
      } catch (ePush) {}
      const entry = { at: Date.now(), by: sess.email, action: disabled ? 'disable' : 'enable', target: email };
      try { await kvPutJson(env.OTP_KV, 'audit:' + entry.at + ':' + randomHex(4), entry, 90 * 86400); } catch (eA) {}
      return jsonResponse({ ok: true, account: publicAccount(acc) }, 200, headers);
    }

    /* ---------- Assistant IA sécurisé : Workers AI, aucune clé dans le navigateur ---------- */
    if (url.pathname === '/ai/chat') {
      const sess = await sessionFromRequest(env, request);
      if (!sess || !sess.email) return fail('unauthorized', 'Connecte-toi pour utiliser l’assistant IA.', 401, headers);
      const body = await readJsonBody(request);
      if (!body || !Array.isArray(body.messages)) return fail('invalid_json', 'Message invalide.', 400, headers);
      if (!env.AI || typeof env.AI.run !== 'function') return fail('ai_unavailable', 'L’assistant IA n’est pas configuré sur le serveur.', 503, headers);
      const maxMessage = envInt(env, 'AI_MAX_MESSAGE_CHARS', 2000);
      const dailyLimit = envInt(env, 'AI_DAILY_LIMIT', 50);
      const day = new Date().toISOString().slice(0, 10);
      const userHash = (await sha256Hex(normEmail(sess.email))).slice(0, 32);
      const dailyKey = 'ai:day:' + userHash + ':' + day;
      const dailyRec = await kvGetJson(env.OTP_KV, dailyKey);
      const dailyBlocked = rateBlocked(dailyRec, dailyLimit);
      if (dailyBlocked) return fail('daily_limit', 'Tu as atteint ta limite quotidienne de messages pour l’assistant.', 429, headers, { retryAfter: dailyBlocked });
      const ipKey = 'ai:rl:' + (await sha256Hex(String(request.headers.get('CF-Connecting-IP') || 'unknown'))).slice(0, 24);
      const ipRec = await kvGetJson(env.OTP_KV, ipKey);
      const ipBlocked = rateBlocked(ipRec, 120);
      if (ipBlocked) return fail('rate_limited', 'Trop de messages envoyés. Réessaie dans un instant.', 429, headers, { retryAfter: ipBlocked });
      const msgs = [];
      let total = 0;
      const clean = body.messages.slice(-12);
      for (let i = 0; i < clean.length; i++) {
        const m = clean[i];
        if (!m || (m.role !== 'user' && m.role !== 'assistant')) continue;
        const rawContent = String(m.content == null ? '' : m.content).trim();
        if (rawContent.length > maxMessage) return fail('message_too_long', 'Message trop long (' + maxMessage + ' caractères maximum).', 400, headers);
        if (!rawContent) continue;
        total += rawContent.length;
        if (total > 8000) return fail('message_too_long', 'Conversation trop longue pour l’assistant.', 400, headers);
        msgs.push({ role: m.role, content: rawContent });
      }
      if (!msgs.length || msgs[msgs.length - 1].role !== 'user') return fail('invalid_message', 'Écris un message pour l’assistant.', 400, headers);
      await bumpRate(env.OTP_KV, dailyKey, 86400);
      await bumpRate(env.OTP_KV, ipKey, 3600);
      const system = 'Tu es l’assistant d’aide de SAVELY, application française de suivi des abonnements, achats, documents, garanties et retours. Réponds en français, clairement et brièvement. Tu peux donner des conseils pratiques sur la gestion du budget, des abonnements, des garanties et des retours. Tu ne demandes jamais de mot de passe, de numéro de carte bancaire ni de secret. Tu précises que tu n’as pas accès aux données locales de l’utilisateur et que tu ne peux pas modifier son compte.';
      try {
        const model = String(env.AI_MODEL || '@cf/meta/llama-3.3-70b-instruct-fp8-fast');
        const result = await env.AI.run(model, { messages: [{ role: 'system', content: system }].concat(msgs), max_tokens: 600, temperature: 0.4 });
        let answer = '';
        if (typeof result === 'string') answer = result;
        else if (result && typeof result.response === 'string') answer = result.response;
        else if (result && Array.isArray(result.choices) && result.choices[0]) answer = String((result.choices[0].message && result.choices[0].message.content) || result.choices[0].text || '');
        answer = answer.trim();
        if (!answer) return fail('ai_empty', 'L’assistant n’a pas renvoyé de réponse. Réessaie.', 502, headers);
        return jsonResponse({ ok: true, answer: answer, authenticated: true }, 200, headers);
      } catch (e) {
        console.error('SAVELY AI error', e && e.message);
        return fail('ai_unavailable', 'L’assistant est momentanément indisponible. Réessaie dans un instant.', 503, headers);
      }
    }

    if (url.pathname === '/send-code') {
      const body = await readJsonBody(request);
      if (!body) return fail('invalid_json', 'Requête invalide.', 400, headers);
      const email = normEmail(body.email);
      if (!validEmail(email)) return fail('invalid_email', 'Saisis une adresse e-mail valide.', 400, headers);
      const nameCheck = validateName(body.name);
      if (!nameCheck.ok) return fail(nameCheck.error, nameCheck.message, 400, headers);
      const name = nameCheck.name;
      const ip = String(request.headers.get('CF-Connecting-IP') || 'unknown');

      const turnstile = await verifyTurnstile(env, body.turnstileToken, ip);
      if (!turnstile.ok) return fail(turnstile.error, turnstile.message, turnstile.status, headers);

      const ttl = envInt(env, 'CODE_TTL', DEFAULTS.CODE_TTL);
      const cooldown = envInt(env, 'RESEND_COOLDOWN', DEFAULTS.RESEND_COOLDOWN);
      const windowSeconds = envInt(env, 'RATE_WINDOW', DEFAULTS.RATE_WINDOW);
      const maxEmail = envInt(env, 'MAX_EMAIL_PER_WINDOW', DEFAULTS.MAX_EMAIL_PER_WINDOW);
      const maxIp = envInt(env, 'MAX_IP_PER_WINDOW', DEFAULTS.MAX_IP_PER_WINDOW);
      const maxGlobal = envInt(env, 'MAX_GLOBAL_PER_DAY', DEFAULTS.MAX_GLOBAL_PER_DAY);
      const emailKey = (await sha256Hex(email)).slice(0, 32);
      const now = Date.now();

      const emailRateKey = 'rl:email:' + emailKey;
      const emailBlock = rateBlocked(await kvGetJson(env.OTP_KV, emailRateKey), maxEmail);
      if (emailBlock) return fail('rate_limited', 'Trop de codes demandés pour cette adresse. Réessaie dans quelques minutes.', 429, headers, { retryAfter: emailBlock });

      const ipKey = 'rl:ip:' + (await sha256Hex(ip)).slice(0, 24);
      const ipBlock = rateBlocked(await kvGetJson(env.OTP_KV, ipKey), maxIp);
      if (ipBlock) return fail('rate_limited', 'Trop de demandes depuis cette connexion. Réessaie dans quelques minutes.', 429, headers, { retryAfter: ipBlock });

      const code = randomCode();
      const salt = randomHex(16);
      const hash = await hmacHex(env.OTP_PEPPER, email + '|' + code + '|' + salt);

      /* Durable Object par e-mail : cooldown et enregistrement du code sont atomiques. */
      const issued = await callOtp(env, 'email:' + emailKey, '/issue', {
        hash: hash, salt: salt, expiresAt: now + ttl * 1000, now: now, cooldown: cooldown
      });
      if (!issued.data.ok) {
        if (issued.data.error === 'cooldown') return fail('cooldown', issued.data.message || 'Patiente avant de demander un nouveau code.', 429, headers, { retryAfter: issued.data.retryAfter || cooldown });
        return fail('server_error', 'Le service de vérification est momentanément indisponible.', 503, headers);
      }

      /* Plafond global quotidien, atomique dans un Durable Object unique. */
      const daily = await callOtp(env, 'global-daily', '/daily-consume', {
        dayKey: new Date(now).toISOString().slice(0, 10), limit: maxGlobal, now: now
      });
      if (!daily.data.ok) {
        await callOtp(env, 'email:' + emailKey, '/clear', {});
        if (daily.data.error === 'daily_limit') return fail('daily_limit', 'La limite quotidienne d’envoi est atteinte. Réessaie demain.', 429, headers, { retryAfter: daily.data.retryAfter });
        return fail('server_error', 'Le service de vérification est momentanément indisponible.', 503, headers);
      }

      /* Les compteurs sont incrémentés avant l’envoi : un échec ne permet pas de boucle infinie. */
      await bumpRate(env.OTP_KV, emailRateKey, windowSeconds);
      await bumpRate(env.OTP_KV, ipKey, windowSeconds);

      const sent = await sendEmailJS(env, email, name, code, Math.round(ttl / 60));
      if (!sent) {
        await callOtp(env, 'email:' + emailKey, '/clear', {});
        return fail('mail_failed', 'L’e-mail de vérification n’a pas pu être envoyé. Réessaie dans un instant.', 502, headers);
      }
      return jsonResponse({ ok: true, expiresIn: ttl, resendIn: cooldown }, 200, headers);
    }

    if (url.pathname === '/verify-code') {
      const body = await readJsonBody(request);
      if (!body) return fail('invalid_json', 'Requête invalide.', 400, headers);
      const email = normEmail(body.email);
      const code = String(body.code == null ? '' : body.code).replace(/\s+/g, '');
      if (!validEmail(email)) return fail('invalid_email', 'Saisis une adresse e-mail valide.', 400, headers);
      const maxAttempts = envInt(env, 'MAX_ATTEMPTS', DEFAULTS.MAX_ATTEMPTS);
      if (!/^\d{6}$/.test(code)) return fail('invalid_code', 'Saisis les 6 chiffres du code reçu par e-mail.', 400, headers, { remaining: maxAttempts });

      const emailKey = (await sha256Hex(email)).slice(0, 32);
      const verdict = await callOtp(env, 'email:' + emailKey, '/verify', { email: email, code: code, now: Date.now() });
      if (!verdict.data.ok) {
        const extra = typeof verdict.data.remaining === 'number' ? { remaining: verdict.data.remaining } : undefined;
        return fail(verdict.data.error || 'code_expired', verdict.data.message || 'Ce code a expiré ou n’existe plus. Demande un nouveau code.', verdict.status || 400, headers, extra);
      }
      const proof = await issueToken(env, emailKey);
      return jsonResponse({ ok: true, token: proof.token, expiresIn: proof.expiresIn }, 200, headers);
    }

    if (url.pathname === '/verify-token') {
      const body = await readJsonBody(request);
      if (!body) return fail('invalid_json', 'Requête invalide.', 400, headers);
      const payload = await verifyToken(env, body.token);
      if (!payload) return fail('invalid_token', 'Jeton invalide ou expiré.', 401, headers);
      return jsonResponse({ ok: true, valid: true, sub: payload.sub, expiresAt: payload.exp * 1000 }, 200, headers);
    }

    return fail('not_found', 'Route inconnue.', 404, headers);
  },
  async scheduled(event, env, ctx) {
    ctx.waitUntil(runScheduledPushes(env).catch(function (e) { console.error('SAVELY push scheduled', e && e.message); }));
  }
};
