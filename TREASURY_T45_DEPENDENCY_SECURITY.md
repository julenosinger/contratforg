# Dependency review and stop procedure

Register every token, messenger, transmitter, service, manager, registry, verifier adapter and financial target used by a lane. The manifest is external and must be complete. Bind it to the correct network, Vault and finalized block. The generated contracts pin directly visible code on critical paths. A proxy can change behavior without changing its shell.

`tests/treasury/continuity.mjs` reads shell code, [EIP-1967](https://eips.ethereum.org/EIPS/eip-1967) administrator, implementation and beacon slots, the beacon's implementation, and referenced code at one height. Snapshot rejects inconsistent blocks, missing code, ambiguous slots and unexpected proxy kinds. Compare independent RPC results and confirm the network checkpoint. Empty slots do not prove a target is immutable. Custom layouts, diamonds and unverified delegates need their own adapters and remain unqualified.

1. Finalize the dependency list outside the relayer. Publish its ordered fingerprint and independent audit report digest to the governance review process.
2. Encode E.review(checkpoint(chain,vault,fingerprint),reportHash) and schedule its calldata hash on B. Execute through A's exact selector after the delay. Repeat with a zero report to revoke an obsolete review. Store only the accepted manifest in the operator's allowlist.
3. Before issuing authorizations, run admission against the finalized reviews. The reference adapter returns a denial and an incident plan on error. The monitor is not a daemon, signature service or on-chain oracle. No automatic on-chain stop occurs. Guardians must pause the affected domains and isolate affected lanes. Independently verify the resulting masks.
4. On a proxy implementation change leave new starts off until the new implementation has passed independent audit, semantic replay, a fresh governed review and baseline replacement. Preserve late receipts only when their original dependencies remain safe. Review updates cannot rewrite a pinned direct address. For incompatible code changes drain the old pair and use a new pair under the migration procedure.

Tests exercise implementation and beacon changes behind unchanged code, provider failure and wrong chain. No continuous service, production failover or protection against changes between observations has been established.
