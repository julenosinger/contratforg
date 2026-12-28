# T4 test record

2026-12-28, São Paulo. Pre-edit baseline in an isolated T3 worktree at 2412546da19319905d7ce6090f8cb852f3935abb. The [machine-readable record](tests/treasury/t4-results.json) contains per-script exit codes, Foundry cases, sizes, fork estimates, creation hashes and detector headings. Changes to coverage calculation and route UI after the regression run were followed by focused Treasury compilation, Foundry, browser, fork and Slither runs. The unrelated suites were not rerun after every edit.

| Check | T3 | T4 |
|---|---:|---:|
| Node scripts listed by run-all | 64/64 | 64/64 |
| Golden generator outputs | 72/72 | 72/72 |
| Native bytecode comparisons | 144/144 | 144/144 |
| Portable and swap Foundry tasks, overlapping | 376 each | 376 each |
| Treasury Foundry | 37/37 | 45/45 |
| Treasury compilation matrix | 34/34 | 34/34 |
| Size combinations | 8/8 | 12/12 |
| ABI entries per comparison | 43/43 | 43/43 across 11 comparisons |
| Browser and stability scripts | 30/30 after reruns | 30/30 |
| Fuzz inputs | 256 | 256 |
| Solvency invariant calls | 4,096 | 4,096 with zero reverts |
| Mainnet constructor simulations | 2/2 | 2/2 plus expanded 2/2 |
| Testnet constructor simulations | Outside baseline | 2/2 plus expanded 2/2 |

The separate Studio suite, local interrupted creation and recovery, finality checks over 23 profiles, offline relay adapter and historical transmitter replay passed. Standard Ethereum-to-Arc approval paths, mock delivery, isolation, retirement, nonce reuse, wrong environment, funded restoration and surplus were tested locally. New tests cover post-construction admission via the actual multisig, operator payment denial during isolation, shared aggregate exposure, Fast minimum rejection, service identity, high-limit asset enrollment and a synthetic EURC callback. Tests using a pranked owner isolate the second timelock. They are not full signer workflows. Expanded A and B compiled on both environments with 0.8.24 and 0.8.30 (four builds per version). Synthetic examples and test wallets are not user configuration.

## Evidence boundaries and reruns

- Baseline contrast needed full Git history. The creation browser initially lacked RPC connectivity. Re-execution using public read-only RPC through the environment proxy succeeded. The post-change creation browser used replay of those Elysium responses. Both theme checks and the focused local Treasury browser passed, including search, draft proposals, native planning export, Fast opt-in, full Solidity copy, ABI, bytecode, review version, stale publication checks, linked Test Lab, Workspace, mobile and Basic.
- The initial local fork polled before mining had finished. A bounded receipt wait fixed the harness. The initial Testnet run lacked a Testnet governance source in the legacy matrix. The expansion fixture supplied it. Both reruns passed. An early HyperEVM activation test reused an expired order after advancing time. The final test requires rejection first and creates fresh terms. All changes kept the production checks.
- [50 RPC observations](tests/treasury/rpc-observations.json) include two Arc destinations. XDC used Ankr after the first provider failed. Optimism Sepolia required smaller batches in the repeated code probe. These are point-in-time reads. No native-chain RPC qualification was performed.
- The historical eth_call replay of [0x3aa604…](https://explorer.arc.io/tx/0x3aa6048ac448a369af7ce12c7f2548c185f14eeeea7c24c80dfce6b0063eed56) succeeded at the real transmitter. Its recipient, hook and source record do not establish a T4 intent. No real Vault-specific attestation or end-to-end burn and mint was exercised. No public transaction was sent.
- [Slither](TREASURY_T4_SECURITY_AUDIT.md) reported five High findings across four fixtures. These remain review items. No number in this report implies independent audit or production readiness.

## Reproduction

From tests with locked dependencies, Node 24, Chromium, Forge and Anvil 1.7.1, native Solidity 0.8.24 for Treasury and 0.8.28 for portable suites, run npm test, npm run test:portable, npm run test:swap, npm run test:studio, node finality-recovery.mjs and the browser/stability scripts. For Treasury run node treasury-forge.mjs, node treasury-t1.mjs, node treasury-size.mjs, node treasury/routes.test.mjs, node treasury/adapter.test.mjs and node treasury-t1-browser.mjs. Set TREASURY_SOLC and FOUNDRY_SOLC to the appropriate pinned compiler. Example read-only and local checks follow.

```sh
mkdir -p /tmp/t4-standard
OUT=/tmp/t4-standard node treasury-t1.mjs
EXPANDED_OUT=/tmp/t4-expanded node treasury/expansion.mjs
OUT=/tmp/t4-expanded ARC_CHAIN=5042 python3 treasury/arc_fork.py
OUT=/tmp/t4-expanded ARC_CHAIN=5042002 python3 treasury/arc_fork.py
node treasury/inspect-routes.mjs
python3 treasury/circle_history.py
```

For the six-route Testnet case pair the expanded Testnet A with the standard Testnet B. For Slither use the four generated fixtures described in the security review with --solc-args=--optimize. Fork creation is isolated to an ephemeral local Anvil port. Public RPCs serve reads only.
