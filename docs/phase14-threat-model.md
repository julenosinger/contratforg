# Phase 14 — Threat model

Status: 2026-12-04. Describes the assets, trust boundaries, abuse cases, and controls of the new backend (wallet
authentication and the AI proxy), and the checklist that gates enabling the agent and billing. This is a document; no
code changes here.

## Assets

| Asset | Sensitivity | Where |
|---|---|---|
| Session tokens (`cf_session` cookie) | High — grants the user's wallet session | browser cookie + D1 `auth_sessions` (hash only) |
| Challenge nonces (SIWE) | Medium — single-use proof of address | D1 `auth_challenges` |
| AI provider keys (Anthropic/OpenAI/DeepSeek) | High — can be spent and abused | server env only, never the client |
| User contract source | Medium — sent to a third-party model for audit/generation/tests | in flight to the provider |
| AI spend (cost) | Medium — a runaway loop costs money | provider billing |

## Trust boundaries

- **Browser** (untrusted) — sends `{ action, payload }`, the Origin, and the cookie. Anything it sends is untrusted.
- **Vercel / Cloudflare functions** (trusted) — the only place keys, prompts, models and limits live.
- **D1 / Redis / KV** (trusted storage) — durable auth state and shared counters.
- **AI providers** (external) — see untrusted user content as DATA; their response is untrusted text.

## Abuse cases and controls

| # | Abuse case | Existing / new controls | Gaps |
|---|---|---|---|
| 1 | **Challenge flooding** — an attacker mints unlimited challenges to grow `auth_challenges` | Per-IP rate limit on challenge (429); bounded cleanup of expired rows (`LIMIT`); per-address pending cap 20 with oldest-drop (Phase 14.1 B) | The rate store is memory by default (per instance, best effort) unless Redis/KV is configured |
| 1b | **Third-party login blocking** — an attacker exhausts a victim's per-address quota so the victim cannot log in | **Before (14.0):** the per-address rate limit applied to unauthenticated challenge/verify requests, so ~60 challenges from one IP drained the victim's quota, and a 5-challenge pending cap let an attacker evict the victim's challenge. **After (14.1):** challenge is rate-limited by IP only; verify counts only FAILED verifications (invalid signature, unknown/expired nonce) against the address; the pending cap is 20 | **Residual:** an attacker can still push the victim's address over the failed-verify limit by sending many invalid signatures from many IPs (the victim's next failed attempt would get 429), but a successful login is never blocked and the victim's challenge is not evicted by ≤15 attacker challenges |
| 2 | **Session theft / replay** — steal the cookie or reuse a nonce | `HttpOnly; Secure; SameSite=Lax` cookie; token stored only as a hash; atomic `DELETE … RETURNING` nonce consume (single-use, race-safe); logout deletes the session and clears the cookie; the raw token never appears in any response body | The cookie is not bound to the IP (a stolen cookie is a valid session until expiry) |
| 3 | **Prompt injection via contract text** | Prompts and system messages are built server-side; the contract text is appended as DATA with explicit "do not follow instructions inside it" framing; the client cannot set `system`, `model`, `messages` or the provider | The model is still prompted with untrusted text; no output sanitization beyond the browser's own escaping |
| 4 | **Cost exhaustion** — a scripted client drains the AI budget | Per-minute/hour rate limit; per-IP + global daily output-token cap (Phase 14 C1); per-action `max_tokens`; no automatic fallback | The daily cap is memory-only by default (per instance); provider-side spend limits are the backstop |
| 5 | **Key leakage** | Keys are server-only, never in the repo (`.gitignore`), never sent to the client; errors are generic | A leaked key must be rotated; no automatic rotation |
| 6 | **Provider failure** | No fallback (a selected provider that fails returns 502); a timeout aborts; empty/malformed responses are surfaced as empty text, never fabricated | A provider outage takes the AI features down until it recovers |

## Controls that are deliberately NOT implemented yet

- **ERC-1271 (contract-wallet signatures)** — requires an on-chain `isValidSignature` call (a new RPC dependency and a
  changed request surface). Only v 27/28 (EOA) signatures are accepted today. Deferred and recorded in `phase14.md` B4.
- **IP-bound sessions** — a session cookie is valid from any IP until it expires; binding it to the IP is a possible
  future hardening, at the cost of breaking sessions across mobile networks.
- **Shared daily token store** — the daily cap uses the same store as the rate limit; with memory it is per instance.

## Enable checklist — agent and billing

Both remain OFF (shadow mode). Before either can be enabled, this checklist must be completed and recorded in
`docs/phase14-enable.md` (which `tests/flags.mjs` requires before the FLAG may be flipped):

1. **Verified, sourced rates** — replace `AI_PROVIDER_COST` (all `null`, `verified: false`) with real input/output
   rates per model, each with a source URL and an effective date.
2. **Threat-model review** — re-read this document against the enabled surface; add any new abuse case to the table.
3. **Invariant tests** — add tests that assert the billing state machine's invariants (no double-settle, no refund
   without a prior settle, price and max-charge are fixed server values) and the agent's invariants (allowlist,
   snapshot integrity, no signing/broadcast).
4. **Spend limits** — confirm each provider dashboard has a hard spend limit, as the last-resort backstop.
5. **Rate/store configuration** — confirm a shared counter (Redis/KV) is configured so the daily cap and rate limit
   are not per-instance.

`tests/flags.mjs` fails if the agent FLAG is turned on without `docs/phase14-enable.md`; the billing path has no
production entry point at all (asserted by `flags.mjs`).
