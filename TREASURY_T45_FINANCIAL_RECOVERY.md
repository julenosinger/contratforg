# Recovery V2

Recovery instructions use operator zero, fee zero, a fresh deadline, a canonical origin receipt and the current permission epoch. Admin plus sorted financial quorum sign the complete typed order. E uses the same consumed source and nonce sets as authorization. The instruction registers a Failed claim without granting a payment or creating income. Separate the original identity from a new relay transaction.

When the beneficiary differs from the source sender, require independent documentary verification and the exact post-review E.digest. Schedule E.review(digest,report) through the owner policy using the next permission epoch. Sign only once the review has executed and the deadline is valid. A successful admission consumes the approval. A change in any signed field invalidates it. The same-sender case still depends on authentic source data. The transmitter checks Circle message sender and token. A funded lane relies on independent attestors and actual capital. No on-chain check proves a real-world identity.

|Failure|Safe response|
|---|---|
|Burn without registration, expired or cancelled order|Use recoverOrder only for a genuinely unused origin. Otherwise unlock the existing intent and continue with its immutable identity. No second payment.|
|Wrong binding|Read issuer nonce at bytes 12 through 43. Check global status before reservation, binding, both sides of a correction and verification. Old assignments remain retired. If already consumed, stop and trace the actual mint. Do not issue another reimbursement.|
|Partial, late or excess|Track credited principal and proof separately. Top up by authorized funding. Record overage as surplus. Late messages do not create a second fee.|
|Claim after asset or route closure|Retain the activated historical version. Isolation still blocks delivery. Claims use escrow, withdrawal and recovery controls and daily limits. Never open a new lane merely to claim.|
|Mint failed, expired proof, outage or uncertain RPC|Read status and final receipt first. Obtain legitimate reattestation for the same operation. Retry only after ruling out success, replacement and nonce consumption.|
|Unknown transfer, issuer freeze or unsupported token|Exclude unrecognized balance. Reconcile only documented surplus under delayed governance. Quarantine incompatible transfers. An issuer restriction cannot be bypassed.|
|Migration or key loss|Keep prior settlement available, rotate through surviving quorum, or stop if authorization is lost. No privileged bypass.|

`testConsumedNonceCorrectionAndRetry`, `testGloballyConsumedBinding`, `testThirdPartyOrphanNeedsIndependentReview`, `testNativeFundedRecovery` and `testHandoverPinsDifferentRuntimeAndPreservesEscrow` run locally. Recovery of real burns and issuer interventions remains pending.
