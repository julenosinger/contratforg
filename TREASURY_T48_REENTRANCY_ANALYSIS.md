# T4.8 · External-call analysis

Run node treasury-forge.mjs from tests on both compilers. Search the High IDs in slither.t48 by function and profile. W is funded ERC-20 only and N exercises native sends.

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

[Structured evidence](tests/treasury/t48-results.json) · [Release gates](TREASURY_T48_MAINNET_READINESS.md)
