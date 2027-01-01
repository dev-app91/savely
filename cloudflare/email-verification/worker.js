/*
 * SAVELY — vérification d’adresse e-mail côté serveur (Cloudflare Worker + KV + EmailJS).
 *
 * Routes :
 *   GET  /health        → état du service
 *   POST /send-code     → envoie un code à 6 chiffres (rate limit par e-mail et par IP)
 *   POST /verify-code   → vérifie le code (5 essais max) et renvoie un jeton signé court
 *   POST /verify-token  → contrôle un jeton émis par /verify-code
 *
 * Secrets attendus (wrangler secret / variables Worker) :
 *   OTP_PEPPER, EMAILJS_PRIVATE_KEY
 * Variables publiques :
 *   EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, EMAILJS_PUBLIC_KEY, ALLOWED_ORIGINS
 * Binding KV :
 *   OTP_KV
 */

const EMAILJS_URL = 'https://api.emailjs.com/api/v1.0/email/send';
const DEFAULTS = {
  CODE_TTL: 600,           // 10 minutes
  RESEND_COOLDOWN: 30,     // 30 secondes
  MAX_EMAIL_PER_WINDOW: 3, // 3 envois / 10 min / adresse
  MAX_IP_PER_WINDOW: 20,   // 20 envois / 10 min / IP (plus large pour les réseaux partagés)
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

function cleanName(value) {
  const s = String(value == null ? '' : value).replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 60);
  return s || 'Membre SAVELY';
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
      return jsonResponse({ ok: true, service: 'savely-email-verification', version: '1.0.0' }, 200, headers);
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
      const name = cleanName(body.name);

      const ttl = envInt(env, 'CODE_TTL', DEFAULTS.CODE_TTL);
      const cooldown = envInt(env, 'RESEND_COOLDOWN', DEFAULTS.RESEND_COOLDOWN);
      const windowSeconds = envInt(env, 'RATE_WINDOW', DEFAULTS.RATE_WINDOW);
      const maxEmail = envInt(env, 'MAX_EMAIL_PER_WINDOW', DEFAULTS.MAX_EMAIL_PER_WINDOW);
      const maxIp = envInt(env, 'MAX_IP_PER_WINDOW', DEFAULTS.MAX_IP_PER_WINDOW);
      const emailKey = (await sha256Hex(email)).slice(0, 32);
      const codeKey = 'code:' + emailKey;
      const now = Date.now();

      const existing = await kvGetJson(env.OTP_KV, codeKey);
      if (existing && existing.sentAt && now - Number(existing.sentAt) < cooldown * 1000) {
        const retryAfter = Math.max(1, Math.ceil((cooldown * 1000 - (now - Number(existing.sentAt))) / 1000));
        return fail('cooldown', 'Patiente encore ' + retryAfter + ' s avant de demander un nouveau code.', 429, headers, { retryAfter: retryAfter });
      }

      const emailRateKey = 'rl:email:' + emailKey;
      const emailBlock = rateBlocked(await kvGetJson(env.OTP_KV, emailRateKey), maxEmail);
      if (emailBlock) return fail('rate_limited', 'Trop de codes demandés pour cette adresse. Réessaie dans quelques minutes.', 429, headers, { retryAfter: emailBlock });

      const ip = String(request.headers.get('CF-Connecting-IP') || 'unknown');
      const ipKey = 'rl:ip:' + (await sha256Hex(ip)).slice(0, 24);
      const ipBlock = rateBlocked(await kvGetJson(env.OTP_KV, ipKey), maxIp);
      if (ipBlock) return fail('rate_limited', 'Trop de demandes depuis cette connexion. Réessaie dans quelques minutes.', 429, headers, { retryAfter: ipBlock });

      const code = randomCode();
      const salt = randomHex(16);
      const hash = await hmacHex(env.OTP_PEPPER, email + '|' + code + '|' + salt);

      /* Les compteurs sont incrémentés avant l’envoi : un échec ne permet pas de boucle infinie. */
      await bumpRate(env.OTP_KV, emailRateKey, windowSeconds);
      await bumpRate(env.OTP_KV, ipKey, windowSeconds);
      await kvPutJson(env.OTP_KV, codeKey, { hash: hash, salt: salt, expiresAt: now + ttl * 1000, attempts: 0, sentAt: now }, ttl + 60);

      const sent = await sendEmailJS(env, email, name, code, Math.round(ttl / 60));
      if (!sent) {
        await kvDelete(env.OTP_KV, codeKey);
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
      if (!/^\d{6}$/.test(code)) return fail('invalid_code', 'Saisis les 6 chiffres du code reçu par e-mail.', 400, headers, { remaining: envInt(env, 'MAX_ATTEMPTS', DEFAULTS.MAX_ATTEMPTS) });

      const maxAttempts = envInt(env, 'MAX_ATTEMPTS', DEFAULTS.MAX_ATTEMPTS);
      const emailKey = (await sha256Hex(email)).slice(0, 32);
      const codeKey = 'code:' + emailKey;
      const rec = await kvGetJson(env.OTP_KV, codeKey);
      const now = Date.now();
      if (!rec || !rec.hash || !rec.salt) return fail('code_expired', 'Ce code a expiré ou n’existe plus. Demande un nouveau code.', 400, headers, { remaining: maxAttempts });
      if (now > Number(rec.expiresAt || 0)) {
        await kvDelete(env.OTP_KV, codeKey);
        return fail('code_expired', 'Ce code a expiré. Demande un nouveau code.', 400, headers, { remaining: maxAttempts });
      }
      let attempts = Number(rec.attempts) || 0;
      if (attempts >= maxAttempts) {
        await kvDelete(env.OTP_KV, codeKey);
        return fail('too_many_attempts', 'Trop de tentatives. Demande un nouveau code.', 429, headers, { remaining: 0 });
      }
      const expected = await hmacHex(env.OTP_PEPPER, email + '|' + code + '|' + rec.salt);
      if (!timingSafeEqual(expected, rec.hash)) {
        attempts += 1;
        if (attempts >= maxAttempts) {
          await kvDelete(env.OTP_KV, codeKey);
          return fail('too_many_attempts', 'Trop de tentatives. Demande un nouveau code.', 400, headers, { remaining: 0 });
        }
        const remainingTtl = Math.max(60, Math.ceil((Number(rec.expiresAt) - now) / 1000));
        await kvPutJson(env.OTP_KV, codeKey, Object.assign({}, rec, { attempts: attempts }), remainingTtl);
        const left = maxAttempts - attempts;
        return fail('invalid_code', 'Code incorrect. Il te reste ' + left + ' ' + (left > 1 ? 'tentatives' : 'tentative') + '.', 400, headers, { remaining: left });
      }

      await kvDelete(env.OTP_KV, codeKey);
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
