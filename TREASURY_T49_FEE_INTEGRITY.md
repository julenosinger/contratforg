# T4.9 · Fee policy and duplicate collection

The chain and Vault scope a policy. For Turbo orders, derive the lane as keccak256 of ABI-encoded bytes32 id of Turbo Bridge, uint256 source chain, uint32 domain, uint32 revision and emitter address. The builder calculates the key locally. Use setAppFee with the asset, lane and app through the existing delayed policy. A route override wins over the application Turbo override and the module default. Explicit zero uses the stored rate plus one. The operating maximum and immutable fee ceiling still apply. Use floor(gross × bps / 10,000) in base units. Solidity splits quotient and remainder to avoid overflowing the initial product. Existing orders retain the signed amount and version.

E.bill rejects a second service bill for the same operation across apps, modules or assets. Authorization also checks the origin event hash against invoices. Never reuse the ID for two legitimate legs. The EVM transfer key hashes chain, source transaction and log index. For a service, integration44.economicId uses an issuer, source, original event, index and a deliberate leg number. These namespaces differ. The consumer must map aliases to the same business event before reserving. Do not derive a second leg from a retry, destination change or application switch.

Run assurance.test.mjs. A local journal checks the monitoring decision, reserves the writer, excludes backend billing, creates a bill in a compiled E and collects 20,001 base units from 1,000,050 in a local native Vault. A cross-app/module retry reverts. Duplicate collection fails gas estimation, with receipt and custody checked. continuity.test covers refunds, wrong writer, partial receipt, proof replay, withdrawal and uncertain cutover. RouteFeeAndAliasCollision and FuzzServiceLeg cover on-chain collisions.

**External requirement.** Use one durable transactional writer for every collector, including Turbo and backend retries. Freeze on ambiguous receipts. The reference SQLite journal and synthetic monitoring inputs are local integration evidence only. No global on-chain lock spans unrelated Vaults or a backend that ignores this contract. A dishonest issuer inventing fresh roots or legs requires independent reconciliation.

## Transactional outbox

Journal.reserve atomically records obligation, origin event/leg alias and immutable delivery terms. One writer claims it before external calls. A process loss leaves sending intact. Reconcile using the original root and unique proof. Never create a fresh leg for a retry. observe records inclusion, canonical checks the independently supplied finalized block hash, and a mismatch freezes accounting even after confirmation. Never withdraw on provisional inclusion. Investigate disputed receipts offline and reconcile already paid funds separately. The synchronous record path requires a trusted collector that has already verified finality.

Run operations47.test.mjs for four concurrent connections, duplicate aliases, rollback, reopen, pre-final rejection and late canonical divergence. Drain, inventory and backfill older journals before enabling dispatch. Never replay pre-upgrade obligations. Reorg detection requires an external watcher. This reference cannot reverse transactions or authenticate production services.

## Multi-collector boundary

Use coordination(db).reserve on one durable, authenticated writer service. Pin the collector, destination, route digest and immutable origin event plus leg. The existing single transaction writes charge terms and outbox. A process failure between the separate path pin and journal transaction cannot create a second charge. Retry the same path. A conflicting pin or imported key must be investigated. The migration routine freezes reviewed settled history rather than issuing deliveries again. Review and authenticate the complete serialized inventory before submitting its hash. Recover open balances separately.

operations48.test.mjs races four writers against two collectors, restarts, changes application, network, writer and route, checks frozen legacy aliases, injects an outbox fault and applies two partial credits. Identical receipts, excess revenue withdrawal and conflicting collection fail. Global uniqueness depends on authenticated event normalization, honest financial legs, durable backups and universal participation. A separate database or unintegrated backend can still charge twice. A lost external response requires chain reconciliation, never a blind resend.

## Cross-ledger policy

On-chain receipt use and service fees are distinct namespaces. Journal the canonical sale or transfer before dispatch to any backend or collector. For each finalized incoming event reserve its immutable installment leg and destination credit together under a serialized writer. On restart verify the original posting, paid amount, outstanding debt, retained fee and any refund before issuing another request. A partial payment gets a new event, never a second fee entitlement. Mark disputed or reorganized receipts as contested. No permit can accrue fees or unilaterally reverse a posted fee. The production transaction linking these stores has not been installed in the consumer.

Current tests reproduce one shared database. An application that bypasses it, accepts another namespace or keeps using legacy rounding can still double collect. Hold launch pending end-to-end failover and refund validation.

[Structured evidence](tests/treasury/t49-results.json) · [Release gates](TREASURY_T49_MAINNET_READINESS.md)
