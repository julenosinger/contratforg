# Phase 14 — Backend hardening & anti-regression

Status: complete. Hardens the new backend (wallet authentication, AI proxy) and builds an anti-regression
protocol around the whole test chain. Every change is additive and tested; no existing behaviour changes; no test is
removed or weakened; the generator output (golden) is identical.

> **Phase 14.1 (see `docs/phase14-1.md`) corrects two of the designs below after an external review:** the session
> GET now accepts a same-origin request without an `Origin` header (B3's `handleSession`), and the rate limit no
> longer lets a third party block a victim's login (B1: challenge is IP-only, verify counts only failed attempts, the
> pending cap is 20). Read 14.1 for the current behaviour.

## Initial HEAD

`a2d415c` (GenLayer networks landed).

## G. Anti-regression protocol

Built first so every later change is verified against a floor that can only rise.

### `tests/run-all.mjs` and `tests/baseline.json` (the ratchet)

- `tests/run-all.mjs` runs each step of `tests/package.json` `scripts.test` in order, prints the suite name, its
  `N passed` count and the elapsed time, and fails on the **first** error (non-zero exit). `npm run test:ratchet`
  is this file.
- `tests/baseline.json` stores the minimum check count per suite. The ratchet lets a count **rise**, never **fall**,
  unless the baseline is changed with a written justification in this document.
- The ratchet tracks the **total** check count (`passed + failed`), not `passed` alone. The total is the number of
  assertions a suite makes, which is independent of the host locale. A few UI suites assert en-US-formatted numbers
  (`"500,000"`) and, on a non-en-US host, those assertions flip from `passed` to `failed` without changing the total;
  tracking the total keeps the baseline stable everywhere while the exit code still catches the actual failure.
- `node run-all.mjs --update` rewrites `baseline.json` after a run; `--continue` collects counts past an error.

### Baseline counts (2026-12-04)

59 suites. `compile-generators` 342 · `golden` 72 · `maturity` 146 · `ai-proxy` 286 · `ai-catalog-pricing` 161 ·
`ai-agent-intent` 139 · `ai-agent-tools` 153 · `agent-exec` 42 · `auth-wallet` 56 · `multichain` 930 · `ui` 376 ·
`ai-chat-ui` 170 · `ai-workspace-ui` 183 · `ai-chat-startup` 67 · `deploy-mode-ui` 107 · `swap-builder-ui` 176 ·
`builder-core` 59 · `creation-tabs-audit` 305 · `treasury-builder-ui` 121 · `vault-builder-ui` 398 ·
`multisend-builder-ui` 348 · `crosschain-builder-ui` 628 · `simple-builder-ui` 1812 · `wizard-builder-ui` 310 ·
`deploy-overview-ui` 249 · `history-ui` 146 · `verify-ui` 128 · `share-ui` 106 · `header-home-ui` 215 ·
`theme-toggle-ui` 26 · `sidebar-ui` 73 · `mainnet-default-network` 40 · `analysis-tabs-audit` 136 ·
`overview-views-snapshot` 67 · `tests-tab-ui` 92 · `auditor-tab-ui` 93 · `gas-tab-ui` 170 · `playground-tab-ui` 150 ·
`analytics-tab-ui` 124 · `lab-tab-ui` 125 · `xss` 43 · `csp` 258 · `lab` 73 · `solc-loader` 7 · `vendor` 10 ·
`reproducible-bytecode` 70 · `compile-foundry-tests` 20 · `contract-resolution` 15 · `deploy-integrity` 27 ·
`deploy-concurrency` 18 · `deploy-batch` 23 · `deploy-final` 20 · `vault-decimals` 43 · `native-solc-oracle` 9 ·
`headers` 6 · `zip` 15. Three suites report no numeric count and are gated by exit code only: `innerhtml-lint`,
`playground`, `native-solc-bytecode`.

### `tests/mutation-check.py` runs in a throwaway copy

