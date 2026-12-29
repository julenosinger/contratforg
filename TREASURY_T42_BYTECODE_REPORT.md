# T4.2 bytecode, layout and gas

Exact Elligentt reference configurations, Arc Mainnet fork at block 38643979, optimizer 200 runs, native solc default EVM target for each release. Fixed is regenerated from the previously exported T4.1 sources. Unlimited uses the same accounts, fee settings, routes and operating limits with the structural amount fields removed. All measurements are local. See the reference rows in [test evidence](tests/treasury/t42-results.json).

## Code size in bytes

Each cell gives raw creation code / deployed runtime. Add the ABI argument bytes below to compute the initcode limit check.

| Contract | Fixed 0.8.24 | Unlimited 0.8.24 | Fixed 0.8.30 | Unlimited 0.8.30 | Argument bytes |
|---|---:|---:|---:|---:|---:|
| A | 41141 / 22073 | 39672 / 20968 | 40984 / 22059 | 39516 / 20951 | 0 |
| RouteRegistry | 16890 / 13182 | 16755 / 13047 | 16825 / 13172 | 16690 / 13037 | 0 |
| B | 47032 / 23858 | 47128 / 23965 | 46930 / 23870 | 47026 / 23977 | 32 |
| Evidence | 18982 / 17838 | 18948 / 17804 | 19041 / 17920 | 19007 / 17886 | 32 on CCTP |

B remains above the preferred 22,000-byte target. Removing the single ceiling comparison saves some instructions. Explicit enrollment, safe fee arithmetic and the reimbursement headroom checks cost more. The net runtime increase is 107 bytes for both compilers. Remaining runtime is 611 and 599 bytes against 24,576. Remaining initcode space including B's argument is 1,992 and 2,094 bytes against 49,152. Creation code already embeds its child. Do not add child bytecode twice. Eight-asset configurations have less room, especially with diverse rate tables or long constants. Never extrapolate an admissible size from the preset. Compile the actual selection, inspect compiler diagnostics and keep the exact-artifact size gate.

## Creation gas on local Anvil

| Mode | Compiler | A including Registry | B including Evidence |
|---|---|---:|---:|
| Fixed | 0.8.24 | 12,966,752 | 13,232,837 |
| Unlimited | 0.8.24 | 12,424,777 | 13,714,371 |
| Fixed | 0.8.30 | 12,960,992 | 13,251,199 |
| Unlimited | 0.8.30 | 12,418,340 | 13,732,834 |

These are eth_estimateGas results, independent of market gas prices. The harness verifies chain and fork block, compares simulated creation returns with the compiled runtime, mines only A locally, then simulates B against that address. Registry revisions consume an extra storage slot for full-width operating budgets. Mocked operation measurements in the gas evidence exclude real Circle and token execution costs. Repeat estimates against the intended chain rules before any future approval.

## Storage and assembly review

The Fixed getter remains byte-identical. In Unlimited the first policy slot holds decimals, three flags and an enrollment bit in bytes 0–4. The limits occupy slots 1–10. The specialized read-only assembly encodes five padded words and ten full-width loads and returns exactly 480 bytes. It bounds each loop by a constant. It does not truncate any amount or write storage. The compiler layout assertion and the on-chain tuple round-trip use distinct values for the last fields. Brake amounts and registry caps use uint256. Evidence uses an explicit presence mapping, avoiding an overflowing cap-plus-one encoding. No new external code execution or assembly arithmetic was added. Do not migrate raw storage between variants.

Reproduce with `tests/treasury/capacity.test.mjs` and `tests/treasury/arc_fork.py`. For the private reference pair, run the fixture steps in [test report](TREASURY_T42_TEST_REPORT.md) and use `solc --optimize --combined-json bin,bin-runtime`. Divide hex lengths by two. Exact bytecode depends on the source, compiler release, metadata and input path.

## Local operation samples

Foundry gas report, solc 0.8.24, CapacityTests. Medians include the tested mix of successful and rejected calls, synthetic tokens and local service doubles. These numbers should not be used for transaction pricing.

| Method | Median gas | Calls |
|---|---:|---:|
| A.execute | 124,103 | 27 |
| Evidence.authorize | 974,558 | 9 |
| Evidence.configureRoute | 103,122 | 7 |
| Evidence.updateRisk | 113,886 | 2,948 |
| B.depositUSDC | 69,027 | 1,398 |
| B.withdrawUSDC | 175,720 | 2,123 |
| B.lockLiquidity | 97,562 | 7 |
| B.fulfillAndPayWithFee | 584,381 | 8 |
| B.receiveCctp | 281,002 | 5 |
| B.restore | 351,825 | 3 |
