# T4.8 · Engineering security review

This is an internal implementation review. The following decisions apply to all supported EVM builds where the relevant mechanism is enabled.

|Issue|Action and test|Remaining exposure|
|---|---|---|
|Historical source no longer current|Resolve the committed version only for reviewed escrow. HistoricSourceReviewAndFundedEscrow.|A pre-lane commitment now survives conflicting registration. Missing provenance still blocks release.|
|New selective incident hidden under an existing broad stop|Invalidate policy schedules and stale nominations when each independent restriction begins. SelectiveStopInsideGeneralFreezeInvalidatesSchedule.|Repeated legitimate freezes can delay work.|
|Different successor can mimic getters|Require exact code and roster review plus financial endorsement in managed builds. DifferentPolicyHandoverAndDepositRevocation.|High impact if the approvers collude or underlying proxy changes.|
|Unchanged token code with changed precision|Pin decimals on balance paths. SameCodePrecisionDriftIsRejected.|Denial of service on issuer change. A malicious token may lie.|
|Cross-app billing alias|Reject repeated service operation and canonical transfer collision. RouteFeeAndAliasCollision and assurance.test.|Global aliases and backend enforcement still require coordinated integration.|
|Stale build and wrong owner|Bind compiler, chain, runtime, roster, initial owner and dependencies. assurance.test and Wide browser.|Provider and confirmation race, external implementation updates.|
|Financial calls and callbacks|See [Slither review](TREASURY_T48_SLITHER_REVIEW.md). No broad approvals, unrestricted delegatecall or generic executor added.|Residual High paths require independent review.|

Caller-supplied orders are never evidence of a finalized source by themselves. Ensure role independence beyond address uniqueness. Never approve an external dependency from one RPC response. Preserve cancelled escrow until the bound beneficiary receives it. No public financial test, formal verification or third-party audit was performed. A full manual review of every historical source line has not been established by the automated inventory.

The constructor runtime comparison runs against the selected provider with dependency checks on both sides. Historical ordering and expanded callback restrictions require newly generated contracts. See [external call analysis](TREASURY_T48_REENTRANCY_ANALYSIS.md).

## Incident response

|Index|Domain|Stop effect|
|---:|---|---|
|0|New intents|Block fresh exposure|
|1|Reservations|No new locks|
|2|Fulfillments|No new payout|
|3|Deposits|Stop capital ingress and service collections|
|4|Withdrawals|Stop outflow including escrow claims|
|5|Rebalancing|No keeper transfer|
|6|Settlement|Keep fully backed debt pending finalization|
|7|Reimbursement|Block incoming settlement submissions|
|8|Recovery|Stop exceptional recovery and creditor claims|

The broad mask is 63. Owner resume removes only that layer. A Guardian can add individual restrictions but cannot remove one or redirect a payment. A fresh incident now advances permission and policy versions and clears pending ownership even inside an existing broad freeze. Repetition of the same active bit does not repeatedly advance epochs. Signed orders already recorded keep their accounting. Review old proposals and receipts before governance executes any relaxation.

Use domain 7 plus lane isolation for compromised mint infrastructure. Keep 6 stopped if the ledger is suspect. Stop 8 and 4 if refund provenance is in doubt. After independent reconciliation, leadership should revoke compromised roles first, authorize incident closure, resume only the required bits, verify the live mask and settle in bounded batches. StopDomainsHoldAndRelease, BroadPauseWinsOverIndividualResume, SelectiveStopInsideGeneralFreezeInvalidatesSchedule, IncidentPersistsAndGuardianRevocationCannotBeVetoed and IncidentCancelsPendingSuccessor exercise these transitions locally. Guardians still pose liveness risk.

## New review boundaries

High impact residual risks include misattribution by colluding reviewers, invisible proxy behavior, inconsistent finality and a compromised issuer. No isolated operator may present an arbitrary receipt or change the beneficiary. A closed lane or paused recovery is never reactivated by credit. A claim does not grant a withdrawal of institutional funds. The external dependency monitor and billing ledger must be adopted by every participant to enforce the cross-system policy.

V6 adds two static warnings in the real profile. The [individual review](TREASURY_T48_SLITHER_REVIEW.md) includes the 22 previous and 24 current Medium sites and separates legacy High balance checks from canonical order storage and the mask shift. Monitoring, off-chain provenance, assembly layout, upgrade races and cross-contract callbacks need independent review. No issue is declared resolved solely from the scanner output.

[Structured evidence](tests/treasury/t48-results.json) · [Release gates](TREASURY_T48_MAINNET_READINESS.md)
