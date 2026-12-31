# T4.5 architecture

The generator lives in `contractforge-deploy/treasury-t1`. Both advanced builders emit standalone sources. Contracts are experimental. The constructors and permits refer to a particular chain. No change applies retroactively to a deployed contract.

|Component|Responsibilities|Prohibited authority|
|---|---|---|
|Governance A|Quorum, delay, signer epoch, exact administrative calls, deposit recognition, financing|No delegated execution or open ERC-20 allowance|
|Vault B|Custody, outgoing limits, settlement, liabilities, revenue, cancellation claims|No arbitrary recovery recipient|
|Evidence E|Typed orders, independent signatures, scope budgets, nonce binding, review commitments, application pricing|No transfer or approval method|
|Registry R|Circle origin directory, versioned lanes, payload verification and live authority pin|No custody, no arbitrary target|

The Arc Governance constructor creates R. B creates E. The Circle profile seeds E's namespace in R. Bind B once via A before route administration. In funded-only profiles the source policy lives in E and does not require Circle. Pair the non-Arc owner through PairVault. GenVM environments require native tooling. Basic generation and existing project data remain separate.

## Trust boundary

The signature quorum is a trusted statement about the origin. Circle authenticates its message, not the commercial order. The offline journal and proxy monitor in `tests/treasury/continuity.mjs` are executable integration components. They have no signing capability and are not hosted services. The app cannot stop a compromised external issuer.

## Portability

Select the same network and builder before importing. T4 through T4.3 use archived source reproduction or original unsealed review reconstruction. T4.4 and T4.5 verify their own embedded public configuration or sealed review against the corresponding generator. Regeneration creates a new hash and resets confirmation. A checksum provides integrity, not authorship. Keep the two Solidity files and both reviews private. Preserve ABI, creation binary, constructor values, compiler digest and build settings. The two forms export independently. Rebuild the historical verifier with `python tests/treasury/archive.py` from a Git clone containing the pinned commits. Never execute uploaded source during import.

See `tests/treasury/t45-results.json` for the inventory, actual test output and limitations. The remaining T45 documents cover individual controls.
