# T4.8 · Reproduction and corrections

Baseline used the T4.7 worktree, then the T4.8 regression used the selected source. Both sets of process exit codes, test names, per-compiler run counts and new cases are in the JSON. No historical expectation was deleted. The [test report](TREASURY_T48_TEST_REPORT.md) compares counts. Additional exact-order and policy-width assertions were run on both compiler versions after the primary run. No application changes followed those checks.

|Observation|Disposition|
|---|---|
|First V6 implementations exceeded creation limits on dense or fixed builds|Reworked founder and role setup, order words, initial asset vectors and chain identity bookkeeping. Original sizing assertions pass on both compilers. Check every custom build individually.|
|Early adversarial fixture did not compile|Corrected the byte operand and repeated both suites.|
|Ethereum and Sepolia fork failures, BNB and Amoy exited 13|Repeated on refreshed verified heads. The original exits remain in forks.history.|
|Primary RPC errors|Ethereum, Polygon, Sepolia and Amoy used alternative endpoints. Preserve original failure in appRPC.|
|Hyper 3M creation failure|No artificial gas override. Separate 30M header tests succeeded locally. Eligibility remains open.|
|Elysium browser creation|Recorded provider responses in the stability test, separate from the RPC and Anvil evidence.|
|Static warnings rose|Two new High and two new Medium in the owner pair. See the [individual review](TREASURY_T48_SLITHER_REVIEW.md).|
|No original review JSON or external audit test source|Use the actual two Solidity backups and separately label the generic review imports and reconstructed tests.|

Bytecode equality is required for the unrelated golden outputs, not across different Treasury versions. Compilation, simulation, receipt inclusion and live authorization are different properties. No claim of exhaustive regression freedom follows from these tests.

[Structured evidence](tests/treasury/t48-results.json) · [Release gates](TREASURY_T48_MAINNET_READINESS.md)
