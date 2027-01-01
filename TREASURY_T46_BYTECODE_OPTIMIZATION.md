# T4.6 · Measured creation and runtime

The numbers below use the regenerated owner profiles with the compiler optimizer at 200 runs. Child creation is included in the deploying parent. Sizes are bytes. Gas is from local Forge with simulated dependencies.

|Contract|4.5 runtime .24|4.6 runtime .24|Room .24|Creation .24|With args .24|Runtime .30|With args .30|
|---|---:|---:|---:|---:|---:|---:|---:|
|Treasury|21535|21769|2807|46954|46954|21757|46758|
|Vault|23476|23512|1064|46263|46295|23524|46182|
|Evidence|17520|17389|7187|18396|18428|17466|18482|
|Registry|15691|18520|6056|22234|22234|18510|22169|

A and R have no constructor arguments. B takes the approved A address. Its E child takes a 32-byte encoded owner argument. Deployment gas including children was 13,870,838 / 13,553,672 for A/B on .24 and 13,865,317 / 13,571,095 on .30. A.execute ranged from 51,379 to 6,253,983 on .24, including setup. Rebalance consumed 201,455 in the fixture. The synthetic native invoice collected with 166,233 gas on .24. No fiat cost or public execution estimate is implied.

Consolidated custody reads, factored exact token output, kept proof and historical policy logic outside the Vault where possible and shared the generated successor predicate. The changed-code authorization cost moves primarily into R on Arc. No new delegatecall or proxy. Static tuple assembly remains layout-sensitive. See capacity.test and StaticTupleEncoding. One optimizer run on .24 still produced 23,274 bytes in B versus 23,512 at 200. The 22,000-byte target was missed. The default remained 200 to preserve compiler identity. A separate library or factory would change linking, creation and trust boundaries. It was not introduced for this target.

Stress runs include eight assets and 24 origins. One fixed B creation case reached 48,147 bytes before the linked constructor argument. A rolling profile reached 48,276 bytes. Synthetic local creations peaked at 13,952,829 for A and 13,990,356 for B. These are sampled cases, not theoretical upper bounds. Size checks gate each actual build at 24,576 runtime and 49,152 init including encoded arguments, subject to any stricter network rules. A dense configuration can exceed these gates.

[Evidence and tool versions](tests/treasury/t46-results.json) · [Release gates](TREASURY_T46_MAINNET_READINESS.md)
