# T2 recovery procedures

## Stop only the affected domains

| Bit index | Domain | Effect when stopped |
| --- | --- | --- |
| 0 | Intents | No new signed orders |
| 1 | Reservations | No new liquidity locks |
| 2 | Fulfillments | No beneficiary payout |
| 3 | Deposits | No deposits, billing or commercial collection |
| 4 | Withdrawals | No principal, revenue or refunds |
| 5 | Rebalancing | No excess transfer |
| 6 | Settlement | Hold received funds in escrow |
| 7 | Reimbursement | No transmitter mint or funded pull |
| 8 | Recovery | No unlock, nonce binding, correction or subsequent funded top-up |

Initially stops = 63. Guardian or owner pause sets bits 0 through 5 without clearing other stops. setStop(index,true) restricts one domain. Only the owner can clear a bit or unpause all. paused() means **any** stop is set. Read stops for actual policy. If a transmitter or token may be compromised, also stop 7 and, if needed, 6 and 8. No emergency sweep exists.

## Incident handling

1. Record chain, Vault, intent ID, original event, policy and fee versions, progress, proof, transaction hash and canonical block. A timeout is an unknown result. Query independent RPC endpoints, events and nonce state before retrying. Do not resubmit payment on relayer restart.
2. A Created order can be cancelled by Admin or owner, or expired permissionlessly after the deadline. This releases only its own reservation. Failed and Settled are terminal. A Fulfilled obligation cannot be cancelled or expire out of the ledger.
3. If an attestation expires, obtain a fresh Circle attestation and check the same nonce, hook, sender and signed economics. Failure, false response, wrong delta or code mismatch must revert. If a nonce is consumed elsewhere, stop and investigate. No consumed-nonce shortcut exists. For a proven clerical error, schedule correctBinding(id,oldNonce,newNonce), wait, then execute with the same arguments while still Due. The old assignment remains retired. A correction is no evidence of payment.
4. Reimbursement first records Credit. Due, Partial and Funded preserve legacy state 2. With bit 6 set, a full receipt remains Funded. After validation and selective restart anyone may finalize(id) once. A partial receipt stays unavailable. Settlement operators can supply actual remaining capital via settleLiquidity, or settleNative for native builds. For CCTP USDC, the first receipt must come from the verified transmitter. A top-up is external replacement capital and must be identified separately in accounting. Reject over-large direct pulls. An authenticated mint exceeding gross leaves the excess permanently quarantined as surplus. There is no release function.
5. Track ageing with paidAt and outstanding. For long-lived debt restrict exposure, preserve case evidence, and escalate to governance. No loss write-off is implemented. Without a valid initial USDC proof, the receivable can remain open indefinitely. A balance donation never closes debt. Reconcile actual custody with accounted before clearing stops. A shortfall freezes available liquidity and outflows. An exact external recapitalization can restore solvency without recognizing new revenue.
6. For retirement stop new exposure and deposits, expire or cancel remaining Created orders, settle all Fulfilled orders and reconcile unpaid invoices and revenue. Timelock closeAsset. It requires zero outstanding, locked and pending, permanently disables deposits and fulfillment, and releases the reserve for capped governance withdrawal. Quarantined excess and unregistered donations remain excluded.

## Evidence and limits

Foundry covers partial restart, recovery during emergency, full restart, held finalization, expiry and correction, under- and overpayment, duplicate settlement, failed mint and dependency changes. Existing deployment recovery tests cover RPC interruption and reorg handling for creation transactions. They do not implement or validate a live Elligentt incident service. Off-chain alerts, case management, repayment funding and approved migration procedures remain required.
