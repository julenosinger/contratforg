# Bytecode and gas measurements

Native solc, optimizer 200 runs. Private reference sources were regenerated identically using the original T4 generator after trimming outer whitespace. The T4.1 samples retained the exact role sets, 24 Standard sources, zero reserve thresholds, three assets and shared governance. Sizes are bytes of initcode before external arguments / deployed runtime.

| Component | T4 0.8.24 | T4.1 0.8.24 | T4.1 0.8.30 |
|---|---:|---:|---:|
| A | 44,639 / 20,542 | 41,141 / 22,073 | 40,984 / 22,059 |
| R | 21,919 / 10,687 | 16,890 / 13,182 | 16,825 / 13,172 |
| B | 46,761 / 24,310 | 47,032 / 23,858 | 46,930 / 23,870 |
| E | 18,162 / 17,276 | 18,982 / 17,838 | 19,041 / 17,920 |

A takes no argument. R takes none. B takes a 32-byte encoded address and E receives a 32-byte governing address in this profile. Child creation is already included in its parent's creation code. B uses 47,064 / 49,152 with its argument on 0.8.24. Runtime headroom rose from 266 to 718 bytes, or 706 on 0.8.30. All 12 size cases on each compiler passed. Larger unique fee tables, role lists, selectors or custom tokens can still exceed creation limits. Compile and measure each exact export.

Common registry initialization now shares the repeated Circle tuple and preserves network-specific exceptions. Fixed read-only Book, Intent, Policy and Reconciliation tuple encoders avoid repeated storage-copy expansion. sload offsets are limited to documented fields. The 22,000-byte goal remains unmet. Moving checks out of custody would add external dependencies, and creation includes the helper. We kept exact token deltas, recovery, selectors and events. The original reference via IR at one optimizer run exceeded runtime limits. Any further change needs a fresh size and layout review.

## Gas

Anvil creation estimates on a pinned Arc fork, including child creation. T4 A/B 12,231,215 / 13,193,501. T4.1 A/B 12,966,764 / 13,232,837 with 0.8.24 and 12,960,992 / 13,251,187 with 0.8.30. Expanded presets on Mainnet and Testnet reached 14,193,527 and 14,196,409 respectively for B. Check live limits and provider policy again before signing.

Six local mock cases with forge gas reporting observed maxima of 156,983 for creditDeposits with small batches, 127,342 for depositUSDC, 997,919 for authorize, 97,711 for lockLiquidity, 479,625 for fulfillAndPayWithFee and 445,041 for receiveCctp. Samples include reverting calls. Neither those maxima nor the UI's principal code deposit calculation bound execution cost. [Measurement logs](tests/treasury/t41-results.json).
