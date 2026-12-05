// Shared wallet-authentication core (Phase 12.3). Byte-identical on Cloudflare (functions/api/auth/_auth.mjs) and Vercel
// (api/auth/_auth.mjs); a test keeps them equal. Pure logic plus the SIWE (EIP-4361 subset) message, EIP-191 signature
// recovery (secp256k1 + keccak256 via the vendored @noble libraries), and the D1 store adapter. The platform handlers
// inject { host, uri, now, store, body } and convert the returned result into a Response.
import { secp256k1 } from '../../vendor/noble/secp256k1.mjs';
import { keccak_256 } from '../../vendor/noble/sha3.mjs';

// ===== AUTH CORE BEGIN =====
const AUTH_ADDR_RE = /^0x[0-9a-fA-F]{40}$/;
const AUTH_SIG_RE = /^0x[0-9a-fA-F]{130}$/;          // r (32B) + s (32B) + v (1B)
const AUTH_CHALLENGE_TTL_MS = 300000;                 // 5 minutes
const AUTH_SESSION_TTL_MS = 86400000;                 // 24 hours
const AUTH_COOKIE_NAME = 'cf_session';
const AUTH_RATE_DEFAULT_MINUTE = 10;                  // challenge/verify per IP and per address (safe default)
const AUTH_RATE_DEFAULT_HOUR = 60;
const AUTH_CLEANUP_BATCH = 100;                       // max expired rows touched per challenge (bounded cleanup)
const AUTH_MAX_PENDING_PER_ADDRESS = 20;              // pending challenges kept per address (oldest dropped; raised from 5)

const AUTH_ENC = new TextEncoder();
function authHexToBytes(hex) { return Uint8Array.from(hex.match(/.{2}/g).map((x) => parseInt(x, 16))); }
function authBytesToHex(b) { let s = ''; for (let i = 0; i < b.length; i++) s += b[i].toString(16).padStart(2, '0'); return s; }

function authValidAddress(a) { return typeof a === 'string' && AUTH_ADDR_RE.test(a); }
function authValidSignature(s) { return typeof s === 'string' && AUTH_SIG_RE.test(s); }

/* SIWE-compatible message (EIP-4361 subset). Domain, URI, nonce and timestamps are server-controlled. */
function authBuildMessage(address, domain, uri, chainId, nonce, issuedAtMs, expiresAtMs) {
  return domain + ' wants you to sign in with your Ethereum account:\n' + address + '\n\n'
    + 'Sign in to ContractForge.\n\n'
    + 'URI: ' + uri + '\n'
    + 'Version: 1\n'
    + 'Chain ID: ' + chainId + '\n'
    + 'Nonce: ' + nonce + '\n'
    + 'Issued At: ' + new Date(issuedAtMs).toISOString() + '\n'
    + 'Expiration Time: ' + new Date(expiresAtMs).toISOString();
}

/* The request Origin host must equal the deployment host. Never trust a domain the client sends. */
function authOriginOk(origin, host) {
  if (!origin || !host) return false;
  try { return new URL(origin).host === host; } catch (_) { return false; }
}

/* Same-origin gate for the session GET. Browsers do not send an Origin on a same-origin GET, so a missing Origin is
   accepted only with a same-origin/none Sec-Fetch-Site; cross-site and same-site are always refused, as is a request
   with no same-origin evidence at all. POST endpoints stay strict (Origin required, authOriginOk). */
function authSessionOriginOk(origin, host, fetchSite) {
  if (fetchSite === 'cross-site' || fetchSite === 'same-site') return false;
  if (origin) return authOriginOk(origin, host);
  return fetchSite === 'same-origin' || fetchSite === 'none';
}

function authRandomHex(n, getRandomValues) {
  const b = new Uint8Array(n);
  getRandomValues(b);
  return authBytesToHex(b);
}

/* HttpOnly, Secure, SameSite=Lax session cookie. */
function authSessionCookie(name, token, expiresAtMs) {
  return name + '=' + token + '; HttpOnly; Secure; SameSite=Lax; Path=/; Expires=' + new Date(expiresAtMs).toUTCString();
}

