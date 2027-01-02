# T4.9 · Individual Slither review

Slither 0.11.6, solc .24 optimized. No detector disabled. Compare both sets of ten scans and full IDs in slither. Recreate synthetic variants with tests/treasury/scan-profiles.mjs and scan the individual private sources only on a local machine. Each row below identifies the contract file, line and detector. The regressions constrain behavior and do not demonstrate independent absence of an issue.

|Private source|Detector|Function or declaration|Cause, impact, disposition and residual risk|Local evidence|
|---|---|---|---|---|
|A 1415 · 93844a83a|reentrancy-balance|_fund|Native value call permits recipient callbacks. Guard, exact paired target and mirror delta reject unexpected value. Receiver liveness remains external.|FundingRejectsInvisibleDonation|
|A 1415 · ea36a2f7a|reentrancy-balance|_fund|Token approval, pull and callbacks could reuse authorization. Exact allowance and paired deltas required with reset. Nonstandard token risk remains.|FundingAllowanceAndCallbackRollback|
|A 1531 · 263463398|incorrect-equality|cancel|Only proposer or Guardian on transfers may cancel while pending. A malicious Guardian can impede transfers.|QuorumRevokeCancelAndExpiry|
|A 1350 · cd53a0059|incorrect-equality|creditDeposits|Exact paired debit and credit reject fees or donations. Unsupported tokens can block batches.|BatchCreditRequiresFreshBalance|
|A 1415 · d944480d8|incorrect-equality|_fund|Exact sender and Vault delta plus bounded credit. Incorrect allowance or donated balance must revert. Proxy behavior remains trusted.|FundingAllowanceAndCallbackRollback|
|A 1415 · f198932a7|incorrect-equality|_fund|Native mirror dust could mask a donation. Exact native balance delta required, forcing revert on mismatch.|FundingRejectsInvisibleDonation|
|A 1547 · fa9935993|incorrect-equality|_transfer|Both token deltas must match. Taxes and rebases revert instead of leaking value. Malicious reporting still matters.|TokenBehaviorAndFees|
|A 1596 · 32383bec3|reentrancy-no-eth|execute|An external call may interleave with proposal closure. Guard and epoch protect state. Bad targets can refuse service.|ExternalControlAndRetry|
|R 1107 · 466335510|uninitialized-local|pin|Zero is intentional in the ordinary branch. Past recognition assigns a hash before use. Future changes must preserve branch separation.|HistoricalManagerChange|
|A 1353 · 60226525e|uninitialized-local|total|Zero-initialized sum, checked additions. Overflow rejects the entire batch.|BatchBoundAndEmergency|
|A 1484 · 9b8349541|unused-return|_route|A capability probe can revert or be spoofed. Restricted selectors, code and postconditions still required. Proxies need review.|ExternalControlAndRetry|
|B 1951 · 2054507b9|reentrancy-balance|receiveCctp|Untrusted transmitter between balance reads. Check bound caller, nonce, exact delta, stable dependencies and expected callback. Cannot detect all in-call dependency changes.|ExcessAndMaliciousDependencies|
|B 1752 · 2a2a2ec4c|divide-before-multiply|register|Fee bound calculated with quotient and remainder, avoiding gross multiplication overflow. Dust rounds down.|FeeMaxAndImmutableCeiling|
|B 1498 · 36fb0912d|divide-before-multiply|_register|Ten equal-width fields. Exact length check rejects fractional widths. Future encoder/schema divergence could misprice risk.|assurance.test policy vectors|
|E 1000 · d8510d9d9|divide-before-multiply|_price|Integer division before multiplication preserves the remainder separately. Backend rounding differences can misbill.|FuzzFeeBound|
|B 1647 · 1f9d82164|incorrect-equality|_pull|Both sides checked. Donations or withheld credit cannot fund debt under truthful token behavior.|ExactPullAndZeroFee|
|B 1668 · 849df4b60|incorrect-equality|_tokenOut|Sender and beneficiary deltas must match. Nonstandard transfers risk liveness.|TokenBehaviorAndFees|
|B 1951 · c84c6c6ed|incorrect-equality|receiveCctp|Exact post-mint delta rejects insufficient or excess mint. External dependency behavior remains a trust boundary.|ExcessAndMaliciousDependencies|
|B 1169 · f77d15187|locked-ether|ElligenttTreasuryVaultV2|Forced gas asset may be stranded. Arc units below ERC-20 precision are not freely recoverable. No general escape hatch.|ArcFundingDustAndRealConstructor|
|B 1951 · 734c426fc|reentrancy-no-eth|receiveCctp|Cross-chain service could invoke a second callback. One expected payload, one consumption and postcondition. Malicious proxies remain a risk.|ExpandedManagerAndDuplicateCallback|
|B 1797 · 791cab676|reentrancy-no-eth|unlockLiquidity|Remote evidence accounting could revert and keep a lock. Use the linked auxiliary and check both books.|FixedCancellationAndLateReceipt|
|B 1816 · 8fb3d5fc9|reentrancy-no-eth|_pay|Cross-contract state and token callbacks can interrupt payment. Guarded settlement and exactly-once transition, malicious token can deny service.|DigestReplayEpochAndDestination|
|B 1549 · d92ad38f0|reentrancy-no-eth|acceptOwnership|Callback to handover participants can obstruct completion. Quorum and exact reviewed candidate required. Reinspect code and state.|DifferentPolicyHandoverAndDepositRevocation|
|E 966 · 0db8fab9d|unused-return|setRoute|Reads current version only, ignoring returned state. Lifecycle enforcement remains in R. Recheck isolation before submission.|RecoveryIsolationAndCorrection|
|E 1153 · 4b01f5e75|unused-return|recheck|Validation call expected to revert on manager mismatch. Values ignored on the second check. Insider implementation changes remain possible.|ExpandedManagerAndDuplicateCallback|
|E 881 · 72274c607|unused-return|charge|Uses lane state only. Existing authorization pins the revision. A new state may prevent fulfillment.|NoRetroactivePaymentOrSilentReset|
|E 943 · db15ca759|unused-return|_sync|accounted read is a stability check. Its return is not funding evidence. A broken dependency can block the call.|DeficitAndDonation|

