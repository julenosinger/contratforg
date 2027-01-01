# T4.7 · Runtime, creation and gas

Local private configurations. Native compiler defaults and optimizer 200. Parent gas includes the child creation. A and R have no constructor arguments. B and E each receive a single 32-byte address argument. Constructor size includes that argument.

|Contract|T4.6 runtime .24|T4.7 runtime .24|Free .24|Init .24|Runtime .30|Init .30|Gas .24 / .30|
|---|---:|---:|---:|---:|---:|---:|---|
|ElligenttTreasury|21769|21941|2635|47514|21929|47318|13992712 / 13987194|
|TreasuryRouteRegistry|18520|18911|5665|22622|18901|22557|inside parent|
|ElligenttTreasuryVaultV2|23512|23631|945|46601|23643|46488|13619703 / 13637128|
|TreasuryEvidence|17389|17576|7000|18615|17653|18669|inside parent|

The owner Treasury meets 22,000 bytes on both compilers. The Vault misses by 1,631 and 1,643. The 45,000 creation objective and lower deployment cost were missed. Manager continuity and recovery sequencing increase the size of R, embedded in A. E and B recheck the expanded service. On .24 one optimizer run brought B only to 23,393. A viaIR experiment at one run produced oversized creation code for both parents and oversized B runtime. A packed constructor experiment did not justify layout risk. Retain the published settings. Keep assembly layout checks and the original financial postconditions. Splitting creation into separately verified immutable children could save init bytes but requires review of child substitution and binding before changing trust boundaries.

The eight-asset, 24-origin test reaches 48,453 bytes before linked constructor arguments in one fixed .24 case. Dense combinations must pass the 24,576 and 49,152 byte gates including arguments. Inspect regression.tests stress, privatePair.gas for per-method min/average/median/max/count, privatePair.sizes for hashes and storage counts and deployments for synthetic gas. A zero gas entry for a child means included in its parent. No deployed cost prediction is implied.

[Evidence and tool versions](tests/treasury/t47-results.json) · [Release gates](TREASURY_T47_MAINNET_READINESS.md)