/* Clear a session cookie (logout). Max-Age=0 removes it immediately. */
function authClearCookie(name) {
  return name + '=; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=0';
}

/* Parse the value of `name` out of a Cookie header (or null when absent). */
function authCookieToken(cookieHeader, name) {
  if (typeof cookieHeader !== 'string') return null;
  for (const part of cookieHeader.split(';')) {
    const eq = part.indexOf('=');
    if (eq < 0) continue;
    if (part.slice(0, eq).trim() === name) return part.slice(eq + 1).trim() || null;
  }
  return null;
}

function authExpired(expiresAtMs, nowMs) { return !Number.isFinite(expiresAtMs) || nowMs >= expiresAtMs; }

/* EIP-191 personal_sign hash: keccak256("\x19Ethereum Signed Message:\n" + len + message). */
function authMessageHash(message) {
  return keccak_256(AUTH_ENC.encode('\x19Ethereum Signed Message:\n' + message.length + message));
}

/* Recover the signer address (lowercase 0x) from a 65-byte EIP-191 signature, or null. Only v 27/28 (EOA) is accepted;
   contract-wallet (ERC-1271) signatures are not recoverable this way and are rejected. */
function authRecoverAddress(message, signatureHex) {
  try {
    const sig = signatureHex.slice(2);
    const rec = parseInt(sig.slice(128, 130), 16) - 27;
    if (rec !== 0 && rec !== 1) return null;
    const pub = secp256k1.Signature.fromCompact(authHexToBytes(sig.slice(0, 128))).addRecoveryBit(rec)
      .recoverPublicKey(authMessageHash(message)).toRawBytes(false);
    return '0x' + authBytesToHex(keccak_256(pub.slice(1)).slice(-20));
  } catch (_) { return null; }
}

/* Hash a session token for durable storage (the raw token is never stored). */
function authHashToken(token) { return authBytesToHex(keccak_256(AUTH_ENC.encode(token))); }

function authResult(status, json, headers) { return { status, json, headers: headers || {} }; }

/* ---- Rate limiting (Phase 14): fixed windows per IP and per address, mirroring the AI proxy's limiter. ---- */
function authRateLimits(read) {
  const num = (v, d) => { const n = parseInt(v, 10); return n > 0 ? n : d; };
  const rd = read || (() => undefined);
  return [
    { seconds: 60, max: num(rd('AUTH_RATE_LIMIT_PER_MINUTE'), AUTH_RATE_DEFAULT_MINUTE) },
    { seconds: 3600, max: num(rd('AUTH_RATE_LIMIT_PER_HOUR'), AUTH_RATE_DEFAULT_HOUR) }
  ];
}

/* Best effort only: each serverless instance keeps its own counters (see docs/mainnet-gate.md). */
const AUTH_RATE_MEMORY = new Map();
function authRateMemoryStore(now) {
  return { async incr(key, ttl) {
    const t = now ? now() : Date.now();
    if (AUTH_RATE_MEMORY.size > 5000) { AUTH_RATE_MEMORY.forEach((v, k) => { if (v.exp < t) AUTH_RATE_MEMORY.delete(k); }); if (AUTH_RATE_MEMORY.size > 5000) AUTH_RATE_MEMORY.clear(); }
    const e = AUTH_RATE_MEMORY.get(key);
    if (e && e.exp >= t) { e.count += 1; return e.count; }
    AUTH_RATE_MEMORY.set(key, { count: 1, exp: t + ttl * 1000 });
    return 1;
  } };
}

/* Upstash Redis over its REST API (also what Vercel KV uses). Needs a URL and a token. */
function authRateRedisStore(url, token, fetchFn) {
  return { async incr(key, ttl) {
    const r = await fetchFn(url.replace(/\/$/, '') + '/pipeline', {
      method: 'POST', headers: { authorization: 'Bearer ' + token, 'content-type': 'application/json' },
      body: JSON.stringify([['INCR', key], ['EXPIRE', key, ttl]])
    });
    const j = await r.json();
    const n = Number(j && j[0] && j[0].result);
    if (!Number.isFinite(n)) throw new Error('rate limit store error');
    return n;
  } };
}