The guard mutation check no longer touches the working tree. It builds a temporary copy of the repository
(`shutil.copytree` of the tracked + untracked files, minus `.git`/`node_modules`/generated output) and shares
`tests/node_modules` via a symlink (or a Windows junction). Each mutation is restored from the in-memory original
text, and `git status --porcelain` is captured before and compared after: if it ever differs, the script fails with
`WORKING TREE CHANGED`. Verified: a real mutation (`proxy (Vercel): rate limit off`) is caught, and
`git status --porcelain` is identical before and after.

### Equivalence between the two platforms

Already enforced and kept green: `tests/auth-wallet.mjs` requires `api/auth/_auth.mjs` and
`functions/api/auth/_auth.mjs` to be byte-identical, and `tests/ai-proxy.mjs` requires the `SHARED CORE` block of
`api/ai.js` and `functions/api/ai.js` to be identical. Phase B and C extend this to the new session/logout core and
the daily-token cap.

## B. Wallet-authentication hardening

Additive; the success path and every existing response are byte-for-byte unchanged (the existing `auth-wallet` suite
still passes 56).

### B1. Rate limiting (challenge and verify)

- Fixed windows per **IP** and per **address**, configurable via `AUTH_RATE_LIMIT_PER_MINUTE` (default 10) and
  `AUTH_RATE_LIMIT_PER_HOUR` (default 60). A 429 carries `Retry-After`. The client IP is `cf-connecting-ip` on
  Cloudflare and `x-real-ip`/`x-forwarded-for` on Vercel — never the other platform's header, so it cannot be spoofed
  across them (the same rule as the AI proxy).
- The limit is enforced before any store write and before the nonce is consumed in `verify`, so a rate-limited verify
  does not burn the nonce.
- The rate store is always configured by the platform handlers: a shared Redis counter when
  `UPSTASH_REDIS_REST_URL`/`_TOKEN` (or `KV_REST_API_URL`/`_TOKEN`) is set, else per-instance memory. When the
  configured store **throws**, the core falls back to the memory store, so login never breaks on a rate-store outage
  (mirroring the AI proxy). When no rate store is injected (the original tests call the core directly), the limit is
  skipped — backward compatible.

### B2. Bounded maintenance (D1)

`d1Store.putChallenge` now runs, before the insert, three bounded statements (never a full table scan):

1. delete expired challenges — `DELETE … WHERE nonce IN (SELECT nonce … WHERE expires_at <= ?1 LIMIT ?2)`;
2. delete expired sessions — `DELETE … WHERE token_hash IN (SELECT token_hash … WHERE expires_at <= ?1 LIMIT ?2)`;
3. drop the oldest pending challenges for the address above `AUTH_MAX_PENDING_PER_ADDRESS` (5) —
   `DELETE … WHERE address = ?1 AND nonce NOT IN (SELECT nonce … ORDER BY issued_at DESC, nonce DESC LIMIT ?2)`.

The batch size is `AUTH_CLEANUP_BATCH` (100). The indexes that make these cheap are added by
`migrations/0002_auth_maintenance.sql` (all `IF NOT EXISTS`, no existing table changes):

```
wrangler d1 execute <DATABASE_NAME> --file migrations/0002_auth_maintenance.sql
```

`<DATABASE_NAME>` is your D1 binding's database id; the repository does not hardcode a name.

### B3. Session and logout endpoints (both platforms, shared core)

- `GET /api/auth/session` — returns `{ address, expiresAt }`, never the raw token; 401 (and deletes the row) when
  absent or expired; 403 on a missing/foreign Origin; 503 without a store; `Cache-Control: no-store`.
- `POST /api/auth/logout` — deletes the session by its token hash and sets a clearing cookie (`Max-Age=0`); idempotent
  (a missing cookie still answers 200 and clears); 403 on a missing/foreign Origin; `no-store`.
- New handlers: `api/auth/session.js`, `api/auth/logout.js` (Vercel) and `functions/api/auth/session.js`,
  `functions/api/auth/logout.js` (Cloudflare). The shared core in `_auth.mjs` stays byte-identical on both platforms.

### B4. Decisions

