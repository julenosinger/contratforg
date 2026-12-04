# Phase 14 — Backend hardening & anti-regression

Status: in progress. Hardens the new backend (wallet authentication, AI proxy) and builds an anti-regression
protocol around the whole test chain. Every change is additive and tested; no existing behaviour changes; no test is
removed or weakened; the generator output (golden) is identical.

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

## Fora do escopo / achados novos

- **Pre-existing locale bug (not fixed).** `contractforge-deploy/app.js` has seven `toLocaleString()` calls without
  an explicit locale (`g_units`, `g_bytecode`, the estimate log line, and the Analytics tab cards for transactions,
  events, native/USDC balance and blocks), while ~15 other calls already pass `'en-US'`. On a non-en-US host (e.g.
  `pt-BR`, which formats `500000` as `500.000`) the suites `analysis-tabs-audit` (5), `gas-tab-ui` (2) and
  `analytics-tab-ui` (1) fail; they pass on CI (`C.UTF-8`). This is out of scope for Phase 14 and is documented, not
  fixed: making the seven calls locale-explicit would change existing behaviour. The ratchet tracks totals so it is
  unaffected either way.
