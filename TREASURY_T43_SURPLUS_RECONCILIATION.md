# AUD-T42-03 · Closed assets and late capital

High. `control.js::closeAsset` requires no outstanding orders, locks or pending debt and usable reconciliation and withdrawal budgets. It removes the reserve floor, disables new deposits and fulfillment, and allows governed withdrawals. Closure is permanent. Size the immutable post-close budgets before the vote.

| Receipt | Recorded destination | Required action |
| --- | --- | --- |
| Unsolicited direct transfer | Physical balance only | Verify origin first. Schedule `reconcile(asset,n,false)` against actual unaccounted balance |
| Valid reimbursement up to the outstanding amount | Settlement escrow | Finalize only on gross coverage. Fund any shortfall with actual capital |
| Late mint after funded restoration or above due | Accounted surplus | Schedule `reconcile(asset,n,true)`. Debit surplus without adding to accounted twice |
| Failed order receipt | Refundable user escrow | Beneficiary claim only |
| Collected revenue | Revenue balance | Disburse against its receipt. A failed or uncollected bill contributes nothing |

Both reconciliation paths require governance, the policy delay, open deposits and recovery, a positive chunk within the per-operation deposit budget, and coverage after the change. A closed asset bypasses only the per-asset deposit flag for this administrative operation. Routine deposits remain disabled. Before closure a deposit-disabled asset must follow the applicable closure and exposure rules. A refund or withdrawal consumes the withdrawal and outflow limits separately. `recoverToken` excludes registered assets and the Arc USDC alias. Native dust below 10^12 native units cannot be extracted independently through the Vault token interface.

`testClosedAssetSurplusRecovery` restores first, closes, receives a late mint, rejects immediate reconciliation, reconciles surplus and a direct transfer, withdraws and verifies deposit rejection. `testCancelledCCTPxAfterIsolationAndClosure` checks that a genuine escrow balance cannot be booked again as direct capital. The chain cannot determine legal title to unsolicited capital. Require provenance and segregate disputes off-chain.
