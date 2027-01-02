# T4.9 · Read-only consumer review

The pinned consumer reference is julenosinger/Eligentt at ee96454ebd468e069599d18f81333554e78b96ec. The 14 reviewed file digests match the recorded reference in elliFiles. The existing Vault address and repository are unchanged. See the [separate integration plan](TREASURY_T49_INTEGRATION_PLAN.md).

|Consumer|Wire result and required behavior|
|---|---|
|config/contracts.js, shared-config and index|Three-asset fixture retains 30 function and 13 event entries. Check ABI outputs, mutability and indexed fields per deployment. 41 distinct controlled selectors verified separately against compiled dispatch.|
|Turbo Bridge and relayer|Legacy fulfillment is downstream of the signed order and reservation. No arbitrary recipient, gross or fee. Keep None=0, Created=1, Fulfilled=2, Settled=3 and Failed=4. Failed may carry a beneficiary claim.|
|Mint and CCTPV2InboundEngine|The previous mint code passes msgHash to usedNonces. Replace with bytes 12–43 of the actual message. Check expected binding and call the Vault, not a direct generic mint.|
|Settlement and Treasury Guard|Observe actual receipts, proof consumption, remaining balance, escrow and pauses. Distinguish finalized debt from network delivery. Fail closed when dependencies drift.|
|Quote Engine, Treasury Fees, Payment Links, Invoices, Send Assets, MultiSend and Crosschain|Use integer floor, a canonical economic leg, current route/app policy and one collection writer. Existing floating point or already billed paths require migration.|
|Treasury Sync and Indexer|Key by chain, contract, block hash, transaction, log and revision. Rewind on reorg. Do not add native and ERC-20 USDC mirrors. Reconcile actual custody, not just events.|

EIP-712 still uses ContractForge Treasury version 4, destination chain and verifying Vault. Use the exact Order schema in registry.js, adapter.prepare and the current permission epoch. Service billing now rejects additional aliases. The new successor endorsement is a separate digest. ABI tests do not constitute an end-to-end execution of the existing consumer.

Recompute the versioned handover and dependency subjects. Reject unrestricted expanded messages before initiating transfers, derive source evidence independently and collect signatures for the exact recovery digest after review. Replace backend-only charge retries with shared journal queries. Existing addresses remain untouched. The 43 legacy ABI entries and 41 governed dispatch checks are interface evidence only.

## V6 consumer delta

Current deployments must retain their existing address and ABI. Do not call the new selectors on them. A later adapter must distinguish historic and ordinary messages, validate a finalized destination event independently and address E.recoverMint only for an approved existing transfer. B.bookMint is an internal component boundary. Index HistoricalMint, Credit or UserEscrow, surplus, fee accrual, Reimbursed and IntentSettled separately. A historical recognition can leave an unsettled remainder. No new generic financial route or unrestricted selector was added to governance.

The compatibility fixture matches the ABI and the controlled dispatcher. The existing backend still lacks the complete authorization, receipt, observer and collector protocol. A legacy call without a correct order cannot fulfill. Direct substitution remains blocked until application-level behavior is tested. No production consumer was changed.

## T4.9 behavioral change

reconcile(address,uint256,bool) retains its wire signature. False now requires an independently approved and staged direct credit. There is no fallback to a raw balance delta. True only releases classified surplus. Add quarantine(address), Attributed and CreditPermit to the index. Evidence adds attestCredit and a Vault-only takeCredit. The public methods were compared offline between the two versions of each of A, B, R and E on both compilers, including outputs, mutability, event indexing and legacy 30 + 13 interface entries.

Do not change the live consumer address. The old relayer does not supply the new attribution proof, ledger or quorum orchestration. No production service integration or cutover occurred.

[Structured evidence](tests/treasury/t49-results.json) · [Release gates](TREASURY_T49_MAINNET_READINESS.md)
