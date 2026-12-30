# Treasury T4.4 architecture and evidence index

Experimental, internally reviewed. Parent `6f1fddcccd2b09d2125a38d197f554a0812bd60b`. The change is a code generator update. It cannot patch contracts already deployed.

|Component|Responsibility|Constraint|
|---|---|---|
|Advanced Governance Treasury|Quorum, delay, approvals, recognized capital, outflow limits, verified control calls|No general executor. Arc owns the initial RouteRegistry. Other EVM profiles can pair a primary Vault.|
|Protocol Treasury Vault|Custody, reservations, payments, income, reconciliation, beneficiary claims|The only participant in this trio of Vault, Evidence and Registry that transfers capital|
|TreasuryEvidence|Order signature quorum, immutable origin, fee receipts, scoped reserves and replay sets|Created by the Vault. Cannot withdraw assets.|
|TreasuryRouteRegistry|Circle configuration, source policies, finality, authenticated message shape, link to current governor|Generated on Arc only. Otherwise funded source policy lives in Evidence.|

The generator emits one Solidity file per principal. Governance and Vault schemas use a T4.4 authority marker and matching capacity. Build both together. Chain ID checks and the EIP-712 domain separate destinations. The signing domain stays at version 4. The same historical signature is never a credential for a newly deployed Vault.

The service boundary is explicit. Order authorization reserves exposure. Locking reserves available custody. Fulfillment pays net. Verified or freshly funded receipts accumulate in escrow. Finalization releases exposure and recognizes fees. A missing order instead goes directly into the non-paying Failed state after independent review. Only actual receipts become claimable.

## Review map

|Question|Evidence under TREASURY_T44_*.md|
|---|---|
|Where does it run?|MULTICHAIN_MATRIX, CCTP_CCTPX_VALIDATION, NON_CCTP_VALIDATION|
|What capital can move?|UNLIMITED_CAPACITY, FINANCIAL_INVARIANTS, FINANCIAL_RECOVERY, ASSET_LIFECYCLE, FEE_POLICY|
|Who can change policy?|SECURITY_AUDIT, SLITHER_REVIEW, GOVERNANCE_MIGRATION|
|How does an existing installation migrate?|ELLIGENTT_COMPATIBILITY, CONFIGURATION_PORTABILITY, UI_VALIDATION|
|How strong is the evidence?|BYTECODE_REPORT, TEST_REPORT, REGRESSION_REPORT, MAINNET_READINESS|

Reproduction data and test names are in [t44-results.json](tests/treasury/t44-results.json). Public RPC checks are distinct from simulated calls. Generated contracts, their addresses and unsigned proposals are never submitted to live chains by these checks.