/* Resolve the rate-limit store from configuration: an injected store, a shared Redis counter, or per-instance memory. */
function authResolveRateStore(read, fetchFn) {
  const url = (read && (read('UPSTASH_REDIS_REST_URL') || read('KV_REST_API_URL'))) || '';
  const token = (read && (read('UPSTASH_REDIS_REST_TOKEN') || read('KV_REST_API_TOKEN'))) || '';
  return url && token ? authRateRedisStore(url, token, fetchFn || fetch) : authRateMemoryStore();
}

async function authRateCheck(rateStore, key, limits, nowMs) {
  for (const w of limits) {
    const bucket = Math.floor(nowMs / 1000 / w.seconds);
    const count = await rateStore.incr('auth:rl:' + w.seconds + ':' + bucket + ':' + key, w.seconds + 5);
    if (count > w.max) return { ok: false, retryAfter: w.seconds - (Math.floor(nowMs / 1000) % w.seconds) };
  }
  return { ok: true };
}

/* IP-only limit (challenge): a third party hammering the victim's address must not exhaust a per-address quota, so
   the challenge is limited by IP alone. Falls back to memory when the configured store fails. */
async function authRateLimitIp(ctx) {
  if (!ctx.rateStore) return { ok: true };
  const limits = authRateLimits(ctx.read);
  const ip = ctx.ip || 'unknown';
  try {
    return await authRateCheck(ctx.rateStore, 'ip:' + ip, limits, ctx.now);
  } catch (_) {
    return await authRateCheck(authRateMemoryStore(), 'ip:' + ip, limits, ctx.now);
  }
}

/* Address limit for verify: only FAILED verifications count, so a victim's successful login never consumes quota. */
async function authRateLimitAddr(ctx, address) {
  if (!ctx.rateStore) return { ok: true };
  const limits = authRateLimits(ctx.read);
  const subject = String(address || '').toLowerCase();
  try {
    return await authRateCheck(ctx.rateStore, 'addr:' + subject, limits, ctx.now);
  } catch (_) {
    return await authRateCheck(authRateMemoryStore(), 'addr:' + subject, limits, ctx.now);
  }
}

/* A failed verification counts against the address limit; over the limit it becomes a controlled 429. */
async function authVerifyFailure(ctx, address, error) {
  const rl = await authRateLimitAddr(ctx, address);
  if (!rl.ok) return authResult(429, { error: 'Too many failed attempts. Try again later.' }, { 'retry-after': String(rl.retryAfter) });
  return authResult(401, { error });
}


/* D1 adapter. `db` is a D1 binding (prepare/bind/run/first). `consumeChallenge` is a single atomic statement so a nonce
   can be consumed exactly once (replay- and race-safe). `putChallenge` performs bounded maintenance first: it deletes
   expired challenges and sessions in batches of at most AUTH_CLEANUP_BATCH rows, and drops the oldest pending
   challenges for the address above AUTH_MAX_PENDING_PER_ADDRESS — never a full table scan. */
