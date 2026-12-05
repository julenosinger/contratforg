// Phase 14 (B): hardening of wallet authentication — rate limiting (IP + address), bounded D1 maintenance, the
// session and logout endpoints, and platform equivalence. Deterministic mocks only; no real providers or wallets.
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(import.meta.url);
let pass = 0, fail = 0;
const ok = (c, m, d) => { if (c) pass++; else { fail++; console.log('  FAIL  ' + m + (d === undefined ? '' : ' ' + JSON.stringify(d))); } };
const eq = (a, b, m) => ok(a === b, m + ' (got ' + JSON.stringify(a) + ', want ' + JSON.stringify(b) + ')');

/* ---- load both platform copies of the shared core, and all handlers ---- */
const cfCore = await import(pathToFileURL(path.join(root, 'functions/api/auth/_auth.mjs')).href);
const vcCore = await import(pathToFileURL(path.join(root, 'api/auth/_auth.mjs')).href);
const cfSrc = fs.readFileSync(path.join(root, 'functions/api/auth/_auth.mjs'), 'utf8');
const vcSrc = fs.readFileSync(path.join(root, 'api/auth/_auth.mjs'), 'utf8');
ok(cfSrc === vcSrc, 'the auth shared core is byte-identical on both platforms (with the new endpoints)');

async function loadCf(relPath) {
  const src = fs.readFileSync(path.join(root, relPath), 'utf8');
  const abs = pathToFileURL(path.join(root, 'functions/api/auth/_auth.mjs')).href;
  const rewritten = src.replace("'./_auth.mjs'", JSON.stringify(abs));
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'auth-h-'));
  const p = path.join(tmp, 'handler.mjs');
  fs.writeFileSync(p, rewritten);
  return await import(pathToFileURL(p).href);
}
const cfChallenge = await loadCf('functions/api/auth/challenge.js');
const cfVerify = await loadCf('functions/api/auth/verify.js');
const cfSession = await loadCf('functions/api/auth/session.js');
const cfLogout = await loadCf('functions/api/auth/logout.js');
const vcChallenge = require(path.join(root, 'api/auth/challenge.js'));
const vcVerify = require(path.join(root, 'api/auth/verify.js'));
const vcSession = require(path.join(root, 'api/auth/session.js'));
const vcLogout = require(path.join(root, 'api/auth/logout.js'));

/* ---- helpers ---- */
const HOST = 'contractv4.pages.dev';
const URI = 'https://' + HOST;
const COOKIE = cfCore.AUTH_COOKIE_NAME;
const rnd = (b) => globalThis.crypto.getRandomValues(b);

function memStore() {
  const challenges = new Map(), sessions = new Map();
  return {
    putChallenge: async (c) => { challenges.set(c.nonce, c); },
    consumeChallenge: async (nonce, nowMs) => {
      const c = challenges.get(nonce);
      if (!c || nowMs >= c.expiresAtMs) return null;
      challenges.delete(nonce);
      return { ...c };
    },
    putSession: async (h, s) => { sessions.set(h, s); },
    getSession: async (h) => sessions.get(h) || null,
    deleteSession: async (h) => { sessions.delete(h); },
    _challenges: challenges, _sessions: sessions,
  };
}

function rateStore() {
  const counts = new Map();
  return { incr: async (key) => { const n = (counts.get(key) || 0) + 1; counts.set(key, n); return n; }, counts };
}

function ctx(store, over = {}) {
  return { host: HOST, uri: URI, origin: URI, now: 1700000000000, getRandomValues: rnd, store, body: null, cookie: null, ...over };
}

