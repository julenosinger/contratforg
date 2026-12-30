# Portable drafts and historical verification

Choose the correct mode and chain. Use Import source (.sol or fenced Markdown) or Import review. A T4.4 source carries a base64 JSON capsule of the effective public configuration. Export review adds the configuration, compilation metadata and a checksum. The source capsule omits local-only and inactive controls. Planning-only non-EVM selections can travel in a review. Constructor addresses that have not been supplied cannot be recovered. Exports are neither encrypted nor signed. Treat them as sensitive.

|Input|Acceptance rule|
|---|---|
|T4, T4.1, T4.2, T4.3 review|Try pinned generators against the historical source hash. Check type, chain and supplied target. Historical Fixed T4.2 builds can share the T4.1 generator identity.|
|Legacy Solidity|Extract bounded static statements, roles, budgets, selectors, domain masks and fee tables (including packed 12-bit rates). Require exact reconstructed historical code after line-ending, fence and outer-whitespace normalization.|
|T4.4 review|Recompute checksum and source hash. Never restore compiler status or publication authorization.|
|T4.4 source|Decode the capsule as data. Regenerate with the current generator and compare the complete normalized source. No imported script is executed.|

The dialog compares current fields to the new draft. It distinguishes UTF-8 file digest, original source identity and newly generated source identity. Historical code is never required to match T4.4. Review the migration, then confirm or cancel. Confirmation clears prior publication state, resets address acknowledgement and requires a new build. The T4 Vault's operational cap becomes its explicit absolute limit. New restrictions that make the old parameters invalid require manual review. Stop if the issuer, wallets or mode differ.

`tests/treasury/archive.py` reproducibly assembles the lazy verification module from four pinned commits using local Git objects. It is not a source of current templates. Use a full Git checkout. Unsupported edited or hand-written contracts are rejected. A checksum protects against accidental changes only. Historical source hashes do not attest to off-chain information or inactive settings. Archive a separate signed record of approvals.

`portability.mjs` verified 32 source/review pairs across versions, negative edits and wrong networks. Both private T4.3 inputs reproduced under the historical generator. The supplied Vault Markdown was also compared with the private regenerated T4.3 bytes after normalization. Governance used the exact T4.3 regeneration retained from the earlier owner configuration. Wallet values are omitted from this evidence package.
