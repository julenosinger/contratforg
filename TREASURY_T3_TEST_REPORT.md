# Treasury T3 test record

2026-12-28, São Paulo. The pre-edit baseline ran in an isolated T2 tree at 3fab58632c28e006ed09cbc95917c64e85935e37. All financial mutations were local. No public contract creation, signature or broadcast was performed.

| Suite | Measured T2 | T3 |
| --- | ---: | ---: |
| Node scripts from run-all list | 64/64 | 64/64 |
| Golden generator outputs | 72/72 | 72/72 |
| Bytecodes versus native compiler | 144/144 | 144/144, zero metadata differences |
| Portable and swap Foundry tasks | 376 each | 376 each, zero skipped, overlapping coverage |
| Treasury Foundry | 26/26 | 37/37, zero skipped |
| Treasury compile matrix including repeats | 32/32 | 34/34 |
| Extra stress builds | — | 8/8 |
| Elligentt reference ABI | 43/43 | 43/43, checked in 11 builds |
| Browser and routing outside Studio | 30/30 | 30/30 after restoring the Chromium binary |
| Studio and finality recovery | pass | pass |
| Concurrent amount fuzz property | 256 runs | 256 runs |
| Invariant handler | 4096 calls | 64 × 64 calls, zero reverts |
| Local Arc constructor runtime matches | 2/2 | 2/2 |

The first post-edit launch could not find the temporary Chromium executable. After restoring it, the entire browser set ran successfully. A constructor size optimization exposed seven Foundry failures due to an IPFS digest interpreted as code. The bounded trailer fix restored the full suite. Final treasury-specific compilation, Foundry, browser, Lab and affected integration checks were repeated after the fix. No failing assertion was removed. The offline relayer adapter checks passed separately.

The browser path uses the public governance fixture in dark and light, reloads drafts, catches an already-scaled native input, changes threshold and chain, tries a stale build, verifies constructor binding and switches back to Basic. It compares clipboard and downloaded source byte for byte with pendingSource.code and checks SPDX, pragma and both ABIs. It loads the linked pair in Test Lab, checks the helper and imports B ahead of Evidence in Workspace. It also exercises mobile width, the sequence guide and Security Center. The supplied earlier fragment starts inside an OpenZeppelin comment. The full T2 generator emits the header. The available evidence cannot identify whether selection, clipboard or transport truncated the older text.

## Evidence boundaries

- Live read-only Arc RPC verified code and metadata at Mainnet 38648065 and Testnet 79615976. Local Anvil on Mainnet block 38643979 simulated constructors with no broadcast. It is not a complete emulation of Arc. [Gas measurements](TREASURY_T3_BYTECODE_OPTIMIZATION.md) distinguish estimates from local test totals.
- The public historical transmitter eth_call succeeded. The local replay at the system precompile did not. Successful Vault mints were simulated. See [CCTP evidence](TREASURY_T3_CCTP_HOMOLOGATION.md).
- The existing Elysium creation recovery browser test replayed recorded RPC responses. The finality tests include 23 synthetic network policies, conflicting heads, reorgs and interrupted responses. Studio used local Anvil for restart and duplicate prevention. No live wallet flow was performed.
- Slither pin checks passed 14 assertions. Existing triage covered 28 high and 34 medium findings over 46 distinct legacy sources. Separate [T3 scans](TREASURY_T3_SECURITY_AUDIT.md) contain five high and 44 medium occurrences across four builds. No clean audit is claimed.

## Reproduction

From tests with dependencies installed, configure Chromium, Forge, Anvil and Slither. Use Solidity 0.8.28 for the existing portable tasks and 0.8.24 for Treasury. The native matrix override must point to the same compiler version. Use an empty OUT directory.

```sh
node run-all.mjs
npm run test:portable
npm run test:swap
npm run test:studio
node finality-recovery.mjs
for f in *-browser.mjs *-stability.mjs cloudflare-routing-recovery.mjs; do node "$f" || exit 1; done
export OUT="$(mktemp -d)"
export TREASURY_SOLC="$(command -v solc)"
FOUNDRY_SOLC="$TREASURY_SOLC" node treasury-forge.mjs
node treasury-t1.mjs
node treasury-size.mjs
node treasury/adapter.test.mjs
python3 treasury/arc_fork.py
python3 treasury/circle_history.py
node slither-pin.mjs
node slither-check.mjs
for f in "$OUT"/*.sol; do slither "$f" --solc-args=--optimize; done
```

The single-native variant scanned separately is the first config asset changed to ETH native, 18 decimals on chain 1 with CCTP off. The funded variant is the linked Mainnet fixture without CCTP. Slither may exit nonzero on findings. Browser timeouts depend on host CPU. Supply a compatible recorded response file through REPLAY for the creation test. External RPC history may be pruned. Coverage is finite and the test evidence cannot guarantee regression freedom.
