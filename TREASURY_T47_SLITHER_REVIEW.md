# T4.7 · Detector review

Slither 0.11.6 with optimized solc 0.8.24. Run tests/treasury/scan-profiles.mjs with an empty absolute OUT, then scan the two local private sources separately. No detector exclusions. IDs, functions, source lines and per-profile counts are in slither.b47 and slither.t47. Sets overlap. Never sum these as unique vulnerabilities.

|Set|High 4.6 → 4.7|Medium 4.6 → 4.7|
|---|---:|---:|
|Fixed A, Circle V, funded W, native N|5 → 5|39 → 41|
|Unlimited same set|5 → 5|42 → 44|
|Owner pair|3 → 3|20 → 22|

|Individual High path|Condition, impact and evidence|Disposition|
|---|---|---|
|A _fund native, reentrancy-balance|Callback or forced value could distort credit. Execution guard, consumed budget and two-sided balance checks. ArcFundingDustAndRealConstructor.|Retained. Unexpected delta reverts. Rejecting dependency can delay funding.|
|A _fund ERC-20, reentrancy-balance|Token or recipient could spend the approval twice. Exact temporary approval, cleared allowance and two-sided accounting. FundingRoundTripAndAllowance.|Retained. Relies on honest token and approved receiver.|
|B receiveCctp, reentrancy-balance|Malicious callback, faulty mint or forced change during balance sampling. Guard, single callback digest, spent nonce, dependency checks and exact delta. ExcessAndMaliciousDependencies and CCTPxCallbackMock.|Retained. A colluding proxy and token can return false evidence. No financial sign-off.|
|Native B _push, arbitrary-send-eth|Recipient selected by upstream path. Owner withdrawal, signed beneficiary, approved destination or recorded claimant. NativeFundedRecovery.|Retained. Review every call site when adding new paths. Receiver may refuse.|
|Native B _push, reentrancy-balance|Native recipient can call back or send value. Guard and sender delta revert atomically. NativeReentryAndRollback.|Retained. Forced changes can cause denial of service.|

The extra Medium in A is the strict native recipient delta. Unexpected donations, including sub-unit dust on Arc, abort funding. This availability cost prevents silent undercredit. The extra Medium in B is the unused return of registry.validate in Evidence.recheck. Its second invocation is a reverting postcondition for service and manager identity. The first validation supplies the settlement values. No detector was disabled.

Investigate strict equality failures. Quotient and remainder arithmetic must match integer floor. ETH forced into a token-only profile can remain stranded. Reentrancy-no-eth, uninitialized-local and unused tuple results require individual review before release. Review low-level interfaces and static tuple assembly after layout changes. The JSON records severity counts and High IDs. No blanket false-positive classification is justified.

[Evidence and tool versions](tests/treasury/t47-results.json) · [Release gates](TREASURY_T47_MAINNET_READINESS.md)
