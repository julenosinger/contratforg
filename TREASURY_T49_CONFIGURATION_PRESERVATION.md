# T4.9 · Private profile comparison

The two supplied T4.8 Solidity sources were parsed offline and checked against archived regeneration before importing. The owner review JSON files were unavailable. No presumed wallet or generic replacement was used. The per-field comparison below includes nested values. Values are intentionally withheld. A result is equal only if original and regenerated configuration values are equal including array order and numeric strings.

|Contract|Field|T4.8 to T4.9|
|---|---|---|
|A|kind|equal|
|A|name|equal|
|A|chain|equal|
|A|capacity|equal|
|A|rolling|equal|
|A|threshold|equal|
|A|delay|equal|
|A|ttl|equal|
|A|guardian|equal|
|A|signers|equal|
|A|tokens|equal|
|A|routes|equal|
|A|max|equal|
|A|daily|equal|
|B|kind|equal|
|B|name|equal|
|B|chain|equal|
|B|capacity|equal|
|B|rolling|equal|
|B|life|equal|
|B|cap|equal|
|B|verifiers|equal|
|B|quorum|equal|
|B|emitters|equal|
|B|destinations|equal|
|B|Admin|equal|
|B|Guardian|equal|
|B|Depositor|equal|
|B|Operator|equal|
|B|Settlement|equal|
|B|Rebalancer|equal|
|B|policyDelay|equal|
|B|absoluteFee|equal|
|B|linked|equal|
|B|contractOwner|equal|
|B|cctp|equal|
|B|domains|equal|
|B|fastDomains|equal|
|B|routeCap|equal|
|B|assets|equal|

A and B retain 12 distinct configured addresses, two separate 2-of-3 quorums, 86,400-second governance delay, 604,800-second lifetime, rolling 24-hour policy, Unlimited, Arc 5042, a linked owner, 24 source selections, zero Fast selections and a 500 bps structural fee ceiling. The USDC / EURC / cirBTC asset rows, six / six / eight decimals, limits and service tables match. Only USDC starts with fulfillment selected. No authorization of live routes follows from a saved selection.

Reproduce with private-fixture.mjs, owner-reference.mjs, authority.mjs and private49.mjs on an offline machine. In the temporary OUT directory keep original/A.sol and original/B.sol separately from generated/. Do not commit either folder. Local Forge uses simulated token infrastructure and test-only role impersonation. The positive exception path uses governance to rotate to synthetic signers only after checking the original profile. No owner key was used. UI export and reimport preserve the original configuration without that local test rotation.

[Structured evidence](tests/treasury/t49-results.json) · [Release gates](TREASURY_T49_MAINNET_READINESS.md)