- **Vercel without storage keeps answering 503** (unchanged); the new endpoints do the same.
- **ERC-1271 is not implemented.** Recovering a contract-wallet (ERC-1271) signature requires an on-chain
  `isValidSignature` call (a new RPC dependency and a changed request surface). The core still accepts only v 27/28
  (EOA) signatures and rejects the rest. Recorded, not implemented.
- **`env.__authStore` (and the new `env.__rateStore`) test hooks are kept and evaluated safe**: they are read only
  from `env` server-side (never client-controllable) and are used solely for test injection. No refactor was made;
  the risk of regression outweighs any benefit.

### B5. Tests

`tests/auth-hardening.mjs` (65 checks, added to the chain): rate limit exceeded per IP and per address, `Retry-After`,
store-failure → memory fallback, a rate-limited verify not consuming the nonce, bounded cleanup (LIMIT) and the
per-address drop-oldest behaviour against a faithful D1 mock, session valid/expired/inexistent, logout idempotent +
`Max-Age=0`, the raw token never in any response body, missing/foreign Origin, and Cloudflare/Vercel handler
equivalence for the new endpoints. The existing `auth-wallet` suite (nonce replay, consumption race, byte-identity)
is untouched and still green (56). Four new guard mutations in `tests/mutation-check.py` (rate limit off, missing
Origin accepted, token leaked, cleanup LIMIT removed) are all caught.

## C. AI proxy hardening

### C1. Daily output-token cap

`api/ai.js` and `functions/api/ai.js` (shared core, byte-identical) now cap the **output** tokens per day, per IP and
globally, before any provider call, and add each response's `outputTokens` to the totals after a success. Overflow is a
controlled 429 (`Daily output token limit reached. Try again later.`) with a `Retry-After` until the next UTC day.
Defaults are generous and do not affect normal use: `AI_DAILY_MAX_OUTPUT_TOKENS_IP` (default 1,000,000) and
`AI_DAILY_MAX_OUTPUT_TOKENS_GLOBAL` (default 100,000,000). Success responses are unchanged. The counters share the rate
limit's store, so with the memory store the cap is per instance and best effort (documented); the store failure falls
back to memory exactly like the rate limit.

### C2. Environment variables read by the code (names only, no values)

| Variable | Read by | Required |
|---|---|---|
| `ANTHROPIC_API_KEY` | AI proxy | required when the provider is `anthropic` (the default) |
| `OPENAI_API_KEY` | AI proxy | required when the provider is `openai` |
| `DEEPSEEK_API_KEY` | AI proxy | required when the provider is `deepseek` |
| `AI_PROVIDER` | AI proxy | optional (default `anthropic`) |
| `AI_MODEL` | AI proxy | optional (default `claude-sonnet-4-6`) |
| `OPENAI_MODEL` | AI proxy | optional (default `gpt-4o-mini`) |
| `DEEPSEEK_MODEL` | AI proxy | optional (default `deepseek-flash`) |
| `AI_TIMEOUT_MS` | AI proxy | optional (default 45000) |
| `AI_RATE_LIMIT_PER_MINUTE` | AI proxy | optional (default 6) |
| `AI_RATE_LIMIT_PER_HOUR` | AI proxy | optional (default 40) |
| `AI_DAILY_MAX_OUTPUT_TOKENS_IP` | AI proxy | optional (default 1000000) |
| `AI_DAILY_MAX_OUTPUT_TOKENS_GLOBAL` | AI proxy | optional (default 100000000) |
| `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` | AI proxy + auth rate limit | optional (shared counter) |
| `KV_REST_API_URL`, `KV_REST_API_TOKEN` | AI proxy + auth rate limit | optional (Vercel KV alias) |
| `AUTH_RATE_LIMIT_PER_MINUTE` | auth challenge/verify | optional (default 10) |
| `AUTH_RATE_LIMIT_PER_HOUR` | auth challenge/verify | optional (default 60) |
| `AGENT_TOOL_EXECUTION_ENABLED` | shared core helper only | optional (default false; not read by any production handler) |
| `AGENT_WALLET_DEPLOY_ENABLED` | shared core helper only | optional (default false; not read by any production handler) |

