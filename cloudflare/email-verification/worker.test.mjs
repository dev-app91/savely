import assert from 'node:assert/strict';
import worker from './worker.js';

class MemKV {
  constructor() { this.map = new Map(); }
  async get(key, opts) {
    const rec = this.map.get(key);
    if (!rec) return null;
    if (rec.expiresAt && rec.expiresAt <= Date.now()) { this.map.delete(key); return null; }
    if (opts && (opts === 'json' || opts.type === 'json')) { try { return JSON.parse(rec.value); } catch { return null; } }
    return rec.value;
  }
  async put(key, value, opts) {
    const ttl = opts && opts.expirationTtl ? Number(opts.expirationTtl) : 0;
    this.map.set(key, { value: String(value), expiresAt: ttl ? Date.now() + ttl * 1000 : 0 });
  }
  async delete(key) { this.map.delete(key); }
}

const kv = new MemKV();
const env = {
  OTP_KV: kv,
  OTP_PEPPER: 'test-pepper-0123456789-abcdefghijklmnopqrstuvwxyz',
  EMAILJS_SERVICE_ID: 'service_qm0hgbm',
  EMAILJS_TEMPLATE_ID: 'template_yi2w58i',
  EMAILJS_PUBLIC_KEY: 'A0T2u6a5GQxQhLbE5',
  EMAILJS_PRIVATE_KEY: 'private-test-key',
  ALLOWED_ORIGINS: 'https://dev-app91.github.io',
  CODE_TTL: '600',
  RESEND_COOLDOWN: '30',
  MAX_EMAIL_PER_WINDOW: '3',
  MAX_IP_PER_WINDOW: '20',
  RATE_WINDOW: '600',
  MAX_ATTEMPTS: '5',
  TOKEN_TTL: '300'
};

const calls = [];
let mailShouldFail = false;
const realFetch = globalThis.fetch;
globalThis.fetch = async (url, init) => {
  if (String(url).startsWith('https://api.emailjs.com/')) {
    calls.push(JSON.parse(init.body));
    if (mailShouldFail) return new Response('non-browser API disabled', { status: 403 });
    return new Response('OK', { status: 200 });
  }
  throw new Error('unexpected fetch ' + url);
};

function req(path, opts = {}) {
  const headers = Object.assign({ 'Content-Type': 'application/json', 'CF-Connecting-IP': '198.51.100.7' }, opts.headers || {});
  if (opts.origin !== null) headers.Origin = opts.origin || 'https://dev-app91.github.io';
  return new Request('https://verify.example' + path, {
    method: opts.method || 'POST',
    headers,
    body: opts.body === undefined ? undefined : JSON.stringify(opts.body)
  });
}
async function call(path, opts) {
  const res = await worker.fetch(req(path, opts), env, {});
  const data = await res.json().catch(() => null);
  return { status: res.status, data, headers: res.headers };
}
async function send(email, name = 'Test') { return call('/send-code', { body: { email, name } }); }

let passed = 0;
function ok(cond, label) { assert.ok(cond, label); passed++; console.log('PASS', label); }

/* Santé, CORS, méthode */
let r = await worker.fetch(new Request('https://verify.example/health', { headers: { Origin: 'https://dev-app91.github.io' } }), env, {});
let d = await r.json();
ok(r.status === 200 && d.ok && d.service === 'savely-email-verification', 'health 200');
ok(r.headers.get('Access-Control-Allow-Origin') === 'https://dev-app91.github.io', 'CORS origine autorisée');

r = await worker.fetch(req('/send-code', { origin: 'https://evil.example', body: { email: 'a@b.fr' } }), env, {});
ok(r.status === 403, 'origine refusée 403');

r = await worker.fetch(req('/send-code', { method: 'OPTIONS' }), env, {});
ok(r.status === 204 && r.headers.get('Access-Control-Allow-Methods').includes('POST'), 'preflight OPTIONS');

/* Validation */
r = await call('/send-code', { body: { email: 'pas-un-email' } });
ok(r.status === 400 && r.data.error === 'invalid_email', 'e-mail invalide refusé');

/* Envoi et contenu EmailJS */
const email1 = 'alice@example.fr';
let res = await send(email1, 'Alice');
ok(res.status === 200 && res.data.ok && res.data.expiresIn === 600 && res.data.resendIn === 30, 'send-code 200');
ok(calls.length === 1, 'EmailJS appelé une fois');
const sent = calls[0];
ok(sent.service_id === 'service_qm0hgbm' && sent.template_id === 'template_yi2w58i' && sent.user_id === 'A0T2u6a5GQxQhLbE5', 'identifiants EmailJS');
ok(sent.accessToken === 'private-test-key', 'clé privée envoyée en accessToken');
ok(/^\d{6}$/.test(sent.template_params.code), 'code 6 chiffres');
ok(sent.template_params.to_email === email1 && sent.template_params.name === 'Alice', 'paramètres e-mail');
const code1 = sent.template_params.code;
const rawKV = JSON.stringify([...kv.map.entries()]);
ok(!rawKV.includes('"' + code1 + '"'), 'le code en clair n’est pas stocké dans KV');

/* Cooldown */
res = await send(email1);
ok(res.status === 429 && res.data.error === 'cooldown' && res.data.retryAfter > 0, 'cooldown 30 s');

