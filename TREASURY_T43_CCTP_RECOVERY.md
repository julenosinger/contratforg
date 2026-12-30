# AUD-T42-01 · Cancelled transfers

High. In T4.2 cancellation released a reservation but prevented nonce binding and late receipt. T4.3 handles registered Circle orders in both capacity modes. See `vault.js`, `evidence.js`, `settlement.js` and `registry.js`.

1. Verify the burn and obtain the Circle nonce. Admin and independent verifiers sign the same order. The on-chain reservation of nonce, source operation and order ID survives cancellation.
2. A Created order may be unlocked by admin or governance, or permissionlessly after expiry or invalidation. Expiry alone never executes a transition. Unlock releases exposure once and sets Failed. A successful payment wins the opposite race and makes unlock revert.
3. Admin calls `bindMessage(id, originalNonce)`. A failed order cannot be rebound through `correctBinding`. Recovery must be open. A replacement admin can use the original commitment.
4. Settlement submits `receiveCctp(id,message,attestation)`. The reimbursement and recovery domains must permit it. Same version, caller, sender, token, hook, expiry, code identities, transmitter execution, nonce debit and exact balance delta are required. An isolated lane stays blocked even after retirement. Govern action 5 to restore only late receipts on an isolated retired lane.
5. For Failed, the entire proven net mint including any overage enters user escrow. `UserEscrow` records remaining units. No fee accrues, no debt closes and exposure is never released twice. Failed stays 4. Never retry fulfillment.
6. Anyone may relay `claimCancelled(id,n)`. Only the signed destination beneficiary receives funds. Claims may be split across positive withdrawal and daily outflow budgets. Recovery and withdrawals must be open. The caller cannot change the recipient. Token transfer failure rolls back the claim.

## Safety and remaining limits

This design pays the signed beneficiary. The source payer may be different. Obtain explicit agreement to that recipient before burning. There is no alternate recipient, privileged confiscation or automatic write-off. Missing or wrong hooks, denied beneficiaries, unsupported tokens, already consumed nonces, an order never authorized, or lost quorum require incident handling. In particular, a burn that cannot obtain a valid authorization is outside this recovery path. Reconcile before any off-chain compensation to avoid double payment. For fulfillment-only assets with withdrawals disabled, the withdrawal gate remains binding. Do not activate such an asset for burns without a tested exit plan.

`testFixedCancellationAndLateReceipt`, `testCancelledCircleReceiptEscrow`, `testExpiredAfterBurn` and `testCancelledCCTPxAfterIsolationAndClosure` cover failure, retry, replay, partial claims, stale callbacks, pause independence and withdrawal attempts. They use local token and transmitter doubles.
