# Dynamic route registry V2

Both environments retain the [24 EVM origins](TREASURY_T4_SUPPORTED_NETWORKS.md). [Fresh observations](tests/treasury/rpc-observations-t41.json) cover 48 sources and both Arc destinations. The [probe](tests/treasury/inspect-routes.mjs) checks chain, code, decimals, localDomain and applicable CCTPx resolutions. Latest block observations are provider reports. A proxy shell hash cannot identify an implementation.

The [Circle directory](https://developers.circle.com/crosschain-transfers/supported-blockchains), [release notes](https://developers.circle.com/release-notes/cctp-2026) and [contract reference](https://developers.circle.com/cctp/references/contract-addresses) distinguish asset, environment and transfer type. Sui 8 and Aptos 9 now show V2 Standard, superseding the historical T4 V1 labels. Stellar 27 has Standard. Solana 5 and Starknet 25 also list Fast. All five remain native-format planning only. Noble 4 is legacy. BNB 17 is USYC only. Arc 26 is destination.

A delayed multisig call to R.admitDomain supplies domain, chain, USDC, messenger, transmitter and nonzero review hash. Archive the Circle references, block, code identities, issuer, environment, precision and reviewer decision as preimage. The ordinal cutoff is gone. Reject known chains in either environment, duplicates, native families, BNB, destination, broadcast and low or colliding addresses. New domains use the reviewed common messenger/transmitter tuple for their environment and Standard only. Generated entries retain exceptional tuples. New contract families require review. Arc cannot prove remote deployment or environment for an unknown chain. Incorrect entries can consume an identifier permanently.

R.admitPair resolves destination asset, manager code and precision. Validate source issuer and manager separately. A pair also requires B risk approval and E activation. No conversion occurs.

| E.configureRoute | Effect |
|---|---|
| 0 | Stage revision, retain isolation |
| 1 | Delayed activation or explicit resume before retirement |
| 2 | Suspend new starts |
| 3 | Isolate payments and mints, including late mints after retirement |
| 4 | Retire with zero outstanding gross, preserve isolation |
| 5 | Delayed late receipts only for isolated retired lanes. State remains retired. |

Guardian actions 2 and 3 invalidate delayed changes and stale signatures. Revoke a disruptive Guardian through A and requeue reviewed changes. Signed terms stay bound to their revision. Nonces and canonical events span versions. testRetirementPreservesIsolation covers an independently funded order, retirement, denied mint, delayed relief and late surplus without reopening starts.
