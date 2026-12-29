# Financial Capacity Mode

Select **Financial Capacity Mode** in Treasury Identity separately for each advanced builder. Use positive human amounts with the specified precision. Review the converted base units before confirming. Existing drafts without the option open in Fixed. The preset does not inject private account defaults.

| Decision | Fixed Structural Capacity | Unlimited Structural Capacity |
|---|---|---|
| Default and source | Default, T4.1 source | Explicit opt-in, T4.2 source |
| Commercial minimum | Existing amount rules | One indivisible unit is the smallest positive transfer. No commercial floor |
| A accepted rows | Legacy units or human rows with optional ceiling pair | Legacy units or address, decimals, transaction and daily in human units. The form retains previous ceiling rows when temporarily switching |
| Initial A and future token ceilings | Per-asset hard and absolute ceilings, future token bound | Absent in code. No large sentinel. Positive governed transaction and period budgets |
| A proposals | Register with ceiling pair, Configure, Ceilings | Register with only decimals and daily budget in data. Configure sets both budgets. Ceilings action slot reserved and rejected |
| A emergency brake | uint128 pair | uint256 pair. Guardian may only lower effective budgets temporarily |
| B asset identity | Positive structural single ceiling | Explicit enrollment bit. New assets begin without usable budgets |
| B initial transaction fields | Maximum transaction shared at creation, immutable per-transaction ceiling | Independent deposit, withdrawal and fulfillment. Blank withdrawal copies the initial deposit limit once |
| B risk | Timelocked within fixed bounds | Same scheduling and obligations, no structural amount bound |
| Evidence | uint128 checks and encoded scope presence | uint256 checks and separate hasLimit. Unset inherits asset exposure. An explicit zero blocks that scope |
| Registry | uint128 route limits | uint256 per revision. Positive cap for configuration, separate activation and isolation |
| Fee policy | Absolute fee ceiling and versioning | Same immutable bps ceiling. Quotient and remainder arithmetic avoids intermediate overflow |
| Authority | T4.1 identifier, existing ownership options | Matching T4.2 governance contract required even without CCTP |
| Time window | UTC or conservative rolling | Same. Policy changes preserve consumed amounts |
| Risk of a compromised quorum | Immutable amount ceilings constrain increases | Quorum can raise operational budgets through delayed governance. Separate keys, guardian monitoring and off-chain alerts are essential |
| Ledger and technical limits | Existing narrower input bounds and checked cumulative values | Checked uint256 amounts and lifetime counters. Network, contract size, token, protocol and finality limits still apply |

## Operational controls

- A uses `Configure` with the asset as target, the transaction amount in value and `abi.encode(uint256(daily))` in data. Register uses `abi.encode(uint8(decimals),uint256(daily))`. Neither action clears consumption. Guardian restrictions cannot increase the effective budget.
- For B schedule the exact calldata hash through governance, observe the policy delay and execute through the authorized direct selector. `updateRisk` takes ten base-unit amounts in order. They are minimum, target, emergency, maximum exposure, pending settlement, single fulfillment, daily fulfillment, deposit, withdrawal and daily outflow. A zero reserve removes only that floor. Zero exposure blocks new exposure. Permissions and pause domains disable operations. Missing structural ceilings are represented by a different template, never by a special numeric value.
- Positive deposit and withdrawal budgets and ordered reserve and payment constraints still apply. Existing locks and pending amounts constrain reductions. Open intents prevent changing the minimum and reducing pending, single payment, daily fulfillment or daily outflow below existing policy. Settlement and funded recovery are debt-bound. Increase the operating limit before authorizing additional work.
- Route and scope budgets are independent restrictions. Avoid using a single numeric limit across assets of different denominations. Verify the selected window on both contracts. UTC permits a burst across midnight. Rolling counts the current and preceding 24 hourly buckets and may include almost one extra hour.
- Import a known T4 or T4.1 reference source in the matching Elligentt preset. Other configurations travel in an exported review JSON. Re-import on the same chain and builder, recheck the mode, reconfirm addresses and rebuild. The importer checks reproducibility against the supplied source hash. A self-consistent review does not establish authorship. Never trust an unsolicited export.