A is Governance, B is Vault, R is Registry and E is Evidence. Source lines refer to the privately generated .24 inputs. The IDs identify the exact scan instances. A repeated finding on different operations or builds is kept separately in the JSON. Tests named here are focused behavioral evidence, not independent certifications.

|Real pair|High|Medium|Low|Informational|Optimization|
|---|---:|---:|---:|---:|---:|
|T4.8 reproduced|5|24|55|33|7|
|T4.9|3|24|58|33|7|

## Original high findings

The two original funding findings and the mint delta finding persist as detected. An affected dependency could lie about balances, change its implementation or deny service. Keep each high severity pending independent assessment. Local tests show rejection of adversarial deltas and callbacks under the tested models. They do not prove arbitrary token behavior safe.

The T4.8 low-byte mask used a shift and modular subtraction in assembly. The reviewed mask now uses type(uint256).max shifted right by (32−width)×8 in Solidity. Exact length, nonzero width and width at most 32 are required. A wrong mask can change every financial parameter. assurance.test deploys the actual policies for each width and checks all fields on .24 and .30. Only the memory load remains in assembly.

The T4.8 direct storage loop obscured updates to orders from static analysis. Storage assignment now copies a typed bytes32[24] calldata array. The calldata reference still depends on the exact static schema. ReceiptAfterPermissionChangeAndExactOrderReadback compares all fields and the signed digest. Future dynamic fields or reorderings require a schema and decoder review. Neither former High finding is reported in the new owner pair. No detector exclusion was used.

## Additional profiles

Each line below gives severity, source line, detector and function for the remaining independent scans. Matching sites have the same rationale as above. N is the native Vault. W uses a funded token Vault. Use the original file names from scans to locate each instance. The raw detector IDs are under slither.t49.


### fixed/A

