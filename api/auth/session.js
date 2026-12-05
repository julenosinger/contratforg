// Vercel serverless function: GET /api/auth/session. Thin wrapper over the shared core (_auth.mjs). Reports the current
// session's address and expiry; the raw token is never returned. 503 when no store is wired (tests inject a store).
let __store = null;

module.exports = async function handler(req, res) {
  const { handleSession } = await import('./_auth.mjs');
  const proto = String(req.headers['x-forwarded-proto'] || 'https').split(',')[0].trim();
  const host = String(req.headers['x-forwarded-host'] || req.headers.host || '').split(',')[0].trim();
  const uri = proto + '://' + host;
  const r = await handleSession({
    host, uri, origin: req.headers.origin || null, fetchSite: req.headers['sec-fetch-site'] || null,
    now: Date.now(), store: __store, cookie: req.headers.cookie || null,
  });
  res.setHeader('Cache-Control', 'no-store');
  for (const [k, v] of Object.entries(r.headers || {})) res.setHeader(k, v);
  return res.status(r.status).json(r.json);
};

module.exports.__setStore = (s) => { __store = s; };
