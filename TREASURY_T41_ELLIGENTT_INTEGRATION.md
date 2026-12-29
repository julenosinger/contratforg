# Elligentt integration handoff

Read-only inspection at `ee96454ebd468e069599d18f81333554e78b96ec`. config/contracts.js and functions/api/shared-config.mjs still point to `0xbfC9E8F79bd30b912081ae88F9ad0A515F08c2F1`. No address, application file or merchant rate changed. Keep both versions in separate index namespaces during any future migration.

| Consumer | Required adaptation |
|---|---|
| Treasury overview, Vault, liquidity, risk | Read real custody, accounted capital, books, outstanding, progress, free liquidity, incident mask and scopes by chain and asset. Never subtract pending twice or combine native and token USDC. |
| shared/treasuryGuard.js, treasurySync.js, treasuryIndexer.js | Pin chain, instance addresses, policy version and finalized block. Key events by chain, tx hash and log index. Rewind reorgs. Compare canonical balances with receipts before exposing free capital. |
| Turbo Bridge and shared/CCTPV2InboundEngine.js | Reserve an application and ID before burn. Use the exact recipient, caller and hook. Derive issuer, source log and nonce from the finalized event and Circle message. A direct user mint is a different workflow. |
| functions/api/relayer.js | Replace direct fulfillAndPayWithFee as entry point. Gather independent verifications, send E.authorize, lock gross then pay net once. Only the signed operator executes. |
| functions/api/relayer/mint.js and core/settlement.mjs | Replace memo-wrapped direct receiveMessage for Vault obligations. Bind the authorized nonce and deliver through B.receiveCctp. Require finalized progress and proof before marking paid debt settled. |
| Payment Links and invoices | Assign one canonical operation across linked services. Persist the first charge decision before checkout. Separate platform receipt, invoice existence and settlement. |
| Send Assets, MultiSend and Crosschain | Reconcile batch IDs, item IDs, gross units and protocol charges. Review flat single-send amounts separately. Never infer a collectible second fee from a second UI surface. |
| Analytics and functions/api/treasury/fees.js | Replace floating aggregates and estimated link fees with integer amounts per token, payer, module, operation and fee version. Track received, refunded, withdrawn and pending separately. |
| Gateway and unified balances | Separate off-chain/remote claims from Arc custody. No Gateway balance confirms B reimbursement. |

config/fees.js supplies 100/5/200/200/20/20 bps and crosschain rate 0.001. core/quote-engine.mjs rounds calculated fees, while B floors integer amounts. Test boundaries before exposing a quote. Audit fallback literals and the independent standard bridge rate. Use [planFee and relayPlan](tests/treasury/adapter.mjs). The quote adapter rejects previously billed or uncertain states. This local test leaves distributed locking and transactional collection in the future Elligentt backend.

## Verifier interface

Supply a pinned receipt, canonical block hash, log position and decoded event, independent source and destination RPC observations, full raw message and application invoice/authorization record. Require independent review of economic intent, issuer and finality. Compare every [Order field](contractforge-deploy/treasury-t1/registry.js). Admin signs the EIP-712 digest first. Append exactly the threshold of 65-byte signatures sorted by recovered verifier address. Reject stale epochs, duplicated keys and substituted receipts. E permits 2–8 verifiers, threshold 2 through count. Two of three was exercised. Different addresses do not establish organizational independence. Retain review preimages and chain-specific revocation procedures.
