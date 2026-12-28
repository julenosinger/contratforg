# T3 Elligentt integration specification

Read-only comparison against julenosinger/Eligentt at ee96454ebd468e069599d18f81333554e78b96ec. The active Vault remains 0xbfC9E8F79bd30b912081ae88F9ad0A515F08c2F1. The dependency inventory covers config/contracts.js, functions/api/shared-config.mjs, functions/api/relayer.js, functions/api/relayer/mint.js, functions/api/core/settlement.mjs, shared/treasuryGuard.js, shared/treasurySync.js, shared/treasuryIndexer.js and the Treasury consumers in index.html.

## Future sequence

1. Allocate an application ID and a unique intent ID before the source burn. Encode the raw ID as hook data. Specify B for mint recipient and destination caller. Reserve the source operation globally across all Vault versions.
2. After finality, independent verifiers inspect the receipt, the canonical log and corresponding Circle message. Use [prepare and sourceLog](tests/treasury/adapter.mjs) and independently validate the decoded economics. Cross-check the digest on Evidence.
3. Obtain the Admin signature plus verifier quorum. Submit Evidence.authorize, confirm Created, then have the signed operator lock gross liquidity. Treat a reverted or orphaned transaction as unpublished until reconciled. Never automatically resubmit a timed-out payment.
4. Pay the exact authorized beneficiary using fulfillAndPayWithFee. Record net, retained fee and pending gross. On state 2, bind the reserved Circle nonce through Evidence. Settlement submits the attested message to B.receiveCctp. For non-Circle assets pull actual funds under the configured settlement model.
5. Check progress and amounts, finalize held funding, recognize Turbo income only once, index late credits and follow the [recovery procedure](TREASURY_T3_RECOVERY_ENGINE.md) on shortfalls. Non-Turbo receipt key is keccak256(abi.encode(application,operation)). Turbo uses keccak256(abi.encode(TURBO,id,vault)). Voluntary transfers do not certify an invoice.
6. Reconcile both contracts and helper events at finalized block hashes. After a reorg discard orphaned updates and replay canonical logs before changing the application state.

## Required integration work

| Consumer | Future change |
| --- | --- |
| Treasury Overview | Display chain, Vault, owner, policy version, stops and custody by asset. Show receivables separately. |
| Vault | Use exact integer allowances, role checks and token decimals. Route withdrawals through governance. |
| Liquidity | Show locked, floor, escrow, retained revenue and reconciled free capital. Never add native USDC. |
| Fast Bridge | Verify log inclusion and finality independently. Reserve canonical operation IDs globally. Sign Order, authorize, lock and fulfill with the exact beneficiary and net. |
| Rebalancing | Require current Rebalancer, approved endpoint and excess above target. Wait for confirmed Rebalanced. |
| Analytics | Track deposits, net payments, earned, refunds, withdrawals and aging by token and module. Avoid counting duplicate fee events. |
| Settlements | Match every Credit and progress to source and pending principal. Finalize held receipts separately. |
| Mint Console | Verify the configured domain, standard finality, restricted caller, recipient and 32-byte hook. Surface mismatched nonce or partial mint. |
| Fee Revenue | For Payment Links and Invoices use finalized invoice IDs. For Send Assets, MultiSend and Crosschain use one stable transfer or batch ID. Settlement requires a documented rebate obligation. Custom modules need an agreed namespace. Require Admin billing and payer funding. Turbo accrues only on settlement. |
| Relayer | Replace optional authorization with signature validation and state checks. Separate Operator and Settlement credentials. Never send a second payment on timeout. |
| Settlement Orchestrator | Retrieve attestations, bind with Admin, submit as Settlement, verify canonical finalized receipts and state 3 before closing records. |
| Treasury Indexer | Index both emitters by chain, address, transaction, log and block hash. Roll back reorgs. Drop memo-based reconciliation. |
| Treasury Guard | Compare custody to accounted using integers, exact deltas and stop domains. Monitor code and proxy implementations separately. |
| Treasury Sync | Version config/contracts.js, shared-config.mjs and caches together. Reconcile existing obligations under the original Vault. |

These integrations, invoice verification and verifiable origin service are pending. No live relayer or existing Vault migration was tested. Migration requires a separate release, per-operation reconciliation and application approval.

The offline adapter test exercises address sorting, application and destination binding, duplicate signature refusal and receipt matching. Foundry exercises the financial path with local roles and doubles. A production service must independently validate events, persist locks, reconcile retries and obtain approved verifier, operator, payout and settlement policies. No production relayer, attestation workflow or live application migration was exercised.
