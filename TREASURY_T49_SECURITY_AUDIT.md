# T4.9 · Engineering security review

This is an internal implementation review. The following decisions apply to all supported EVM builds where the relevant mechanism is enabled.

|Issue|Action and test|Remaining exposure|
|---|---|---|
|Historical source no longer current|Resolve the committed version only for reviewed escrow. HistoricSourceReviewAndFundedEscrow.|A pre-lane commitment now survives conflicting registration. Missing provenance still blocks release.|
|New selective incident hidden under an existing broad stop|Invalidate policy schedules and stale nominations when each independent restriction begins. SelectiveStopInsideGeneralFreezeInvalidatesSchedule.|Repeated legitimate freezes can delay work.|
|Different successor can mimic getters|Require exact code and roster review plus financial endorsement in managed builds. DifferentPolicyHandoverAndDepositRevocation.|High impact if the approvers collude or underlying proxy changes.|
|Unchanged token code with changed precision|Pin decimals on balance paths. SameCodePrecisionDriftIsRejected.|Denial of service on issuer change. A malicious token may lie.|
|Cross-app billing alias|Reject repeated service operation and canonical transfer collision. RouteFeeAndAliasCollision and assurance.test.|Global aliases and backend enforcement still require coordinated integration.|
|Stale build and wrong owner|Bind compiler, chain, runtime, roster, initial owner and dependencies. assurance.test and Wide browser.|Provider and confirmation race, external implementation updates.|
|Financial calls and callbacks|See [Slither review](TREASURY_T49_SLITHER_REVIEW.md). No broad approvals, unrestricted delegatecall or generic executor added.|Residual High paths require independent review.|

Caller-supplied orders are never evidence of a finalized source by themselves. Ensure role independence beyond address uniqueness. Never approve an external dependency from one RPC response. Preserve cancelled escrow until the bound beneficiary receives it. No public financial test, formal verification or third-party audit was performed. A full manual review of every historical source line has not been established by the automated inventory.

The constructor runtime comparison runs against the selected provider with dependency checks on both sides. Historical ordering and expanded callback restrictions require newly generated contracts. See [external call analysis](TREASURY_T49_SECURITY_AUDIT.md#external-call-boundaries).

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



## T4.9 findings and severity

|Condition|Disposition|Residual and action|
|---|---|---|
|High impact, unidentified custody could mask a past mint|Delayed reconcile now checks E permit, shared B receipt usage and cover. Two orderings exercised.|Independent attribution remains essential. Block launch until external evidence and journal are integrated.|
|High impact, proxy or issuer behavior changes|Monitor detected resolved manager mismatch, missing linked manifest and issuer freeze. Local drift tests passed.|Hidden state and transient changes remain possible. Require fresh observations and reviewed implementation history.|
|High impact, migration replay|Local records survive same-Vault changes. Journal rejects duplicate aliases.|Separate contracts do not share storage. Freeze cross-version migration pending inventory signoff.|
|High impact, no qualifying issuer message|Historical read and mocks exercise different boundaries.|Every CCTP and CCTPx financial lane remains closed for release.|
|Availability, quorum or dependency outage|Unidentified value stays frozen. Fresh approval can replace stale evidence.|Insufficient proof or issuer sanctions may prevent recovery indefinitely.|
|Engineering margin|The Vault runtime exceeds the preferred target by 1,857 bytes on .24.|Keep artifact gates. Review each configuration and deployment network.|

The Slither review below and [individual detector record](TREASURY_T49_SLITHER_REVIEW.md) are internal engineering evidence. No severity was suppressed. Open issues require external review.

## External-call boundaries

Run node treasury-forge.mjs from tests on both compilers. Search the High IDs in slither.t49 by function and profile. W is funded ERC-20 only and N exercises native sends.

|Path|Required postcondition|Forge regression|Residual risk|
|---|---|---|---|
|A native funding|Proposal consumes spend once. Sender debit, recipient native increase, credited precision and balance must all match. A donated wei cannot hide below six decimals.|FundingRejectsInvisibleDonation, ArcFundingDustAndRealConstructor|Unexpected credit can deny service.|
|A token funding|Zero before, exact allowance during, zero after. Guarded paired Vault receives exact tokens. Failed approval or recursive deposit rolls back credit.|FundingAllowanceAndCallbackRollback, FundingRoundTripAndAllowance|Dishonest token accounting can misreport balances.|
|B Circle|Bound nonce, message, caller and exact receipt. Consume a single expected callback and repeat manager checks. No nested withdrawal or second settlement.|ExpandedManagerAndDuplicateCallback, ExcessAndMaliciousDependencies, FuzzAuthenticatedEnvelopeMutation|An implementation could change and restore state inside the call.|
|B native external recipient|Only the signed beneficiary, policy-approved destination or designated creditor can receive the authorized amount.|NativeFundedRecovery, NativeReentryAndRollback|Rejecting recipients may delay claims.|
|B native balance|The guarded send must reduce the balance by the exact amount. A recursive write or forced return cannot manufacture accounted credit.|NativeReentryAndRollback, ExactPullAndZeroFee|Forced value before entry requires reconciliation.|

All five external call findings remain. The two new static data warnings are reviewed separately. Balance comparisons cannot attest an external issuer. External readers must use finalized state. A second independent review of callbacks, read-only interfaces and all recipient paths is a high-priority gate.

## V6 execution boundary

E.recoverMint checks governance, reviewed report, quorum, subject, nonce and historical context before consuming authorization and marking the nonce. B.bookMint accepts only its E, uses the Vault guard, checks real balance through static token reads and shares the settlement routine. No external transfer, mint or callback target is selected by the caller. Accounting failure reverts both frames. Forged direct writes, stale epoch, prior normal mint and duplicate historical receipt revert locally. Malicious static dependencies can still lie or deny service. A malicious proxy changing within an external call is outside the tested guarantees. No live issuer callback was invoked.

[Structured evidence](tests/treasury/t49-results.json) · [Release gates](TREASURY_T49_MAINNET_READINESS.md)
