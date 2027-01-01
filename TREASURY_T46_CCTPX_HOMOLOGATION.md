# T4.6 · Expanded asset review

CCTPx uses the separate CrossChainTokenService. Check the [official addresses](https://developers.circle.com/cctp/expanded-assets/references/contract-addresses) and current service support before any rollout. The structured directory records the active intersection of token IDs and decimals the template can represent. A token being held by the Vault does not enable fulfillment.

|Environment|Expanded candidate origins by domain|Qualification|
|---|---|---|
|Mainnet|EURC 0, 1, 6, 14, 21. cirBTC and WETH 0.|7 read checks. No financial authorization.|
|Testnet|EURC 0, 1, 2, 6, 14, 21. cirBTC and WETH 0.|8 read checks. No financial authorization.|

For both destination deployments and the listed candidate pairs, the RPC inspection checked token precision, code of manager, token and service, resolveTokenManager and resolveTokenAddress. Service code alone does not imply a valid pair. The payload must hash to the signed body and the approved service callback must consume the single-use expectation with the agreed sender, domain, token ID, amount, standard finality and encoded intent ID. No conversion or implicit USDC fee. A zero or Vault caller is accepted for the expanded service envelope. Require a Vault-bound caller for production qualification and test the race with unrelated transmitters before any activation.

CCTPxCallbackMock, ConcurrentMulticurrencyAndCCTPx and CancelledCCTPxAfterIsolationAndClosure are synthetic. No live expanded-asset issuance, manager upgrade, fee semantics or callback was qualified. Keep these lanes off. A positive test requires a separately approved source transfer per pair and the mint, callback, beneficiary and reconciliation evidence specified in [CCTP validation](TREASURY_T46_CCTP_HOMOLOGATION.md).

[Evidence and tool versions](tests/treasury/t46-results.json) · [Release gates](TREASURY_T46_MAINNET_READINESS.md)
