# T4.8 · Individual Slither review

Slither 0.11.6, solc .24 optimized. No detector disabled. Compare both sets of ten scans and full IDs in slither. Recreate synthetic variants with tests/treasury/scan-profiles.mjs and scan the individual private sources only on a local machine. Each row below identifies the contract file, line and detector. The regressions constrain behavior and do not demonstrate independent absence of an issue.

|Private source|Detector|Function or declaration|Cause, impact, disposition and residual risk|Local evidence|
|---|---|---|---|---|
|A 1415 · 82b1edfaa|reentrancy-balance|_fund|Native value call permits recipient callbacks. Guard, exact paired target and mirror delta reject unexpected value. Receiver liveness remains external.|FundingRejectsInvisibleDonation|
|A 1415 · b8caae0b5|reentrancy-balance|_fund|Token approval, pull and callbacks could reuse authorization. Exact allowance and paired deltas required with reset. Nonstandard token risk remains.|FundingAllowanceAndCallbackRollback|
|A 1350 · 1b8a564e4|incorrect-equality|creditDeposits|Exact paired debit and credit reject fees or donations. Unsupported tokens can block batches.|BatchCreditRequiresFreshBalance|
|A 1547 · 4dd6c7599|incorrect-equality|_transfer|Both token deltas must match. Taxes and rebases revert instead of leaking value. Malicious reporting still matters.|TokenBehaviorAndFees|
|A 1415 · 52f5caccd|incorrect-equality|_fund|Exact sender and Vault delta plus bounded credit. Incorrect allowance or donated balance must revert. Proxy behavior remains trusted.|FundingAllowanceAndCallbackRollback|
|A 1531 · 6d769e066|incorrect-equality|cancel|Only proposer or Guardian on transfers may cancel while pending. A malicious Guardian can impede transfers.|QuorumRevokeCancelAndExpiry|
|A 1415 · d5d165051|incorrect-equality|_fund|Native mirror dust could mask a donation. Exact native balance delta required, forcing revert on mismatch.|FundingRejectsInvisibleDonation|
|A 1596 · 06bcf3848|reentrancy-no-eth|execute|An external call may interleave with proposal closure. Guard and epoch protect state. Bad targets can refuse service.|ExternalControlAndRetry|
|R 1107 · 466335510|uninitialized-local|pin|Zero is intentional in the ordinary branch. Past recognition assigns a hash before use. Future changes must preserve branch separation.|HistoricalManagerChange|
|A 1353 · 60226525e|uninitialized-local|total|Zero-initialized sum, checked additions. Overflow rejects the entire batch.|BatchBoundAndEmergency|
|A 1484 · abaf29f82|unused-return|_route|A capability probe can revert or be spoofed. Restricted selectors, code and postconditions still required. Proxies need review.|ExternalControlAndRetry|
|B 1896 · 89204bfd3|reentrancy-balance|receiveCctp|Untrusted transmitter between balance reads. Check bound caller, nonce, exact delta, stable dependencies and expected callback. Cannot detect all in-call dependency changes.|ExcessAndMaliciousDependencies|
|B 1461 · 8b6ab3d60|incorrect-shift|_register|EVM shl takes distance first. The bounded low-byte mask is 2^(8w) minus one. At width 32 EVM shift gives zero and modular subtraction gives all bits set. Guard rejects other widths. Requires independent assembly review.|assurance.test seven widths|
|E 912 · 2fd44b46c|uninitialized-state|orders|Assembly writes the 24 ABI columns directly. Static analysis misses the writes. Exact readback and digest checks passed. Any schema evolution must update every index.|ReceiptAfterPermissionChangeAndExactOrderReadback|
|E 994 · 0c0b7ef4c|divide-before-multiply|_price|Integer division before multiplication preserves the remainder separately. Backend rounding differences can misbill.|FuzzFeeBound|
|B 1461 · 453e5af2c|divide-before-multiply|_register|Ten equal-width fields. Exact length check rejects fractional widths. Future encoder/schema divergence could misprice risk.|assurance.test policy vectors|
|B 1701 · 8e22cd797|divide-before-multiply|register|Fee bound calculated with quotient and remainder, avoiding gross multiplication overflow. Dust rounds down.|FeeMaxAndImmutableCeiling|
|B 1631 · 56f5905a8|incorrect-equality|_tokenOut|Sender and beneficiary deltas must match. Nonstandard transfers risk liveness.|TokenBehaviorAndFees|
|B 1610 · ab2417943|incorrect-equality|_pull|Both sides checked. Donations or withheld credit cannot fund debt under truthful token behavior.|ExactPullAndZeroFee|
|B 1896 · e04edc534|incorrect-equality|receiveCctp|Exact post-mint delta rejects insufficient or excess mint. External dependency behavior remains a trust boundary.|ExcessAndMaliciousDependencies|
|B 1135 · f77d15187|locked-ether|ElligenttTreasuryVaultV2|Forced gas asset may be stranded. Arc units below ERC-20 precision are not freely recoverable. No general escape hatch.|ArcFundingDustAndRealConstructor|
|B 1513 · 0a3d0d881|reentrancy-no-eth|acceptOwnership|Callback to handover participants can obstruct completion. Quorum and exact reviewed candidate required. Reinspect code and state.|DifferentPolicyHandoverAndDepositRevocation|
|B 1896 · 23a24848d|reentrancy-no-eth|receiveCctp|Cross-chain service could invoke a second callback. One expected payload, one consumption and postcondition. Malicious proxies remain a risk.|ExpandedManagerAndDuplicateCallback|
|B 1765 · 37de50704|reentrancy-no-eth|_pay|Cross-contract state and token callbacks can interrupt payment. Guarded settlement and exactly-once transition, malicious token can deny service.|DigestReplayEpochAndDestination|
|B 1746 · c61ddcaa2|reentrancy-no-eth|unlockLiquidity|Remote evidence accounting could revert and keep a lock. Use the linked auxiliary and check both books.|FixedCancellationAndLateReceipt|
|E 1119 · 142d5f094|unused-return|recheck|Validation call expected to revert on manager mismatch. Values ignored on the second check. Insider implementation changes remain possible.|ExpandedManagerAndDuplicateCallback|
|E 936 · 30897ff0d|unused-return|_sync|accounted read is a stability check. Its return is not funding evidence. A broken dependency can block the call.|DeficitAndDonation|
|E 958 · 873643a65|unused-return|setRoute|Reads current version only, ignoring returned state. Lifecycle enforcement remains in R. Recheck isolation before submission.|RecoveryIsolationAndCorrection|
|E 880 · dfa7fbecc|unused-return|charge|Uses lane state only. Existing authorization pins the revision. A new state may prevent fulfillment.|NoRetroactivePaymentOrSilentReset|

