# Elligentt compatibility and integration

Reference checkout `julenosinger/Eligentt` at `ee96454ebd468e069599d18f81333554e78b96ec`, read only. No change to the live reference `0xbfC9E8F79bd30b912081ae88F9ad0A515F08c2F1`. The new builders produce separate candidate deployments.

## Contract surface

[Legacy fixture](tests/fixtures/treasury-abi.json) covers 30 functions and 13 events for the three-token profile. The compiler test checks canonical signatures, outputs, mutability and event indexing. Optional wrappers depend on the selected assets. A successful interface comparison is only a prerequisite for a behavioral migration.

| Consumer | Required integration |
|---|---|
| Treasury views and indexer | Read actual, accounted, available, reserved, receivable, escrow, earned, withdrawn and quarantined separately. Keep states None 0, Created 1, Fulfilled 2, Settled 3, Failed 4. Track reconciliation separately |
| Deposit and withdrawal UI | Use base units and the correct role. Raw transfers remain unrecognized. Spending depends on policy, coverage, stops and consumption |
| Bridge and relayer | Obtain independent finalized log evidence, epoch, route version, source token, nonce, amount and verifier quorum. Authorize through Evidence, reserve, then pay the signed beneficiary. A direct call to fulfill cannot create its own intent |
| Settlement and mint console | Bind the Circle nonce to the signed intent. Submit the correctly hooked message and attestation through the Vault. Verify receipt deltas, reconciliation state and finality before completing the job |
| Payments and fee reporting | Persist one canonical application and operation key. Select one billing path per service. Snapshot the version and calculate floor in base units. A quote, memo or voluntary payment alone cannot prove a sale |
| Risk, analytics and automation | Fetch policy, presence bit, consumption, outstanding exposures and route revisions at the same finalized block. Use bigint or decimal strings. Never sum unlike tokens |

## Administrative differences

Read `UNLIMITED_STRUCTURAL_CAPACITY()` from verified T4.2 principals. T4.1 lacks that getter. Do not identify an unknown deployment solely by a failed call. Install each exported ABI, including the directory and Evidence. Regenerate all selector permissions, proposal bytes, scheduled hashes and simulations.

- A drops the commercial hard and absolute ceiling getters in Unlimited. Use `maximum`, `daily`, `effective`, and `OperatingLimits`. `restrict` takes uint256 amounts. Register and Configure payloads are specified in [capacity](TREASURY_T42_UNLIMITED_CAPACITY.md).
- B uses `addAsset(address,uint8,bytes32)` and its AssetControl event no longer supplies a ceiling. The fifth policy field becomes an enrollment boolean. Read the operating amounts from limits. A stale policy decoder could misread a boolean as a one-unit ceiling.
- Evidence uses `configureRoute(uint32,address,uint32,uint256,uint8,bool)`. The registry change call and revision amount also widen. Scope values are raw with a presence bit. Reconstruct signatures and proposal hashes from the exported artifacts. Do not reuse an old scheduled change.
- EIP-712 version 4 and the signed Order shape remain. The destination chain, new verifying address and permission epoch are essential. See [offline adapter](tests/treasury/adapter.mjs). `planFee` defaults to Fixed. Pass `capacity: 'unlimited'` only after checking the target.

## Known application gaps

In the reference checkout inspect `functions/api/relayer.js` near the direct fulfillment and `functions/api/relayer/mint.js` around the usedNonces check. The current mint path uses a hash of the whole message. CCTP V2 encodes a bytes32 nonce at byte offset 12. Parse bytes [12,44) only after confirming the version, length and route. Match the authorized nonce and check the appropriate transmitter. Reconcile the destination receipt instead of equating a used nonce with a payment. See [Circle message specification](https://developers.circle.com/cctp/references/technical-guide).

Check the quote engine's decimal rounding against Solidity floor. With 199 base units at 100 bps the contractual fee is 1, while nearest rounding produces 2. The adapter returns 198 net for Turbo. Apply parity fixtures across Payment Links, Invoices, Send Assets, MultiSend, Crosschain and Turbo before enabling billing. These are application integration tasks for a separate release. No live backend or commercial policy was changed.
