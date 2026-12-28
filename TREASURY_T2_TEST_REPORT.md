# T2 test record

2026-12-27, São Paulo. Baseline on a separate 6e0ed353e92582c074738eebd4da5b00f4b13868 worktree before repository changes. No contract creation or transfer was sent to a public network. The published UI is a preview.

| Check | Baseline T1 | T2 final result |
| --- | --- | --- |
| run-all.mjs list | 64 successful | 64 successful |
| Golden outputs | 72 identical | 72 identical |
| Native compiler oracle | 144 identical bytecodes | 144 identical, zero metadata differences |
| Portable and swap Foundry tasks | 376 passed each | 376 passed each, zero skipped. The tasks overlap |
| Treasury Foundry | 12 passed | 26 passed, zero skipped, including the earlier cases adapted for signed orders |
| Treasury generation | 28 compilations | 32 compilations including repeated builds |
| Three-token Elligentt ABI | 43 fragments matched | 43 matched including indexed event layout |
| Browser and routing scripts outside Studio | 30 successful with creation replay | 29 passed on the combined run, one archive timing failure. All 30 passed counting corrected rerun |
| Studio and finality recovery | Passed | Passed, including Studio Chromium and deployment recovery |
| Arc Mainnet fork | 7993 / 15227 runtime bytes | 12542 / 23990 runtime bytes. Both creation simulations matched solc |
| Slither CCTP Vault | 1 high, 6 medium | 1 high, 7 medium. See [review](TREASURY_T2_SECURITY_AUDIT.md) |

## Execution and corrections

- Node suites ran individually from the complete list. Browser scripts include builder, stability and Cloudflare routing checks. Chromium used the Playwright executable override. The Elysium creation test used REPLAY of captured public RPC results in both versions. This tests creation recovery logic and cannot establish live browser RPC availability. Finality tests include synthetic delays, interrupted attempts, reorg and duplicate prevention.
- Initial T2 Foundry run failed one assertion because expectRevert intercepted the preparatory signature getter. The test now prepares the digest first and exercises the exact failing authorization. A browser assertion detected the hidden Basic badge. The old code panel is now cleared. A later archive assertion raced the asynchronous details event and now waits for the third download. After enforcing governance build invalidation, the linked Lab test needed to rebuild A after editing threshold. The corrected sequence passed. Tests were repeated as affected modules changed, not all in one uninterrupted run.
- Final targeted reruns passed maturity, Basic UI and browser, T2 browser, CSP, innerHTML checks, docs links, run-all coverage and Studio. Browser coverage includes dark and light through a theme switch, mobile width, local compiler, four exports, incorrect target and network, stale selection, argument edits, Lab A and B, Workspace entry selection and Security Center. No wallet signing or funded public integration was attempted.
- The stateful invariant ran 64 sequences of depth 64 with 4096 calls, zero reverts. Concurrent amount fuzzing ran 256 cases. Tests include role changes, stale governance receipts, proxy opcode refusal, empty success, malicious tokens, native reentry and rollback, critical read callbacks, nonce changes, all six local routes, held, partial and excess reimbursements, policy timing, retirement, deficits and revenue lifecycle. A public incompatible message tests rejection. All successful CCTP mints are local mocks.
- Slither pin checks passed 14 assertions. The existing triage covered 28 high and 34 medium findings over 46 distinct historical sources. Four additional template scans are reported separately with no suppressions. These gates are not an independent audit.

## Reproduction

In tests with dependencies installed, supply matching solc binaries, Forge, Anvil, Slither and Playwright Chromium. Existing portable tasks use 0.8.28 here. Use 0.8.24 for T2 and Slither. Set CHROME to the installed browser and REPLAY only for the captured recovery mode. Capture files were local test inputs.

```sh
node run-all.mjs --list | while read -r suite; do node "$suite" || exit 1; done
npm run test:portable
npm run test:swap
npm run test:studio
node finality-recovery.mjs
for suite in *-browser.mjs *-stability.mjs cloudflare-routing-recovery.mjs; do node "$suite" || exit 1; done
export OUT="$(mktemp -d)"
OUT="$OUT" node treasury-t1.mjs
FOUNDRY_SOLC="$(command -v solc)" node treasury-forge.mjs
python3 treasury/arc_fork.py
node slither-pin.mjs
node slither-check.mjs
for file in "$OUT"/*.sol; do slither "$file" --solc-args=--optimize; done
```

The fork script starts an isolated Anvil process at Arc block 38643979, checks chain ID, runs eth_call for both constructors and installs the governance runtime locally between calls. No initialized, funded production instance or authenticated Circle transfer was simulated on that fork. No public signatures or attestations were generated. The test fixtures contain deterministic test identities. Never reuse them for deployment.

## Artifact evidence

Solidity 0.8.24, optimizer 200. Governance creation/runtime 13558/12542 bytes. Mainnet six-route linked Vault 36393/23990 before its address argument, and auxiliary TreasuryEvidence 7774/6261. Testnet Vault 36402/23990. The repeated test inputs use T.sol as source key. Creation Keccak-256 was 0xc0b3a702fc7a02c78c0dcbac82e756f74b8241ab32cfb4a30c935c5aa7af50a6 on 5042 and 0xf94b7a93667ff251296bd109a6b3ab6adf843b3fe3609ccbf5b4b89f284bb360 on 5042002. Different source paths change metadata. These hashes are for tests only. Rebuild with real approved inputs. Bounded tests and code comparison cannot exclude regressions or unknown security faults.
