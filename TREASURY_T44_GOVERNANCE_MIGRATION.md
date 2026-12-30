# Governance continuity

Generate a matching T4.4 A and B. Compare runtime, constructor, quorum, live signer roster, chain, guardian and roles independently. Verify both parties and prove control before transferring authority. An authority marker alone is insufficient. Never use T4.4 to attach to an unverified earlier Vault.

With Circle on Arc, bind the seeded directory to the verified Vault through a delayed approved call. The directory checks the Evidence backlink and pins Vault and governance code. Admissions follow the current owner after acceptance. On non-Arc EVM use PairVault, appended action 18, with B as target, zero value, empty data and zero replacement. Pairing requires code, current ownership, threshold and delay. Recheck `pairedVault` before funding. It protects one primary Vault against overlaps during signer and guardian changes and governed role changes. It does not prove independence between humans. For Arc without a seeded directory, independently check roster separation before funding and at every rotation.

Schedule succession, verify matching code and candidate authority, and use the successor's own approval cycle for acceptOwnership. Recheck owner, pendingOwner, policy version, route governor, operators, exposures and outstanding intents. Cancel pending ownership on any mismatch before acceptance. Policies affecting operators can invalidate unpaid work. Release or recover it by ID. Do not restart paid work.

Tests cover counterparty mismatch, rotation, timelock and active debts in `testPairGovernanceOutsideArc`, `testRosterBothDirections` and `testMigrateGovernanceWithUnsettledOrder`. Migration of historical deployments is a separate operation. No owner or live contract was changed.
