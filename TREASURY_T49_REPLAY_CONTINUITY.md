# T4.9 · Continuity and replay domains

|Boundary|Persistence and recovery|
|---|---|
|Same Vault, different governance|B.usedProof, recognized revenue, escrow, locked principal, E.usedNonce, binding and consumed order records stay in storage. Administrative changes invalidate epochs, never refund historical usage.|
|Changed route or issuer|Resolve original order and revision. Check isolation, current resolution and past pins. Stop when nonce history is unavailable. A receipt identity omits the changeable revision.|
|Different application or writer|Use one finalized event, stable economic leg, transaction-local ordinal and Circle nonce index across every writer. Never derive a second payment from an app retry.|
|Helper replacement|No mutable helper slot or independent initializer. Such a replacement would require a separately audited new deployment.|
|Fresh Vault, new ledger or new chain|No automatic shared EVM storage. An external cutover is mandatory. A new empty database cannot establish absence of a prior payment.|

Run integrity49.test.mjs. SQLite uniqueness covers chain/tx/log, ordinal, destination chain/nonce and economic leg. Compare-and-set consumption pins a digest. A conflict or reorganization leaves a contested tombstone. Partial payments use distinct authenticated events and deliberate installment legs. Keep every consumed entry under one serialized writer and retain immutable evidence outside that database.

Before migration stop all issuers, relayers and collectors, freeze receipt assignment, checkpoint the journal and canonical heads, reconcile the full chain inventory including proof and nonce sets, and resolve pending claims on the old deployment. Compare the independently approved inventory root and signatures using operations47 and coordinator48. Preserve the old database, fork a read-only audit copy, and verify all aliases and the authenticated external tip before enabling a single successor writer. A missing or rolled-back record blocks activation. Test rollback without permitting old and new writers concurrently.

There is no on-chain global nullifier across independent custodians. Integration and independent completeness review remain blockers. The reference journal does not automatically discover deposits or consume blockchain events.

[Structured evidence](tests/treasury/t49-results.json) · [Release gates](TREASURY_T49_MAINNET_READINESS.md)
