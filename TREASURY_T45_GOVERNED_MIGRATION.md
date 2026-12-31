# Institutional continuity

## In-place governance handover

For linked or Unlimited profiles E mediates the two-step change. Circle builds also require the bound R. Verify the new contract's full source, deployment bytecode, storage, member roster, signer independence, absence of proxies, delay, proposal rules, authority and operating limits. Code hash alone does not cover governance state. Reject changes outside the approved manifest.

1. Stop new exposure. Keep safe reimbursement and settlement available. Snapshot liabilities, consumed proofs, roles, buckets, source and lane versions, custody, pending owner and final block.
2. For a different runtime pause all first six domains. Compute the handover key using `handover` in continuity.mjs. It binds the chain, Vault, old and new authorities, runtime hash and post-review permission epoch. E.review advances that epoch once. Build and schedule the exact calldata hash on B, then execute the review through A's timelocked quorum. Confirm the digest on E. An intervening epoch change requires a new review.
3. A proposes B.transferOwnership. The succeeding governance must itself approve B.acceptOwnership. Both checks pin the candidate, enforce delay at least equal to the outgoing delay for a new runtime and require a functioning quorum. For Circle the authenticated E call advances R's pinned code atomically with acceptance. Inspect both owners and confirm all former rights are gone before continuing.
4. Before acceptance the old owner can cancel. A new restrictive stop also clears pending ownership. After acceptance a reverse handover requires new approvals. Revoke unused reviews and prior routes. Reconcile open claims before selective restart.

Same-code rotation retains the legacy path. Standalone Fixed profiles with externally managed owners require a separate authority review. The positive different-runtime test changes compiler metadata, not business logic. Malicious getters, proxies and changed governance semantics still need independent verification.

## Replacement of B, E, R or immutable dependencies

Do not copy mutable storage into another live ledger. Keep old creditors, nonces, proofs and settlement on the old pair. Freeze new admissions in the common writer, commit a canonical snapshot of the balances, reserved capital, pending settlements, fee obligations, authorizations, order keys, proofs and limits. Continue legitimate recoveries on the old addresses. The reference journal blocks new deliveries while staged and refuses activation until pending entries are finalized. It supports rollback before activation and never deletes used roots. Its writer must be privileged and the imported history complete.

A separately approved new pair starts with no credited balances. Move only demonstrably free capital through existing governed withdrawal, recognition and funding paths, then independently match both ledgers. Keep old exposure charged until settled and enforce a full rolling cooldown before using fresh buckets. Confirm that every source service has retired the old destination before onboarding. There is no live cross-Vault replay registry, automatic balance migration, or permission to redirect an old Circle mint. Signed commercial history and cutover approval remain external requirements.
