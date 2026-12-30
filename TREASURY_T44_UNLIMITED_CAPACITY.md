# Capacity boundaries

|Guarantee|Fixed (default)|Unlimited|
|---|---|---|
|Initial assets|Declared ceilings, uint128 amount guards|Enrolled bit, uint256 policy|
|Future assets|Generation-time whole-token cap and governed ceilings|Governed operating limits without immutable business amount caps|
|Governance transfers and funding|Single and period ceilings plus operating budgets|Single and period operating budgets|
|Vault deposit / withdrawal|Per-asset structural ceiling|Separate operational values, initial withdrawal defaults to deposit|
|Route and scope exposure|Bounded width, configured maximum|Full width, separate hasLimit bit for scope overrides|
|Reserve minimum, emergency, target|Zero allowed|Zero allowed|
|Service fee ceiling|Immutable bps|Same immutable bps|
|Authority risk|Quorum still controls asset policy and capital|A compromised quorum can expand operational budgets to the representable range|
|Residual limit change|Delay plus original structural checks|Delay plus positive budgets|

Zero reserve removes only the operating floor. Zero exposure prevents new exposure. Suspension disables starts. Missing scope override inherits the asset budget. No limit is represented by a fabricated initial amount. All live transfers require positive amounts. A Guardian can restrict exposure but cannot move funds. Hourly conservative rolling accounting includes the oldest partially overlapping bucket. UTC day accounting permits boundary concentration. Choose the same period in both builds and check their independent remaining budgets.

Solidity checked arithmetic applies to aggregates as well as individual amounts. Near saturation a new operation or historical cumulative counter can revert. Maxima are not throughput guarantees. Fees in wide mode use quotient plus remainder, preserving exact floor division even when gross times rate would overflow. On Arc, native units are 10^12 per ERC-20 base unit. Fractional dust is excluded from funding. The two representations share the same underlying custody.

See `capacity.test.mjs`, `testFuzzGrowth`, `testArcScaleAndDust`, `testMaxScopeRouteAndSettlement` and `testFeeMaxAndImmutableCeiling`. Technical supply, block, issuer and per-transfer limits still apply.
