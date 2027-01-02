# T4.9 · Consumer rollout plan for separate approval

1. Inventory active contracts, historical receipts, event checkpoints, outstanding payees and issuer restrictions. Preserve the old endpoint and database until reconciled. Add a versioned registry of chain, Vault, A/E/R code fingerprints, deployment height, source policy and ABI without redirecting current traffic.
2. Independently operate the Admin and financial observers. Pin identities, finalized origin event and leg, exact asset, sender, beneficiary, amount, expiry, domain and Circle nonce. Review route pricing with no floating point. Connect a durable journal to every API writer. Require matching monitoring decisions before signing and admission.
3. Shadow read only. Use adapter.prepare and relayPlan against the pinned deployment. Compare contract and backend digests. Exercise signature rotation, retries, duplicate logs, consumed nonces, fee conflicts, reorgs, worker crashes and stale route changes on isolated infrastructure.
4. Build a replay-safe orchestrator. Persist prepared, submitted, included and finalized stages separately. Inspect on-chain effects before any retry. Process registration, lock, net payout, nonce assignment, inbound receipt, credit, release and revenue in order. Queue alternate funding and creditor escrow separately from ordinary payment work.
5. Reconcile all assets at one finalized height per network. Maintain durable outbox and proof uniqueness. Freeze intake, drain pending deliveries and checkpoint liabilities before any cutover. Roll back intake on divergence, keeping the original recovery path accessible. Never replay a payment on the old writer.
6. Require explicit authorization for each real trial, independent review, beneficiary and recovery testing, incident drills and operating limits before a canary. Expand one asset, route and finality mode at a time. No consumer change is part of this release.

Run watch against independent endpoints. Stop the writer on stale decisions, signatures, tips or audit sinks. Require a canonical service-leg registry across collectors. Publish incident delivery metrics and require dual review of frozen jobs. Use validateCutover for drained inventories only. Freeze the new writer and reconcile both histories before rollback. No consumer deployment or database migration was performed.

## Controlled adoption of V6

1. In a read-only shadow service normalize finalized economic origins and beneficiary evidence. Check dual RPC identity, historical dependency manifests, nonces, issuer history, token deltas and observation expiry. Pin an external rollback-protected checkpoint.
2. Backfill canonical leg IDs via reviewed migration on a copy of the ledger. Freeze every unknown row. Run the six gate consumers without dispatch. Resolve collisions before choosing exactly one collector.
3. Simulate the normal mint and historical receipt decision with both verifier teams. Persist canonical logs, signer review, receipt key, in-flight state and callbacks. Never sign a generic mint retry after nonce consumption.
4. Shadow the consumer against events including cancellation, mixed partial credits, surplus, reorg, disabled ingress and manager changes. Compare independent per-asset reconciliation at one pinned height. Stop when either provider disagrees.
5. Rehearse lost response, restart, stock and flow reconciliation, restoration from backup and revocation on isolated forks. Obtain independent signoff and explicit authorization for each financial trial. No consumer cutover or financial action is included in this release.

## Required T4.9 change before intake

1. Extend the indexer with Attributed, HistoricalMint, CreditPermit, Credit, Reconciled and chain-specific transaction/log positions. Roll back observations on a reorg without making a consumed alias reusable.
2. Require Treasury Guard and Sync to compare physical custody, gross ledger, lock, escrow, surplus, realized fee and unknown inventory on two finalized providers. Stop new work on disagreement.
3. Have independent verifiers bind the correct review type and post-approval epoch. Settlement and relayer must choose among direct credit, dedicated funded repayment and issuer recovery. Never issue two dispositions on the same credit.
4. Reconcile one durable operation and receipt index with the fee/outbox stores. Replay delayed receipts, interruption, competing collectors and migration in staging. On conflict retain the tombstone and require renewed review.
5. Activate only reviewed revisions with evidence from the actual intended Vault after a separate authorization. The committed adapters are reference implementations and carry no keys or broadcasting path.

[Structured evidence](tests/treasury/t49-results.json) · [Release gates](TREASURY_T49_MAINNET_READINESS.md)
