# T1 verification record

2026-12-27, São Paulo. Reference d0ef98bef5347b504af653e61d92208ef246d7d0. Branch feature/advanced-protocol-treasury-builder. All contract-dependent writes were local. No signer, approval or live deployment was requested.

## Regression results

| Check | Original | T1 |
| --- | --- | --- |
| Node suites defined by npm test | 64 passed on a clean reference worktree | 64 passed, run by enumerating run-all.mjs --list after CSS correction |
| Basic and other golden outputs | 72 matched | 72 matched |
| Reproducible bytecode | 144 identical | 144 identical |
| Foundry swap and portable tasks | 376 passed, 0 skipped each | 376 passed, 0 skipped each. Both tasks run the same suites. |
| Standalone browser scripts including routing and header checks | 28 direct passes, 1 direct failure | 28 direct passes, 1 direct failure |
| Elysium creation recovery via captured public RPC responses | Passed | Passed |
| Studio build, project, operations, recovery, RPC, integration and browser | Passed | Passed |
| Finality recovery | Passed | Passed |

The system Chromium wrapper did not have a binary. Reruns used Playwright with Chromium 158 from the npm distribution. The initial shallow clone lacked the historical CSS fixture commits. Fetching history allowed light-contrast-browser to pass. An initial T1 run failed an AI CSS scope assertion. The styles were separated into treasury-t1/treasury.css. All 64 listed Node scripts then exited successfully. The live creation-browser request did not complete recovery through the browser RPC in either version. Read-only RPC requests supplied a replay of real transaction, receipt, code, block and getter results. Both versions passed via the test's REPLAY option. Replay does not establish live browser connectivity.

The project Slither pin checks passed. Existing triage covered all high and medium findings on 46 distinct historical generated sources. New contracts were scanned separately. Their remaining findings are documented in [the security review](TREASURY_SECURITY.md).

## New coverage

- Solidity 0.8.24, optimizer 200. 28 compilation passes including repeats. All seven nonempty subsets of the three preset assets on both Arc networks, CCTP on and off where supported, linked and fixed ownership examples, governance with and without routes, generic ERC-20 plus native. Each fixture checks deterministic source, creation and runtime size. Invalid thresholds, duplicate principals/assets, unchecked addresses, invalid precision, caps, fee modules, names and alias collisions are rejected. This is not exhaustive over arbitrary EVM addresses, role lists, rates or token behavior.
- Three-token builds match the 30 function signatures and 13 event definitions from the pinned Elligentt fixture, including return types, indexed layouts and mutability. See the [semantic matrix](TREASURY_ABI_COMPATIBILITY.md).
- New Foundry suite on generated Solidity 0.8.24 passed 12 tests in two suites. Includes 256 fuzz runs and 64 invariant runs of depth 64, 4096 calls with zero handler reverts. Randomized competing reservations, release and payout check per-intent ghost totals, custody floors, exposure and available principal. Scenario tests include quorum, invalidation, expiry, retry, emergency controls, exact transfers, failed callbacks, fee limits, wrong beneficiaries, short mint, mismatched fields, replay and independent funded reimbursement. Circle, unsupported tokens and callbacks use local test doubles.
- Chromium created, compiled and downloaded both preset sources, ABIs and creation bytecodes, checked the constructor, linked local Governance and Vault in Test Lab, visited the guide, checked 390px width and Basic token enforcement. The browser test uses isolated test addresses. No live wallet connection.
- Mainnet fixture A has 8,946 bytes of creation code and 7,993 of runtime. B has 19,384 bytes of creation code and 15,227 of runtime, excluding ABI-encoded constructor arguments. Large customized policies require their own EIP-170 and initialization checks.

## Public chain evidence

Read-only eth_chainId, eth_getCode and ERC-20 calls at Arc Mainnet block 38643979 and Arc Testnet block 79611893 confirmed the following addresses against the [Arc directory](https://docs.arc.io/arc/references/contract-addresses). The token calls returned symbols USDC, EURC and cirBTC and decimals 6, 6 and 8. Both Circle endpoint addresses returned code. Code presence is not an implementation audit.

| Dependency | 5042 | 5042002 |
| --- | --- | --- |
| USDC | 0x3600000000000000000000000000000000000000 | 0x3600000000000000000000000000000000000000 |
| EURC | 0xbEf5f6d51CB62b58e6A8f77868681825C6fe21c1 | 0x89B50855Aa3bE2F677cD6303Cec089B5F319D72a |
| cirBTC | 0x171A4217b86A807A64eB94757Db6849fb4bDbAA0 | 0xf0C4a4CE82A5746AbAAd9425360Ab04fbBA432BF |
| TokenMessengerV2 | 0x28b5a0e9C621a5BadaA536219b3a228C8168cf5d | 0x8FE6B999Dc680CcFDD5Bf7EB0974218be2542DAA |
| MessageTransmitterV2 | 0x81D40F21F12A8F0E3252Bccb954D722d4c464B64 | 0xE737e5cEBEEBa77EFE34D4aa090756590b1CE275 |

Anvil 1.7.1 forked Mainnet block 38643979 with mining disabled. eth_call simulated both constructors. The returned runtimes exactly matched native solc output. A's runtime was installed only on the isolated fork with anvil_setCode for B's dependency check. This does not initialize A's storage or exercise a live multisig. The local Foundry cases separately exercised governance calls.

## Reproduction

From tests/ with Node 24, the locked dependencies, Chrome, Anvil, Forge, Slither and the correct solc binaries installed, run the following commands. Set CHROME to the installed Chromium executable. Use 0.8.28 for the legacy Foundry suite and 0.8.24 for the new one.

```sh
npm ci
npm test
npm run test:portable
npm run test:swap
npm run test:studio
node finality-recovery.mjs
node slither-pin.mjs
node slither-check.mjs
node treasury-t1.mjs
node treasury-forge.mjs
node treasury-t1-browser.mjs
```

Run each standalone browser and stability script in tests/ with REQUIRE_BROWSER=1. Use a read-only RPC or the existing replay option for creation-browser. To inspect generated test fixtures, point OUT at an empty directory before running treasury-t1.mjs, then analyze the resulting sources with Slither. Never deploy those test fixtures.

No live CCTP burn, attestation, ERC-20 transaction, production signer interaction, external Safe operation, explorer verification, production deployment or Elligentt end-to-end migration was performed. No claim of complete regression freedom or audit readiness is made.
