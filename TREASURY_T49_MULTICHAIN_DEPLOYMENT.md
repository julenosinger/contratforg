# T4.9 · Network deployment constraints

Read the [matrix](TREASURY_T49_MULTICHAIN_MATRIX.md) with the exact build and per-network records in matrix, appRPC, deployments and forks. Each local EVM case checks chain ID, compiler output, runtime, creation and local gas. This does not certify chain-specific opcode support or transaction size. Reject a missing identity, failed constructor, incompatible VM or smaller envelope. Require an authorized operator to verify native opcode revision, initcode/runtime and transaction limits with the network provider before a public deployment. This remains open per chain. A block gas field alone is insufficient.

|Scope|Read and local result|Remaining condition|
|---|---|---|
|17 ordinary EVM networks|Four local receipts per fork on the recorded state. Ethereum, BNB, Sepolia and Amoy used a fresh verified head after the first attempt failed. Polygon used polygon.drpc.org.|Validate target node and transaction constraints with the intended account.|
|Arc 5042 and 5042002|Fork blocks 38643979 and 79756684. A mined locally. B constructor call and estimate only.|No public creation or service approval. USDC mirrors share balance.|
|HyperEVM 999 and 998|3M failed. Four receipts each on 30M headers 55485313 and 73832616 respectively. EXPECT_LARGE_HEADER requires exact hash and gas, without evm_setBlockGasLimit.|Verify eth_usingBigBlocks and gas estimate from the actual account. Anvil cannot certify large-block admission or inclusion.|
|Robinhood|4663 active, 46630 test, 46623 retired.|Reconfirm historical header. Never remap a saved retired deployment automatically.|
|GenVM and non-EVM senders|Excluded from Solidity deployment.|Native implementation or source-specific adapter review required.|

Read-only reproduction from tests uses treasury/networks.py. Set CHECK_CHAIN, FORK_BLOCK and for the two Hyper runs EXPECT_LARGE_HEADER from hyperHeaders, then run node treasury/universal.mjs. Use POLYGON_SECONDARY=1 on 137. For Arc run treasury/arc_fork.py on synthetic generated inputs. Never supply private bytecode to a public RPC.

[HyperEVM dual blocks](https://hyperliquid.gitbook.io/hyperliquid-docs/for-developers/hyperevm/dual-block-architecture) · [Circle directory](https://developers.circle.com/cctp/references/contract-addresses) · [Polygon endpoints](https://docs.polygon.technology/pos/reference/rpc-endpoints)

## Read-only opcode checks

The qualification48.py run checked chain ID, exact header before and after eth_call and an estimate of a four-byte creation routine returning a single zero byte using PUSH0. All 21 EVM rows returned 0x00. See opcodes for the independent heights and gas readings. These probes do not establish a complete hardfork, accepted transaction size or creation budget. No contract code from the owner was sent. The application checks 24,576 and 49,152 conservatively. Neither limit is asserted to be the exact protocol rule on every L2. Recheck deployment simulation, sequencer policy, data availability costs, per-transaction ceiling, signature type and eligibility at release.

For Hyper, inspect the current large-block account setting and the eligibility of the actual sender. Do not send a mode change or presume inclusion. Local synthetic creation exceeds the small-block budget. Separate helpers would not necessarily make the main contracts fit because the code deposit cost alone can exceed that budget. A network-specific authorization and simulation remain necessary.

## Wizard and local controls

Preparation never constitutes signing authorization. Review and simulate in isolation. Any public creation, pairing, funding, policy approval or activation is a separate future action.

1. Compile A on the correct network and capacity. Verify source, ABI, compiler digest, runtime, creation code and constructor.
2. Run checkBuild, verify selected and connected chain, compare genesis or an independent historical header and estimate gas from the actual account. The application compiler is .24, optimizer 200, Shanghai, no IR. .30 is a compatibility test.
3. For a future approved A, independently verify deployed runtime, exact ordered profile, threshold, guardian, timelock, TTL, pause, empty pairing and directory. Record proof and receipt before continuing. Recover by transaction hash before any retry.
4. Generate and compile B in the same tab. A matching A build is required for linked preflight.
5. Bind the confirmed constructor and initial governance, including an embedded owner where applicable. Validate token code and declared decimals. Validate configured endpoint presence at a pinned block. Recheck the hash after reads.
6. Verify E is the B-created child and R is the reviewed directory. Compare runtime against audit artifacts and verify parent pointers, dependency implementations, token managers and signers independently.
7. Rehearse binding under multisig. Require matching B.owner, E.vault, directory governor and pairedVault. Do not assume an arbitrary getter proves correct governance.
8. Recheck both rosters, signing infrastructure, quorum independence and operational role separation. Verify guardian replacement and safe cancellation.
9. Verify limits, activation state, origin commitments, fee versions, finality and independent review. Default to frozen exposure.
10. Simulate authorized funding, token allowance reset, Arc conversion, exact two-sided deltas, accounting and return.
11. Simulate the nine pause domains, selective resume, orphan escrow, role change and late recovery.
12. After separate qualification and approval only, activate gradually and continuously reconcile.

HyperEVM requires the account's actual large-block setting and estimate. Even a successful local fork pinned to a 30M block cannot establish future acceptance. Metadata fallbacks do not receive private constructors. The signer RPC can see estimate data. Provider independence, finality, explorer verification, implementation provenance and runtime response procedures still require external controls.

Simulate exact creation input on the selected provider and compare returned runtime hash against the compiled target. Read dependencies again afterwards. Both creation simulations reject altered hashes on Anvil. Use only a trusted local provider for private simulations. Generation, local compilation, Test Lab simulation, source export and review export are separate actions. Publish requires renewed confirmation and exposes creation calldata to the selected provider.

## Version 5 handoff

The sealed review records the generation mode, chain, constructor summary, deployment order, applicable children, parent reference when present, compiler settings, runtime and initcode measurements. A missing parent hash is unresolved. Require verification before any real action. T4.9 has no standalone child input. Compare the expected child code against its actual creation receipt through an independent node. Review storage initialization, balances and the network administrator separately. The wizard is a preflight and audit interface. It cannot approve any governance action.

Tests cover identity drift, separated local simulations, creation, child binding, initial mask, denial of a direct resume and governed calls. A browser test validates the review plan and local artifacts. No production publish was initiated. See [interruption handling](TREASURY_T49_BYTECODE_OPTIMIZATION.md).

## Release checks

The wizard reports the active build, hashes, chain, capacity, constructor size and dependency count. Changing the plan after compilation now invalidates publication. Missing matching governance is identified before release. Live code and constructor checks still run at the provider boundary. Browser tests intentionally mutate the plan before restoring it.

Explorer HTTP requests returned 16 successes, four 403s, two 429s, one 404 and one 503. See explorerHttp by chain. HTTP reachability does not prove explorer indexing or network identity. The original qualification48.py served as the read-only probe against the same inventory. The browser targets Shanghai. Successful PUSH0 reads do not certify all opcodes, provider liveness or transaction eligibility.

[Structured evidence](tests/treasury/t49-results.json) · [Release gates](TREASURY_T49_MAINNET_READINESS.md)
