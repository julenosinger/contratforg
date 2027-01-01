# T4.7 · External-call analysis

Run node treasury-forge.mjs from tests on both compilers. Search the High IDs in slither.t47 by function and profile. W is funded ERC-20 only and N exercises native sends.

|Path|Required postcondition|Forge regression|Residual risk|
|---|---|---|---|
|A native funding|Proposal consumes spend once. Sender debit, recipient native increase, credited precision and balance must all match. A donated wei cannot hide below six decimals.|FundingRejectsInvisibleDonation, ArcFundingDustAndRealConstructor|Unexpected credit can deny service.|
|A token funding|Zero before, exact allowance during, zero after. Guarded paired Vault receives exact tokens. Failed approval or recursive deposit rolls back credit.|FundingAllowanceAndCallbackRollback, FundingRoundTripAndAllowance|Dishonest token accounting can misreport balances.|
|B Circle|Bound nonce, message, caller and exact receipt. Consume a single expected callback and repeat manager checks. No nested withdrawal or second settlement.|ExpandedManagerAndDuplicateCallback, ExcessAndMaliciousDependencies, FuzzAuthenticatedEnvelopeMutation|An implementation could change and restore state inside the call.|
|B native external recipient|Only the signed beneficiary, policy-approved destination or designated creditor can receive the authorized amount.|NativeFundedRecovery, NativeReentryAndRollback|Rejecting recipients may delay claims.|
|B native balance|The guarded send must reduce the balance by the exact amount. A recursive write or forced return cannot manufacture accounted credit.|NativeReentryAndRollback, ExactPullAndZeroFee|Forced value before entry requires reconciliation.|

All five remain detector findings. Balance comparisons cannot attest an external issuer. External readers must use finalized state. A second independent review of callbacks, read-only interfaces and all recipient paths is a high-priority gate.

[Evidence and tool versions](tests/treasury/t47-results.json) · [Release gates](TREASURY_T47_MAINNET_READINESS.md)
