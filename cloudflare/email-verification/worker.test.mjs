import assert from 'node:assert/strict';
import worker, { OtpGate } from './worker.js';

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

class MemStorage {
  constructor() { this.map = new Map(); }
  async get(key) { return this.map.has(key) ? this.map.get(key) : undefined; }
  async put(key, value) { this.map.set(key, value); }
  async delete(key) { this.map.delete(key); }
}

class MemDO {
  constructor() { this.env = null; this.objects = new Map(); }
  idFromName(name) { return String(name); }
  get(id) {
    if (!this.objects.has(id)) {
      const storage = new MemStorage();
      const obj = new OtpGate({ storage }, this.env);
      this.objects.set(id, { obj, storage });
    }
    const entry = this.objects.get(id);
    return { fetch: (url, init) => entry.obj.fetch(new Request(url, init)) };
  }
}

function makeEnv(overrides = {}) {
  const kv = new MemKV();
  const doBinding = new MemDO();
  const env = Object.assign({
    OTP_KV: kv,
    OTP_DO: doBinding,
    OTP_PEPPER: 'test-pepper-0123456789-abcdefghijklmnopqrstuvwxyz',
    EMAILJS_SERVICE_ID: 'service_qm0hgbm',
    EMAILJS_TEMPLATE_ID: 'template_yi2w58i',
    EMAILJS_PUBLIC_KEY: 'A0T2u6a5GQxQhLbE5',
    EMAILJS_PRIVATE_KEY: 'private-test-key',
    TURNSTILE_SECRET_KEY: 'test-turnstile-secret',
    ALLOWED_ORIGINS: 'https://dev-app91.github.io',
    CODE_TTL: '600',
    RESEND_COOLDOWN: '30',
    MAX_EMAIL_PER_WINDOW: '3',
    MAX_IP_PER_WINDOW: '20',
    MAX_GLOBAL_PER_DAY: '300',
    RATE_WINDOW: '600',
    MAX_ATTEMPTS: '5',
    TOKEN_TTL: '300'
  }, overrides);
  doBinding.env = env;
  return env;
}

const kv = new MemKV();
const doBinding = new MemDO();
const env = makeEnv({ OTP_KV: kv, OTP_DO: doBinding });
doBinding.env = env;

