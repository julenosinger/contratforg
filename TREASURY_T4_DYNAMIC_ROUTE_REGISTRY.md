# T4 dynamic route registry

The generated [registry](contractforge-deploy/treasury-t1/registry.js) holds an append-only source directory for a specific destination chain. Domain 26 is Arc. Domain 0 is a valid origin. The EVM chain number and Circle domain have distinct fields. The two directories have separate source assets and contracts. Opposite-environment chain IDs from the snapshot are reserved against new admission.

## Admission and control

Use the verified A to enable the exact target and selector by Action.Route (6), then Action.Call (1) with zero value. Each proposal needs quorum and the configured delay. Selectors, calldata length, target code and chained control receipts are checked. Governance of B also requires a separate B.schedule(keccak256(calldata)) for delayed changes. Execute after POLICY_DELAY and before expiry seven days later. Re-read the policy version and owner after each change. Scheduling multiple changes together can stale the later entries.

- A.directory().admitDomain(domain,chain,token,messenger,transmitter,review) admits a new EVM USDC source above domain 37, Standard only. The review hash must identify an archived independent deployment and finality review. Existing networks, reserved numbers, duplicate chains, zero references and overlapping contract addresses fail. The chain and remote issuer cannot be authenticated by Arc code alone.
- admitPair(domain,asset,source,tokenId,decimals,review) registers compatible non-USDC data only. Verify the approved local service resolves the token and a deployed manager. Confirm decimals and prohibit the USDC alias. The service is permissionless, so these checks cannot establish that a token is official. Reject unknown issuers and mismatched remote manager settings before voting.
- Evidence.configureRoute(domain,asset,currentVersion,cap,action,fast) changes B's namespace. The builder exports ordered calldata for listed pairs. Read directory.route(evidence,domain,asset,version) for the revision, head, state and aggregate gross. Unlisted future pairs require the exported ABI. All amounts are token base units on-chain.

| Action | Meaning | Authorization and effect |
|---|---|---|
| 0 | Stage | Delayed owner. Expected version 0 for first admission. Positive uint128 gross cap. Increments version, closes starts and preserves isolation. |
| 1 | Activate or resume | Delayed owner. Saves first activation timestamp. |
| 2 | Suspend starts | Owner or Guardian. Existing authorized work can continue. |
| 3 | Isolate | Owner or Guardian. Blocks new authorizations, payments and Circle receipts. Existing locks may be cancelled, funded restoration remains possible. |
| 4 | Retire | Delayed owner. Requires zero authorized gross across versions. Terminal for new work. |

For 1 through 4 submit cap zero and fast false. The USDC setRoute alias acts on the current version. A Guardian action advances the Evidence receipt, invalidating earlier queued A calls against that receipt. Pause the relevant Vault domains too if a route incident should prevent new locks of already approved orders, recovery funding or settlement of funds already in escrow.

## Historical commitments

A revision identity hashes chain, registry, Evidence, domain, asset, network, pair, cap, Fast option and version. Order includes the revision number. Archive the identity with the order. The underlying network and pair cannot be rewritten. Cap updates share an outstanding counter, so a smaller cap can close new capacity until obligations clear. Authorization reserves gross. Cancellation or full financial finalization releases it once. A paid intent may still receive its late message into surplus after funded resolution. Isolation blocks this until resumed. Retiring an isolated route also ends the mint isolation. Retain isolation for a compromised dependency.

For a changed messenger address on the same domain, a changed issuer for the same pair, a new message format or a new destination transmitter, suspend and reassess. This release deliberately does not replace those identities in place. The original A retains directory admission rights after a B ownership transfer. Migrate this trust relationship explicitly or retain A. New owners control B lane activation only. See the [test record](TREASURY_T4_TEST_REPORT.md) for version, isolation, recovery and nonce evidence.