|Impact and line|Detector|Site|Condition, effect and residual|Test|
|---|---|---|---|---|
|High L1421|reentrancy-balance|_fund|Exact sender and Vault delta plus bounded credit. Incorrect allowance or donated balance must revert. Proxy behavior remains trusted.|FundingAllowanceAndCallbackRollback|
|High L1421|reentrancy-balance|_fund|Exact sender and Vault delta plus bounded credit. Incorrect allowance or donated balance must revert. Proxy behavior remains trusted.|FundingAllowanceAndCallbackRollback|
|Medium L1421|incorrect-equality|_fund|Exact sender and Vault delta plus bounded credit. Incorrect allowance or donated balance must revert. Proxy behavior remains trusted.|FundingAllowanceAndCallbackRollback|
|Medium L1352|incorrect-equality|creditDeposits|Exact paired debit and credit reject fees or donations. Unsupported tokens can block batches.|BatchCreditRequiresFreshBalance|
|Medium L1421|incorrect-equality|_fund|Exact sender and Vault delta plus bounded credit. Incorrect allowance or donated balance must revert. Proxy behavior remains trusted.|FundingAllowanceAndCallbackRollback|
|Medium L1553|incorrect-equality|_transfer|Both token deltas must match. Taxes and rebases revert instead of leaking value. Malicious reporting still matters.|TokenBehaviorAndFees|
|Medium L1537|incorrect-equality|cancel|Only proposer or Guardian on transfers may cancel while pending. A malicious Guardian can impede transfers.|QuorumRevokeCancelAndExpiry|
|Medium L1602|reentrancy-no-eth|execute|An external call may interleave with proposal closure. Guard and epoch protect state. Bad targets can refuse service.|ExternalControlAndRetry|
|Medium L1107|uninitialized-local|pin|Zero is intentional in the ordinary branch. Past recognition assigns a hash before use. Future changes must preserve branch separation.|HistoricalManagerChange|
|Medium L1355|uninitialized-local|total|Zero-initialized sum, checked additions. Overflow rejects the entire batch.|BatchBoundAndEmergency|
|Medium L1490|unused-return|_route|A capability probe can revert or be spoofed. Restricted selectors, code and postconditions still required. Proxies need review.|ExternalControlAndRetry|

### fixed/N

|Impact and line|Detector|Site|Condition, effect and residual|Test|
|---|---|---|---|---|
|High L1661|arbitrary-send-eth|_push|Native transfer can lose funds if role or beneficiary validation is bypassed upstream. No generic recipient path. Recheck owner, signed beneficiary and destination allowlist on each release.|NativeReentryAndRollback|
|High L1661|reentrancy-balance|_push|A recipient can reject or call back. Selection is upstream through signed beneficiary, owner, authorized destination or refund eligibility. Exact native debit and guard remain mandatory. Donations during a callback can impede progress.|NativeReentryAndRollback|
|Medium L1502|divide-before-multiply|_register|Ten equal-width fields. Exact length check rejects fractional widths. Future encoder/schema divergence could misprice risk.|assurance.test policy vectors|
|Medium L1036|divide-before-multiply|_price|Integer division before multiplication preserves the remainder separately. Backend rounding differences can misbill.|FuzzFeeBound|
|Medium L1661|incorrect-equality|_push|A recipient can reject or call back. Selection is upstream through signed beneficiary, owner, authorized destination or refund eligibility. Exact native debit and guard remain mandatory. Donations during a callback can impede progress.|NativeReentryAndRollback|
|Medium L1651|incorrect-equality|_pull|Both sides checked. Donations or withheld credit cannot fund debt under truthful token behavior.|ExactPullAndZeroFee|
|Medium L1676|incorrect-equality|_tokenOut|Sender and beneficiary deltas must match. Nonstandard transfers risk liveness.|TokenBehaviorAndFees|
|Medium L1816|reentrancy-no-eth|_pay|Cross-contract state and token callbacks can interrupt payment. Guarded settlement and exactly-once transition, malicious token can deny service.|DigestReplayEpochAndDestination|
|Medium L1554|reentrancy-no-eth|acceptOwnership|Callback to handover participants can obstruct completion. Quorum and exact reviewed candidate required. Reinspect code and state.|DifferentPolicyHandoverAndDepositRevocation|
|Medium L1797|reentrancy-no-eth|unlockLiquidity|Remote evidence accounting could revert and keep a lock. Use the linked auxiliary and check both books.|FixedCancellationAndLateReceipt|
|Medium L887|uninitialized-local|previous|Zero address is the initial lower bound in strict signature ordering. Duplicates and empty signers must fail. Recheck every recovery format.|CreditAuthorizationSeparation and verifier tests|
|Medium L1115|uninitialized-local|key|Zero means same code hash and skips approval deletion. A different candidate must return its approved subject. Verify roster separately.|DifferentPolicyHandoverAndDepositRevocation|
|Medium L1005|unused-return|_sync|accounted read is a stability check. Its return is not funding evidence. A broken dependency can block the call.|DeficitAndDonation|