const calls = [];
const turnstileCalls = [];
let mailShouldFail = false;
const realFetch = globalThis.fetch;
globalThis.fetch = async (url, init) => {
  const target = String(url);
  if (target.startsWith('https://api.emailjs.com/')) {
    calls.push(JSON.parse(init.body));
    if (mailShouldFail) return new Response('non-browser API disabled', { status: 403 });
    return new Response('OK', { status: 200 });
  }
  if (target.startsWith('https://challenges.cloudflare.com/turnstile/v0/siteverify')) {
    const params = new URLSearchParams(String(init.body || ''));
    const entry = {};
    for (const [k, v] of params.entries()) entry[k] = v;
    turnstileCalls.push(entry);
    const ok = entry.response === 'turnstile-ok' && entry.secret === 'test-turnstile-secret';
    return new Response(JSON.stringify(ok ? { success: true, action: 'send_code' } : { success: false, 'error-codes': ['invalid-input-response'] }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });
  }
  throw new Error('unexpected fetch ' + target);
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
async function call(path, opts, targetEnv = env) {
  const res = await worker.fetch(req(path, opts), targetEnv, {});
  const data = await res.json().catch(() => null);
  return { status: res.status, data, headers: res.headers };
}
async function send(email, name = 'Test', token = 'turnstile-ok', targetEnv = env) {
  return call('/send-code', { body: { email, name, turnstileToken: token } }, targetEnv);
}
function codeEntries(binding = doBinding) {
  const out = [];
  for (const [id, entry] of binding.objects.entries()) {
    if (entry.storage.map.has('code')) out.push({ id, storage: entry.storage, rec: entry.storage.map.get('code') });
  }
  return out;
}

let passed = 0;
function ok(cond, label) { assert.ok(cond, label); passed++; console.log('PASS', label); }

/* Santé, CORS, méthode */
let r = await worker.fetch(new Request('https://verify.example/health', { headers: { Origin: 'https://dev-app91.github.io' } }), env, {});
let d = await r.json();
ok(r.status === 200 && d.ok && d.service === 'savely-email-verification' && d.version === '1.1.0', 'health 200');
ok(r.headers.get('Access-Control-Allow-Origin') === 'https://dev-app91.github.io', 'CORS origine autorisée');

r = await worker.fetch(req('/send-code', { origin: 'https://evil.example', body: { email: 'a@b.fr' } }), env, {});
ok(r.status === 403, 'origine refusée 403');

r = await worker.fetch(req('/send-code', { method: 'OPTIONS' }), env, {});
ok(r.status === 204 && r.headers.get('Access-Control-Allow-Methods').includes('POST'), 'preflight OPTIONS');

/* Validation de base */
r = await call('/send-code', { body: { email: 'pas-un-email', turnstileToken: 'turnstile-ok' } });
ok(r.status === 400 && r.data.error === 'invalid_email', 'e-mail invalide refusé');

/* Turnstile */
r = await send('alice@example.fr', 'Alice', '');
ok(r.status === 400 && r.data.error === 'turnstile_required', 'Turnstile manquant refusé');
ok(calls.length === 0 && turnstileCalls.length === 0, 'aucun e-mail ni Siteverify sans jeton');
r = await send('alice@example.fr', 'Alice', 'turnstile-bad');
ok(r.status === 403 && r.data.error === 'turnstile_failed', 'Turnstile invalide refusé');
ok(calls.length === 0 && turnstileCalls.length === 1 && turnstileCalls[0].secret === 'test-turnstile-secret' && turnstileCalls[0].response === 'turnstile-bad', 'Siteverify appelé avec le secret et le jeton');
ok(turnstileCalls[0].remoteip === '198.51.100.7', 'IP transmise à Siteverify');

/* Prénom : liens et adresses web refusés */
for (const badName of ['Alice https://evil.example', 'Alice www.boutique.fr', 'Alice alice@example.com', 'Alice boutique.com/promo']) {
  r = await send('alice@example.fr', badName);
  ok(r.status === 400 && r.data.error === 'invalid_name', 'prénom avec lien refusé : ' + badName);
}
ok(calls.length === 0, 'aucun e-mail envoyé avec un prénom contenant un lien');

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
const rawStored = JSON.stringify([...kv.map.entries()]) + JSON.stringify([...doBinding.objects.entries()].map(e => [...e[1].storage.map.entries()]));
ok(!rawStored.includes('"' + code1 + '"'), 'le code en clair n’est ni dans KV ni dans le Durable Object');

/* Cooldown porté par le Durable Object */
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
let pending = codeEntries();
ok(pending.length === 1, 'un seul code en attente');
pending[0].rec.expiresAt = Date.now() - 1000;
res = await call('/verify-code', { body: { email: email3, code: code3 } });
ok(res.status === 400 && res.data.error === 'code_expired', 'code expiré refusé');

/* Échec EmailJS → 502 et code supprimé */
mailShouldFail = true;
const email4 = 'dave@example.fr';
res = await send(email4, 'Dave');
ok(res.status === 502 && res.data.error === 'mail_failed', 'échec EmailJS → 502');
mailShouldFail = false;
ok(codeEntries().length === 0, 'Durable Object nettoyé après échec');

/* Essais simultanés sérialisés par le Durable Object */
const concEnv = makeEnv();
res = await send('concurrent@example.fr', 'Concurrent', 'turnstile-ok', concEnv);
ok(res.status === 200, 'envoi pour essais simultanés');
const concCode = calls[calls.length - 1].template_params.code;
const concBad = concCode === '111111' ? '222222' : '111111';
const racing = await Promise.all([1, 2, 3, 4].map(() => call('/verify-code', { body: { email: 'concurrent@example.fr', code: concBad } }, concEnv)));
const remainingSorted = racing.map(x => x.data && x.data.remaining).sort((a, b) => a - b);
ok(racing.every(x => x.status === 400 && x.data.error === 'invalid_code'), '4 essais simultanés refusés proprement');
ok(JSON.stringify(remainingSorted) === JSON.stringify([1, 2, 3, 4]), 'essais simultanés comptés une seule fois chacun (1,2,3,4 restants)');
res = await call('/verify-code', { body: { email: 'concurrent@example.fr', code: concCode } }, concEnv);
ok(res.status === 200 && res.data.ok, 'bon code accepté après les essais simultanés');

res = await send('double@example.fr', 'Double', 'turnstile-ok', concEnv);
ok(res.status === 200, 'envoi pour double validation simultanée');
const doubleCode = calls[calls.length - 1].template_params.code;
const doubles = await Promise.all([1, 2].map(() => call('/verify-code', { body: { email: 'double@example.fr', code: doubleCode } }, concEnv)));
const okCount = doubles.filter(x => x.status === 200 && x.data && x.data.ok).length;
ok(okCount === 1, 'un code valide ne peut réussir qu’une fois même en simultané');
ok(doubles.filter(x => x.status !== 200).every(x => x.data && x.data.error === 'code_expired'), 'le second essai simultané voit le code déjà consommé');

/* Limite 3 envois / 10 min / adresse (on neutralise le cooldown pour tester le quota) */
const email5 = 'erin@example.fr';
for (let i = 0; i < 3; i++) {
  if (i > 0) {
    const cur = codeEntries();
    if (cur.length) cur[0].rec.sentAt = 0;
  }
  res = await send(email5, 'Erin');
  ok(res.status === 200, 'envoi ' + (i + 1) + ' / 3 pour Erin');
}
const cur5 = codeEntries();
if (cur5.length) cur5[0].rec.sentAt = 0;
res = await send(email5, 'Erin');
ok(res.status === 429 && res.data.error === 'rate_limited' && res.data.retryAfter > 0, '4e envoi → rate_limited');

/* Plafond global quotidien */
const dailyEnv = makeEnv({ MAX_GLOBAL_PER_DAY: '2' });
res = await send('daily1@example.fr', 'Daily Un', 'turnstile-ok', dailyEnv);
ok(res.status === 200, 'limite globale : 1er envoi accepté');
res = await send('daily2@example.fr', 'Daily Deux', 'turnstile-ok', dailyEnv);
ok(res.status === 200, 'limite globale : 2e envoi accepté');
res = await send('daily3@example.fr', 'Daily Trois', 'turnstile-ok', dailyEnv);
ok(res.status === 429 && res.data.error === 'daily_limit' && res.data.retryAfter > 0, 'limite globale : 3e envoi refusé');
ok(codeEntries(dailyEnv.OTP_DO).length === 2, 'limite globale : aucun code orphelin pour le 3e envoi');
const dailyEntry = [...dailyEnv.OTP_DO.objects.values()].find(e => e.storage.map.has('daily'));
ok(dailyEntry && dailyEntry.storage.map.get('daily').count === 2, 'compteur quotidien exact');

/* Nettoyage configuration */
res = await worker.fetch(req('/send-code', { body: { email: 'x@y.fr', name: 'Xavier', turnstileToken: 'turnstile-ok' } }), Object.assign({}, env, { EMAILJS_PRIVATE_KEY: '' }), {}).then(async x => ({ status: x.status, data: await x.json() }));
ok(res.status === 500 && res.data.error === 'server_config', 'configuration incomplète → 500 sans détail');
res = await worker.fetch(req('/send-code', { body: { email: 'x@y.fr', name: 'Xavier', turnstileToken: 'turnstile-ok' } }), Object.assign({}, env, { TURNSTILE_SECRET_KEY: '' }), {}).then(async x => ({ status: x.status, data: await x.json() }));
ok(res.status === 500 && res.data.error === 'server_config', 'Turnstile non configuré → 500 sans détail');

globalThis.fetch = realFetch;
console.log('\nWORKER_TESTS_PASSED (' + passed + ' assertions)');