/* Mauvais code puis bon code */
res = await call('/verify-code', { body: { email: email1, code: '000000' === code1 ? '111111' : '000000' } });
ok(res.status === 400 && res.data.error === 'invalid_code' && res.data.remaining === 4, 'mauvais code → 4 essais restants');
res = await call('/verify-code', { body: { email: email1, code: code1 } });
ok(res.status === 200 && res.data.ok && typeof res.data.token === 'string' && res.data.expiresIn === 300, 'bon code → jeton signé');
const token1 = res.data.token;
res = await call('/verify-code', { body: { email: email1, code: code1 } });
ok(res.status === 400 && res.data.error === 'code_expired', 'code usage unique');
res = await call('/verify-token', { body: { token: token1 } });
ok(res.status === 200 && res.data.valid === true && res.data.sub, 'jeton vérifiable');
res = await call('/verify-token', { body: { token: token1.slice(0, -2) + 'xx' } });
ok(res.status === 401 && res.data.error === 'invalid_token', 'jeton falsifié refusé');

/* 5 mauvaises tentatives */
const email2 = 'bob@example.fr';
res = await send(email2, 'Bob');
ok(res.status === 200 && res.data.ok, 'deuxième envoi');
const code2 = calls[calls.length - 1].template_params.code;
const bad2 = code2 === '111111' ? '222222' : '111111';
for (let i = 1; i <= 4; i++) {
  res = await call('/verify-code', { body: { email: email2, code: bad2 } });
  ok(res.status === 400 && res.data.error === 'invalid_code' && res.data.remaining === 5 - i, 'tentative ' + i + ' → ' + (5 - i) + ' restantes');
}
res = await call('/verify-code', { body: { email: email2, code: bad2 } });
ok(res.status === 400 && res.data.error === 'too_many_attempts' && res.data.remaining === 0, '5e échec → bloqué');
res = await call('/verify-code', { body: { email: email2, code: code2 } });
ok(res.status === 400 && res.data.error === 'code_expired', 'bon code refusé après blocage');

/* Expiration */
const email3 = 'carol@example.fr';
res = await send(email3, 'Carol');
ok(res.status === 200, 'troisième envoi');
const code3 = calls[calls.length - 1].template_params.code;
const key3 = [...kv.map.keys()].find(k => k.startsWith('code:') && JSON.parse(kv.map.get(k).value).salt);
/* retrouver l’enregistrement de carol via son hash : on modifie tous les codes restants (un seul) */
let codeKeys = [...kv.map.keys()].filter(k => k.startsWith('code:'));
ok(codeKeys.length === 1, 'un seul code en attente');
const rec3 = JSON.parse(kv.map.get(codeKeys[0]).value);
rec3.expiresAt = Date.now() - 1000;
kv.map.get(codeKeys[0]).value = JSON.stringify(rec3);
res = await call('/verify-code', { body: { email: email3, code: code3 } });
ok(res.status === 400 && res.data.error === 'code_expired', 'code expiré refusé');

/* Échec EmailJS → 502 et code supprimé */
mailShouldFail = true;
const email4 = 'dave@example.fr';
res = await send(email4, 'Dave');
ok(res.status === 502 && res.data.error === 'mail_failed', 'échec EmailJS → 502');
mailShouldFail = false;
ok(![...kv.map.keys()].some(k => { if (!k.startsWith('code:')) return false; const v = kv.map.get(k).value; return v.includes('dave') }), 'aucun code orphelin après échec');
/* Le code de dave est supprimé : on vérifie qu’un autre code n’existe pas */
codeKeys = [...kv.map.keys()].filter(k => k.startsWith('code:'));
ok(codeKeys.length === 0, 'KV code nettoyé après échec');

/* Limite 3 envois / 10 min / adresse (on neutralise le cooldown pour tester le quota) */
const email5 = 'erin@example.fr';
for (let i = 0; i < 3; i++) {
  if (i > 0) {
    const ck = [...kv.map.keys()].find(k => k.startsWith('code:'));
    if (ck) { const rr = JSON.parse(kv.map.get(ck).value); rr.sentAt = 0; kv.map.get(ck).value = JSON.stringify(rr); }
  }
  res = await send(email5, 'Erin');
  ok(res.status === 200, 'envoi ' + (i + 1) + ' / 3 pour Erin');
}
const ck5 = [...kv.map.keys()].find(k => k.startsWith('code:'));
if (ck5) { const rr = JSON.parse(kv.map.get(ck5).value); rr.sentAt = 0; kv.map.get(ck5).value = JSON.stringify(rr); }
res = await send(email5, 'Erin');
ok(res.status === 429 && res.data.error === 'rate_limited' && res.data.retryAfter > 0, '4e envoi → rate_limited');

/* Nettoyage configuration */
res = await worker.fetch(req('/send-code', { body: { email: 'x@y.fr' } }), Object.assign({}, env, { EMAILJS_PRIVATE_KEY: '' }), {}).then(async x => ({ status: x.status, data: await x.json() }));
ok(res.status === 500 && res.data.error === 'server_config', 'configuration incomplète → 500 sans détail');

globalThis.fetch = realFetch;
console.log('\nWORKER_TESTS_PASSED (' + passed + ' assertions)');
