# T4.7 · Baseline and reruns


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

T4.6 was rerun from a separate worktree. The first studio-integration run failed its receipt check under load, then passed separately. Root cause was not established. T4.7 studio integration passed. Both browser batches use recorded RPC responses for the Elysium creation test. Hosted RPC reliability is outside that result. During T4.7 the environment restarted. Seven outstanding Node suites and app-routing-stability were resumed. All recorded final exit codes were zero. Auxiliary browser, runtime simulation and private profile checks were rerun after finalizing the preflight helper.

Initial fork failures on chains 1, 56, 11155111 and 80002 were retried at fresh heads. First Hyper failures at 3M remain recorded. Local creation succeeded on separately pinned 30M headers. See forks.history and hyperHeaders. No Anvil result authorizes real inclusion.

Two additional Medium findings in the private pair and higher bytecode sizes remain. No previously passing feature is known to fail in the reported final sample. Arbitrary configurations, live application integration, real issuer behavior and complete production environment parity were not demonstrated.

[Evidence and tool versions](tests/treasury/t47-results.json) · [Release gates](TREASURY_T47_MAINNET_READINESS.md)
