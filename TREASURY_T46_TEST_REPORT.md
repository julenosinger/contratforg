# T4.6 · Baseline and regression results

|Check|T4.5 reproduced|T4.6|
|---|---:|---:|
|Node suites|64|64|
|Golden outputs|72|72|
|Native bytecode identical|144|144|
|Existing Foundry|376|376|
|Treasury .24 / .30|87 / 87|93 / 93|
|Private Forge .24 + .30|4|4|
|Compile cases per compiler|34|34|
|Original size cases per compiler|12|12|
|Legacy ABI / governed selectors|43 / 41|43 / 41|
|Browser suites plus dialogs|30 + 1|30 + 1|
|Fuzz examples per compiler|2560|3072|
|Invariant calls per compiler|16384|16384|
|Synthetic creation receipts|168|168|
|Portability cases|40|48|

Counts overlap. Local receipts are 21 active EVM chains × 2 capacities × 2 principals × 2 compilers. Local Arc dependencies in that suite are synthetic. Fork runs are separate. Seventeen ordinary forks yielded four receipts each including Polygon via polygon.drpc.org after 403 failures on the first endpoint and a genesis check on the alternate. Both Arc forks verified A creation and B constructor call with a gas estimate. Both HyperEVM forks failed under 3M. On the same fork states a 30M local budget yielded four receipts per network. This was a model, not validation of eligibility. No public broadcast. See [Polygon RPCs](https://docs.polygon.technology/pos/reference/rpc-endpoints) and [HyperEVM block architecture](https://hyperliquid.gitbook.io/hyperliquid-docs/for-developers/hyperevm/dual-block-architecture).

Additional runs passed wide browser, 112 local routing assertions, private offline migration, two compiler runs of assurance.test and signed transfer adapters. Non-EVM execution was not counted. The 50 Circle reads and historical nonce call are read-only evidence.

## Failures and reruns

Baseline private, scan and selector output paths collided with runner logs. Isolated paths passed. Contrast required full Git history. Direct Elysium browser access failed. After completing missing public lookups the creation-browser test passed on recorded RPC responses in both phases. This remains replay evidence. A missing temporary Chromium executable caused an attempted batch to fail at startup. Restoring it and rerunning produced the results above.

Early precision validation preceded token initialization. The corrected order passed both asset-growth tests. A changed-code handover test initially lacked the new independent approval. It now asserts rejection before endorsement and tests both metadata and behavioral changes. The generic compiler harness lacked ethers and broke agent, multichain and UI tests. Optional runtime hashing fixed that. Workspace initially selected ECDSA on a T4.6 source. Updated recognition and the Wide test confirmed B. Static simulation of a void revert was ambiguous in the local provider. The service retry now checks gas-estimation rejection and unchanged custody.

## Reproduction

Run node run-all.mjs from tests, including native solc comparison. Run the existing solidity Forge suite with 0.8.28. Set FOUNDRY_SOLC and TREASURY_SOLC to each native .24 and .30 path for treasury-forge, treasury-size, treasury-t1, treasury/expansion, treasury/capacity.test, treasury/universal and treasury/assurance.test (.mjs). Run treasury/continuity.test, treasury/portability, treasury/adapter.test, treasury/integration44.test, treasury/cctp43.test and treasury/routes.test. With Chromium set CHROME, REQUIRE_BROWSER=1, run browser and stability scripts, treasury/dialogs and WIDE=1 treasury-t1-browser. The optional FIXTURES directory holds A.sol and B.sol locally. Do not combine it with PREVIEW. Set CHECK_CHAIN and FORK_BLOCK for one Anvil fork, POLYGON_SECONDARY=1 for dRPC and MODEL_LARGE_BLOCK=1 only to reproduce the Hyper model. Use arc_fork.py for Arc. Use matrix46.mjs to check the committed inventory against the generator. No skipped network or mock is financial approval.

[Evidence and tool versions](tests/treasury/t46-results.json) · [Release gates](TREASURY_T46_MAINNET_READINESS.md)
