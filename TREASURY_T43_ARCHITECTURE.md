# Treasury T4.3 architecture

Experimental. Internal engineering review of source generated from the T4.2 baseline at `5fd0589bad4456dd36338ec22ec730e4e8fed97e`. No deployed contract was upgraded. The reviewed units live under `contractforge-deploy/treasury-t1`.

| Component | Rights | Boundary |
| --- | --- | --- |
| ElligenttTreasury | Recognize, transfer and fund, execute approved selectors through recorded proposals | No delegated execution. Pins code, exact lengths and response receipts. Checks role separation on the bound pair. |
| ElligenttTreasuryVaultV2 | Hold and release capital, escrow, revenue and surplus | Owner, operator, depositor, settlement, guardian and rebalancer are separate roles. Movement requires coverage and appropriate budgets. |
| TreasuryEvidence | Verify signatures, bind nonces, maintain exposure, orders and fee receipts | Created by Vault. Its restricted callbacks register and update policy. It cannot withdraw assets. |
| TreasuryRouteRegistry | Track the environment, validate Circle messages and versioned ingress | Created by Governance on Arc. Bound to a Vault and follows its governance. No allowance, spending key or asset transfer. |

The Vault and Governance code identify the same T4.3 capacity profile. Use a newly generated matching pair. Keep original source, compiler identity, arguments and review exports in the previous workspace. There is no in-place storage migration. The historical EIP-712 domain remains version 4 and includes the destination chain and verifying Vault.

## Capacity

| Constraint | Fixed | Unlimited |
| --- | --- | --- |
| Default for a new draft | Yes | Explicit choice or verified T4.2 import |
| Operational exposure, rolling spend, deposits, withdrawals | Governed within structural widths and ceilings | Governed, positive finite budgets where required |
| Structural value ceilings | Existing fixed caps and uint128 validation | No immutable commercial value cap. Checked uint256 amounts and cumulative counters |
| Asset reserves | Zero permitted | Zero permitted |
| Fee ceiling | Immutable | Immutable |
| Recovery and nonce checks | Enforced | Enforced |

Zero reserve removes only the reserve floor. An unset scope inherits the asset budget. A configured zero scope denies new exposure. Neither setting changes escrow or historical spend. The oldest overlapping hour is included for rolling windows. UTC windows allow adjacent daily budgets. Asset supply, protocol limits, integer widths, deployment size and signer availability remain constraints.

## Review index

- [Security review](TREASURY_T43_SECURITY_AUDIT.md), [governance](TREASURY_T43_GOVERNANCE_SECURITY.md), [financial invariants](TREASURY_T43_FINANCIAL_INVARIANTS.md)
- [Cancelled transfers](TREASURY_T43_CCTP_RECOVERY.md), [surplus](TREASURY_T43_SURPLUS_RECONCILIATION.md), [source policies](TREASURY_T43_NON_CCTP_REGISTRY.md), [fees](TREASURY_T43_FEE_ACCOUNTING.md)
- [Elligentt migration](TREASURY_T43_ELLIGENTT_COMPATIBILITY.md), [ABI](TREASURY_T43_ABI_COMPATIBILITY.md), [Circle](TREASURY_T43_CIRCLE_HOMOLOGATION.md)
- [Size and gas](TREASURY_T43_BYTECODE_OPTIMIZATION.md), [regression](TREASURY_T43_REGRESSION_REPORT.md), [tests](TREASURY_T43_TEST_REPORT.md), [structured results](tests/treasury/t43-results.json)
- [Runbook](TREASURY_T43_DEPLOYMENT_RUNBOOK.md), [release gates](TREASURY_T43_MAINNET_READINESS.md)
