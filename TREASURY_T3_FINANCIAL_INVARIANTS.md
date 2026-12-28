# T3 financial properties

All equalities apply to a single asset in its smallest unit at a completed transaction boundary. Use exact integers. The executable evidence is in [Foundry](tests/treasury/T1.t.sol), the [generator matrix](tests/treasury-t1.mjs) and [adapter test](tests/treasury/adapter.test.mjs). Finite testing cannot prove all reachable states.

## Accounting

Let C be actual custody, K reconciled accounting capital including quarantined receipts, L locked gross, R retained unpaid fees, F unwithdrawn earned revenue, E escrow, S surplus and M minimum reserve. If C is below K, available liquidity is zero. Otherwise it is max(0, K − L − R − F − E − S − M). Rebalancing uses target instead of M. An unsolicited positive C − K has no effect. K increases for verified deposits, collected fees, incoming payments and approved direct reconciliation. It decreases by actual sends. Reclassifying surplus never increases K.

For gross g, fee f = floor(g × bps / 10000), net n = g − f. Payment reduces K by n, removes g from L, adds f to R and g to pending. Subtracting pending again would double-debit liquidity. Every partial receipt increases K and E by the credited amount. Excess increases K and S equally. Only full financial coverage releases E, clears pending, reclassifies R as earned revenue and releases scope capacity. Outstanding receivables per intent equal gross minus cumulative credit after payment. Pending principal includes funded but unfinalized amounts. Earned is cumulative. Revenue available is net of withdrawals and refunds. On Arc A holds native 18-decimal units while B observes floor(native / 10^12). Never sum both interfaces.

| Property | Executable evidence |
| --- | --- |
| No credit from a declaration, deficit or direct donation | testDirectDonationAndGovernedReconciliation, testDeficitAndDonation, testRestoreWithoutMintAndLateCircle |
| Exact coverage, single payment, no duplicate proof or income | testCommitments, testCctpAndAccounting, testPartialRequiresFundedRecovery, testExcessAndMaliciousDependencies |
| Unique source event, network binding and nonce | testSignedNonceCannotBeReassigned, testDigestReplayEpochAndDestination, testCorrectionRetiresNonceAndRequiresDelay |
| No double-counted Arc asset, no unlimited approval | testArcFundingDustAndRealConstructor, testAssetsLimitsHistoryAndUnknownRecovery, testFundingRoundTripAndAllowance |
| No withdrawal of committed capital | testCommitments, testFuzzConcurrent, invariantSolvency |
| Preserved daily usage, conservative window and no guardian increase | testAssetsLimitsHistoryAndUnknownRecovery, testRollingMidnight, testDailyLimitAndAtomicFailure |
| Bounded operator exposure and revoked authority | testGovernedScopeAndOperatorRevocation, testVerifierQuorumRotationAndPaidRecovery |
| Independent incidents and limited recovery | testIncidentPersistsAndGuardianRevocationCannotBeVetoed, testStopDomainsHoldAndRelease |
| Outstanding debt survives configuration changes | testTimelockRiskCloseAndGlobal, testPartialRequiresFundedRecovery, testVerifierQuorumRotationAndPaidRecovery |
| Callback and failed execution rollback | testNativeReentryAndRollback, testExternalControlAndRetry, testExcessAndMaliciousDependencies, testTokenBehaviorAndFees |

The stateful handler performs reservations, cancellation and fulfillment with fixed initial USDC. In that restricted model free + locked + pending equals 90 USDC with 10 USDC floor and locked + pending at most 80. Settlement, revenue and recovery are tested separately. The equality is not a universal identity for arbitrary deposits or revenue changes. Tests interleave serial EVM transactions. They cannot exclude miner ordering, correlated key compromise or dishonest token implementations.
