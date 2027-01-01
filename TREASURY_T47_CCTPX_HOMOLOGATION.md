# T4.7 · Expanded asset review

CCTPx uses the separate CrossChainTokenService. Check the [official addresses](https://developers.circle.com/cctp/expanded-assets/references/contract-addresses) and current service support before any rollout. The structured directory records the active intersection of token IDs and decimals the template can represent. A token being held by the Vault does not enable fulfillment.

|Environment|Expanded candidate origins by domain|Qualification|
|---|---|---|
|Mainnet|EURC 0, 1, 6, 14, 21. cirBTC and WETH 0.|7 read checks. No financial authorization.|
|Testnet|EURC 0, 1, 2, 6, 14, 21. cirBTC and WETH 0.|8 read checks. No financial authorization.|

For both destination deployments and the listed candidate pairs, the RPC inspection checked token precision, code of manager, token and service, resolveTokenManager and resolveTokenAddress. Service code alone does not imply a valid pair. The payload must hash to the signed body and the approved service callback must consume the single-use expectation with the agreed sender, domain, token ID, amount, standard finality and encoded intent ID. No conversion or implicit USDC fee. The only allowed destinationCaller is the Vault. A zero word fails both the reference adapter and Registry.

CCTPxCallbackMock, ConcurrentMulticurrencyAndCCTPx and CancelledCCTPxAfterIsolationAndClosure are synthetic. No live expanded-asset issuance, manager upgrade, fee semantics or callback was qualified. Keep these lanes off. A positive test requires a separately approved source transfer per pair and the mint, callback, beneficiary and reconciliation evidence specified in [CCTP validation](TREASURY_T47_CCTP_HOMOLOGATION.md).

A revision commits to the resolved manager address, its code hash and the service code hash. Resolution must return the expected asset. Recheck at admission and processing, then after callback. Local negative cases cover duplicate callbacks, manager replacement and unrestricted caller. A third party may submit an unrestricted message elsewhere. Such an inbound credit must stay unreconciled. If the official sender cannot encode the restricted caller or a manager changes, keep the pair closed pending evidence and controlled recovery. No fallback to generic mint.

[Evidence and tool versions](tests/treasury/t47-results.json) · [Release gates](TREASURY_T47_MAINNET_READINESS.md)
