# T4 financial limits and invariant review

## Independent budgets

A uses native Arc USDC at 18 decimals. Registering its ERC-20 alias or recovering it as unknown is forbidden. A has per-asset immutable absolute transaction and daily bounds, adjustable hard bounds and current operational limits. Empty ceiling fields inherit initial limits, so consider the full expected operating range before generation. The separate default for future tokens is one million whole tokens per day and is editable up to 10^30. Every encoded ceiling must still fit uint128 in base units. Governance can register new tokens after deployment. The Guardian brake can only restrict. UTC day keys and the optional conservative rolling window (current hour and 24 previous buckets) survive changes.

B stores ERC-20 USDC at six decimals only. For native funding from A, require exact division by 10^12 and no double balance. For ERC-20 funding, use a pinned B and exact temporary approval. Size a single transfer at most at the minimum of A's effective single, remaining day and recognized cash, and B's deposit limit converted to the same unit. Compare future structural ceilings on both sides. The browser does not infer independent capital or operating needs. For inbound returns B withdraws to its owner. Reconcile the actual receipt with A before using it.

B allows a structural transaction ceiling above its initial operating maximum. Once deployed, the structural ceiling of that asset cannot be raised. Registering a new asset checks runtime code, fingerprint, decimals and balanceOf. Its operating limits start at zero. Configure Evidence.updateRisk and B.setFulfillment separately. The ten entries in order are minimum, target, emergency, maximum exposure, pending, single fulfillment, daily fulfillment, deposit, withdrawal and daily outflow. B uses UTC periods. Operating limits are uint128 bounded, with single flows subject to the structural ceiling. Deposits and withdrawals have different limits after updates. A zero minimum and target require zero emergency reserve.

Evidence.setScope uses kind 0 for application ID, 1 for source chain and 2 for operator left-padded to bytes32. Each scope includes the asset. Default capacity inherits asset exposure at authorization. An explicit zero cap denies further authorization. Separate route gross is per Evidence, domain and asset across all versions. It includes authorized but unlocked intents. Application and operator risk must be configured even when the network cap is high.

## Invariants

- Let C be accounted capital, H the observed balance and K locked + retained + revenue + minimum + escrow + surplus. Free capital is zero if H is below C or C is below K. Otherwise it is C minus K. Payment needs full coverage, including at the equality boundary. Rebalancing uses its own target floor.
- Pending gross is a receivable. Net has already left C. Retained fees stay unavailable. Funded receipts increase escrow until the full gross has arrived and settlement is open. Only finalization turns retained fees into earned revenue. A second proof cannot release gross again.
- New authorization checks application, chain, operator and lane. Reservation separately enforces the asset's aggregate locked plus pending bound. A lower lane cap cannot erase earlier gross. Closing an asset requires no outstanding obligations.
- A transfer directly to B only increases H. Reconcile after evidence review and delay. Alternative recovery requires actual new value. Late and excess cash cannot be released by an operator.

[Foundry](tests/treasury/T1.t.sol) exercises high limits up to 10^31 base units, zero reserves, policy changes, version overlap, exact balance deltas, UTC and rolling spend, deficits and late receipts. The randomized handler covers concurrent reservation and cancellation. These are bounded tests, not a proof over arbitrary tokens or all schedules.