### fixed/V

|Impact and line|Detector|Site|Condition, effect and residual|Test|
|---|---|---|---|---|
|High L1943|reentrancy-balance|receiveCctp|Balance read spans issuer call. Enforce stable views, callback, binding and exact delta. Hidden proxy mutations remain a risk.|ExcessAndMaliciousDependencies|
|Medium L1492|divide-before-multiply|_register|Ten equal-width fields. Exact length check rejects fractional widths. Future encoder/schema divergence could misprice risk.|assurance.test policy vectors|
|Medium L998|divide-before-multiply|_price|Integer division before multiplication preserves the remainder separately. Backend rounding differences can misbill.|FuzzFeeBound|
|Medium L1662|incorrect-equality|_tokenOut|Sender and beneficiary deltas must match. Nonstandard transfers risk liveness.|TokenBehaviorAndFees|
|Medium L1641|incorrect-equality|_pull|Both sides checked. Donations or withheld credit cannot fund debt under truthful token behavior.|ExactPullAndZeroFee|
|Medium L1943|incorrect-equality|receiveCctp|Exact post-mint delta rejects insufficient or excess mint. External dependency behavior remains a trust boundary.|ExcessAndMaliciousDependencies|
|Medium L1167|locked-ether|ElligenttTreasuryVaultV2|Forced gas asset may be stranded. Arc units below ERC-20 precision are not freely recoverable. No general escape hatch.|ArcFundingDustAndRealConstructor|
|Medium L1810|reentrancy-no-eth|_pay|Cross-contract state and token callbacks can interrupt payment. Guarded settlement and exactly-once transition, malicious token can deny service.|DigestReplayEpochAndDestination|
|Medium L1943|reentrancy-no-eth|receiveCctp|A second callback could process debt twice. The callback expectation is consumed once. External service compromise remains possible.|ExcessAndMaliciousDependencies|
|Medium L1544|reentrancy-no-eth|acceptOwnership|Callback to handover participants can obstruct completion. Quorum and exact reviewed candidate required. Reinspect code and state.|DifferentPolicyHandoverAndDepositRevocation|
|Medium L1791|reentrancy-no-eth|unlockLiquidity|Remote evidence accounting could revert and keep a lock. Use the linked auxiliary and check both books.|FixedCancellationAndLateReceipt|
|Medium L879|unused-return|charge|Uses lane state only. Existing authorization pins the revision. A new state may prevent fulfillment.|NoRetroactivePaymentOrSilentReset|
|Medium L964|unused-return|setRoute|Reads current version only, ignoring returned state. Lifecycle enforcement remains in R. Recheck isolation before submission.|RecoveryIsolationAndCorrection|
|Medium L1151|unused-return|recheck|Validation call expected to revert on manager mismatch. Values ignored on the second check. Insider implementation changes remain possible.|ExpandedManagerAndDuplicateCallback|
|Medium L941|unused-return|_sync|accounted read is a stability check. Its return is not funding evidence. A broken dependency can block the call.|DeficitAndDonation|

### fixed/W

