# Reimbursement and recovery

A recognizes authorized inflow via action 17 DepositSource then creditDeposits(asset,amounts,refs). The source calls directly. Batch size is 1 to 64. Require enabled asset, open governance, nonzero amounts, globally unique nonzero references and matching array lengths. Supply the exact native sum or authorize a finite ERC-20 pull from that source. Both token deltas and final coverage must match. A failed entry rolls back every consumed key. A reference is a reconciliation label. Only the immediate payer and actual transfer are proven. Namespace application IDs off chain and bind them to finalized deposit records. Restrict sources and monitor key squatting.

Unrelated balances remain unreconciled. Investigate the origin, asset and amount before action Recognize with a fresh reference. The manual and batch paths share spent keys. Unknown-token recovery is separate and excludes registered assets and Arc ERC-20 USDC. Returning B capital to A needs separate reconciliation. Compare A.recognized, unreconciled, receipts and actual balance after interruptions before resubmitting.

| Incident | B action | Accounting |
|---|---|---|
| Missing mint | Delayed E.approveRecovery(id,from,n,provenance), then named payer calls B.restore | Pull exact capital up to remaining gross. No write-off. |
| Verified partial | Settlement may top up via settleLiquidity. Recovery must be open for additional funding. | Uncovered amount remains outstanding. Any Circle order including CCTPx needs Partial before this path. |
| Full receipt during settlement pause | Inspect progress and call finalize after release | Escrow stays protected until full settlement |
| Valid late message | Check isolation even on retired lanes | Credit only remaining due. Excess remains surplus. |
| Direct deposit or forced balance | Check provenance, then delayed reconcile(asset,n,false) | Coverage must exist. Direct balance becomes capital only on approval. |
| Surplus release | Delayed reconcile(asset,n,true) | Reduce quarantine without adding capital twice. No automatic revenue. |
| RPC failure | Re-read receipt, finality, assigned/used nonce, intent and books from two sources | No retry by timeout alone. Resolve conflicting or orphaned records first. |

Broad pause freezes starts, locks, payments, deposits, withdrawals and rebalancing. Independent incidents survive unpause. Settlement, reimbursement and recovery use bits 64, 128 and 256. No arbitrary payment is available through restoration. Remove a compromised Guardian before scheduling reactivation. Disable the affected service and retain evidence when message delivery cannot be proved.
