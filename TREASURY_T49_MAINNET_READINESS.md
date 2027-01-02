# T4.9 · Release decision

**Experimental. Do not authorize a public deployment or financial activation from these results.** This engineering review applies to new builds only. It does not change live programs or constitute an independent audit.

|Maturity gate|Decision|Basis or blocker|
|---|---|---|
|Generated|Yes|Both owner sources preserved, 21 EVM generators and both capacities.|
|Compiled|Yes|0.8.24 and 0.8.30 with size gates. Vault exceeds the preferred target.|
|Locally Tested|Yes|127 Treasury cases per compiler, 168 local receipts, four owner cases.|
|Fork Tested|Partial|See matrix. Arc B constructor simulation only. Hyper required selected historical large blocks.|
|Security Reviewed|Internal only|Three High and 24 Medium Slither reports on the owner pair. Review extended across eight synthetic profiles.|
|Independently Audited|Pending|New logic and remaining reports require external review.|
|CCTP Financially Homologated|Blocked|No authenticated message with the required binding for this Vault.|
|CCTPx Financially Homologated|Blocked|Manager and asset reads plus mocks only.|
|Non-CCTP Financially Validated|Local only|Funded recovery and actual local balance checks. No public settlement.|
|Elligentt Operational Integration|Pending|Existing backend has not adopted the new proof, writer or monitoring requirements.|
|Multichain Deployment Ready|No|Provider, wallet and per-network limits need exact release verification.|
|Mainnet Ready|No|The above gates and separate explicit authorization remain mandatory.|

Before cutover, run an independent receipt inventory and reconciliation, prove cross-ledger exclusion and replay protection, evaluate code-size headroom for the chosen compiler, repeat finalized dependency checks and obtain independent security findings. A fresh Vault cannot infer an earlier contract's spent receipts. No quarantined transfer may be silently assigned.

## Audit index

- [TREASURY_T49_ARCHITECTURE.md](TREASURY_T49_ARCHITECTURE.md)
- [TREASURY_T49_BYTECODE_OPTIMIZATION.md](TREASURY_T49_BYTECODE_OPTIMIZATION.md)
- [TREASURY_T49_CCTPX_HOMOLOGATION.md](TREASURY_T49_CCTPX_HOMOLOGATION.md)
- [TREASURY_T49_CCTP_HOMOLOGATION.md](TREASURY_T49_CCTP_HOMOLOGATION.md)
- [TREASURY_T49_CONFIGURATION_PRESERVATION.md](TREASURY_T49_CONFIGURATION_PRESERVATION.md)
- [TREASURY_T49_DEPENDENCY_SECURITY.md](TREASURY_T49_DEPENDENCY_SECURITY.md)
- [TREASURY_T49_ELLIGENTT_COMPATIBILITY.md](TREASURY_T49_ELLIGENTT_COMPATIBILITY.md)
- [TREASURY_T49_FEE_INTEGRITY.md](TREASURY_T49_FEE_INTEGRITY.md)
- [TREASURY_T49_FINANCIAL_INTEGRITY.md](TREASURY_T49_FINANCIAL_INTEGRITY.md)
- [TREASURY_T49_FINANCIAL_INVARIANTS.md](TREASURY_T49_FINANCIAL_INVARIANTS.md)
- [TREASURY_T49_FINANCIAL_RECOVERY.md](TREASURY_T49_FINANCIAL_RECOVERY.md)
- [TREASURY_T49_GOVERNANCE_SECURITY.md](TREASURY_T49_GOVERNANCE_SECURITY.md)
- [TREASURY_T49_INTEGRATION_PLAN.md](TREASURY_T49_INTEGRATION_PLAN.md)
- [TREASURY_T49_MULTICHAIN_DEPLOYMENT.md](TREASURY_T49_MULTICHAIN_DEPLOYMENT.md)
- [TREASURY_T49_MULTICHAIN_MATRIX.md](TREASURY_T49_MULTICHAIN_MATRIX.md)
- [TREASURY_T49_NON_CCTP_SETTLEMENT.md](TREASURY_T49_NON_CCTP_SETTLEMENT.md)
- [TREASURY_T49_PORTABILITY.md](TREASURY_T49_PORTABILITY.md)
- [TREASURY_T49_QUARANTINE_ACCOUNTING.md](TREASURY_T49_QUARANTINE_ACCOUNTING.md)
- [TREASURY_T49_REGRESSION_REPORT.md](TREASURY_T49_REGRESSION_REPORT.md)
- [TREASURY_T49_REPLAY_CONTINUITY.md](TREASURY_T49_REPLAY_CONTINUITY.md)
- [TREASURY_T49_SECURITY_AUDIT.md](TREASURY_T49_SECURITY_AUDIT.md)
- [TREASURY_T49_SLITHER_REVIEW.md](TREASURY_T49_SLITHER_REVIEW.md)
- [TREASURY_T49_TEST_REPORT.md](TREASURY_T49_TEST_REPORT.md)

[Structured evidence](tests/treasury/t49-results.json) · [Release gates](TREASURY_T49_MAINNET_READINESS.md)
