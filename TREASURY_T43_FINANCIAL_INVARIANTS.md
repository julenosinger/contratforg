# Balance sheet and invariants

All quantities below belong to a single destination asset. Let H denote physical balance, C accounted balance, L locked gross, T retained fees on unpaid receivables, R undistributed revenue, E settlement plus cancellation escrow, S quarantined surplus and F the operating minimum.

- With H ≥ C, available = max(0, C − L − T − R − E − S − F). A physical deficit returns zero available and blocks withdrawals against the deficient balance. A donation raises H alone. Reconciliation cannot raise C above H.
- The paid net has already left C. Gross pending reimbursement constrains exposure, not available custody a second time. A paid order cannot be unlocked. A failed order cannot be fulfilled.
- Exact credits increase C. Partial settlement increases E and preserves pending gross. Finalization requires full funded gross, releases E once, reclassifies T to earned revenue, and clears pending. Extra credits enter S. Restoring funds requires a real pull.
- After cancelled receipt, C and E rise by the actual amount. A claim lowers both by the same amount. There is no change in available, pending or revenue. E is shared only as an aggregate. User rights remain keyed by ID. A late receipt cannot reissue previously released exposure.
- Sum of withdrawals and refunds for each receipt ≤ actual received ≤ billed. A fee version change does not rewrite an existing signed order. The global durable uniqueness rule is a backend responsibility across applications.
- Replacing limits, membership or versions never resets spent buckets. Existing pending and locked gross constrain risk reductions. A zero target does not cancel any obligation. Arc native dust survives all exact multiples of 10^12 used by the funding bridge.

## Evidence and limits

| Property | Reproduction in tests/treasury |
| --- | --- |
| Independent balance model | Ledger and invariantGovernedCapital model deposits, donations, withdrawals, rolling usage and delayed policy updates |
| Concurrent solvency | Flow and invariantSolvency reconcile free + locked + pending to 90 USDC under the specific modeled reserve and terms |
| Integer extremes | testFuzzGrowth, testMaxScopeRouteAndSettlement, testFeeMaxAndImmutableCeiling, testArcScaleAndDust |
| Escrow, insolvency and delayed receipts | testDeficitAndDonation, testPartialRequiresFundedRecovery, testCancelledCircleReceiptEscrow, testClosedAssetSurplusRecovery |
| Race order and replay | testFuzzConcurrent, testConcurrentMulticurrencyAndCCTPx, testSignedNonceCannotBeReassigned, testExpiredAfterBurn |
| Trust and emergencies | testSourceGovernance, testRosterBothDirections, testStopDomainsHoldAndRelease, testExcessAndMaliciousDependencies |

Each compiler ran two independent invariant campaigns of 128 × 64 calls and three fuzz campaigns of 512 cases. These are finite state samples. A dishonest balance getter, a frozen asset, loss of quorum or permanent denial by external dependencies can still prevent progress.
