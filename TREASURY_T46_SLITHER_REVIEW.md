# T4.6 · Detector review

Slither 0.11.6 with optimized solc 0.8.24. Run tests/treasury/scan-profiles.mjs with an empty absolute OUT, then scan the two local private sources separately. No detector exclusions. IDs, functions, source lines and per-profile counts are in slither.before and slither.final. Sets overlap. Never sum these as unique vulnerabilities.

|Set|High 4.5 → 4.6|Medium 4.5 → 4.6|
|---|---:|---:|
|Fixed A, Circle V, funded W, native N|14 → 5|39 → 39|
|Unlimited same set|14 → 5|42 → 42|
|Owner pair|6 → 3|21 → 20|

|Individual High path|Condition, impact and evidence|Disposition|
|---|---|---|
|A _fund native, reentrancy-balance|Callback or forced value could distort credit. Execution guard, consumed budget and two-sided balance checks. ArcFundingDustAndRealConstructor.|Retained. Unexpected delta reverts. Rejecting dependency can delay funding.|
|A _fund ERC-20, reentrancy-balance|Token or recipient could spend the approval twice. Exact temporary approval, cleared allowance and two-sided accounting. FundingRoundTripAndAllowance.|Retained. Relies on honest token and approved receiver.|
|B receiveCctp, reentrancy-balance|Malicious callback, faulty mint or forced change during balance sampling. Guard, single callback digest, spent nonce, dependency checks and exact delta. ExcessAndMaliciousDependencies and CCTPxCallbackMock.|Retained. A colluding proxy and token can return false evidence. No financial sign-off.|
|Native B _push, arbitrary-send-eth|Recipient selected by upstream path. Owner withdrawal, signed beneficiary, approved destination or recorded claimant. NativeFundedRecovery.|Retained. Review every call site when adding new paths. Receiver may refuse.|
|Native B _push, reentrancy-balance|Native recipient can call back or send value. Guard and sender delta revert atomically. NativeReentryAndRollback.|Retained. Forced changes can cause denial of service.|

The additional three owner warnings were uninitialized-state on _books, intents and _progress. First deposits, order registration and payment progress write mapping fields that previously passed exclusively through storage references. Direct initialization makes those writes visible. StaticTupleEncoding checks actual values against expected nonzero locks, paid amounts and debt. Both compilers passed and rescanning removes these three per Vault. This is evidence of an analysis limitation in the previous representation, not evidence of three stolen-fund paths repaired.

Medium categories include strict balance comparisons, division order, external call sequencing and trapped dust. The intentional exact-delta and quotient/remainder checks remain. Existing assembly for static tuples needs renewed layout review on any field change. The residual detectors have not all received individual independent adjudication.

[Evidence and tool versions](tests/treasury/t46-results.json) · [Release gates](TREASURY_T46_MAINNET_READINESS.md)
