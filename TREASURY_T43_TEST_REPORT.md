# T4.3 test report

[Evidence including compiler output, tests, retries, chain reads and scanner classifications](tests/treasury/t43-results.json). Compare the [regression report](TREASURY_T43_REGRESSION_REPORT.md). No real transaction was signed or sent.

## Reproduce from tests/

Use the project lockfile, Node 24, Chromium via Playwright, local solc 0.8.24 and 0.8.30, Foundry and Slither 0.11.6. Provide CHROME when Chromium is not on the Playwright path. Use only isolated local accounts. Keep the reference sources in an external protected directory.

```sh
node run-all.mjs --list
npm run test:portable
npm run test:swap
npm run test:studio
node finality-recovery.mjs
node treasury-t1.mjs
node treasury-size.mjs
node treasury/routes.test.mjs
node treasury/adapter.test.mjs
node treasury/cctp43.test.mjs
node treasury-t1-browser.mjs
WIDE=1 node treasury-t1-browser.mjs
```

Run each listed Node suite and all `*-browser.mjs` and `*-stability.mjs` entries plus `cloudflare-routing-recovery.mjs`. Studio includes its own browser run. Set REQUIRE_NATIVE_SOLC, REQUIRE_BROWSER and REQUIRE_ANVIL to 1. The preexisting non-Treasury Foundry profile used its separate compiler 0.8.28. For each Treasury compiler run `FOUNDRY_SOLC=/absolute/solc node treasury-forge.mjs` and set TREASURY_SOLC to the same path for `treasury/capacity.test.mjs` and `treasury/expansion.mjs`. Use WIDE=1 for the additional Unlimited expansion. Two optional test paths below require external files or public RPC reads.

- Set FIXTURES to an absolute directory containing the authentic Solidity files as A.sol and B.sol. Run `node treasury/private-fixture.mjs` with OUT pointing outside the repo and COMPARE_T4 pointing to the baseline generator.js. The historical comparison checks normalized original source equality. Edited content is rejected. Run `node treasury/owner-reference.mjs` per compiler for the four-component rehearsal. It temporarily impersonates configured roles through the local VM only and adds test accounts exclusively for new operations. It uses mock asset behavior. Browser testing also compared each imported and generated file against its offline source.
- Use EXPANDED_OUT for expansion sources, then pass that folder as OUT to `python treasury/arc_fork.py` with ARC_CHAIN=5042 and 5042002. The runner creates Governance in an ephemeral local Anvil, executes Vault creation by eth_call and compares runtime. Use SOLC to choose compiler. For historical checks set MESSAGE_OUT to an external filename for `python treasury/circle_history.py` and pass that same path as HISTORY to `node treasury/cctp43.test.mjs`. Run `node treasury/inspect-routes.mjs` for fresh latest-block observations.
- Run `node treasury/scan-profiles.mjs` with a fresh absolute OUT and TREASURY_SOLC 0.8.24. The four profiles are scanned in each capacity mode with all default detectors. Scan both imported outputs separately with `slither FILE --solc-args=--optimize --json OUTPUT`. Nonzero detector exits are distinct from analysis failures. Review every finding.

## Additional outcomes

Each compiler produced 72 passing Treasury cases, including 1,536 fuzz examples and 16,384 invariant calls with zero handler reverts. The separate private runner added two tests on each. The private tests covered binding, budget changes, fee updates, three funding and return paths, residual precision, zero approvals, recovery, a new asset, network admission and an optional rebalancer in isolation.

The read-only replay retrieved a historical 130-byte attestation. Synthetic signed-order cases, fake service delivery and locally fabricated approvals are not live Circle qualification. No end-to-end Vault-bound live acceptance was obtained. See [network observations](TREASURY_T43_CIRCLE_HOMOLOGATION.md).
