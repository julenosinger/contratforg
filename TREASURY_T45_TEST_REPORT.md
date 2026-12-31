# T4.5 test record

|Suite|T4.4 reproduced|T4.5 outcome|
|---|---:|---:|
|Node suites|64|64|
|Golden outputs|72|72|
|Reproducible bytecodes|144|144|
|Existing Foundry|376|376|
|Treasury solc 0.8.24|78|87|
|Treasury solc 0.8.30|78|87|
|Private reference checks|4|4 after harness correction|
|Treasury compilation cases|34|34|
|Original size cases|12|12|
|Reference ABI entries|43|43|
|Browser suites|30|30|
|Fuzz cases per compiler|2,048|2,560|
|Stateful calls per compiler|16,384|16,384|
|Local creation receipts|168|168|
|Portable source/review pairs|32|40|

Each compiler ran two 128 × 64 stateful properties. The additional fuzz property checks fee floor for uint256 inputs. The local receipt matrix is 21 EVM destinations × two builders × two capacities × two compilers. The legacy ID is replaced by the verified Robinhood network in the active matrix. Receipt and ABI counts are not additive with the test suite count.

Additional checks include two private T4.4 Solidity migrations with exact browser/offline regenerated source comparisons, legacy dispatch matching under both solc versions, keyboard and modal checks, service writer exclusion, replays, proxy and beacon changes, emergency masks, review epochs, identity mismatches and both gas envelopes. Offline local signing uses only synthetic test identities. The separate fork cohort produced 64 synthetic creation receipts on 16 non-Arc networks plus Arc constructor checks. Polygon Mainnet archive and two HyperEVM small block failures remain recorded. Historical Circle evidence demonstrates a nonce change and a missing intent hook.

## Reproduction

Use the repository test dependencies, Chrome, Forge, Anvil, Slither, Python and both native Solidity binaries. Run from tests with the source tree intact.

- Enumerate `node run-all.mjs --list` and run each listed suite. Run the browser and stability harnesses, npm test:portable, test:swap, test:studio and `node finality-recovery.mjs`.
- Set FOUNDRY_SOLC and TREASURY_SOLC to each absolute compiler path. Run `node treasury-forge.mjs`, `node treasury-t1.mjs`, `node treasury-size.mjs`, `node treasury/expansion.mjs`, `node treasury/capacity.test.mjs` and `node treasury/universal.mjs`.
- Run `node treasury/portability.mjs`, `node treasury/dialogs.mjs`, `node treasury/continuity.test.mjs`, `node treasury/integration44.test.mjs` and the existing message, route and adapter tests. The private owner tests require original local files in an untracked directory. Keep them offline.
- For an approved public metadata provider, CHECK_CHAIN with FORK_BLOCK runs only the named synthetic Anvil fork. FORK_HEAD requires a genesis match. Keep simulated and live results separate. Arc fork checks use `treasury/arc_fork.py` with generated test files only.

See the structured results for individual failures, reruns, gas, hashes, versions and compiler diagnostics. Public deployment, live burns and full issuer settlement were excluded.
