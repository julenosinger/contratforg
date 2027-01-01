# T4.8 · Sizing and costs

Bytes for the private regenerated pair with native Solidity, optimizer 200, explicit Shanghai and no IR. Init includes ABI arguments once. A and R take no arguments. B takes initial governance and E takes initial owner. Gas is from local Forge runs using each compiler default, with synthetic dependencies. Child costs are included in their parent. Do not add the child length to the parent a second time.

|Component|T4.7 .24 runtime / init|T4.8 .24 runtime / init|Headroom .24 runtime / init|T4.8 .30 runtime / init|Creation gas .24 / .30|
|---|---|---|---|---|---|
|ElligenttTreasury|21941 / 47514|21941 / 46733|2635 / 2419|21965 / 46650|13535569 / 13530245|
|ElligenttTreasuryVaultV2|23631 / 46601|23706 / 47055|870 / 2097|23740 / 46995|13817801 / 13834037|
|TreasuryEvidence|17576 / 18615|18473 / 19519|6103 / 29633|18544 / 19567|embedded / embedded|
|TreasuryRouteRegistry|18911 / 22622|19379 / 22881|5197 / 26271|19390 / 22837|embedded / embedded|

The .24 prior parent measurements were 13,992,712 and 13,619,703 gas. The new pair totals 27,353,370 locally, a reduction of 259,045. A removes duplicate network tracking writes and keeps the enrollment-only constructor path. B uses bounded policy decoding and simpler first-time role assignment. V6 expands verification and registry code. A clears the runtime objective by only 59 bytes, B misses by 1,706. Both exceed the preferred 45,000-byte creation target. The B runtime rose by 75 bytes. Do not extrapolate these real-profile numbers to other builds.

See shanghai for explicit Shanghai results and privatePair.sizes for compiler defaults. Native .30 and explicit Shanghai .30 are separate measurements. The browser targets Shanghai .24. Hashes cover creation bytes without arguments, which must be appended at simulation. Run solc --evm-version shanghai --optimize --optimize-runs 200 --combined-json bin,bin-runtime - on the matching private source offline. Never broadcast these outputs. Block limits, gas schedules, transaction data costs and sequencer permissions vary by network. See [deployment constraints](TREASURY_T48_NETWORK_DEPLOYMENT.md).

The stress, compilerCases, gas and deployments arrays retain profile-specific measurements. Compiler stress includes eight verifiers and 24 routes. A valid private profile does not guarantee room for any configuration. The exact build must pass both size checks including constructor inputs before use. No proxy, unrestricted execution, delegatecall facility, changed default optimizer or transfer-check removal was used.

[Structured evidence](tests/treasury/t48-results.json) · [Release gates](TREASURY_T48_MAINNET_READINESS.md)
