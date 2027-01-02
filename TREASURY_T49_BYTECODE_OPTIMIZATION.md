# T4.9 · Sizing and costs

Bytes for the private regenerated pair with native Solidity, optimizer 200, explicit Shanghai and no IR. Init includes ABI arguments once. A and R take no arguments. B takes initial governance and E takes initial owner. Gas is from local Forge runs using each compiler default, with synthetic dependencies. Child costs are included in their parent. Do not add the child length to the parent a second time.

|Component|T4.8 .24 runtime / init|T4.9 .24 runtime / init|Headroom .24 runtime / init|T4.9 .30 runtime / init|Creation gas .24 / .30|
|---|---|---|---|---|---|
|ElligenttTreasury|21941 / 46733|21941 / 46733|2635 / 2419|21965 / 46650|13535557 / 13530245|
|ElligenttTreasuryVaultV2|23706 / 47055|23857 / 47509|719 / 1643|23891 / 47442|13910455 / 13926661|
|TreasuryEvidence|18473 / 19519|18729 / 19782|5847 / 29370|18800 / 19830|embedded / embedded|
|TreasuryRouteRegistry|19379 / 22881|19379 / 22881|5197 / 26271|19390 / 22837|embedded / embedded|

At .24 creation gas went from 13,535,569 to 13,535,557 for A and 13,817,801 to 13,910,455 for B. Combined delta +92,642 gas. The parent includes the child. See privatePair.gas for method-level minima, averages, medians, maxima and counts. Measurements use Forge with local doubles, not a public quote. The browser targets Shanghai .24. See shanghai for same-target comparisons and privatePair.sizes for compiler-default versions.

|Experiment on the same private parameters|Outcome and trade-off|
|---|---|
|Conventional optimizer 200|Chosen. A meets the target by 59 bytes. B grew by 151 bytes and misses by 1,857. Its remaining .24 headroom is 719 runtime and 1,643 creation bytes.|
|Conventional .24 optimizer 1|A runtime 21,869. B 23,582. Creation with arguments 45,357 and 47,058. Small improvement does not justify changing compiler policy without operational gas analysis.|
|Shanghai via IR 200|A .24 runtime 19,134 and init 50,997. B 26,751 and 54,944. B .30 27,253 and 53,241. Both compilers fail size conditions. Discarded.|
|Unshipped separate creation estimate|Replacing in-constructor creation with address arguments in a local size experiment reduces B .24 creation to 27,921 but leaves runtime at 23,857. This lower bound lacks a production binding ceremony. No deployment path uses it.|

Shared use of the signer, receipt and registry checks, single proof consumption, reusable deposit checks, cached storage pointers and compact risk parameters reduced the first oversized stress build. The final .24 eight-asset Fixed stress output on Arc Mainnet measures 48,602 bytes including the argument. Unlimited measures 48,563 including the argument. These supersede interim development measurements. See regression.tests stress for alternate controls. Retained ABI, timelocks, domain guards and exact transfer checks. Unbounded feature combinations have no size guarantee. Enforce both limits on every build and verify the provider's gas cap.

Reproduce with solc --evm-version shanghai --optimize --optimize-runs 200 --combined-json bin,bin-runtime - and append constructor arguments once. A's child is specific to Circle-enabled networks. Calldata, block selection, fee market, sequencer and network policy still matter. See [network checks](TREASURY_T49_MULTICHAIN_DEPLOYMENT.md).

[Structured evidence](tests/treasury/t49-results.json) · [Release gates](TREASURY_T49_MAINNET_READINESS.md)