A is ElligenttTreasury, B is ElligenttTreasuryVaultV2, R is TreasuryRouteRegistry and E is TreasuryEvidence. The private T4.7 baseline is 3 High, 22 Medium, 50 Low, 31 Informational and 7 Optimization. T4.8 is 5, 24, 55, 33 and 7. The new High reports refer to order columns and mask width. The two additional Medium paths are pin and initial decoding. No alert was suppressed. The two new High sites have specific bounded tests. Neither warrants an unqualified waiver.

|Generic source|T4.7 High / Medium|T4.8 High / Medium|T4.8 High locations|
|---|---|---|---|
|fixed/A|2 / 8|2 / 9|_fund reentrancy-balance L1421, _fund reentrancy-balance L1421|
|fixed/N|2 / 10|4 / 11|_push arbitrary-send-eth L1619, _push reentrancy-balance L1619, _register incorrect-shift L1460, orders uninitialized-state L974|
|fixed/V|1 / 13|3 / 14|receiveCctp reentrancy-balance L1888, _register incorrect-shift L1455, orders uninitialized-state L910|
|fixed/W|0 / 10|2 / 11|_register incorrect-shift L1466, orders uninitialized-state L974|
|unlimited/A|2 / 8|2 / 9|_fund reentrancy-balance L1411, _fund reentrancy-balance L1411|
|unlimited/N|2 / 11|4 / 12|_push arbitrary-send-eth L1622, _push reentrancy-balance L1622, _register incorrect-shift L1463, orders uninitialized-state L976|
|unlimited/V|1 / 14|3 / 15|receiveCctp reentrancy-balance L1893, _register incorrect-shift L1458, orders uninitialized-state L912|
|unlimited/W|0 / 11|2 / 12|_register incorrect-shift L1469, orders uninitialized-state L976|

Native N has two further High paths. Arbitrary-send-eth in _push allows a recipient call, but recipient selection comes from upstream signed payment, creditor, owner or restricted destination controls. An authorized malicious destination can still reject or delay funds. Reentrancy-balance in _push observes balance around a native send. Exact debit and guard reject recursion or forced return. NativeFundedRecovery, NativeReentryAndRollback and ExactPullAndZeroFee give local coverage. Re-audit every upstream recipient and read-only observation before use. The remaining repeated High sites use the same template logic as the private pair. See [external-call analysis](TREASURY_T48_REENTRANCY_ANALYSIS.md).

[Structured evidence](tests/treasury/t48-results.json) · [Release gates](TREASURY_T48_MAINNET_READINESS.md)
