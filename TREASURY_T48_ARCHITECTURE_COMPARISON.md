# T4.8 · Selection of the deployment model

|Property|A · Embedded children, selected|B · Separate helpers, rejected|C · Versioned factory, rejected|
|---|---|---|---|
|Shanghai .24 A and B runtime|21941 / 23706|21941 / 23706 in sizing experiment|Would be unchanged if product runtime identical|
|A and B init including arguments|46733 / 47055|23919 / 27730 lower-bound only. R and E still 22881 / 19519|Factory does not exempt each creation from chain limits|
|Gas|Measured in [sizing](TREASURY_T48_BYTECODE_OPTIMIZATION.md)|Four creations, minimum runtime deposits alone 4,388,200 / 4,741,200 for parents at 200 per byte. No safe deployment measured.|Additional deployment, calldata and hashing costs. No gas claim without a tested version.|
|Binding and substitution|Each parent constructs its own child. Verify constructor result.|Requires authenticated prebinding, exact code and chain, single use and predicted parent address. A bad child could lie about its owner.|Salt and code precommit plus initialization checks and explicit end of authority needed. More code to authenticate.|
|Reproducibility and ABI|Two reviewed inputs, existing deployment UX and legacy ABI|Child address constructor changes, more recovery checkpoints and new SDK inputs|Factory addresses and code versions per network, plus deterministic salt and nonce recovery in SDK|
|Coverage|Local matrix for both profiles|Compile comparison only, unsafe for use|Design analysis only. Deployment and ecosystem compatibility unproven|

For the split estimate, change A to receive a child address and check its code length in place of new R. Add a child address to B and check E.vault against address(this) in place of new E. Nothing else was changed for the measurement. This deliberately measures a lower bound, not a secure binding. Current children derive identity from construction. Predeployment would bind the wrong creator. No split output was shipped. A factory could stage creation by code hash but does not reduce the Vault runtime. The selected method preserves the Elligentt A/B sequence and avoids a partially initialized child. Future modularization requires a new threat model and independent review.

[Structured evidence](tests/treasury/t48-results.json) · [Release gates](TREASURY_T48_MAINNET_READINESS.md)
