# T3 size and gas evidence

Solidity 0.8.24, optimized, 200 runs. The [fixtures](tests/treasury-config.mjs) distinguish the user's real A configuration from independent, local-only B test parameters. No addresses in B's role fixture are recommended for use. Sizes below are bytes.

| Build | Creation before ABI args | Args | Runtime | Runtime headroom to 24576 |
| --- | ---: | ---: | ---: | ---: |
| A real Arc 5042 | 22199 | 0 | 20149 | 4427 |
| A rolling test configuration | 22308 | 0 | 20334 | 4242 |
| B Mainnet three tokens six routes | 47515 | 32 | 23630 | 946 |
| B Testnet three tokens six routes | 47524 | 32 | 23630 | 946 |
| Evidence, Mainnet CCTP | 19476 | 0 | 17611 | 6965 |
| B Mainnet funded without CCTP | 40603 | 32 | 22165 | 2411 |
| B generic native single asset | 39613 | 32 | 21678 | 2898 |

T2 B runtime measured 23990, leaving 586 bytes. T3 gains 360 bytes while adding controls. The preferred runtime target below 22000 was missed by 1630 bytes on the full build. Evidence grew from 6261 because it now holds verification, scope reservations, proof validation, risk validation and detailed fee records. Its creation code is embedded in B. Moving another function to Evidence will not necessarily save init code. Shared constructor rate tables reduced full B creation code from 48187 to 47515 with no runtime change. No proxy, external linker or delegatecall is required.

## Stress cases

[Size runner](tests/treasury-size.mjs) includes the governance constructor argument in each B init measurement. Eight combinations passed with shared rates. All used 23630 runtime bytes.

| Chain | Three assets, Base | Three assets, six routes | Eight assets, Base | Eight assets, six routes |
| --- | ---: | ---: | ---: | ---: |
| 5042 | 46555 | 47547 | 47890 | 48882 |
| 5042002 | 46559 | 47556 | 47894 | 48891 |

At most 261 init bytes spare in the largest measured case. The 49152 reference limit can be exceeded by other combinations of roles, distinct fee modules, literals, compiler settings or routes. The builder checks the compiled result including arguments before binding it for publication. These measurements do not cover the entire Cartesian product. Never reduce limits or discard checks to fit a build.

## Gas observations

At pinned block 38643979 local Anvil estimated creation at 5332322 gas for A and 11661422 for linked B including helper creation. Each eth_call returned exactly the compiler runtime. The fork test installs A runtime on a private stand-in address for B's authority getter. Foundry separately constructs a linked pair with state. In Foundry the multi-operation funding and return scenario used about 15.18 million gas and recovery with late mint about 1.75 million. These totals include test code, approvals and multiple actions. They are not single-call quotes. Full target opcode scans can be costly. Re-estimate actual constructor and operation calldata against current chain limits, implementation versions and real role counts before signing.
