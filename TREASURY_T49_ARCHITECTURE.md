# T4.9 · Institutional Treasury Builder

Base 8f9a39d774337cc36e4569d1ef9db408ee389cbc. Changes apply to newly generated advanced contracts. Basic retains its independent generator. No deployed contract, chain, consumer or local draft was converted. The [comparison](TREASURY_T49_BYTECODE_OPTIMIZATION.md) explains why the two-child creation pattern remains.

|Component|Decision|Authority boundary|
|---|---|---|
|A · Governance|Constructor-only signer enrollment. Preserve live rotation, proposal epochs, delays, restricted funding and recovery.|Only governance can authorize policy increases or a paired successor. A single signer cannot publish a change.|
|B · Vault|Pack ten initial amounts per asset. Share receipt classification between synchronous mint, funded recovery and approved historic credit.|Only custodian. bookMint accepts E alone and proves coverage on entry. Payment, settlement and claim remain separate.|
|E · Evidence|Store 24 canonical ABI words. Bind recovery to epoch, exact order, destination receipt, dependency state and report.|Requires current roles, independent quorum and governance review. Cannot send funds.|
|R · Route directory|Share envelope checks across normal and historical validation. Deduplicate chain lookups and retain opposite-environment exclusions.|Versioned route policy. No arbitrary target or custody. Only instantiated where Circle is supported.|
|External participants|coordinator48.mjs plus operations47, continuity, integration44 and adapter.|Reference adapters for receipt review, writer coordination and monitoring. No broadcasting or authority over the Vault.|

Only Arc Circle builds include the mint-specific path. Non-Circle assets retain actual inbound funding. Other EVM targets share the generator, deployment checks and policy controls. GenVM and additional protocol origins do not gain a Solidity target. See the [matrix](TREASURY_T49_MULTICHAIN_MATRIX.md).

Fixed retains configured financial ceilings. Unlimited omits the commercial ceiling while requiring governed operational allowances, period consumption, app, operator, lane and asset exposure and the absolute fee ceiling. Zero reserve does not release commitments. Zero operation capacity is restrictive. The underlying uint widths, gas, precision, token restrictions and route limits remain. Technical and authorization limits apply separately.

## Changes in this generation

The Vault asks its immutable Evidence child to consume a narrowly scoped classification permit. Reconciliation and historical receipt assignment use one spent set in B. The permit cannot move funds, reduce a debt, assign a beneficiary or earn a fee. The child is created by B, has no initializer and cannot be replaced by governance. A and its optional Registry retain their own custody and policy boundaries.

The Ethereum native fixture, Arc mirror fixture and generic ERC-20 flows exercise shared code. Basic has no order or reimbursement ledger. Its existing accepted-token and source controls stay separate. The builder preserves archived source validation through 4.8, followed by independent regeneration with 4.9. Exported reviews describe the new credit gate. The deployment view rechecks the local artifact and lists any missing parent before provider checks.

Read [financial integrity](TREASURY_T49_FINANCIAL_INTEGRITY.md), [receipt policy](TREASURY_T49_QUARANTINE_ACCOUNTING.md) and [continuity](TREASURY_T49_REPLAY_CONTINUITY.md) together. Review is internal. No route is financially released.

[Structured evidence](tests/treasury/t49-results.json) · [Release gates](TREASURY_T49_MAINNET_READINESS.md)
