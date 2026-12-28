# Treasury T4 review index

Base 2412546da19319905d7ce6090f8cb852f3935abb. Experimental branch for generation and rehearsal. The Elligentt deployment and the production application remain separate. T4 changes generated source. It cannot extend a previously deployed T3 Vault in place.

## Components

| Address | Created by | Responsibilities | Spending authority |
|---|---|---|---|
| A, ElligenttTreasury | Future signer-controlled deployment | Multisig, timelock, asset limits, pinned calls, Vault funding | Recognized Treasury capital under approved actions |
| TreasuryRouteRegistry | A on Arc | Domain and token identities, per-Evidence revisions, exposure, quorum and message checks | None |
| B, ElligenttTreasuryVaultV2 | Future deployment with verified A | Custody, reservation, disbursement, stop masks, verified balance deltas, receipt and reconciliation | Vault policy only |
| TreasuryEvidence | B | EIP-712, application and operator scope, nonce history, fee receipts, recovery authority records | None |

Both public contract names are editable. A and B compile independently with their dependencies in each file. B obtains A.directory() at construction for Arc CCTP builds. Confirm the same chain and approved implementation before binding. A and B each create one helper internally. There are no linked library addresses to paste. The helper interfaces in B deliberately exclude network admission. The registry cannot select an arbitrary call or recipient. A different caller can seed its own registry namespace but cannot write Evidence's namespace. Events must be filtered by verified addresses including the indexed Evidence address.

A non-Circle build keeps local quorum validation and funded settlement. It has no dynamic Circle adapter. Select CCTP at generation if expansion is anticipated, even with USDC fulfillment off. The six inherited sources are preselected. On-chain revisions for selected USDC lanes start active behind the initial Vault exposure pause. A UI status label is not an on-chain safety gate. Deselect unnecessary lanes and keep the Vault paused until qualification.

## Review materials

- [Registry and transitions](TREASURY_T4_DYNAMIC_ROUTE_REGISTRY.md)
- [Network, asset and environment matrix](TREASURY_T4_SUPPORTED_NETWORKS.md)
- [Circle protocols and settlement](TREASURY_T4_MULTI_ASSET_CCTP.md)
- [Native verification adapters](TREASURY_T4_NON_EVM_ADAPTERS.md)
- [Financial limits and invariants](TREASURY_T4_FINANCIAL_SCALABILITY.md)
- [Internal security assessment](TREASURY_T4_SECURITY_AUDIT.md)
- [Size and gas](TREASURY_T4_BYTECODE_REPORT.md)
- [Elligentt migration and ABI](TREASURY_T4_ABI_COMPATIBILITY.md)
- [Tests and limitations](TREASURY_T4_TEST_REPORT.md)
- [Readiness gates](TREASURY_T4_MAINNET_READINESS.md)
- [Deployment and incident procedure](TREASURY_T4_DEPLOYMENT_RUNBOOK.md)

The [generator modules](contractforge-deploy/treasury-t1), [local harness](tests/treasury/T1.t.sol), [test results](tests/treasury/t4-results.json) and [RPC observations](tests/treasury/rpc-observations.json) provide the implementation and evidence. The Basic generator still follows the previous path. Section 7, review exports, ABI capture, Test Lab link checks and Workspace recognition are the integration points.