|Impact and line|Detector|Site|Condition, effect and residual|Test|
|---|---|---|---|---|
|Medium L1508|divide-before-multiply|_register|Ten equal-width fields. Exact length check rejects fractional widths. Future encoder/schema divergence could misprice risk.|assurance.test policy vectors|
|Medium L1036|divide-before-multiply|_price|Integer division before multiplication preserves the remainder separately. Backend rounding differences can misbill.|FuzzFeeBound|
|Medium L1678|incorrect-equality|_tokenOut|Sender and beneficiary deltas must match. Nonstandard transfers risk liveness.|TokenBehaviorAndFees|
|Medium L1657|incorrect-equality|_pull|Both sides checked. Donations or withheld credit cannot fund debt under truthful token behavior.|ExactPullAndZeroFee|
|Medium L1183|locked-ether|ElligenttTreasuryVaultV2|Forced gas asset may be stranded. Arc units below ERC-20 precision are not freely recoverable. No general escape hatch.|ArcFundingDustAndRealConstructor|
|Medium L1826|reentrancy-no-eth|_pay|Cross-contract state and token callbacks can interrupt payment. Guarded settlement and exactly-once transition, malicious token can deny service.|DigestReplayEpochAndDestination|
|Medium L1807|reentrancy-no-eth|unlockLiquidity|Remote evidence accounting could revert and keep a lock. Use the linked auxiliary and check both books.|FixedCancellationAndLateReceipt|
|Medium L1560|reentrancy-no-eth|acceptOwnership|Callback to handover participants can obstruct completion. Quorum and exact reviewed candidate required. Reinspect code and state.|DifferentPolicyHandoverAndDepositRevocation|
|Medium L887|uninitialized-local|previous|Zero address is the initial lower bound in strict signature ordering. Duplicates and empty signers must fail. Recheck every recovery format.|CreditAuthorizationSeparation and verifier tests|
|Medium L1115|uninitialized-local|key|Zero means same code hash and skips approval deletion. A different candidate must return its approved subject. Verify roster separately.|DifferentPolicyHandoverAndDepositRevocation|
|Medium L1005|unused-return|_sync|accounted read is a stability check. Its return is not funding evidence. A broken dependency can block the call.|DeficitAndDonation|

### unlimited/A

|Impact and line|Detector|Site|Condition, effect and residual|Test|
|---|---|---|---|---|
|High L1411|reentrancy-balance|_fund|Exact sender and Vault delta plus bounded credit. Incorrect allowance or donated balance must revert. Proxy behavior remains trusted.|FundingAllowanceAndCallbackRollback|
|High L1411|reentrancy-balance|_fund|Exact sender and Vault delta plus bounded credit. Incorrect allowance or donated balance must revert. Proxy behavior remains trusted.|FundingAllowanceAndCallbackRollback|
|Medium L1411|incorrect-equality|_fund|Exact sender and Vault delta plus bounded credit. Incorrect allowance or donated balance must revert. Proxy behavior remains trusted.|FundingAllowanceAndCallbackRollback|
|Medium L1543|incorrect-equality|_transfer|Both token deltas must match. Taxes and rebases revert instead of leaking value. Malicious reporting still matters.|TokenBehaviorAndFees|
|Medium L1527|incorrect-equality|cancel|Only proposer or Guardian on transfers may cancel while pending. A malicious Guardian can impede transfers.|QuorumRevokeCancelAndExpiry|
|Medium L1411|incorrect-equality|_fund|Exact sender and Vault delta plus bounded credit. Incorrect allowance or donated balance must revert. Proxy behavior remains trusted.|FundingAllowanceAndCallbackRollback|
|Medium L1346|incorrect-equality|creditDeposits|Exact paired debit and credit reject fees or donations. Unsupported tokens can block batches.|BatchCreditRequiresFreshBalance|
|Medium L1592|reentrancy-no-eth|execute|An external call may interleave with proposal closure. Guard and epoch protect state. Bad targets can refuse service.|ExternalControlAndRetry|
|Medium L1107|uninitialized-local|pin|Zero is intentional in the ordinary branch. Past recognition assigns a hash before use. Future changes must preserve branch separation.|HistoricalManagerChange|
|Medium L1349|uninitialized-local|total|Zero-initialized sum, checked additions. Overflow rejects the entire batch.|BatchBoundAndEmergency|
|Medium L1480|unused-return|_route|A capability probe can revert or be spoofed. Restricted selectors, code and postconditions still required. Proxies need review.|ExternalControlAndRetry|

### unlimited/N

