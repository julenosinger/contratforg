# T4.8 · Atomic creation and recovery

A creates R in its constructor on Circle profiles. B creates E. A normal Solidity constructor revert rolls the child back. No setter, delegatecall router, replacement child or external initializer was introduced. A public factory and independent deployment were rejected. A is an independent multisig, so standalone operation is intentional. Do not fund it as a partially configured protocol. B starts with its exposure mask at 63. Recovery and settlement checks remain independent. A compromised governance quorum must be considered capable of making dangerous policy changes.

|Interruption|Required response|Local evidence|
|---|---|---|
|Prior to A|Discard stale network or compiler artifacts and simulate again.|assurance and browser identity checks|
|A complete, B absent|Check A receipt, runtime, directory, signer configuration and no unexpected pairing. Never repeat creation solely from a timeout.|A13NoUnilateralRegistryBinding and A14NoUnpairedFunding|
|B constructor fails|No child may be reused. Check owner compatibility and transaction status before any retry.|Creation simulation and mismatched identity rejection|
|B exists, binding pending|Read B.owner, E.vault, directory and stops before governed pairing. No autonomous resume.|assurance local constructor assertions and external resume rejection|
|Pairing or activation uncertain|Recover by transaction hash and verify events and finalized state. Require independent reauthorization after any drift.|ExternalControlAndRetry, operation-recovery and live-recovery suites|

These tests exercise individual controls and interruption scenarios. They do not demonstrate a production restart at every possible instruction or a standalone factory. No factory is shipped or tested. An interrupted multistep operation on an external chain always needs operator reconciliation.

[Structured evidence](tests/treasury/t48-results.json) · [Release gates](TREASURY_T48_MAINNET_READINESS.md)
