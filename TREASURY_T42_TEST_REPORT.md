# T4.2 test report

See [machine-readable evidence](tests/treasury/t42-results.json) for per-suite exit codes, first failures and retries, compiler outputs, local fork checks, reference source digests and detector headings. Run the tests from `tests`. The working tree was isolated from a detached T4.1 baseline. Wallets used to build the private reference sources are absent from the evidence. Public test fixtures already in the project remain unchanged.

## Treasury and integration tests

| Test | T4.1 baseline | T4.2 result |
|---|---:|---:|
| Treasury Foundry 0.8.24 | 55 | 67 |
| Treasury Foundry 0.8.30 | Additional in this comparison | 67 |
| Fuzz cases per run of the Treasury suite | 2 × 512 | 3 × 512 |
| Invariant calls per run | 8,192 | 16,384 |
| Legacy Treasury compiler matrix | 34 | 34 |
| Fixed asset and domain size cases | 12 | 12 |
| Fixed expansion matrix | 4 per compiler | 4 per compiler |
| New Unlimited storage, size and generation matrix | — | 6 per compiler |
| Legacy interface | 30 functions and 13 events | Same in the three-asset profile with both modes |
| Arc fork creation checks for Fixed | 4 per network | 4 per network |
| Arc fork creation checks for Unlimited four assets | — | 2 per network |

The 12 new tests include a separate stateful model and a full-width fuzz test. Each invariant runs 128 sequences at depth 64. Optional Foundry target discovery calls may emit warnings for missing optional hooks. Check the targeted handler counts and zero unexpected reverts in the logs. The two tests named `testKnown...Gap` pass by reproducing limitations. They do not demonstrate that those issues have been fixed.

During development a new restoration assertion expected 99 available after full reimbursement of a gross 100 payment with 1 fee. The actual custody is 101 and segregated revenue is 1. The final assertion checks 100 free and 1 earned. Both compiler runs exercise this correction. The existing Treasury suite and legacy assertions were retained.

## Commands and evidence boundaries

Use the repository dependencies, local Chromium, Foundry, Anvil, Slither and matching native solc releases. Set `CHROME`, `FOUNDRY_SOLC` and `TREASURY_SOLC` to the intended local executables. Use unique output directories. The native Treasury tests use the optimizer at 200 runs.

```sh
node treasury-t1.mjs
node treasury-size.mjs
node treasury/routes.test.mjs
node treasury/adapter.test.mjs
node treasury-forge.mjs
node treasury/capacity.test.mjs
node treasury/expansion.mjs
WIDE=1 EXPANDED_OUT=/tmp/treasury-wide node treasury/expansion.mjs
node treasury-t1-browser.mjs
WIDE=1 node treasury-t1-browser.mjs
OUT=/tmp/treasury-wide ARC_CHAIN=5042 python treasury/arc_fork.py
OUT=/tmp/treasury-wide ARC_CHAIN=5042002 python treasury/arc_fork.py
python treasury/circle_history.py
```

- Repeat capacity, expansion and Treasury Foundry checks for the second compiler. To compare with the baseline, set `T41_GENERATOR` to the absolute path to the prior generator.js. The checks compare output bytes, compiler storage layout, runtime and creation bytes with constructor arguments, route proposal selectors, rejection above uint256 and the legacy ABI.
- For private source comparisons, point `FIXTURES` at an external folder with the known `A.sol` and `B.sol` pair. Use an empty external `OUT` and `node treasury/private-fixture.mjs`, then a separate output folder with `WIDE=1`. Run the fork script with the corresponding `SOLC` binary. Keep the original exports private. Never paste wallet secrets. The real fixture is a generation and constructor test. The local mock scenarios use controlled accounts instead.
- Forks used Arc chain 5042 at block 38643979 and chain 5042002 at block 79756684. Anvil fetched fork state through the configured RPC path. These are pinned state reads and local simulations, not current-head guarantees. No transaction was sent to an external chain. Synthetic tokens, attestations and mock services are used in local payment tests.
- Slither ran against unfiltered flattened governance, Arc Vault with CCTP, Arc Vault without CCTP and generic native Vault outputs, before and after. Use `slither FILE.sol --solc /path/to/solc --solc-args=--optimize --json report.json`. Detector findings are expected and require review. See [security](TREASURY_T42_SECURITY_AUDIT.md).
- A historical transmitter receipt lacked this Vault's hook. No positive end-to-end CCTP or CCTPx qualification is claimed. Read the [readiness gates](TREASURY_T42_MAINNET_READINESS.md) before any future operation.
