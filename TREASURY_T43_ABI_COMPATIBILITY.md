# T4.3 interface review

The ABI extracted from Elligentt index.html matches [the 43-entry fixture](tests/fixtures/treasury-abi.json) in order and content. Tests resolve all 30 functions and 13 events, compare argument types, return shapes, mutability and indexed fields on compatible three-asset builds. An omitted asset omits its specific wrappers. Keep all three in the Elligentt profile.

| Group | Compatibility and behavior |
| --- | --- |
| owner, USDC, EURC, CIRBTC | Original getters. Match addresses and decimals against the active network. |
| deposit and withdraw wrappers for all three | Original uint256 asset units. Authorized deposits, governed withdrawals and real balance deltas. |
| authorizedDepositors, add/removeAuthorizedDepositor, add/removeOperator, isOperator, operators | Original signatures. Occupied addresses and cross-roster checks can cause governed changes to revert. |
| setTurboFeeBps, turboFeeBps | Original primary rate. Use feeBps(asset,module) and feeVersion for service-specific quotes. |
| intentState, lockLiquidity, unlockLiquidity | None 0, Created 1, Fulfilled 2, Settled 3, Failed 4. Registration required. Refund claims preserve Failed. |
| fulfillAndPay, fulfillAndPayWithFee, settleLiquidity | Signed, locked terms only. A funded transfer must be observed. Circle primary credit uses receiveCctp. |
| getAvailableLiquidity, getVaultBalance, getAssetData | Available excludes committed balances. Physical balance may exceed accounted. Tuple order is cumulative deposits, available after reserve, locked gross, pending gross and earned fees. |
| pause, unpause | Broad pause and independent domain restrictions coexist. |
| Events | Deposited, Withdrawn, LiquidityLocked, LiquidityUnlocked, IntentCreated, IntentFulfilled, IntentSettled, IntentFailed, FeesCollected, TurboFeeCollected, OperatorAdded, OperatorRemoved, TurboFeeUpdated retained. |

Additional calls include `claimCancelled(bytes32,uint256)`, `refundable(bytes32)` and source configuration, suspension and version getters. Index `UserEscrow` as a remaining balance, not an incremental credit. Registry and Evidence use the existing order type. The signed payload hash now binds a configured non-Circle source commitment. Do not reuse T4.2 governance authority identities. ABI preservation alone cannot make the old relayer safe. See [behavioral changes](TREASURY_T43_ELLIGENTT_COMPATIBILITY.md).