|Impact and line|Detector|Site|Condition, effect and residual|Test|
|---|---|---|---|---|
|High L1664|arbitrary-send-eth|_push|Native transfer can lose funds if role or beneficiary validation is bypassed upstream. No generic recipient path. Recheck owner, signed beneficiary and destination allowlist on each release.|NativeReentryAndRollback|
|High L1664|reentrancy-balance|_push|A recipient can reject or call back. Selection is upstream through signed beneficiary, owner, authorized destination or refund eligibility. Exact native debit and guard remain mandatory. Donations during a callback can impede progress.|NativeReentryAndRollback|
|Medium L1505|divide-before-multiply|_register|Ten equal-width fields. Exact length check rejects fractional widths. Future encoder/schema divergence could misprice risk.|assurance.test policy vectors|
|Medium L1038|divide-before-multiply|_price|Integer division before multiplication preserves the remainder separately. Backend rounding differences can misbill.|FuzzFeeBound|
|Medium L1755|divide-before-multiply|register|Fee bound calculated with quotient and remainder, avoiding gross multiplication overflow. Dust rounds down.|FeeMaxAndImmutableCeiling|
|Medium L1679|incorrect-equality|_tokenOut|Sender and beneficiary deltas must match. Nonstandard transfers risk liveness.|TokenBehaviorAndFees|
|Medium L1654|incorrect-equality|_pull|Both sides checked. Donations or withheld credit cannot fund debt under truthful token behavior.|ExactPullAndZeroFee|
|Medium L1664|incorrect-equality|_push|A recipient can reject or call back. Selection is upstream through signed beneficiary, owner, authorized destination or refund eligibility. Exact native debit and guard remain mandatory. Donations during a callback can impede progress.|NativeReentryAndRollback|
|Medium L1800|reentrancy-no-eth|unlockLiquidity|Remote evidence accounting could revert and keep a lock. Use the linked auxiliary and check both books.|FixedCancellationAndLateReceipt|
|Medium L1556|reentrancy-no-eth|acceptOwnership|Callback to handover participants can obstruct completion. Quorum and exact reviewed candidate required. Reinspect code and state.|DifferentPolicyHandoverAndDepositRevocation|
|Medium L1819|reentrancy-no-eth|_pay|Cross-contract state and token callbacks can interrupt payment. Guarded settlement and exactly-once transition, malicious token can deny service.|DigestReplayEpochAndDestination|
|Medium L889|uninitialized-local|previous|Zero address is the initial lower bound in strict signature ordering. Duplicates and empty signers must fail. Recheck every recovery format.|CreditAuthorizationSeparation and verifier tests|
|Medium L1117|uninitialized-local|key|Zero means same code hash and skips approval deletion. A different candidate must return its approved subject. Verify roster separately.|DifferentPolicyHandoverAndDepositRevocation|
|Medium L1007|unused-return|_sync|accounted read is a stability check. Its return is not funding evidence. A broken dependency can block the call.|DeficitAndDonation|

### unlimited/V