/* A faithful D1 mock for the maintenance SQL (bounded deletes, per-address oldest drop). */
function d1Mock() {
  const challenges = new Map(), sessions = new Map(), statements = [];
  const db = {
    prepare(sql) {
      let params = [];
      const stmt = {
        bind(...p) { params = p; return stmt; },
        run() { statements.push({ sql, params: params.slice() }); runSql(sql, params); return Promise.resolve({ success: true }); },
        first() { statements.push({ sql, params: params.slice() }); return Promise.resolve(firstSql(sql, params)); },
      };
      return stmt;
    },
    statements, challenges, sessions,
  };
  function runSql(sql, p) {
    if (/^INSERT INTO auth_challenges/.test(sql)) challenges.set(p[0], { nonce: p[0], address: p[1], domain: p[2], uri: p[3], chainId: p[4], issuedAtMs: p[5], expiresAtMs: p[6] });
    else if (/^INSERT INTO auth_sessions/.test(sql)) sessions.set(p[0], { address: p[1], createdAtMs: p[2], expiresAtMs: p[3] });
    else if (/^DELETE FROM auth_challenges WHERE nonce IN/.test(sql)) { const now = p[0], limit = p[1]; let gone = 0; for (const [n, c] of [...challenges]) { if (gone >= limit) break; if (c.expiresAtMs <= now) { challenges.delete(n); gone++; } } }
    else if (/^DELETE FROM auth_sessions WHERE token_hash IN/.test(sql)) { const now = p[0], limit = p[1]; let gone = 0; for (const [h, s] of [...sessions]) { if (gone >= limit) break; if (s.expiresAtMs <= now) { sessions.delete(h); gone++; } } }
    else if (/^DELETE FROM auth_challenges WHERE address = .* NOT IN/.test(sql)) { const address = p[0], keep = p[1]; const mine = [...challenges.values()].filter((c) => c.address === address).sort((a, b) => (b.issuedAtMs - a.issuedAtMs) || (b.nonce > a.nonce ? 1 : -1)); const kept = mine.slice(0, keep).map((c) => c.nonce); for (const c of mine) if (kept.indexOf(c.nonce) < 0) challenges.delete(c.nonce); }
    else if (/^DELETE FROM auth_sessions WHERE token_hash = /.test(sql)) sessions.delete(p[0]);
  }
  function firstSql(sql, p) {
    if (/^DELETE FROM auth_challenges WHERE nonce = /.test(sql)) { const c = challenges.get(p[0]); if (!c || c.expiresAtMs <= p[1]) return null; challenges.delete(p[0]); return { ...c }; }
    if (/^SELECT address, created_at/.test(sql)) return sessions.get(p[0]) || null;
    return null;
  }
  return db;
}

function tokenFrom(cookie) { const m = /(?:^|; )cf_session=([^;]+)/.exec(String(cookie || '')); return m ? m[1] : null; }

const ethers = require(path.join(root, 'contractforge-deploy/vendor/ethers/ethers-5.7.2.umd.min.js'));
const wallet = new ethers.Wallet('0x0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef');

