# T4.8 · Baseline and regression results

|Check|T4.7 reproduced|T4.8|
|---|---:|---:|
|Node suites|64|64|
|Golden outputs|72|72|
|Native bytecode identical|144|144|
|Existing Foundry|376|376|
|Treasury .24 / .30|100 / 100|121 / 121|
|Private Forge .24 + .30|4|4|
|Compile cases per compiler|34|34|
|Original size cases per compiler|12|12|
|Legacy ABI / governed selectors|43 / 41|43 / 41|
|Browser suites plus dialogs|30 + 1|30 + 1|
|Fuzz examples per compiler|4096|8192|
|Invariant calls per compiler|32768|65536|
|Synthetic creation receipts|168|168|
|Portability cases|56|64|

Counts overlap. Each run includes 21 EVM destinations, two capacities, both contracts and both compilers on local Anvil. Forks are separate. No GenVM, unavailable public route or omitted test is counted as a financial success. Additional validation includes 112 routing assertions, wide browser, archived private source migration, local hash mismatch rejection, monitor, service billing, worker concurrency and cutover tests. The 50 Circle observations are metadata reads. The historical transmitter check lacks the required hook.

## Reproduction

Use the versions in tests/treasury/t48-results.json. In tests, run each script from node run-all.mjs --list, npm run dump and forge test inside solidity with its pinned compiler. Set TREASURY_SOLC and FOUNDRY_SOLC separately for .24 and .30. Run node on treasury-forge, treasury-size, treasury-t1, treasury/expansion, treasury/capacity.test, treasury/universal and treasury/assurance.test (.mjs). Also run treasury/operations47.test, treasury/operations48.test, treasury/continuity.test, treasury/portability, treasury/adapter.test, treasury/integration44.test, treasury/cctp43.test and treasury/routes.test. Run browser and stability scripts with CHROME and REQUIRE_BROWSER=1, treasury/dialogs and WIDE=1 treasury-t1-browser. Use a local FIXTURES directory for A.sol and B.sol only with offline tests. Never combine private fixtures with PREVIEW. Scan generated sources with Slither and the optimizer, without detector exclusions. Run treasury/matrix48.mjs for integrity checks and inspect-routes.mjs for fresh evidence. See [network deployment](TREASURY_T48_NETWORK_DEPLOYMENT.md) and [regression notes](TREASURY_T48_REGRESSION_REPORT.md).

## Additional cases and provenance

A01 through A14 cover membership, outsider proposal, lost quorum, Guardian vote, execution replay, fresh delay, unsupported credit, deposit replay, one native unit, freeze, Arc alias, fixed spending, unsolicited directory binding and unpaired funding. The external independent suite itself was unavailable. These fourteen local reconstructions are included in each 121, not an independent rerun. The same private sources were validated in two separate local cases per compiler. Those four are additional. The private originals are excluded. Use only an approved offline copy to reproduce them.

|Requested financial or deployment scenario|Evidence and scope|
|---|---|
|External spend, authenticated mint, duplicate, insufficient or committed funds|PaidExternalReceiptAndDuplicate, ExternalPartialPreservesCommitted and StandardMintRejectsHistoricalReplay|
|Orphan, wrong creditor, incomplete authorization, retired lane|OrphanConsumedBeforeRegistration, ThirdPartyOrphanNeedsIndependentReview, FixedCancellationAndLateReceipt, RecoveryOnlyAfterRetirement|
|Stale proof, isolation, role changes, history|StaleAndIsolatedReceipt, ReceiptAfterPermissionChangeAndExactOrderReadback, HistoricalManagerChange, HistoricSourceReviewAndFundedEscrow|
|Dependency transition, callback, precision|ExpandedManagerAndDuplicateCallback, ExcessAndMaliciousDependencies, SameCodePrecisionDriftIsRejected, assurance.test|
|Pending migration and residuals|MigrateGovernanceWithUnsettledOrder, HandoverPinsDifferentRuntimeAndPreservesEscrow, ClosedAssetSurplusRecovery|
|Owner and child substitution, third-party activation|A13, A14, assurance.test constructor simulations, bad hash and role conflicts. Separate factory initialization is inapplicable.|
|Collector race, journal failure, partial receipt, reorg, stale RPC and storage|operations47.test, operations48.test, assurance.test, continuity.test|
|Multiasset settlement, reentry, funded recovery|ConcurrentMulticurrencyAndCCTPx, NativeReentryAndRollback, NativeFundedRecovery and FuzzFundedOrphan|
|Order and receipt integrity|cctp43.test, FuzzAuthenticatedEnvelopeMutation, CorrectionRetiresNonceAndRequiresDelay and digest/readback tests|

These are representative tests. The full financial scenario cross product was not run on each network and no historical live orphan credit was authorized. The synthetic provider suite does not replace a real RPC incident drill. qualification48.py uses independent read-only queries with a constant tiny creation routine. See opcodes in the release JSON. Run the private scans offline only, using the same compiler and no filtering.

[Structured evidence](tests/treasury/t48-results.json) · [Release gates](TREASURY_T48_MAINNET_READINESS.md)
