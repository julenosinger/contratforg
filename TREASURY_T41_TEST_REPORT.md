# T4.1 regression record

Isolated T4 baseline at `1abb3e5f1d28614f9eac3ec0d1a9b01bd8707bf7`. [Results, sizes, gas, individual cases and Slither headings](tests/treasury/t41-results.json). [RPC evidence](tests/treasury/rpc-observations-t41.json). The baseline started before implementation and ran in a separate unchanged worktree.

| Check | T4 baseline | T4.1 |
|---|---:|---:|
| Node scripts | 64/64 | 64/64 |
| Golden | 72/72 | 72/72 |
| Identical bytecodes | 144/144 | 144/144 |
| Existing portable and Swap Foundry, overlapping | 376/376 each | 376/376 each |
| Foundry Treasury | 45/45 | 55/55 on both 0.8.24 and 0.8.30 |
| Treasury matrix | 34/34 | 34/34 |
| Size cases | 12/12 | 12/12 per compiler |
| Legacy ABI | 43/43 | 43/43 in 11 comparisons |
| Browser and stability scripts | 30/30 | 30/30 |
| Fuzz | 256 | 512 per property, two properties |
| Solvency invariant | 4,096 calls | 8,192 calls, zero reverts |
| Arc Mainnet fork | 4/4 | 4/4 |
| Arc Testnet fork | 4/4 | 4/4 |

Separate expanded four-build matrices passed on each compiler. Fork tests used Anvil at Mainnet 38643979 and Testnet 79756684 with provider state. Each environment ran both constructors in two profiles. Only ephemeral A was mined locally. B was simulated. Original and regenerated private fixtures also ran on the Mainnet fork under both compilers. No public transaction was sent. A historical transmitter-only replay passed. Financial qualification remains pending.

## Reproduction

Use Node 24, native solc, Forge and Anvil 1.7.1, Slither 0.11.6 and Chromium. In tests run all scripts from `node run-all.mjs --list`, browser and stability files, cloudflare-routing-recovery, test:portable, test:swap, test:studio and finality-recovery. Use the existing solc 0.8.28 for general Foundry. Point FOUNDRY_SOLC and TREASURY_SOLC to the chosen Treasury compiler. Run treasury-forge.mjs, treasury-t1.mjs with OUT, treasury-size.mjs, treasury/adapter.test.mjs, treasury/routes.test.mjs, treasury/expansion.mjs with EXPANDED_OUT, treasury/arc_fork.py with OUT and ARC_CHAIN per environment, treasury/circle_history.py and treasury/inspect-routes.mjs. Include the Testnet A from the expanded set in the standard fork directory.

For the optional private comparison, use FIXTURES with A.sol and B.sol, an absolute external OUT, and COMPARE_T4 pointing to the original T4 generator.js. Run treasury/private-fixture.mjs outside any public artifact pipeline. Both exact originals matched. Chromium also imported each private source on loopback, compiled and exported it, and matched the offline result. No private exports were committed.

The main regression run contained 52 Treasury cases. Final reruns added eight-verifier, 64-item boundary and donation fuzz cases, plus expanded offline fee checks. Earlier development attempts referenced a private epoch getter and tried a 100-token deposit under an 80-token cap. The first was a test compilation error. The second correctly reverted. The final tests verify the known initial epoch and fund in two compliant deposits. No financial check was relaxed. The standalone Treasury browser checks both themes, mobile, stale artifacts, compile, copy, review, route plans, Test Lab, Workspace and Basic. Wizard Elysium creation recovery used replayed responses. Studio and finality ran separately. Focused checks followed late copy and test edits. Results cover these builds and scenarios only.
