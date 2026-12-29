# T4.2 financial invariants

All terms are integers in one asset's base units. Evidence consists of executable checks in [CapacityTests](tests/treasury/T42.t.sol), [Treasury tests](tests/treasury/T1.t.sol) and [capacity tests](tests/treasury/capacity.test.mjs). These tests sample transitions. They do not prove a theorem about arbitrary tokens, dependencies or operator behavior.

| Relation | Enforcement | Reproduction |
|---|---|---|
| Actual custody ≥ accounted capital before free capital can be used | Exact transfer deltas, coverage checks, no credit for donations | `invariantGovernedCapital`, `testFuzzGrowth` |
| Committed = locked gross + retained fees + available revenue + escrow + surplus | Subtract committed from accounted first. Compare the remainder with the floor before subtracting the floor | `testNewAssetAndGovernedGrowth`, `testMaxScopeRouteAndSettlement` |
| Available = accounted − committed − floor when covered, otherwise zero | Outgoing principal checks, guarded reads. A zero floor leaves all other terms intact | `testConcurrentMulticurrencyAndCCTPx` |
| Gross = paid net + retained fee | Lock gross once. Reduce custody by net and move gross from locked to pending on payment | `testNoRetroactivePaymentOrSilentReset` |
| Paid receivables are outside custody | No second debit for pending settlement. Escrow covers partial receipts until full funding and finalization | `testKnownClosedAssetSurplusGap` and T4.1 partial reimbursement cases |
| New locked gross + prior locks + pending ≤ asset exposure | Evidence also reserves application, source chain, operator and lane on authorization. Those reservations may precede a liquidity lock | `testMaxScopeRouteAndSettlement` |
| Credited reimbursement ≤ original gross | Verified delta or funded pull, proof registry, intent state, obligations and nonce checks. Quarantine excess. Release exposure once | `testNoRetroactivePaymentOrSilentReset`, `testKnownCancelledCircleReceiptGap` |
| Rate ≤ operational fee limit ≤ absolute bps ceiling | Compute floor(gross × rate / 10000) as quotient × rate + floor(remainder × rate / 10000). With rate ≤ 2000 neither term nor their sum overflows | `testFeeMaxAndImmutableCeiling` and adapter tests |
| New operating limits do not clear a spending bucket | A consumes recognized capital. B accounts for gross fulfillment separately from net outflow. Window is immutable | `testGrowthAndMidnight` and `invariantGovernedCapital` |
| Only a quorum can expand A | Authorization epoch, delay and minimum threshold two. Guardian can reduce or pause only | `testRotationAndNetworkGrowth`, `testGrowthAndMidnight` |

## Bounds and residual risk

- Unlimited keeps positive operational budgets. Full-width integers range from zero through 2^256 − 1. Addition and subtraction revert on overflow and underflow. A token's supply, the chain's gas and balance rules and Circle transfer limits can bind much earlier.
- Pending plus already reimbursed and retained plus lifetime earned must fit before a payment leaves B. New revenue must leave room for retained amounts. This keeps a future settlement from overflowing those counters. Deposits, total withdrawals, operation counts, individual fee ledgers and other cumulative records still have finite capacity. Monitor remaining headroom well before exhaustion. There is no privileged reset.
- The stateful Ledger test drives deposits, unsolicited transfers, withdrawals and delayed budget changes, using an independent sum of authorized and unsolicited balances. The original Flow test interleaves reservations, cancellations and payments. Solidity transactions are serial. These sequences do not model a chain reorganization or a malicious issuer rewriting token storage.
- Example with no floor, 100 deposited and 1% Turbo fee. Paying 99 leaves 1 retained and zero free. A verified 100 reimbursement produces 101 in custody, 1 of revenue and 100 available. A later 100 after alternative funding goes into surplus.
