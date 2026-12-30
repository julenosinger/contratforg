# Elligentt boundary

Read-only reference `julenosinger/Eligentt@ee96454ebd468e069599d18f81333554e78b96ec`. The configured address remains `0xbfC9E8F79bd30b912081ae88F9ad0A515F08c2F1`. The results include content hashes for the 14 inspected integration files. No configuration or wallet migration was performed.

|Consumer|Required future adaptation|
|---|---|
|Treasury, indexer, guard, sync|Index by chain, Vault, block hash, transaction and log index. Track Verified Bound, IntentFailed, UserEscrow, Credit and reimbursement events. Failed with refundable funds is a user liability. Distinguish custody, recognized balance, reserved amounts, receivables and revenue.|
|Relayer and Turbo|Read permission epoch and route version, verify source receipt independently, collect admin and sorted verifier signatures, authorize before locking, pay only once and bind the exact issuer nonce.|
|Mint worker|`functions/api/relayer/mint.js` checks usedNonces with msgHash. Use the V2 bytes32 nonce at offset 12. A consumed nonce requires matching Vault receipt and accounting checks. Do not send a Vault-bound message directly to the transmitter.|
|Settlement and retries|Check finality and hook, caller, vault, original order, route identity, receipt state and quota. Use fresh funding for non-Circle orders. Read progress before retry. Recovery uses a different authorization path.|
|Pricing and services|Replace floating-point rounding in quote-engine with integer base units. Coordinate service billing, invoice, link, sends, MultiSend and Crosschain using the shared economic ID before collection.|
|Routing and balances|Treat CCTPx payloads separately. Gateway balances, provider confirmations and unified balance projections are not receipts.|

The 30 functions and 13 events in `tests/fixtures/treasury-abi.json` retain their reference ABI on the relevant three-asset builds. New Evidence.recoverOrder takes the same 24-field Order and packed signatures. No legacy status number changed. Governance outside Arc appends PairVault. New recovery exposure is always zero. Existing pre-authorized claims retain identities and cannot turn into operator payments.

See `adapter.mjs`, `cctp43.mjs` and `integration44.mjs` for reusable helpers. Reference tests exercise local signing and SQLite only. Validate a future backend on an isolated index, replay and reconcile balances through finality, require independent approval, and only then propose a separate versioned address migration.
