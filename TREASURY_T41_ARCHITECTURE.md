# T4.1 Treasury architecture and review index

Experimental. No public deployment. Base `1abb3e5f1d28614f9eac3ec0d1a9b01bd8707bf7`. Generate both contracts together. Existing deployments and balances do not migrate automatically.

| Component | Responsibilities | Boundary |
|---|---|---|
| A · ElligenttTreasury | Signer epoch, custody, limits, funding, approved administration | Multisig and execution delay. Guardian can restrict. |
| R · TreasuryRouteRegistry | Domain and pair directory, versioned exposure per Evidence, message and signature checks | A creates R. Once bound it follows B.owner. No transfer or approval API. |
| B · ElligenttTreasuryVaultV2 | Custody, risk, execution, recovery, revenue | Receives A at construction. First six domains start stopped. |
| E · TreasuryEvidence | Source records, independent verification, scopes, fee receipts and proof bindings | Created by B. Fixed interfaces only. B pulls and pays. |

Verifiers independently validate a finalized economic event before signing the [V4 Order](contractforge-deploy/treasury-t1/registry.js). E atomically consumes the canonical event, nonce, operation and route exposure with B.register. Only the selected operator may lock gross and pay net before expiry. Admin binds the signed Circle nonce. Settlement submits the message to B. Verified capital first enters escrow. Full coverage and an open settlement domain release exposure and recognize fees. Late excess is segregated.

T4.1 has no upgrade mechanism, delegate executor or helper custody. Constructor links, dynamically read ownership and the code identities of all four instances are part of the deployment review. A source signature alone does not prove funds on another network.

## Evidence and procedures

- [security audit](TREASURY_T41_SECURITY_AUDIT.md)
- [fee policy engine](TREASURY_T41_FEE_POLICY_ENGINE.md)
- [financial scalability](TREASURY_T41_FINANCIAL_SCALABILITY.md)
- [dynamic route registry](TREASURY_T41_DYNAMIC_ROUTE_REGISTRY.md)
- [governance migration](TREASURY_T41_GOVERNANCE_MIGRATION.md)
- [cctp homologation](TREASURY_T41_CCTP_HOMOLOGATION.md)
- [recovery engine](TREASURY_T41_RECOVERY_ENGINE.md)
- [bytecode optimization](TREASURY_T41_BYTECODE_OPTIMIZATION.md)
- [financial invariants](TREASURY_T41_FINANCIAL_INVARIANTS.md)
- [abi compatibility](TREASURY_T41_ABI_COMPATIBILITY.md)
- [elligentt integration](TREASURY_T41_ELLIGENTT_INTEGRATION.md)
- [test report](TREASURY_T41_TEST_REPORT.md)
- [deployment runbook](TREASURY_T41_DEPLOYMENT_RUNBOOK.md)
- [mainnet readiness](TREASURY_T41_MAINNET_READINESS.md)
