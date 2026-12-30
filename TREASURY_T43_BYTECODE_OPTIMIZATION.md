# AUD-T42-07 · Deployment envelope

Engineering risk. Exact imported pair with solc optimizer enabled, 200 runs, no via-IR. Init sizes include 32 bytes of encoded initialGovernance for the Vault. The helpers are created internally. Their creation objects below exclude embedded caller-supplied arguments and must not be added to the parent twice.

| Contract | Compiler | T4.2 runtime | T4.3 runtime | T4.3 init | Runtime headroom |
| --- | --- | ---: | ---: | ---: | ---: |
| ElligenttTreasury | 0.8.24 | 20968 | 22368 | 44516 | 2208 |
| ElligenttTreasury | 0.8.30 | 20951 | 22351 | 44315 | 2225 |
| ElligenttTreasuryVaultV2 | 0.8.24 | 24035 | 23807 | 45636 | 769 |
| ElligenttTreasuryVaultV2 | 0.8.30 | 24047 | 23819 | 45525 | 757 |
| TreasuryEvidence | 0.8.24 | 17804 | 16293 | 17463 | 8283 |
| TreasuryEvidence | 0.8.30 | 17886 | 16370 | 17517 | 8206 |
| TreasuryRouteRegistry | 0.8.24 | 13047 | 15483 | 19197 | 9093 |
| TreasuryRouteRegistry | 0.8.30 | 13037 | 15473 | 19132 | 9103 |

At block 38643979, Anvil fork estimates for Governance and Vault were 13,362,334 and 13,379,263 gas on 0.8.24, then 13,355,650 and 13,396,692 on 0.8.30. The exact pair was also instantiated together inside Foundry with local asset doubles. Gas reports for synthetic flows include reverted calls and warm state. Do not use them as fee quotes.

## Changes and constraints

The old Vault init sizes were 47,270 and 47,168. The generator now groups identical ordered module lists and emits 12-bit slots for each of up to 16 rates. The generator validates each rate ≤ 2000. Each asset still receives its own rate table and events. Shared order, operator, release, balance and policy checks reduce duplication. Existing Registry handles scoped policies for Circle profiles. Evidence uses fixed-layout memory returns for the 24 static order words and ten receipt words. Review word counts, field order and ABI vectors whenever adding fields. The authorization and payout paths use checked Solidity arithmetic.

`capacity.test.mjs` adds eight assets, eight verifiers, 24 domains, rolling spend and different module rates. Arc Mainnet creation sizes including the argument were 47,499 and 47,362 for Unlimited and 47,409 and 47,272 for Fixed. Check the corresponding Testnet entries in the JSON. Technical ceilings used were 24,576 runtime and 49,152 init. Large distinct module names, many addresses or additional constructor data can still exceed them. Compile the exact profile and stage optional assets, fee overrides and source policies through governance if needed.

The preferred sub-22,000 Vault target remains open. The Circle receive and escrow path, accounting and externally required dispatch still occupy the main contract. Moving custody checks into a separately trusted component would change the authority model. Evaluate a separately validated compiler profile or additional pure validation reuse before further features. No detector or financial check was removed.