Bindings (not env vars): `AI_RATE_LIMITER`, `AI_RATE_LIMIT_KV` (Cloudflare); `AUTH_DB` (Cloudflare D1, required for
durable auth storage).

**Secrets checklist** (nothing is in the repository): keep every `*_API_KEY` / `*_TOKEN` out of the repo (`.gitignore`
already excludes `.env*`); set a spend limit in each provider's dashboard (Anthropic, OpenAI, DeepSeek) as a backstop
to the token cap; rotate the keys on a schedule and on any suspected leak.

### C3. Lock tests (`tests/flags.mjs`)

`tests/flags.mjs` (16 checks, in the chain) asserts: billing stays in shadow mode (a quote carries no billing state,
provider cost is null, and neither production handler references the billing engine), and the agent FLAG is a trusted
`const FLAG = false` with no URL/storage/window override, the browser flag and workflow are disabled, and the
server-side `AGENT_TOOL_EXECUTION_ENABLED` / `AGENT_WALLET_DEPLOY_ENABLED` stay off. If the FLAG is flipped on,
`flags.mjs` requires `docs/phase14-enable.md` (the enable checklist described in
`docs/phase14-threat-model.md`) to exist — a deliberate, documented brake. A `mutation-check.py` guard (`flags: the
agent FLAG is turned on`) is caught.

## D. Threat model

Written as `docs/phase14-threat-model.md`: assets, trust boundaries, the six abuse cases (challenge flooding,
session theft/replay, prompt injection, cost exhaustion, key leakage, provider failure) with their controls and gaps,
the controls deliberately not implemented yet (ERC-1271, IP-bound sessions, shared daily store), and the enable
checklist for the agent and billing (verified/sourced rates, threat-model review, invariant tests, provider spend
limits, shared counter configuration).

## F. Hygiene

- `docs/README.md` indexes every document by theme and by phase.
- `tests/docs-links.mjs` (in the chain, 100 links) fails if any relative markdown link in `docs/` or the root
  README/CONTRIBUTING/SECURITY is broken; code fences and inline code are ignored.
- `docs/mainnet-gate.md` — the stale status header (dated 2026-11-04, claiming "the DAO stays experimental") is
  updated to 2026-12-04 and the current reviewed set, without touching any maturity level or rule.

## Fora do escopo / achados novos

- **E (first-visit notice) — skipped.** The item is gated on "all UI and header suites green". On this machine the
  header browser suite `header-layout-stability.mjs` still has its pre-existing failure (`mobile: large balance`,
  from the sidebar/theme commit `2f3676f`), so the gate is not met. The change is deliberately not entered; no UI or
  header code was touched in Phase 14. Re-enter only once that suite is green.

- **Pre-existing locale bug (not fixed).** `contractforge-deploy/app.js` has seven `toLocaleString()` calls without
  an explicit locale (`g_units`, `g_bytecode`, the estimate log line, and the Analytics tab cards for transactions,
  events, native/USDC balance and blocks), while ~15 other calls already pass `'en-US'`. On a non-en-US host (e.g.
  `pt-BR`, which formats `500000` as `500.000`) the suites `analysis-tabs-audit` (5), `gas-tab-ui` (2) and
  `analytics-tab-ui` (1) fail; they pass on CI (`C.UTF-8`). This is out of scope for Phase 14 and is documented, not
  fixed: making the seven calls locale-explicit would change existing behaviour. The ratchet tracks totals so it is
  unaffected either way.

- **Three stale mutation-check patterns (pre-existing, not from Phase 14).** `mutation-check.py` still carries three
  guards whose `old` strings no longer match the code (the `payload.system` and `msgs.map(...)` patterns were
  refactored in earlier phases), so they report `SKIP (pattern count 0)`: `proxy (Vercel/Cloudflare): client system
  prompt honoured` and `chat: the client system prompt is honoured`. The behaviour they guard is still covered by
  `tests/ai-proxy.mjs`; only the mutation patterns are stale. Left for a follow-up that re-anchors them.