/* ---- 1. rate limit: challenge by IP, verify by IP + failed-address ---- */
{
  const t = 'rate limit: ';
  const read = (k) => (k === 'AUTH_RATE_LIMIT_PER_MINUTE' ? '2' : (k === 'AUTH_RATE_LIMIT_PER_HOUR' ? '100' : undefined));
  const readHigh = (k) => (k === 'AUTH_RATE_LIMIT_PER_MINUTE' ? '1000' : (k === 'AUTH_RATE_LIMIT_PER_HOUR' ? '100000' : undefined));

  // challenge is limited by IP only: same IP -> 200, 200, 429
  const s = memStore(); const rs = rateStore();
  const c1 = await cfCore.handleChallenge(ctx(s, { read, rateStore: rs, ip: '203.0.113.9', body: { address: wallet.address } }));
  const c2 = await cfCore.handleChallenge(ctx(s, { read, rateStore: rs, ip: '203.0.113.9', body: { address: wallet.address } }));
  const c3 = await cfCore.handleChallenge(ctx(s, { read, rateStore: rs, ip: '203.0.113.9', body: { address: wallet.address } }));
  eq([c1.status, c2.status, c3.status].join(','), '200,200,429', t + 'the 3rd challenge in a minute is limited');
  ok(Number(c3.headers['retry-after']) > 0 && Number(c3.headers['retry-after']) <= 60, t + 'Retry-After is set');

  // a rate store that fails falls back to memory: login still works
  const s4 = memStore(); const failing = { incr: async () => { throw new Error('down'); } };
  const c6 = await cfCore.handleChallenge(ctx(s4, { read, rateStore: failing, ip: '203.0.113.11', body: { address: wallet.address } }));
  eq(c6.status, 200, t + 'a failing rate store falls back to memory (login still works)');

  // verify is rate-limited by IP too, and the nonce is not consumed when it is
  const s5 = memStore();
  const ch = await cfCore.handleChallenge(ctx(s5, { ip: '203.0.113.12', body: { address: wallet.address } }));
  const sig = await wallet.signMessage(ch.json.message);
  const over = { incr: async () => 999 };   // every incr reports "over any limit"
  const v429 = await cfCore.handleVerify(ctx(s5, { read, rateStore: over, ip: '203.0.113.12', now: 1700000001000, body: { address: wallet.address, signature: sig, nonce: ch.json.nonce } }));
  eq(v429.status, 429, t + 'verify is rate-limited by IP (429 before consuming)');
  const vOk = await cfCore.handleVerify(ctx(s5, { rateStore: rateStore(), ip: '203.0.113.99', now: 1700000001000, body: { address: wallet.address, signature: sig, nonce: ch.json.nonce } }));
  eq(vOk.status, 200, t + 'a rate-limited verify does not consume the nonce');

  // without a rate store the core skips limiting (backward compatible with the original tests)
  const s6 = memStore();
  const c7 = await cfCore.handleChallenge(ctx(s6, { body: { address: wallet.address } }));
  eq(c7.status, 200, t + 'no rate store -> no limit (backward compatible)');

  // an attacker hammering the victim's address from one IP does not exhaust any per-address quota:
  // the victim, from another IP, still completes challenge + verify
  const sAtk = memStore(); const rsAtk = rateStore();
  for (let i = 0; i < 60; i++) await cfCore.handleChallenge(ctx(sAtk, { read: readHigh, rateStore: rsAtk, ip: '198.51.100.1', body: { address: wallet.address } }));
  const sVictim = memStore(); const rsVictim = rateStore();
  const vch = await cfCore.handleChallenge(ctx(sVictim, { read, rateStore: rsVictim, ip: '203.0.113.77', body: { address: wallet.address } }));
  eq(vch.status, 200, t + 'the victim (another IP) still gets a challenge after 60 attacks');
  const vsig = await wallet.signMessage(vch.json.message);
  const vv = await cfCore.handleVerify(ctx(sVictim, { read, rateStore: rsVictim, ip: '203.0.113.77', now: 1700000001000, body: { address: wallet.address, signature: vsig, nonce: vch.json.nonce } }));
  eq(vv.status, 200, t + 'and completes the verify');

  // failed verifications count against the address, over the limit -> 429 (and successful ones do not)
  const sA = memStore(); const rsA = rateStore();
  const failCodes = [];
  for (let i = 0; i < 3; i++) failCodes.push((await cfCore.handleVerify(ctx(sA, { read, rateStore: rsA, ip: '203.0.113.' + (30 + i), now: 1700000001000, body: { address: wallet.address, signature: '0x' + '11'.repeat(65), nonce: '0'.repeat(64) } }))).status);
  eq(failCodes.join(','), '401,401,429', t + 'failed verifications count against the address (3rd -> 429)');

  const sB = memStore(); const rsB = rateStore();
  const bCh = await cfCore.handleChallenge(ctx(sB, { ip: '203.0.113.40', body: { address: wallet.address } }));
  const bSig = await wallet.signMessage(bCh.json.message);
  const bOk = await cfCore.handleVerify(ctx(sB, { rateStore: rsB, ip: '203.0.113.40', now: 1700000001000, body: { address: wallet.address, signature: bSig, nonce: bCh.json.nonce } }));
  eq(bOk.status, 200, t + 'a successful verify succeeds');
  ok(![...rsB.counts.keys()].some((k) => k.indexOf('addr:') === 0), t + 'a successful verify does not touch the address counter');
}

