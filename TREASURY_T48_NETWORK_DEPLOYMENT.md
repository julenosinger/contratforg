# T4.8 · Network deployment constraints

Read the [matrix](TREASURY_T48_MULTICHAIN_MATRIX.md) with the exact build and per-network records in matrix, appRPC, deployments and forks. Each local EVM case checks chain ID, compiler output, runtime, creation and local gas. This does not certify chain-specific opcode support or transaction size. Reject a missing identity, failed constructor, incompatible VM or smaller envelope. Require an authorized operator to verify native opcode revision, initcode/runtime and transaction limits with the network provider before a public deployment. This remains open per chain. A block gas field alone is insufficient.

|Scope|Read and local result|Remaining condition|
|---|---|---|
|17 ordinary EVM networks|Four local receipts per fork on the recorded state. Ethereum, BNB, Sepolia and Amoy used a fresh verified head after the first attempt failed. Polygon used polygon.drpc.org.|Validate target node and transaction constraints with the intended account.|
|Arc 5042 and 5042002|Fork blocks 38643979 and 79756684. A mined locally. B constructor call and estimate only.|No public creation or service approval. USDC mirrors share balance.|
|HyperEVM 999 and 998|3M failed. Four receipts each on 30M headers 55460242 and 73807545 respectively. EXPECT_LARGE_HEADER requires exact hash and gas, without evm_setBlockGasLimit.|Verify eth_usingBigBlocks and gas estimate from the actual account. Anvil cannot certify large-block admission or inclusion.|
|Robinhood|4663 active, 46630 test, 46623 retired.|Reconfirm historical header. Never remap a saved retired deployment automatically.|
|GenVM and non-EVM senders|Excluded from Solidity deployment.|Native implementation or source-specific adapter review required.|

Read-only reproduction from tests uses treasury/networks.py. Set CHECK_CHAIN, FORK_BLOCK and for the two Hyper runs EXPECT_LARGE_HEADER from hyperHeaders, then run node treasury/universal.mjs. Use POLYGON_SECONDARY=1 on 137. For Arc run treasury/arc_fork.py on synthetic generated inputs. Never supply private bytecode to a public RPC.

[HyperEVM dual blocks](https://hyperliquid.gitbook.io/hyperliquid-docs/for-developers/hyperevm/dual-block-architecture) · [Circle directory](https://developers.circle.com/cctp/references/contract-addresses) · [Polygon endpoints](https://docs.polygon.technology/pos/reference/rpc-endpoints)

## Read-only opcode checks

The qualification48.py run checked chain ID, exact header before and after eth_call and an estimate of a four-byte creation routine returning a single zero byte using PUSH0. All 21 EVM rows returned 0x00. See opcodes for the independent heights and gas readings. These probes do not establish a complete hardfork, accepted transaction size or creation budget. No contract code from the owner was sent. The application checks 24,576 and 49,152 conservatively. Neither limit is asserted to be the exact protocol rule on every L2. Recheck deployment simulation, sequencer policy, data availability costs, per-transaction ceiling, signature type and eligibility at release.

For Hyper, inspect the current large-block account setting and the eligibility of the actual sender. Do not send a mode change or presume inclusion. Local synthetic creation exceeds the small-block budget. Separate helpers would not necessarily make the main contracts fit because the code deposit cost alone can exceed that budget. A network-specific authorization and simulation remain necessary.

[Structured evidence](tests/treasury/t48-results.json) · [Release gates](TREASURY_T48_MAINNET_READINESS.md)
