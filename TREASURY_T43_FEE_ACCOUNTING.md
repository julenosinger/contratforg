# AUD-T42-05 · One economic charge

Medium. The reference policy has both an initial operational fee limit and a structural ceiling of 500 bps. Authorization snapshots the policy version. Later changes cannot change the signed amount. The following values are the imported policy, expressed in bps for each configured asset.

| Turbo Bridge | Settlement | Payment Links | Invoices | Send Assets | MultiSend | Crosschain |
| --- | --- | --- | --- | --- | --- | --- |
| 100 | 5 | 200 | 200 | 20 | 20 | 10 |

Use raw integer units at the asset precision. Compute floor(gross × rate / 10000) once. Unlimited splits quotient and remainder before multiplication. For rate ≤ 2000 each part fits and their sum equals floor division. Fixed bill amounts are bounded to uint128. A 1.000050 USDC order (1,000,050 units) at 100 bps incurs 10,000 units. Nearest rounding gives 10,001. Zero after rounding means skip collection. Never silently round up. The maximum Circle fee is a distinct transfer expense.

- For Turbo, reserve the economic operation before authorization. Do not pre-deduct a second backend fee. Evidence charges the signed fee at fulfillment and retains it until full reimbursement. Only then does revenue become withdrawable. Failed orders create no earned fee.
- For another service, authenticate the underlying invoice or operation, pin policy and fee version, then bill the payer with `Evidence.bill`. A permissioned claim alone transfers nothing. `Vault.collectFee` credits exact received amounts. Disbursements and permitted refunds share the same received balance. No refund of the Turbo receipt through this path.
- Evidence uniquely reserves (application, operation) across modules. That scope cannot prevent a second application from describing the same sale under another ID. In `cctp43.mjs`, `reserveFee` requires an atomic durable uniqueness constraint across collectors on one canonical economic ID. All aliases, retries and services must resolve to that ID. Store the signed order ID and receipt key alongside it. Pending, conflicting and ambiguous states require reconciliation before another attempt. Persist the reservation through RPC outages.

`cctp43.test.mjs` races two application plans for each of seven services with an in-memory atomic test double. `testFeeMaxAndImmutableCeiling`, `testStructuralFeeAndServiceCollision` and `testFeeLifecycle` cover contract enforcement. The live backend still uses its own rounding and charging paths. Its storage, identity mapping and commercial policy require separate integration and verification.
