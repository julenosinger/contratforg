// Cloudflare Pages Function: GET /api/auth/session. Thin wrapper over the shared core (_auth.mjs). Reports the current
// session's address and expiry; the raw token is never returned. 503 when no store is wired (tests inject a store).
import { handleSession, d1Store } from './_auth.mjs';

const json = (o, status = 200, extra = {}) => new Response(JSON.stringify(o), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store', ...extra } });

function resolveStore(env) {
  if (env && env.__authStore) return env.__authStore;      // test injection
  if (env && env.AUTH_DB) return d1Store(env.AUTH_DB);     // production D1
  return null;                                             // not configured -> 503
}

export async function onRequestGet({ request, env }) {
  const url = new URL(request.url);
  const r = await handleSession({
    host: url.host, uri: url.origin, origin: request.headers.get('origin'), fetchSite: request.headers.get('sec-fetch-site'),
    now: Date.now(), store: resolveStore(env), cookie: request.headers.get('cookie'),
  });
  return json(r.json, r.status, r.headers);
}

export async function onRequest() { return json({ error: 'Method not allowed' }, 405); }
