# Slither findings and controls

Reproduce with `OUT=/absolute/empty/path TREASURY_SOLC=/path/to/solc node tests/treasury/scan-profiles.mjs` and Slither on each private export separately. The profiles are A, V (Circle), W (funded) and N (native). Solidity 0.8.24 optimized. No detectors disabled. See the JSON section `slither` for individual IDs, sites, severity and test links.

|Profile set|High occurrences|Medium occurrences|
|---|---:|---:|
|Fixed|14|39|
|Unlimited|14|42|
|Owner pair|6|21|

## Five previously reported High paths

|Path and detector|Conditions and impact|Control, test and residual risk|
|---|---|---|
|A native _fund, reentrancy-balance|Destination callback or forced transfer distorts a measured delta.|Nonreentrant execution charges first, then verifies both balances, accounting and destination identity. testArcFundingDustAndRealConstructor. Unexpected balance changes can still revert funding.|
|A ERC-20 _fund, reentrancy-balance|Token callback, skewed balances or residual allowance could drain recognized funds.|Zero allowance at both ends, exact temporary amount and deltas. testFundingRoundTripAndAllowance. Malicious token accounting is outside the model.|
|V receiveCctp, reentrancy-balance|Transmitter callback or simultaneous balance change can corrupt the apparent mint.|Nonreentrancy, spent nonce, exact balance increase, dependency recheck, single callback hash. testExcessAndMaliciousDependencies and testCCTPxCallbackMock. Colluding upgraded dependencies and misleading getters remain high impact.|
|N _push, arbitrary-send-eth|A dynamic recipient may refuse funds or an upstream permission could be wrong.|Paths constrain withdrawal to owner, approved rebalancing, signed payee or recorded refund creditor. testNativeFundedRecovery and testNativeReentryAndRollback. A rejecting recipient can prevent delivery.|
|N _push, reentrancy-balance|Receiver modifies native balance during callback.|Exact sender delta and reentrancy guard. testNativeReentryAndRollback. Forced value can cause a rollback and delay access.|

## Three additional High findings per Vault

Slither reports uninitialized-state for `_books`, `intents` and `_progress`. The compiler returns storage references from `_book`, `_intent` and `_resolution`. These are mappings with valid empty defaults. Deposits and payments write the first, register and lock write the second, and payment and credit write the third. `testStaticTupleEncoding` reads the resulting fields and compares against nonzero deposits, signed beneficiary, lock, payments, fee and due state. Both compiler versions passed. The invariant handlers cover subsequent movements. We classify these as storage-alias analysis false positives under the tested builds. Preserve all nine occurrences per generic set and three in the owner pair for independent confirmation.

Medium findings include strict balance equality, the quotient/remainder rounding formula, state updates after calls and locked native dust. Value-changing operations revert atomically on failure. Acceptance only invokes the fixed Evidence and Registry path, with profile getters using static calls. Recheck any future modification of this trust boundary. Never price a trade from transient contract getters during an external callback.
