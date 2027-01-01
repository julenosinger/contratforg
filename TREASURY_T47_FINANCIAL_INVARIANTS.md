# T4.7 · Accounting and solvency

Work in one asset and one canonical height. Never add token quantities across denominations. Actual custody must cover recognized capital. Let C be Vault capital and K the sum of locks, retained fees, earned but undistributed revenue, beneficiary escrow and surplus. Spendable liquidity is max(0,C − K − reserve) only while custody covers C. Pending receivables have already left custody. They never increase available funds or get subtracted twice. A deficit closes spending even at a zero floor.

|Invariant|Exercise|
|---|---|
|Locked or retained value cannot be withdrawn. Deficits and donations cannot create credit.|Commitments, DeficitAndDonation, FuzzConcurrent, invariantSolvency|
|Payment is unique by intent, source event, nonce and destination. Release happens once after full funding.|DigestReplayEpochAndDestination, SignedNonceCannotBeReassigned, PartialRequiresFundedRecovery, GloballyConsumedBinding|
|Every refund and revenue withdrawal consumes real receipts.|FeeLifecycle, FuzzServiceLeg, FuzzFeeBound, continuity.test, assurance.test|
|Rolling history survives policy change. Fixed ceilings bind. Unlimited retains finite operational controls, full precision bounds and fee ceiling.|RollingVaultAndStructuralHeadroom, NoRetroactivePaymentOrSilentReset, FuzzGrowth, invariantGovernedCapital|
|Unknown deposits need recognition. Recovery credit cannot pay twice.|BatchCreditRequiresFreshBalance, FuzzFreshBatchAndDonation, FuzzFundedOrphan|
|Arc native 18 and ERC-20 6 share one balance.|ArcScaleAndDust, ArcFundingDustAndRealConstructor, consolidate in continuity.test|

On Arc only, floor native units by 10^12 to compare mirrors. Track the remainder separately. Consolidation adds A and B once, never their mirrors. Other assets retain their own precision. Checked arithmetic can revert at type limits. Zero reserve is not a disabled operation or an unlimited operational grant. Technical ceilings include supply, uint widths, daily buckets, gas and message constraints. Bounds are empirical across both compilers, including 16,384 stateful calls per compiler. No formal proof is claimed.

Additional checks cover exact native recipient change including dust, live temporary allowance, source creation order, manager continuity, stable quorum and single dispatch after restart. Foundry generated 4,096 fuzz inputs and 32,768 invariant calls per compiler. Journal tests check that a reorg freezes further consumption of disputed receipts. These are sampled properties.

[Evidence and tool versions](tests/treasury/t47-results.json) · [Release gates](TREASURY_T47_MAINNET_READINESS.md)
