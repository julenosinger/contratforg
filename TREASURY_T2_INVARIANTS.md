# T2 accounting invariants

All quantities are unsigned integer base units of one asset. Never sum denominations. Arc USDC uses only 6-decimal ERC-20 custody. For native wei n, units = floor(n / 10^12) and dust = n mod 10^12. The native and token representations share backing. Gas paid by a transaction sender is separate.

## Balance equations

Let H be getVaultBalance, C be accounted, L be locked gross, P be pending gross, R be retained Turbo fees, V be available earned revenue, M be minimum reserve, E be credited but unfinalized escrow, and X be quarantined excess.

- C equals recorded deposits plus funded commercial fee receipts plus all actual reimbursements, including excess, less principal withdrawals including rebalances, net payments, refunds and withdrawn revenue. Forced or direct transfers change H without automatically increasing C.
- Free is zero if H is below C. Otherwise free = max(0, C − L − R − V − M − E − X). Rebalancing substitutes target for M. A deficit blocks outgoing transfers. Investigate a deficit before accepting new operations.
- L + P cannot exceed the exposure limit. P is bounded by the pending limit. Locks are unique per Created order. Fulfillment moves gross from L to P, pays net once and retains the fee. P is never subtracted from custody a second time.
- Outstanding monetary receivables = P − E. A fully funded but stopped settlement still occupies exposure. Individual received credit ≤ gross. Finalization requires equality. Excess stays in X. Reconciled unrestricted capital before reserve and locks is C − R − V − E − X when solvent.
- V = lifetime earned − withdrawnRevenue − refundedRevenue. Turbo goes from retained to earned exactly once on finalization. A commercial receipt satisfies refunded + withdrawn ≤ received ≤ due. Unpaid due is excluded from custody. Fees round down using gross × bps / 10000.
- Daily buckets use floor(block.timestamp / 86400). Gross counts toward fulfillment and net toward total outflow. Limits are checked atomically. Existing accrued daily usage survives policy changes. Outstanding count includes Created and Fulfilled, including unlocked Created and funded holds.

getAssetData returns cumulative principal deposits, free, locked, pending gross and cumulative earned fees. Use books, accounted, escrowed, surplus, receipt and progress for the other dimensions. Earned includes fees later disbursed. The deposit and withdrawal limits are per transaction, with a separate daily aggregate outflow cap.

## Policy invariants

Governance schedules keccak256 of exact method calldata. Execution keys include policy version and owner. The delay is 3600–2592000 seconds, followed by a seven-day execution window. Applying a delayed action advances the version, invalidating competing schedules. Risk snapshots contain the ABI-encoded Policy and both transaction limits. The ordered updateRisk vector is minimum, target, emergency, exposure, max pending, max single payment, daily payment cap, deposit limit, withdrawal limit and daily outflow. Values fit uint128. The immutable single-operation ceiling applies even after updates. Emergency ≤ minimum ≤ target. With outstanding orders the floor stays fixed and commitment-related payment caps cannot shrink. Guardians can only reduce exposure down to current commitments. This can prevent additional locks. Unlocked orders can still expire. Global fee ceiling ≤ 2000 bps, lifetime ≤ 30 days. Fee and lifetime changes do not rewrite accepted orders. Rates above a lowered cap prevent new business until corrected. A closed asset cannot reopen.

## Evidence and limits

The stateful handler exercises 4096 randomized reserve, cancel and payment calls. In its closed model with an initial 100 and reserve 10, free + locked + pending = 90. This equality is specific to that handler. Separate tests cover out-of-order settlements, escrow, donations, deficits, fee disbursements, timing and closure. The tests are bounded and provide no mathematical proof for arbitrary malicious tokens, sequencer ordering or all cross-chain failures. See [test report](TREASURY_T2_TEST_REPORT.md).