function d1Store(db) {
  const delExpiredChallenges = (nowMs) => db.prepare(
    'DELETE FROM auth_challenges WHERE nonce IN (SELECT nonce FROM auth_challenges WHERE expires_at <= ?1 LIMIT ?2)'
  ).bind(nowMs, AUTH_CLEANUP_BATCH).run().then(() => {});
  const delExpiredSessions = (nowMs) => db.prepare(
    'DELETE FROM auth_sessions WHERE token_hash IN (SELECT token_hash FROM auth_sessions WHERE expires_at <= ?1 LIMIT ?2)'
  ).bind(nowMs, AUTH_CLEANUP_BATCH).run().then(() => {});
  const delOldestChallenges = (address) => db.prepare(
    'DELETE FROM auth_challenges WHERE address = ?1 AND nonce NOT IN (SELECT nonce FROM auth_challenges WHERE address = ?1 ORDER BY issued_at DESC, nonce DESC LIMIT ?2)'
  ).bind(address, AUTH_MAX_PENDING_PER_ADDRESS - 1).run().then(() => {});
  return {
    putChallenge: async (c) => {
      await delExpiredChallenges(c.issuedAtMs);   // "now" is the issue time, not the expiry
      await delExpiredSessions(c.issuedAtMs);
      await delOldestChallenges(c.address);
      await db.prepare(
        'INSERT INTO auth_challenges (nonce, address, domain, uri, chain_id, issued_at, expires_at) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7)'
      ).bind(c.nonce, c.address, c.domain, c.uri, c.chainId, c.issuedAtMs, c.expiresAtMs).run().then(() => {});
    },
    consumeChallenge: (nonce, nowMs) => db.prepare(
      'DELETE FROM auth_challenges WHERE nonce = ?1 AND expires_at > ?2 RETURNING nonce, address, domain, uri, chain_id AS chainId, issued_at AS issuedAtMs, expires_at AS expiresAtMs'
    ).bind(nonce, nowMs).first(),
    putSession: (h, s) => db.prepare(
      'INSERT INTO auth_sessions (token_hash, address, created_at, expires_at) VALUES (?1, ?2, ?3, ?4)'
    ).bind(h, s.address, s.createdAtMs, s.expiresAtMs).run().then(() => {}),
    getSession: (h) => db.prepare(
      'SELECT address, created_at AS createdAtMs, expires_at AS expiresAtMs FROM auth_sessions WHERE token_hash = ?1'
    ).bind(h).first(),
    deleteSession: (h) => db.prepare('DELETE FROM auth_sessions WHERE token_hash = ?1').bind(h).run().then(() => {}),
    deleteExpiredChallenges: delExpiredChallenges,
    deleteExpiredSessions: delExpiredSessions,
    deleteOldestChallenges: delOldestChallenges,
  };
}

/* POST /api/auth/challenge — issue a single-use, server-bound SIWE challenge. ctx: { host, uri, now, store, body }. */
async function handleChallenge(ctx) {
  if (!authOriginOk(ctx.origin, ctx.host)) return authResult(403, { error: 'Forbidden' });
  if (!ctx.store) return authResult(503, { error: 'Authentication storage is not configured on this deployment.' });
  const body = ctx.body || {};
  const address = body.address;
  if (!authValidAddress(address)) return authResult(400, { error: 'Invalid address' });
  const chainId = (Number.isInteger(body.chainId) && body.chainId > 0) ? body.chainId : 1;

  const rl = await authRateLimitIp(ctx);
  if (!rl.ok) return authResult(429, { error: 'Too many requests. Try again later.' }, { 'retry-after': String(rl.retryAfter) });

  const now = ctx.now;
  const nonce = authRandomHex(32, (b) => ctx.getRandomValues(b));
  const issuedAtMs = now;
  const expiresAtMs = now + AUTH_CHALLENGE_TTL_MS;
  const message = authBuildMessage(address, ctx.host, ctx.uri, chainId, nonce, issuedAtMs, expiresAtMs);

  await ctx.store.putChallenge({ nonce, address, domain: ctx.host, uri: ctx.uri, chainId, issuedAtMs, expiresAtMs });
  return authResult(200, { nonce, message, issuedAt: new Date(issuedAtMs).toISOString(), expiration: new Date(expiresAtMs).toISOString() });
}

