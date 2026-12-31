# Constructor and runtime report

Private inputs were matched by SHA-256 before regeneration. Sizes below use native solc, optimizer 200, viaIR off, compiler default EVM Shanghai for 0.8.24 and Prague for 0.8.30. Init excludes ABI arguments.

|Component|T4.4 runtime 24|T4.5 runtime 24|T4.5 init 24|T4.5 runtime 30|T4.5 init 30|
|---|---:|---:|---:|---:|---:|
|Treasury|22368|21535|43891|21518|43690|
|Vault|24327|23476|46358|23488|46245|
|Evidence|16438|17520|18527|17597|18581|
|Registry|15575|15691|19405|15681|19340|

The owner Treasury takes no constructor words. B appends the 32-byte governance address. E receives an owner address in the Circle profile. R has no user input. The children are created inside their respective parent constructors. Do not sum child code twice. On 0.8.24 the Vault has 1,100 bytes of runtime and 2,762 bytes of creation headroom including arguments against the reference limits. Its raw init grew 89 bytes. The 22,000-byte engineering target remains unmet by 1,476 bytes. The generic Fixed Governance can also exceed that target.

The selector table replaces repeated dispatch comparisons in A. B shares typed storage lookups, the successor check and Circle-order reads. Application pricing and review records live in E. E stores its constructor-only vault address at the tail of the layout to avoid repeated inline literals. There is no setter, delegatecall or storage migration. The additional storage read has a gas cost. No runtime component can be swapped in place. Further partitioning requires a new custody trust analysis. The T4.4 viaIR result is not a deployable fallback.

See `capacity` and `capacity30` under regression for eight assets, 24 origins and eight verifiers. The 0.8.24 Unlimited Arc stress Vault uses 48,223 creation bytes before arguments. Local creation gas for each network and profile is under `deployments`. The private pair was compiled and exercised in offline Foundry with simulated dependencies only. Its test gas must not be interpreted as a live constructor estimate.

The browser pins solc 0.8.24 and checks its digest. It enforces [EIP-170](https://eips.ethereum.org/EIPS/eip-170) and [EIP-3860](https://eips.ethereum.org/EIPS/eip-3860) as conservative bounds, verifies matching creation bytes and constructor fields and checks the wallet estimate against the gas envelope. Additional network-specific restrictions are not certified.
