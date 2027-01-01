# T4.7 · Baseline and regression results

|Check|T4.6 reproduced|T4.7|
|---|---:|---:|
|Node suites|64|64|
|Golden outputs|72|72|
|Native bytecode identical|144|144|
|Existing Foundry|376|376|
|Treasury .24 / .30|93 / 93|100 / 100|
|Private Forge .24 + .30|4|4|
|Compile cases per compiler|34|34|
|Original size cases per compiler|12|12|
|Legacy ABI / governed selectors|43 / 41|43 / 41|
|Browser suites plus dialogs|30 + 1|30 + 1|
|Fuzz examples per compiler|3072|4096|
|Invariant calls per compiler|16384|32768|
|Synthetic creation receipts|168|168|
|Portability cases|48|56|

Counts overlap. Each run includes 21 EVM destinations, two capacities, both contracts and both compilers on local Anvil. Forks are separate. No GenVM, unavailable public route or omitted test is counted as a financial success. Additional validation includes 112 routing assertions, wide browser, archived private source migration, local hash mismatch rejection, monitor, service billing, worker concurrency and cutover tests. The 50 Circle observations are metadata reads. The historical transmitter check lacks the required hook.

## Reproduction

Use the versions in tests/treasury/t47-results.json. In tests, run each script from node run-all.mjs --list, npm run dump and forge test inside solidity with its pinned compiler. Set TREASURY_SOLC and FOUNDRY_SOLC separately for .24 and .30. Run node on treasury-forge, treasury-size, treasury-t1, treasury/expansion, treasury/capacity.test, treasury/universal and treasury/assurance.test (.mjs). Also run treasury/operations47.test, treasury/continuity.test, treasury/portability, treasury/adapter.test, treasury/integration44.test, treasury/cctp43.test and treasury/routes.test. Run browser and stability scripts with CHROME and REQUIRE_BROWSER=1, treasury/dialogs and WIDE=1 treasury-t1-browser. Use a local FIXTURES directory for A.sol and B.sol only with offline tests. Never combine private fixtures with PREVIEW. Scan generated sources with Slither and the optimizer, without detector exclusions. Run treasury/matrix47.mjs for integrity checks and inspect-routes.mjs for fresh evidence. See [network deployment](TREASURY_T47_NETWORK_DEPLOYMENT.md) and [regression notes](TREASURY_T47_REGRESSION_REPORT.md).

[Evidence and tool versions](tests/treasury/t47-results.json) · [Release gates](TREASURY_T47_MAINNET_READINESS.md)
