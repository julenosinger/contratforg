# T4.7 · Experimental, financial activation blocked

|Priority|Scope|Decision required|
|---|---|---|
|Blocking|All financial deployments|Independent audit and owner approval. Live operational integration, proofs of custody and verifier independence remain open.|
|Blocking|Arc ingress, each source, asset and environment|No genuine hooked CCTP or authenticated CCTPx positive cycle. Require separate authorization for controlled qualification.|
|High|A and B|Three High findings in the private pair, two additional native paths in applicable generic profiles. Independently verify issuer behavior, proxy changes, side effects and rollback.|
|High|All services|The monitor, outbox and drained inventory checks are reference components. Deploy and enforce them with independent identities, verified sources, incident response and reorg reconciliation before admitting risk.|
|High|Funded lanes|Authenticate source finality and prove funding. Missing history, blocked tokens and unavailable creditors may prevent recovery.|
|Medium|All EVM targets|Vault runtime and both creation margins miss preferred goals. Validate exact settings, transaction budget, VM and provider eligibility. Hyper small blocks are insufficient.|
|Unsupported|GenVM, retired identifier and non-EVM source execution|Planning or historical review only.|

The current release supports regeneration, local compilation, review and simulation of tested profiles. No public financial transaction was performed. The evidence is internal engineering work.

## Review documents

- [Architecture](TREASURY_T47_ARCHITECTURE.md)
- [Bytecode Optimization](TREASURY_T47_BYTECODE_OPTIMIZATION.md)
- [Cctpx Homologation](TREASURY_T47_CCTPX_HOMOLOGATION.md)
- [Cctp Homologation](TREASURY_T47_CCTP_HOMOLOGATION.md)
- [Dependency Monitoring](TREASURY_T47_DEPENDENCY_MONITORING.md)
- [Deployment Wizard](TREASURY_T47_DEPLOYMENT_WIZARD.md)
- [Elligentt Compatibility](TREASURY_T47_ELLIGENTT_COMPATIBILITY.md)
- [Financial Invariants](TREASURY_T47_FINANCIAL_INVARIANTS.md)
- [Financial Recovery](TREASURY_T47_FINANCIAL_RECOVERY.md)
- [Global Fee Policy](TREASURY_T47_GLOBAL_FEE_POLICY.md)
- [Governance Migration](TREASURY_T47_GOVERNANCE_MIGRATION.md)
- [Import Export](TREASURY_T47_IMPORT_EXPORT.md)
- [Integration Plan](TREASURY_T47_INTEGRATION_PLAN.md)
- [Multichain Matrix](TREASURY_T47_MULTICHAIN_MATRIX.md)
- [Network Deployment](TREASURY_T47_NETWORK_DEPLOYMENT.md)
- [Reentrancy Analysis](TREASURY_T47_REENTRANCY_ANALYSIS.md)
- [Regression Report](TREASURY_T47_REGRESSION_REPORT.md)
- [Security Audit](TREASURY_T47_SECURITY_AUDIT.md)
- [Slither Review](TREASURY_T47_SLITHER_REVIEW.md)
- [Test Report](TREASURY_T47_TEST_REPORT.md)

[Evidence and tool versions](tests/treasury/t47-results.json) · [Release gates](TREASURY_T47_MAINNET_READINESS.md)
