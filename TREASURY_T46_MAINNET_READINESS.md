# T4.6 · Release decision

**Experimental preview only. Do not authorize financial activation.**

|Gate|Verdict|Boundary|
|---|---|---|
|Implementation Ready|Review candidate|Generator, controls, import and integration interfaces. Operational consumers still pending.|
|Compilation Ready|Yes for tested builds|.24 and .30, per-build runtime and init gates apply.|
|Simulation Ready|Local|Anvil and browser with synthetic actors.|
|Local Testing Ready|Yes|See test evidence, including replay caveat.|
|Fork Testing Ready|Partial|17 standard destination runs, two Arc constructor checks, two Hyper budget models.|
|Financially Homologated|No|No real end-to-end hooked intent or authenticated expanded settlement.|
|Independently Audited|No|Internal engineering review only.|
|Mainnet Ready|No|Financial, integration and independent security gates remain open.|

**Release blockers across all financial deployments.** Qualify every selected route and verifier independently. Resolve the three residual High paths in the owner build and the two further native paths where applicable. Operate authenticated dependency monitoring and the durable shared billing writer. Audit migration of live contracts, enforce issuer controls and reconcile all historic claims. Validate recipient behavior, roster custody, upgrade responses, external finality and emergency playbooks.

**Additional limitations.** B exceeds the preferred engineering size by 1,512 bytes on .24. Hyper deployments require native large-block evidence. Network read success cannot establish transaction size or external services. GenVM is outside Solidity support. Robinhood 46623 remains review-only. Non-EVM origin processing is not financially enabled. No public approvals, private profiles or transaction credentials are included.

[Evidence and tool versions](tests/treasury/t46-results.json) · [Release gates](TREASURY_T46_MAINNET_READINESS.md)

## Review documents

- [ACCOUNTING INVARIANTS](TREASURY_T46_ACCOUNTING_INVARIANTS.md)
- [ARCHITECTURE](TREASURY_T46_ARCHITECTURE.md)
- [BYTECODE OPTIMIZATION](TREASURY_T46_BYTECODE_OPTIMIZATION.md)
- [CCTPX HOMOLOGATION](TREASURY_T46_CCTPX_HOMOLOGATION.md)
- [CCTP HOMOLOGATION](TREASURY_T46_CCTP_HOMOLOGATION.md)
- [DEPENDENCY MONITORING](TREASURY_T46_DEPENDENCY_MONITORING.md)
- [DEPLOYMENT VALIDATION](TREASURY_T46_DEPLOYMENT_VALIDATION.md)
- [ELLIGENTT COMPATIBILITY](TREASURY_T46_ELLIGENTT_COMPATIBILITY.md)
- [EMERGENCY CONTROLS](TREASURY_T46_EMERGENCY_CONTROLS.md)
- [FEE POLICY](TREASURY_T46_FEE_POLICY.md)
- [FINANCIAL RECOVERY](TREASURY_T46_FINANCIAL_RECOVERY.md)
- [GOVERNANCE MIGRATION](TREASURY_T46_GOVERNANCE_MIGRATION.md)
- [IMPORT EXPORT](TREASURY_T46_IMPORT_EXPORT.md)
- [INTEGRATION PLAN](TREASURY_T46_INTEGRATION_PLAN.md)
- [MULTICHAIN MATRIX](TREASURY_T46_MULTICHAIN_MATRIX.md)
- [NON CCTP](TREASURY_T46_NON_CCTP.md)
- [SECURITY AUDIT](TREASURY_T46_SECURITY_AUDIT.md)
- [SLITHER REVIEW](TREASURY_T46_SLITHER_REVIEW.md)
- [TEST REPORT](TREASURY_T46_TEST_REPORT.md)
