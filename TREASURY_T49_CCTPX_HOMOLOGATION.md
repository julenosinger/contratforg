# T4.9 · Expanded asset review

CCTPx uses the separate CrossChainTokenService. Check the [official addresses](https://developers.circle.com/cctp/expanded-assets/references/contract-addresses) and current service support before any rollout. The structured directory records the active intersection of token IDs and decimals the template can represent. A token being held by the Vault does not enable fulfillment.

|Environment|Expanded candidate origins by domain|Qualification|
|---|---|---|
|Mainnet|EURC 0, 1, 6, 14, 21. cirBTC and WETH 0.|7 read checks. No financial authorization.|
|Testnet|EURC 0, 1, 2, 6, 14, 21. cirBTC and WETH 0.|8 read checks. No financial authorization.|

For both destination deployments and the listed candidate pairs, the RPC inspection checked token precision, code of manager, token and service, resolveTokenManager and resolveTokenAddress. Service code alone does not imply a valid pair. The payload must hash to the signed body and the approved service callback must consume the single-use expectation with the agreed sender, domain, token ID, amount, standard finality and encoded intent ID. No conversion or implicit USDC fee. For a new mint the only allowed destinationCaller is the Vault. Outside the historical receipt path, a zero word fails both the reference adapter and Registry.

CCTPxCallbackMock, ConcurrentMulticurrencyAndCCTPx and CancelledCCTPxAfterIsolationAndClosure are synthetic. No live expanded-asset issuance, manager upgrade, fee semantics or callback was qualified. Keep these lanes off. A positive test requires a separately approved source transfer per pair and the mint, callback, beneficiary and reconciliation evidence specified in [CCTP validation](TREASURY_T49_CCTP_HOMOLOGATION.md).

A revision commits to the resolved manager address, its code hash and the service code hash. Resolution must return the expected asset. Recheck at admission and processing, then after callback. Local negative cases cover duplicate callbacks, manager replacement and unrestricted caller. A third party may submit an unrestricted message elsewhere. Such a credit stays unclassified unless the V6 historical evidence requirements below are met. If the official sender cannot encode the restricted caller or a manager changes, keep the pair closed pending evidence and controlled recovery. No fallback to generic mint.

## Historical service receipts and test plan

A historical-only recognition can match a consumed zero caller envelope after an independently proven transfer. It does not execute a callback or authorize new deliveries. The reviewed pin commits the original revision and current live resolution. HistoricalManagerChange exercises rejection of a stale review after the manager changes followed by a newly scoped approval. The service remains a trusted external dependency.

After separate approval, test one Sepolia to Arc Testnet EURC pair only if both official services support the exact caller, callback and body. Use the recorded service, manager, asset ID, token and six decimals on each network. Minimum arithmetic unit is 0.000001 test EURC. Confirm the protocol minimum, fee and available test issuance before budgeting up to 1 test EURC. Require approval for both gas budgets estimated as for USDC plus callback execution. No current usable quote was obtained. Check the locked order, one exact callback, delta, nonces, creditor and isolated-lane handling. Capture pre/post manager pins. If policy, token or callback changes stop and reconcile the original proof. Do not switch asset or try a generic mint. Close the lane after all obligations clear. Repeat independently per asset, origin and finality.

## Intake

Use the T4.9 resolved dependency snapshot for both service and managed assets. Reject transfer-only, unsolicited or issuer-generated evidence as a direct institutional credit. Maintain the same per-event journal used by historical recovery. No newly enabled asset, manager or service is inferred from these reads. The private Vault starts with EURC and cirBTC custody only.

[Structured evidence](tests/treasury/t49-results.json) · [Release gates](TREASURY_T49_MAINNET_READINESS.md)