/* POST /api/auth/verify — verify the signature, atomically consume the nonce, and issue a session. */
async function handleVerify(ctx) {
  if (!authOriginOk(ctx.origin, ctx.host)) return authResult(403, { error: 'Forbidden' });
  if (!ctx.store) return authResult(503, { error: 'Authentication storage is not configured on this deployment.' });
  const body = ctx.body || {};
  const address = body.address, signature = body.signature, nonce = body.nonce;
  if (!authValidAddress(address)) return authResult(400, { error: 'Invalid address' });
  if (!authValidSignature(signature)) return authResult(400, { error: 'Invalid signature' });
  if (typeof nonce !== 'string' || nonce.length < 16 || nonce.length > 128) return authResult(400, { error: 'Invalid nonce' });

  const rl = await authRateLimitIp(ctx);
  if (!rl.ok) return authResult(429, { error: 'Too many requests. Try again later.' }, { 'retry-after': String(rl.retryAfter) });

  const challenge = await ctx.store.consumeChallenge(nonce, ctx.now);   // atomic single-use consume
  if (!challenge) return authVerifyFailure(ctx, address, 'Unknown, expired or already used challenge.');
  if (challenge.address.toLowerCase() !== address.toLowerCase()) return authVerifyFailure(ctx, address, 'Address mismatch.');

  const message = authBuildMessage(challenge.address, challenge.domain, challenge.uri, challenge.chainId, challenge.nonce, challenge.issuedAtMs, challenge.expiresAtMs);
  const recovered = authRecoverAddress(message, signature);
  if (!recovered || recovered.toLowerCase() !== address.toLowerCase()) return authVerifyFailure(ctx, address, 'Invalid signature.');

  const token = authRandomHex(32, (b) => ctx.getRandomValues(b));
  const tokenHash = authHashToken(token);
  const createdAtMs = ctx.now;
  const expiresAtMs = ctx.now + AUTH_SESSION_TTL_MS;
  await ctx.store.putSession(tokenHash, { address: address.toLowerCase(), createdAtMs, expiresAtMs });

  return authResult(200, { expiresAt: new Date(expiresAtMs).toISOString() }, { 'set-cookie': authSessionCookie(AUTH_COOKIE_NAME, token, expiresAtMs) });
}

/* GET /api/auth/session — report the current session's address and expiry; the raw token is never returned. An expired
   session is removed and answered 401. ctx: { host, origin, fetchSite, now, store, cookie }. */
async function handleSession(ctx) {
  if (!authSessionOriginOk(ctx.origin, ctx.host, ctx.fetchSite)) return authResult(403, { error: 'Forbidden' });
  if (!ctx.store) return authResult(503, { error: 'Authentication storage is not configured on this deployment.' });
  const token = authCookieToken(ctx.cookie, AUTH_COOKIE_NAME);
  if (!token) return authResult(401, { error: 'Not authenticated' });
  const hash = authHashToken(token);
  const session = await ctx.store.getSession(hash);
  if (!session) return authResult(401, { error: 'Not authenticated' });
  if (authExpired(session.expiresAtMs, ctx.now)) {
    await ctx.store.deleteSession(hash);
    return authResult(401, { error: 'Not authenticated' });
  }
  return authResult(200, { address: session.address, expiresAt: new Date(session.expiresAtMs).toISOString() });
}

/* POST /api/auth/logout — delete the session by its token hash and clear the cookie. Idempotent: an absent or unknown
   session still clears the cookie and answers 200. Requires Origin == host. */
async function handleLogout(ctx) {
  if (!authOriginOk(ctx.origin, ctx.host)) return authResult(403, { error: 'Forbidden' });
  if (!ctx.store) return authResult(503, { error: 'Authentication storage is not configured on this deployment.' });
  const token = authCookieToken(ctx.cookie, AUTH_COOKIE_NAME);
  if (token) await ctx.store.deleteSession(authHashToken(token));
  return authResult(200, { ok: true }, { 'set-cookie': authClearCookie(AUTH_COOKIE_NAME) });
}
// ===== AUTH CORE END =====

export {
  AUTH_ADDR_RE, AUTH_SIG_RE, AUTH_CHALLENGE_TTL_MS, AUTH_SESSION_TTL_MS, AUTH_COOKIE_NAME,
  AUTH_RATE_DEFAULT_MINUTE, AUTH_RATE_DEFAULT_HOUR, AUTH_CLEANUP_BATCH, AUTH_MAX_PENDING_PER_ADDRESS,
  authValidAddress, authValidSignature, authBuildMessage, authOriginOk, authSessionOriginOk, authRandomHex, authSessionCookie, authClearCookie, authCookieToken, authExpired,
  authMessageHash, authRecoverAddress, authHashToken, authResult, d1Store, handleChallenge, handleVerify, handleSession, handleLogout,
  authRateLimits, authRateMemoryStore, authRateRedisStore, authResolveRateStore, authRateCheck, authRateLimitIp, authRateLimitAddr, authVerifyFailure,
};
