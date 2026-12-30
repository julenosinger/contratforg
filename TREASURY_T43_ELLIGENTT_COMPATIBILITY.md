# AUD-T42-02 and AUD-T42-04 · Integration contract

Elligentt was inspected at `ee96454ebd468e069599d18f81333554e78b96ec`. File fingerprints are in [results](tests/treasury/t43-results.json). Its existing Vault remains `0xbfC9E8F79bd30b912081ae88F9ad0A515F08c2F1`. No production endpoint was changed. Relayer incompatibility remains a high release blocker. Nonce handling has medium severity.

| Elligentt dependency | Required change before cutover |
| --- | --- |
| index.html, TREASURY_VAULT_ABI near 45622 | Keep legacy read shapes. Display authorization, reservation, paid, pending, settled, failed and refundable separately. Import owner, evidence and directory ABIs with verified chain and code. |
| config/contracts.js | Pin addresses per chain and deployment version. Keep legacy records keyed by their original contract. |
| config/cctp.js | Keep domain 26 distinct from chain 5042. Select issuer, environment and finality per authorized route. Never derive fees or availability from one global maximum. |
| config/fees.js and functions/api/shared-config.mjs | Reconcile fixed charges, percentage rates, collector, module identities, asset units and signed fee policy. Never stack a platform default over a service fee. |
| functions/api/relayer.js 168–196 | Operator membership and state alone cannot authorize a payment. Current direct fulfillment omits signed registration and locking. A state ≥ 2 includes Failed. |
| functions/api/relayer/mint.js 211–219 | Replace the full-message hash lookup with the bytes32 nonce. Route through the Vault. Direct or Memo-wrapped transmitter calls can leave unbooked funds or fail the designated caller check. |
| functions/api/core/settlement.mjs | Replace delegation to the existing mint endpoint. Persist the financial debt independently of relayer success, with partial amounts, escrow, reorg rollback and final receipt checks. |
| functions/api/core/quote-engine.mjs 25,57–61 | Replace floating-point rounding with the integer fee policy. Use strings for transport. |
| functions/api/treasury/fees.js | Reconcile authenticated bills and received amounts by application, payer, operation, asset and version. Do not infer receipts from configured percentages. |
| shared/treasuryGuard.js | Gate on correct Vault, policy epoch, role, pause mask, voted route, exposure and available liquidity. A raw balance is insufficient. |
| shared/treasurySync.js | Synchronize the same finalized block and roll back orphaned events. Separate physical, accounted, withheld, disputed and spendable capital. |
| shared/treasuryIndexer.js 212,311 | Memo evidence and balance comparisons cannot establish reimbursement. Index Bound, MessageBound, Mint, Credit, UserEscrow, Restored, Reimbursed, IntentSettled, Revenue and Disbursed with block hash and log index. |
| shared/CCTPV2InboundEngine.js 152–207 | A wallet mint recipient and a plain burn cannot deliver the required Vault correlation. Use the dedicated hook path below. Preserve ordinary wallet transfers separately. |

## Reference orchestration

1. Pin destination and source environments, ordered version, application ID, current permissionEpoch, fee version, operational roles and route state. Obtain user agreement on beneficiary and failure handling. Prepare the intent ID before the burn. For USDC require the Vault as caller and mint recipient, with exactly the 32-byte intent ID as hook. For CCTPx commit to the exact service payload and callback. Never sign an unverifiable body.
2. Each verifier independently checks finalized receipt, chain, canonical block hash, trusted emitter, log index, decoded payer, event economics, destination and Circle message. `adapter.mjs::sourceLog` correlates the log. A trusted chain-specific decoder must verify its contents and finality. Neither the source transaction hash nor the log index is conveyed by the Circle header.
3. Build `prepare(order,5042,vault)` and compare its digest with Evidence.digest. Collect admin and at least the configured quorum of distinct, sorted verifier signatures. `relayPlan` returns ordered calls. Await a canonical successful receipt for every step. Admin and verifier signatures attest a decision and remain a trust assumption.
4. Submit `Evidence.authorize`, then the named operator calls `Vault.lockLiquidity` and `Vault.fulfillAndPayWithFee` on the exact gross, fee, asset and beneficiary. The net leaves custody, gross becomes pending, and fee remains withheld. Reject any change to the operation. Failed attempts must resume from finalized state.
5. Admin binds the signed Circle nonce. Obtain the attestation, inspect it against the pinned route and previous binding, and simulate `Vault.receiveCctp` from the settlement address. A nonce already used triggers receipt reconciliation. RPC failure triggers another read. Neither authorizes another payment.
6. Verify Mint, proof, progress and balances. Fully funded orders settle when allowed, otherwise call `finalize` after governance resumes settlement. A partial requires funded completion. Only settlement releases paid exposure and recognizes fees. Cancelled flows follow [user escrow recovery](TREASURY_T43_CCTP_RECOVERY.md). Use the original version when recovering an old receipt.

[Offline signing plan](tests/treasury/adapter.mjs) and [receipt adapter](tests/treasury/cctp43.mjs) are reference modules with unit tests. They contain no production signer or transaction sender. A production service still needs independent RPCs, finality adjudication, canonical event decoders, durable uniqueness, a signing ceremony and reconciliation of old obligations.
