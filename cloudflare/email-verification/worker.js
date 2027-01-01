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
    'Vary': 'Origin'
  };
  if (ok) {
    headers['Access-Control-Allow-Origin'] = origin;
    headers['Access-Control-Allow-Methods'] = 'POST, OPTIONS';
    headers['Access-Control-Allow-Headers'] = 'Content-Type';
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

async function readJsonBody(request) {
  let raw;
  try { raw = await request.text(); } catch (e) { return null; }
  if (!raw || raw.length > 12000) return null;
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

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const origin = request.headers.get('Origin') || '';
    const cors = corsHeaders(origin, env);
    const headers = cors.headers;

    if (origin && !cors.allowed) {
      return jsonResponse({ ok: false, error: 'origin_not_allowed', message: 'Origine non autorisée.' }, 403, { 'Cache-Control': 'no-store', 'Vary': 'Origin' });
    }

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: headers });
    }

    if (url.pathname === '/health' && request.method === 'GET') {
      return jsonResponse({ ok: true, service: 'savely-email-verification', version: '1.1.0' }, 200, headers);
    }

    if (request.method !== 'POST') {
      return fail('method_not_allowed', 'Méthode non autorisée.', 405, headers);
    }

    const problem = configProblem(env);
    if (problem) {
      console.error('SAVELY Worker configuration:', problem);
      return fail('server_config', 'Le service de vérification est momentanément indisponible.', 500, headers);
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
  }
};
