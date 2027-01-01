# T4.6 · Engineering security review

This is an internal implementation review. The following decisions apply to all supported EVM builds where the relevant mechanism is enabled.

|Issue|Action and test|Remaining exposure|
|---|---|---|
|Historical source no longer current|Resolve the committed version only for reviewed escrow. HistoricSourceReviewAndFundedEscrow.|High availability risk for conflicting lanes and missing provenance.|
|New selective incident hidden under an existing broad stop|Invalidate policy schedules and stale nominations when each independent restriction begins. SelectiveStopInsideGeneralFreezeInvalidatesSchedule.|Repeated legitimate freezes can delay work.|
|Different successor can mimic getters|Require exact code and roster review plus financial endorsement in managed builds. DifferentPolicyHandoverAndDepositRevocation.|High impact if the approvers collude or underlying proxy changes.|
|Unchanged token code with changed precision|Pin decimals on balance paths. SameCodePrecisionDriftIsRejected.|Denial of service on issuer change. A malicious token may lie.|
|Cross-app billing alias|Reject repeated service operation and canonical transfer collision. RouteFeeAndAliasCollision and assurance.test.|Global aliases and backend enforcement still require coordinated integration.|
|Stale build and wrong owner|Bind compiler, chain, runtime, roster, initial owner and dependencies. assurance.test and Wide browser.|Provider and confirmation race, external implementation updates.|
|Financial calls and callbacks|See [Slither review](TREASURY_T46_SLITHER_REVIEW.md). No broad approvals, unrestricted delegatecall or generic executor added.|Residual High paths require independent review.|

Caller-supplied orders are never evidence of a finalized source by themselves. Ensure role independence beyond address uniqueness. Never approve an external dependency from one RPC response. Preserve cancelled escrow until the bound beneficiary receives it. No public financial test, formal verification or third-party audit was performed. A full manual review of every historical source line has not been established by the automated inventory.

[Evidence and tool versions](tests/treasury/t46-results.json) · [Release gates](TREASURY_T46_MAINNET_READINESS.md)
