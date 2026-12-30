# Test results, 2026-12-30

[Machine-readable results](tests/treasury/t44-results.json) include the detached parent run, final suite, intermediate exit codes, compiler measurements, source digests, RPC observations and detector findings.

|Suite|T4.3 baseline reproduced|T4.4 final|
|---|---:|---:|
|Node entry points|64/64|64/64|
|Golden outputs|72|72|
|Native reproducibility|144 identical|144 identical|
|Portable Foundry|376|376|
|Treasury Foundry 0.8.24 / 0.8.30|72 / 72|78 / 78|
|Owner fixture scenarios, two compilers|4|4|
|Compilation matrix / size assertions|34 / 12|34 / 12|
|Reference ABI entries|43|43|
|Browser and routing scripts|30/30|30/30|
|Fuzz cases per compiler|1536|2048|
|Invariant calls per compiler|16384|16384|
|Circle RPC profiles|49 + 1 isolated retry|50/50|

T4.4 adds 168 top-level local deployments across 21 EVM configurations, two principals, two capacities and two compilers. Each run validates the source round trip. The matrix uses deterministic stand-ins for Arc metadata and endpoints. Separately, the owner configurations were tested with simulated dependencies and the actual Arc state fork. Arc Mainnet and Testnet constructor checks cover standard, expanded and Unlimited builds. No real source burn or signature was sent. Real accounts were never used to sign.

The app RPC probe returned 16 correct identities and block samples on 21 EVM destinations. Five HTTP errors remain unresolved at the configured app endpoints. The separate Circle directory uses its own endpoint list. Two GenVM simulators are explicitly excluded. The regression harness replays saved Elysium responses where live connectivity is unsuitable. This is not an Elysium financial fork. Slither findings are not part of the green test count.

## Reproduction

From tests with Node 24, installed locked dependencies, Chromium, Forge and Anvil 1.7.1, Slither 0.11.6 and native compiler paths configured, run the following. Use an empty output directory for scans. Fork and network probes require read-only HTTPS. Never set a public signing endpoint for this procedure.

```sh
node run-all.mjs
npm run test:portable
npm run test:swap
npm run test:studio
node finality-recovery.mjs
for file in *-browser.mjs *-stability.mjs cloudflare-routing-recovery.mjs
do
  node "$file"
done
WIDE=1 node treasury-t1-browser.mjs
node treasury/dialogs.mjs
node treasury/portability.mjs
node treasury/integration44.test.mjs
node treasury/adapter.test.mjs
node treasury/cctp43.test.mjs
node treasury/routes.test.mjs
node treasury/inspect-routes.mjs
python treasury/networks.py
python treasury/circle_history.py
node treasury-t1.mjs
node treasury-size.mjs
for compiler in "$SOLC24" "$SOLC30"
do
  FOUNDRY_SOLC="$compiler" node treasury-forge.mjs
  TREASURY_SOLC="$compiler" node treasury/capacity.test.mjs
  TREASURY_SOLC="$compiler" node treasury/expansion.mjs
  TREASURY_SOLC="$compiler" node treasury/universal.mjs
done
```

For Arc, set OUT for treasury-t1.mjs or EXPANDED_OUT for expansion.mjs, and use the output containing matching generated A and B with OUT and ARC_CHAIN=5042 or 5042002 for treasury/arc_fork.py. For the historical message capture set MESSAGE_OUT on circle_history.py and pass the saved path as HISTORY to cctp43.test.mjs. See the Slither report for detector invocation. Private owner-reference.mjs requires FIXTURES containing A.sol and B.sol outside Git. Do not publish private role files.
