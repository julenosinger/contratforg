// Vercel serverless function: POST /api/auth/challenge. Thin wrapper over the shared core (_auth.mjs). Durable storage
// must be wired here for production (the shared core returns 503 until a store is set); tests inject a store. The rate
// limiter is always configured (shared Redis when set, else per-instance memory) and falls back to memory on failure.
let __store = null;
let __rateStore = null;

function clientIp(req) {
  const h = req.headers;
  return String(h['x-real-ip'] || String(h['x-forwarded-for'] || '').split(',')[0] || 'unknown').trim() || 'unknown';
}

module.exports = async function handler(req, res) {
  const { handleChallenge, authResolveRateStore } = await import('./_auth.mjs');
  const proto = String(req.headers['x-forwarded-proto'] || 'https').split(',')[0].trim();
  const host = String(req.headers['x-forwarded-host'] || req.headers.host || '').split(',')[0].trim();
  const uri = proto + '://' + host;
  let body = req.body;
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch (_) { body = null; } }
  const rateStore = __rateStore || authResolveRateStore((k) => process.env[k]);
  const r = await handleChallenge({
    host, uri, origin: req.headers.origin || null,
    now: Date.now(), getRandomValues: (b) => crypto.getRandomValues(b), store: __store, body,
    ip: clientIp(req), rateStore, read: (k) => process.env[k],
  });
  res.setHeader('Cache-Control', 'no-store');
  for (const [k, v] of Object.entries(r.headers || {})) res.setHeader(k, v);
  return res.status(r.status).json(r.json);
};

module.exports.__setStore = (s) => { __store = s; };
module.exports.__setRateStore = (s) => { __rateStore = s; };
