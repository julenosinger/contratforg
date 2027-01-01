# T4.8 · Authenticated dependency checks

The generated contract checks code and now live ERC-20 decimals on the Vault balance path. A mismatched token fails closed. The CCTP adapter compares the four local dependency shells on both sides of the transmitter call. CCTPx resolves the expected token and manager. A stable proxy runtime alone does not establish implementation identity.

Use tests/treasury/continuity.mjs with two independently operated providers and an approved historical header. Prepare a locally trusted manifest with one role, address, expected direct/implementation/beacon class and allowed view checks per dependency. Include pause, blacklist status for applicable principals, decimals, owner, local domain, minter, service resolution, signature threshold and fee settings where supported. Unsupported getters must be handled explicitly. Record shell, implementation and beacon code, admin slot and typed readings. Compare the resulting manifest against a governed E.review(checkpoint,reportHash). Approval is never automatic.

An external verifier signs the EIP-191 message bytes of observationDigest over chain, Vault, height, anchor, manifest and expiry. The monitor enforces independent membership and quorum, a validity horizon of at most one hour, identity pin, finalized head lag, equal anchored reads, matching E.vault and live reviewed manifest on both providers. Record every decision through audit. A failed read, drift or insufficient signatures closes billing admission and returns affected lanes for guardian action. Set a chain-specific maxLag. Verify clock and finality freshness separately. A fresh expiry does not make a frozen provider current.

Open Route pricing and recovery in B to check detached signatures against the draft. This does not contact RPCs, verify live deployment or clear a pause. The gate and journal are integration components. They are not running daemons. Implement alerts, an authenticated event sink and mandatory gates in every production signer before enabling exposure.

continuity.test and assurance.test exercise implementation and admin changes, beacon, stale or divergent reads, loss of RPC, wrong chain, signature duplication and unauthorized review. Residual risks include shared downstream RPC infrastructure, nonstandard proxy slots, unaudited signer independence, forged views, multiple upgrades inside a polling interval and drift between a check and inclusion.

## T4.7 observer protocol

operations47.approval commits version, chain, Vault, identity checkpoint, approved fingerprint, Evidence address, checks, quorum and lanes. Store this digest as the governed report. Issue detached signatures for ContractForge dependencies 4.7. watch rechecks the previous accepted header and refuses rollback. Changes to an accepted header require a higher governed version and fresh evidence. Malformed inputs or persistence failures must stop the caller. Each incident links to the previous decision hash. Independently anchor the tip outside the database to detect truncation. A healthy recheck cannot sign or clear a protocol pause.

assurance.test.mjs exercises synthetic providers, storage changes, stale reports, signatures, divergent hashes and recovery. Run the observer before new exposure and continuously on finalized blocks. Alert a guardian on failure. Evaluate settlement and funded recovery separately. Provider independence, clocks, operator identity and protected log storage are deployment requirements.

## V6 admission adapter

coordinator48.gate verifies every observation link and its materialized columns against a separate authenticated monotonic tip, then appends one signed observation and conditionally advances the external checkpoint. The trusted store must scope read and compareAndSwap by chain and checksummed Vault. Protect it separately from SQLite against restoration, administrator compromise and stale replicas. An unavailable store, lost write acknowledgment or audit failure must stop admission. Reconcile both tips from independent evidence before any manual repair. Never overwrite an incident to resume automatically.

The relayer, verifier, coordinator and fee roles can receive admission. Settlement and recovery can request proof verification only, even on a healthy check. A negative check means investigation, not discharge or invalidation of an existing debt. Implement distinct emergency review and alerting under governance. assurance.test covers all six consumers, replaced code and implementation, divergent snapshots, missing signatures, audit rollback, stale evidence, closed database and CAS failure. The store and RPCs are simulated. Full history verification is linear in the number of observations. Archive only with a reviewed checkpoint scheme. Live monitoring and paging remain unintegrated.

[Structured evidence](tests/treasury/t48-results.json) · [Release gates](TREASURY_T48_MAINNET_READINESS.md)
