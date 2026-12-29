# Financial assertions and evidence

Per asset let H be real custody, C accounted capital and K locked + retained + unspent revenue + minimum + escrow + surplus. With H ≥ C ≥ K available is C − K. Otherwise free liquidity is zero. Direct donations increase H only. An exact recognized deposit increases both H and C. Failure to cover a payment reverts. A forced balance deficit needs investigation even if the free view returns zero.

| Invariant | Executable evidence in [T1.t.sol](tests/treasury/T1.t.sol) |
|---|---|
| Free + reserved + outstanding = 90 USDC under the no-reimbursement handler with 100 deposited, minimum 10, no other changes | invariantSolvency and Flow, randomized reservation, cancellation and out-of-order payment |
| An external donation never becomes a fresh credit. Batch replay or transfer mismatch reverts. | testFuzzFreshBatchAndDonation, testBatchCreditRequiresFreshBalance, testBatchBoundAndEmergency |
| Zero reserves preserve clocks and solvency. No midnight reset under rolling. | testRollingVaultAndStructuralHeadroom and testRollingMidnight |
| Signed event, nonce, asset, amount and terms cannot be swapped or paid twice | testDigestReplayEpochAndDestination, testRevisionsShareExposureAndNonces, testSignedNonceCannotBeReassigned |
| Full funded coverage precedes settlement. A second receipt cannot double fee income. | testPartialRequiresFundedRecovery, testRestoreWithoutMintAndLateCircle, testRetirementPreservesIsolation |
| Signed fee and partial bill survive price changes. Duplicate obligation rejected across modules. | testStructuralFeeAndServiceCollision and testFeeLifecycle |
| No unilateral signer, Guardian or verifier can authorize ordinary payments | testGuardianAndEpoch, testVerifierQuorumRotationAndPaidRecovery, testEightVerifiersDoNotRequireEightSignatures |
| Debt persists when authority changes | testMigrateGovernanceWithUnsettledOrder |

A payment removes the net from C, releases gross locked, records gross pending and retains the fee. Do not deduct pending again. Funding increases C and escrow. Finalization releases escrow and retained, converts the fee to revenue and clears pending exposure. Excess never enters fee totals. An outgoing refund or withdrawal consumes the remaining receipt and outflow allowance.

The invariant handler is bounded and covers one mock asset. These are executable regression properties, without formal proof across every asset, dependency, schedule or consensus failure.