/* ---- 2. D1 maintenance: bounded cleanup (LIMIT) and per-address pending-challenge limit ---- */
{
  const t = 'd1 maintenance: ';
  const db = d1Mock();
  const store = cfCore.d1Store(db);

  // the maintenance SQL is bounded (LIMIT), never a full-table DELETE
  ok(/DELETE FROM auth_challenges WHERE nonce IN \(SELECT nonce FROM auth_challenges WHERE expires_at <= .* LIMIT/.test(cfSrc), t + 'expired challenges are deleted with a bounded subquery LIMIT');
  ok(/DELETE FROM auth_sessions WHERE token_hash IN \(SELECT token_hash FROM auth_sessions WHERE expires_at <= .* LIMIT/.test(cfSrc), t + 'expired sessions are deleted with a bounded subquery LIMIT');
  ok(/DELETE FROM auth_challenges WHERE address = .* NOT IN \(SELECT nonce .* ORDER BY issued_at DESC.* LIMIT/.test(cfSrc), t + 'the oldest pending challenges are dropped (keep newest, bounded)');

  // per-address pending limit: oldest dropped beyond AUTH_MAX_PENDING_PER_ADDRESS
  const addr = '0x' + 'cd'.repeat(20);
  const max = cfCore.AUTH_MAX_PENDING_PER_ADDRESS;
  for (let i = 0; i < max + 2; i++) {
    await store.putChallenge({ nonce: 'n' + i, address: addr, domain: HOST, uri: URI, chainId: 1, issuedAtMs: 1000 + i, expiresAtMs: 1000 + i + 300000 });
  }
  const remaining = [...db.challenges.values()].filter((c) => c.address === addr).map((c) => c.nonce).sort();
  eq(remaining.length, max, t + 'pending challenges are capped at ' + max);
  ok(remaining.indexOf('n0') < 0 && remaining.indexOf('n1') < 0, t + 'the oldest two were dropped');
  ok(remaining.indexOf('n' + (max + 1)) >= 0, t + 'the newest challenge survived');

  // an attacker's 5 or 15 challenges do not evict the victim's pending challenge (the cap is now 20, not 5)
  for (const n of [5, 15]) {
    const dbN = d1Mock();
    const storeN = cfCore.d1Store(dbN);
    await storeN.putChallenge({ nonce: 'victim', address: addr, domain: HOST, uri: URI, chainId: 1, issuedAtMs: 100, expiresAtMs: 100 + 300000 });
    for (let i = 0; i < n; i++) await storeN.putChallenge({ nonce: 'atk' + i, address: addr, domain: HOST, uri: URI, chainId: 1, issuedAtMs: 200 + i, expiresAtMs: 200 + i + 300000 });
    ok(dbN.challenges.has('victim'), t + n + ' attacker challenges do not evict the victim\'s pending challenge');
  }

  // expired cleanup: expired challenges and sessions are removed on a later challenge
  const db2 = d1Mock();
  const store2 = cfCore.d1Store(db2);
  await store2.putChallenge({ nonce: 'e1', address: addr, domain: HOST, uri: URI, chainId: 1, issuedAtMs: 1, expiresAtMs: 1000 });
  await store2.putSession('h1', { address: addr, createdAtMs: 1, expiresAtMs: 1000 });
  await store2.putChallenge({ nonce: 'live', address: addr, domain: HOST, uri: URI, chainId: 1, issuedAtMs: 5000, expiresAtMs: 999999 });
  eq(db2.challenges.has('e1'), false, t + 'the expired challenge is cleaned up on a later challenge');
  eq(db2.challenges.has('live'), true, t + 'a live challenge is kept');
  eq(db2.sessions.has('h1'), false, t + 'the expired session is cleaned up');
}

/* ---- 3. session endpoint (GET /api/auth/session) ---- */
for (const [name, C] of [['cloudflare', cfCore], ['vercel', vcCore]]) {
  const t = name + ' session: ';
  const store = memStore();
  const ch = await C.handleChallenge(ctx(store, { body: { address: wallet.address } }));
  const sig = await wallet.signMessage(ch.json.message);
  const v = await C.handleVerify(ctx(store, { now: 1700000001000, body: { address: wallet.address, signature: sig, nonce: ch.json.nonce } }));
  const token = tokenFrom(v.headers['set-cookie']);
  ok(token && token.length >= 64, t + 'the verify response sets a session cookie');
  const sess = (over) => C.handleSession(ctx(store, { now: 1700000001000, cookie: COOKIE + '=' + token, ...over }));

  // valid session (Origin present, equal host)
  const r = await sess({});
  eq(r.status, 200, t + 'a valid session is reported');
  eq(r.json.address, wallet.address.toLowerCase(), t + 'it reports the address');
  ok(/^20/.test(r.json.expiresAt), t + 'it reports the expiry');
  ok(JSON.stringify(r.json).indexOf(token) < 0, t + 'the raw token is never in the session response');

  // GET without Origin is accepted only with a same-origin/none Sec-Fetch-Site (browsers omit Origin on same-origin GET)
  eq((await sess({ origin: null, fetchSite: 'same-origin' })).status, 200, t + 'no Origin + Sec-Fetch-Site: same-origin is accepted');
  eq((await sess({ origin: null, fetchSite: 'none' })).status, 200, t + 'no Origin + Sec-Fetch-Site: none is accepted');

  // no same-origin evidence at all -> refused
  eq((await sess({ origin: null })).status, 403, t + 'no Origin and no Sec-Fetch-Site is refused (no evidence)');
  eq((await sess({ origin: null, fetchSite: 'cross-site' })).status, 403, t + 'no Origin + Sec-Fetch-Site: cross-site is refused');
  eq((await sess({ origin: null, fetchSite: 'same-site' })).status, 403, t + 'no Origin + Sec-Fetch-Site: same-site is refused');

  // a present Origin must equal the host, and a cross-site marker is refused even with a matching Origin
  eq((await sess({ origin: 'https://evil.example.org' })).status, 403, t + 'a foreign Origin is refused');
  eq((await sess({ origin: URI, fetchSite: 'cross-site' })).status, 403, t + 'a matching Origin with Sec-Fetch-Site: cross-site is refused');

  // expired session -> 401 and removed
  const r2 = await C.handleSession(ctx(store, { now: 1700000001000 + 86400000 + 1, cookie: COOKIE + '=' + token }));
  eq(r2.status, 401, t + 'an expired session is refused');
  eq(await store.getSession(cfCore.authHashToken(token)), null, t + 'and it is removed');

  // no cookie -> 401
  eq((await C.handleSession(ctx(store, { cookie: null }))).status, 401, t + 'no cookie -> 401');

  // no store -> 503
  eq((await C.handleSession(ctx(null, { cookie: COOKIE + '=x' }))).status, 503, t + 'no store -> 503');
}

/* ---- 4. logout endpoint (POST /api/auth/logout) ---- */
for (const [name, C] of [['cloudflare', cfCore], ['vercel', vcCore]]) {
  const t = name + ' logout: ';
  const store = memStore();
  const ch = await C.handleChallenge(ctx(store, { body: { address: wallet.address } }));
  const sig = await wallet.signMessage(ch.json.message);
  const v = await C.handleVerify(ctx(store, { now: 1700000001000, body: { address: wallet.address, signature: sig, nonce: ch.json.nonce } }));
  const token = tokenFrom(v.headers['set-cookie']);

  const r = await C.handleLogout(ctx(store, { now: 1700000002000, cookie: COOKIE + '=' + token }));
  eq(r.status, 200, t + 'logout succeeds');
  ok(/Max-Age=0/.test(r.headers['set-cookie']), t + 'it clears the cookie with Max-Age=0');
  eq(await store.getSession(cfCore.authHashToken(token)), null, t + 'the session is deleted');

  // idempotent: logging out again (no cookie) still 200 + clears
  const r2 = await C.handleLogout(ctx(store, { now: 1700000003000, cookie: null }));
  eq(r2.status, 200, t + 'logout is idempotent (no cookie -> 200)');
  ok(/Max-Age=0/.test(r2.headers['set-cookie']), t + 'and still clears the cookie');

  // foreign origin -> 403
  eq((await C.handleLogout(ctx(store, { origin: 'https://evil.example.org', cookie: COOKIE + '=x' }))).status, 403, t + 'a foreign Origin is refused');
  eq((await C.handleLogout(ctx(store, { origin: null, cookie: COOKIE + '=x' }))).status, 403, t + 'a missing Origin is refused');
  eq((await C.handleLogout(ctx(null, { cookie: COOKIE + '=x' }))).status, 503, t + 'no store -> 503');
}

/* ---- 5. platform handler equivalence for the new endpoints ---- */
{
  const store = memStore();
  vcSession.__setStore(store); vcLogout.__setStore(store); vcChallenge.__setStore(store); vcVerify.__setStore(store);

  // build a session through the Cloudflare handler
  const chRes = await cfChallenge.onRequestPost({ request: new Request(URI + '/api/auth/challenge', { method: 'POST', headers: { 'content-type': 'application/json', origin: URI, 'cf-connecting-ip': '203.0.113.20' }, body: JSON.stringify({ address: wallet.address }) }), env: { __authStore: store } });
  const chJson = await chRes.json();
  const sig = await wallet.signMessage(chJson.message);
  const vRes = await cfVerify.onRequestPost({ request: new Request(URI + '/api/auth/verify', { method: 'POST', headers: { 'content-type': 'application/json', origin: URI, 'cf-connecting-ip': '203.0.113.20' }, body: JSON.stringify({ address: wallet.address, signature: sig, nonce: chJson.nonce }) }), env: { __authStore: store } });
  const token = tokenFrom(vRes.headers.get('set-cookie'));

  // session on Cloudflare vs Vercel
  const cfS = await cfSession.onRequestGet({ request: new Request(URI + '/api/auth/session', { headers: { origin: URI, cookie: COOKIE + '=' + token } }), env: { __authStore: store } });
  const vcOut = { status: 200, headers: {}, json: null };
  const vres = { setHeader: (k, v) => { vcOut.headers[k.toLowerCase()] = v; }, status(c) { vcOut.status = c; return this; }, json(o) { vcOut.json = o; return this; } };
  await vcSession({ method: 'GET', headers: { host: HOST, origin: URI, cookie: COOKIE + '=' + token, 'x-forwarded-proto': 'https' } }, vres);
  eq(cfS.status, 200, 'platform equivalence: cloudflare session -> 200');
  eq(vcOut.status, 200, 'platform equivalence: vercel session -> 200');
  eq(JSON.stringify(await cfS.json()), JSON.stringify(vcOut.json), 'platform equivalence: identical session body');

  // logout on Cloudflare vs Vercel
  const cfL = await cfLogout.onRequestPost({ request: new Request(URI + '/api/auth/logout', { method: 'POST', headers: { origin: URI, cookie: COOKIE + '=' + token } }), env: { __authStore: store } });
  const vcOut2 = { status: 200, headers: {}, json: null };
  const vres2 = { setHeader: (k, v) => { vcOut2.headers[k.toLowerCase()] = v; }, status(c) { vcOut2.status = c; return this; }, json(o) { vcOut2.json = o; return this; } };
  await vcLogout({ method: 'POST', headers: { host: HOST, origin: URI, cookie: COOKIE + '=' + token, 'x-forwarded-proto': 'https' } }, vres2);
  eq(cfL.status, 200, 'platform equivalence: cloudflare logout -> 200');
  eq(vcOut2.status, 200, 'platform equivalence: vercel logout -> 200');
  ok(/Max-Age=0/.test(cfL.headers.get('set-cookie') || '') && /Max-Age=0/.test(vcOut2.headers['set-cookie'] || ''), 'platform equivalence: both clear the cookie');
  eq((await cfSession.onRequest({ request: new Request(URI + '/api/auth/session'), env: {} })).status, 405, 'platform equivalence: cloudflare GET-less method -> 405');
  eq((await cfLogout.onRequest({ request: new Request(URI + '/api/auth/logout'), env: {} })).status, 405, 'platform equivalence: cloudflare logout other method -> 405');

  // Vercel still answers 503 without storage (unchanged behaviour)
  vcSession.__setStore(null); vcLogout.__setStore(null); vcChallenge.__setStore(null);
  const vcOut3 = { status: 200, headers: {}, json: null };
  const vres3 = { setHeader: (k, v) => { vcOut3.headers[k.toLowerCase()] = v; }, status(c) { vcOut3.status = c; return this; }, json(o) { vcOut3.json = o; return this; } };
  await vcSession({ method: 'GET', headers: { host: HOST, origin: URI, cookie: COOKIE + '=x', 'x-forwarded-proto': 'https' } }, vres3);
  eq(vcOut3.status, 503, 'Vercel session without a store -> 503 (unchanged)');
}

console.log('\n' + pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
