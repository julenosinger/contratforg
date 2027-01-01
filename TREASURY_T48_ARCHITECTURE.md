# T4.8 · Institutional Treasury Builder

Base 56276d037674aa28161c18c2dcf9848ece0b4e4d. Changes apply to newly generated advanced contracts. Basic retains its independent generator. No deployed contract, chain, consumer or local draft was converted. The [comparison](TREASURY_T48_ARCHITECTURE_COMPARISON.md) explains why the two-child creation pattern remains.

|Component|Decision|Authority boundary|
|---|---|---|
|A · Governance|Constructor-only signer enrollment. Preserve live rotation, proposal epochs, delays, restricted funding and recovery.|Only governance can authorize policy increases or a paired successor. A single signer cannot publish a change.|
|B · Vault|Pack ten initial amounts per asset. Share receipt classification between synchronous mint, funded recovery and approved historic credit.|Only custodian. bookMint accepts E alone and proves coverage on entry. Payment, settlement and claim remain separate.|
|E · Evidence|Store 24 canonical ABI words. Bind recovery to epoch, exact order, destination receipt, dependency state and report.|Requires current roles, independent quorum and governance review. Cannot send funds.|
|R · Route directory|Share envelope checks across normal and historical validation. Deduplicate chain lookups and retain opposite-environment exclusions.|Versioned route policy. No arbitrary target or custody. Only instantiated where Circle is supported.|
|External participants|coordinator48.mjs plus operations47, continuity, integration44 and adapter.|Reference adapters for receipt review, writer coordination and monitoring. No broadcasting or authority over the Vault.|

Only Arc Circle builds include the mint-specific path. Non-Circle assets retain actual inbound funding. Other EVM targets share the generator, deployment checks and policy controls. GenVM and additional protocol origins do not gain a Solidity target. See the [matrix](TREASURY_T48_MULTICHAIN_MATRIX.md).

Fixed retains configured financial ceilings. Unlimited omits the commercial ceiling while requiring governed operational allowances, period consumption, app, operator, lane and asset exposure and the absolute fee ceiling. Zero reserve does not release commitments. Zero operation capacity is restrictive. The underlying uint widths, gas, precision, token restrictions and route limits remain. Technical and authorization limits apply separately.

[Structured evidence](tests/treasury/t48-results.json) · [Release gates](TREASURY_T48_MAINNET_READINESS.md)
