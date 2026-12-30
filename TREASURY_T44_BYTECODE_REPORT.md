# Bytecode and gas

Optimizer enabled, 200 runs, standard Solidity pipeline. Sizes are bytes, measured on the private owner pair. Creation excludes argument bytes in this table. Add 32 for B's initial governance address. Evidence's constructor input is embedded in B's creation. The auxiliary contracts are created by the principals.

|Component|T4.3 runtime 0.8.24|T4.4 runtime 0.8.24 / 0.8.30|T4.4 creation 0.8.24 / 0.8.30|Estimated creation gas 0.8.24 / 0.8.30|
|---|---:|---:|---:|---:|
|Governance|22368|22368 / 22351|44608 / 44407|13382225 / 13375567|
|Registry|15483|15575 / 15565|19289 / 19224|included in A|
|Vault|23807|24327 / 24339|46269 / 46158|13523152 / 13540445|
|Evidence|16293|16438 / 16515|17608 / 17662|included in B|

The preferred 22000-byte target was missed. The Vault has only 249 or 237 bytes below the 24576-byte reference. The new escrow, recovery transition and closed policy guards consume part of that margin. Stress on 0.8.24 with eight assets, eight verifiers and 24 origins reached 48132 bytes including the Vault argument. Combinations of additional roles and distinct module sets can exceed the limit. Recompile every exact configuration and refuse oversized artifacts.

Trial only, optimizer runs 1 on 0.8.24 produced 24054 Vault runtime. viaIR at runs 1 produced 25993 Vault runtime and 54092 creation. On 0.8.30 viaIR also exceeded both limits. These pipelines were rejected. No check, event or legacy selector was removed to meet the target.

Local Anvil fork estimates are not live execution quotes. The matrix records local constructor receipt gas by chain/profile. Forge gas is per complete scenario including fixture actions. The isolated Anvil matrix uses local gas rules rather than reproducing each network's implementation. Confirm [EIP-170](https://eips.ethereum.org/EIPS/eip-170), [EIP-3860](https://eips.ethereum.org/EIPS/eip-3860), transaction data fees and actual transaction/block limits on each target. Small HyperEVM blocks sampled at 3000000 gas do not suffice. Qualification of the separate large-block path remains pending.

Existing memory-safe assembly returns static tuples using explicit slot positions. No change to their field order. `testStaticTupleEncoding`, storage layout checks, dual compiler stress and ABI tests cover the generated layouts, not future schema edits.
