# T4.6 · Funded settlement

The Vault can operate without a Circle destination. Use a scoped policy for each source chain, local asset and application. Governance reviews the service, emitter, remote token, cap and evidence hash. Configuration checks the expected previous version. The commitment covers the local chain, policy contract, scope, revision and calldata. Suspension advances the revision. The emitter list alone is a weaker legacy trust model.

Independent observers must validate finality, canonical transaction, event index, origin, beneficiary and amount. The accepted order needs the current Admin and verifier quorum. A version-zero funded order has no Circle nonce, finality, burn or Circle fee. It cannot enter a reserved Circle channel. A payment creates debt. settleLiquidity pulls tokens from an authorized settlement role, or use settleNative on a native build. No arbitrary balance observation clears debt. Recovery-only orders require the [escrow procedure](TREASURY_T46_FINANCIAL_RECOVERY.md).

Local cases include SourceGovernance, HistoricSourceReviewAndFundedEscrow, NativeFundedRecovery, FuzzFundedOrphan and PairGovernanceOutsideArc. The 21-chain matrix exercises creation, not individual service integrations. Off-chain source adapters, production verifiers, reliable settlement counterparties and finality policies remain unqualified. Native non-EVM event normalization is planning support only.

[Evidence and tool versions](tests/treasury/t46-results.json) · [Release gates](TREASURY_T46_MAINNET_READINESS.md)
