# T4 bytecode and gas

Solidity 0.8.24, optimizer 200, standard pipeline. The registry creation code is in A. B includes Evidence creation code. Distinct custody and proof modules keep network table growth outside B. A shared coverage calculation in B preserves the exact-equality payment boundary and both deficit tests. The full build moved from 24,426 bytes in development to 24,310. The preferred 22,000 target was missed.

| Mainnet fixture | Init including arguments | Runtime | Margin to 24,576 |
|---|---:|---:|---:|
| A, supplied public addresses and token limits | 44,407 | 20,351 | 4,225 |
| TreasuryRouteRegistry | 21,919 | 10,687 | 13,889 |
| B, 3 assets and 6 lanes | 47,150 | 24,310 | 266 |
| TreasuryEvidence, same B | 18,247 | 17,276 | 7,300 |
| B, 4 assets and 24 lanes | 47,479 | 24,310 | 266 |
| B, 3 assets without Circle, linked | 41,570 | 22,662 | 1,914 |

The B constructor takes one address for linked builds. Its nested Evidence constructor takes the registry address on Circle builds. The table includes the ABI word in both cases. Helpers are created internally. The 12 pressure tests (1, 6 and 24 lanes, 3 or 8 assets on both networks) reached 48,496 bytes including arguments, 656 below 49,152. The corresponding expanded Testnet A was 44,584 / 20,345 and B was 47,481 / 24,310. The four-asset build also compiled with 0.8.30, with B runtime 24,322. Do not assume arbitrary combinations of independent fee tables, signers and allowlist entries fit. The final build check includes constructor arguments. Start small and add assets and routes through governance.

## Local Anvil creation estimates

| Fork and fixture | A gas | B gas |
|---|---:|---:|
| Arc Mainnet 38643979, user A and 6-source B | 12,189,427 | 11,965,352 |
| Arc Testnet 79756684, lab A and 6-source B | 11,764,024 | 11,968,210 |
| Mainnet, lab A and 24-source B | 11,691,865 | 14,154,146 |
| Testnet, lab A and 24-source B | 11,764,024 | 14,157,004 |

These estimates include child creation. Verify current chain and provider limits for the exact constructor. They are neither gas prices nor transaction receipts from Arc. Foundry whole scenarios consumed 5,120,391 gas for multisig network admission and authorization, 2,426,884 for the Fast test, 2,674,851 for the synthetic expanded hook and 1,854,466 for isolation and recovery. They include setup calls and rejection cases within each test. Production per-call costs remain unmeasured. See [measurements](tests/treasury/t4-results.json).