|Impact and line|Detector|Site|Condition, effect and residual|Test|
|---|---|---|---|---|
|High L1948|reentrancy-balance|receiveCctp|Balance read spans issuer call. Enforce stable views, callback, binding and exact delta. Hidden proxy mutations remain a risk.|ExcessAndMaliciousDependencies|
|Medium L1000|divide-before-multiply|_price|Integer division before multiplication preserves the remainder separately. Backend rounding differences can misbill.|FuzzFeeBound|
|Medium L1749|divide-before-multiply|register|Fee bound calculated with quotient and remainder, avoiding gross multiplication overflow. Dust rounds down.|FeeMaxAndImmutableCeiling|
|Medium L1495|divide-before-multiply|_register|Ten equal-width fields. Exact length check rejects fractional widths. Future encoder/schema divergence could misprice risk.|assurance.test policy vectors|
|Medium L1644|incorrect-equality|_pull|Both sides checked. Donations or withheld credit cannot fund debt under truthful token behavior.|ExactPullAndZeroFee|
|Medium L1948|incorrect-equality|receiveCctp|Exact post-mint delta rejects insufficient or excess mint. External dependency behavior remains a trust boundary.|ExcessAndMaliciousDependencies|
|Medium L1665|incorrect-equality|_tokenOut|Sender and beneficiary deltas must match. Nonstandard transfers risk liveness.|TokenBehaviorAndFees|
|Medium L1169|locked-ether|ElligenttTreasuryVaultV2|Forced gas asset may be stranded. Arc units below ERC-20 precision are not freely recoverable. No general escape hatch.|ArcFundingDustAndRealConstructor|
|Medium L1546|reentrancy-no-eth|acceptOwnership|Callback to handover participants can obstruct completion. Quorum and exact reviewed candidate required. Reinspect code and state.|DifferentPolicyHandoverAndDepositRevocation|
|Medium L1813|reentrancy-no-eth|_pay|Cross-contract state and token callbacks can interrupt payment. Guarded settlement and exactly-once transition, malicious token can deny service.|DigestReplayEpochAndDestination|
|Medium L1794|reentrancy-no-eth|unlockLiquidity|Remote evidence accounting could revert and keep a lock. Use the linked auxiliary and check both books.|FixedCancellationAndLateReceipt|
|Medium L1948|reentrancy-no-eth|receiveCctp|A second callback could process debt twice. The callback expectation is consumed once. External service compromise remains possible.|ExcessAndMaliciousDependencies|
|Medium L943|unused-return|_sync|accounted read is a stability check. Its return is not funding evidence. A broken dependency can block the call.|DeficitAndDonation|
|Medium L966|unused-return|setRoute|Reads current version only, ignoring returned state. Lifecycle enforcement remains in R. Recheck isolation before submission.|RecoveryIsolationAndCorrection|
|Medium L881|unused-return|charge|Uses lane state only. Existing authorization pins the revision. A new state may prevent fulfillment.|NoRetroactivePaymentOrSilentReset|
|Medium L1153|unused-return|recheck|Validation call expected to revert on manager mismatch. Values ignored on the second check. Insider implementation changes remain possible.|ExpandedManagerAndDuplicateCallback|

### unlimited/W

|Impact and line|Detector|Site|Condition, effect and residual|Test|
|---|---|---|---|---|
|Medium L1511|divide-before-multiply|_register|Ten equal-width fields. Exact length check rejects fractional widths. Future encoder/schema divergence could misprice risk.|assurance.test policy vectors|
|Medium L1765|divide-before-multiply|register|Fee bound calculated with quotient and remainder, avoiding gross multiplication overflow. Dust rounds down.|FeeMaxAndImmutableCeiling|
|Medium L1038|divide-before-multiply|_price|Integer division before multiplication preserves the remainder separately. Backend rounding differences can misbill.|FuzzFeeBound|
|Medium L1660|incorrect-equality|_pull|Both sides checked. Donations or withheld credit cannot fund debt under truthful token behavior.|ExactPullAndZeroFee|
|Medium L1681|incorrect-equality|_tokenOut|Sender and beneficiary deltas must match. Nonstandard transfers risk liveness.|TokenBehaviorAndFees|
|Medium L1185|locked-ether|ElligenttTreasuryVaultV2|Forced gas asset may be stranded. Arc units below ERC-20 precision are not freely recoverable. No general escape hatch.|ArcFundingDustAndRealConstructor|
|Medium L1562|reentrancy-no-eth|acceptOwnership|Callback to handover participants can obstruct completion. Quorum and exact reviewed candidate required. Reinspect code and state.|DifferentPolicyHandoverAndDepositRevocation|
|Medium L1829|reentrancy-no-eth|_pay|Cross-contract state and token callbacks can interrupt payment. Guarded settlement and exactly-once transition, malicious token can deny service.|DigestReplayEpochAndDestination|
|Medium L1810|reentrancy-no-eth|unlockLiquidity|Remote evidence accounting could revert and keep a lock. Use the linked auxiliary and check both books.|FixedCancellationAndLateReceipt|
|Medium L889|uninitialized-local|previous|Zero address is the initial lower bound in strict signature ordering. Duplicates and empty signers must fail. Recheck every recovery format.|CreditAuthorizationSeparation and verifier tests|
|Medium L1117|uninitialized-local|key|Zero means same code hash and skips approval deletion. A different candidate must return its approved subject. Verify roster separately.|DifferentPolicyHandoverAndDepositRevocation|
|Medium L1007|unused-return|_sync|accounted read is a stability check. Its return is not funding evidence. A broken dependency can block the call.|DeficitAndDonation|

[Structured evidence](tests/treasury/t49-results.json) · [Release gates](TREASURY_T49_MAINNET_READINESS.md)
