# T4.9 · Settlement backed by received capital



The Vault can operate without a Circle destination. Use a scoped policy for each source chain, local asset and application. Governance reviews the service, emitter, remote token, cap and evidence hash. Configuration checks the expected previous version. The commitment covers the local chain, policy contract, scope, revision and calldata. Suspension advances the revision. The emitter list alone is a weaker legacy trust model.

Independent observers must validate finality, canonical transaction, event index, origin, beneficiary and amount. The accepted order needs the current Admin and verifier quorum. A version-zero funded order has no Circle nonce, finality, burn or Circle fee. It cannot enter a reserved Circle channel. A payment creates debt. settleLiquidity pulls tokens from an authorized settlement role, or use settleNative on a native build. No arbitrary balance observation clears debt. Recovery-only orders require the [escrow procedure](TREASURY_T49_FINANCIAL_RECOVERY.md).

Local cases include SourceGovernance, HistoricSourceReviewAndFundedEscrow, NativeFundedRecovery, FuzzFundedOrphan and PairGovernanceOutsideArc. The 21-chain matrix exercises creation, not individual service integrations. Off-chain source adapters, production verifiers, reliable settlement counterparties and finality policies remain unqualified. Native non-EVM event normalization is planning support only.



## Test boundary

NativeFundedRecovery verifies a failed order, exact contribution and beneficiary release on a non-Arc EVM. NativeQuarantineBindsTopLevelPayment separately measures an unsolicited payment, requires fresh governed authorization and credits only the authenticated value. ExactPullAndZeroFee checks funded ERC-20 settlement with a direct debit. Never convert a direct credit into proof of settlement. Use the dedicated pull or exact native value against the original obligation. No cross-token conversion or unsupported bridge settlement is implied.

Funded recovery is tested locally. The observer remains trusted to establish the original event, source commitment, issuer identity and rightful beneficiary. No real bridge, public transfer, inbound key or external settlement integration has been approved.

[Structured evidence](tests/treasury/t49-results.json) · [Release gates](TREASURY_T49_MAINNET_READINESS.md)
