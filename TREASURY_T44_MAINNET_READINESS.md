# Release decision

**Experimental. Financial activation withheld.** Local compilation, mock and fork results do not authorize signing or custody.

|Severity|Scope|Release condition|
|---|---|---|
|High|All beneficiary recovery paths|Independent verification of issuer, source, service, nonce and beneficiary, signer operations, replay across Vaults and recovery under real restrictions|
|High|All deployments|Independent disposition of the relevant Slither findings, operator separation, code provenance, governed migration and incident rehearsal|
|High|Circle routes to both Arc destinations|Positive matching attestation, caller, hook or callback, fee and refund cycle for each authorized pair and finality|
|High|Elligentt and shared collectors|Implement new relayer and correct nonce, integer rounding, global fee coordination, indexer and recovery semantics before integration|
|High|Robinhood Mainnet|Resolve stale 46623 entry against official 4663, verify RPC and select a fresh, explicitly reviewed profile|
|High for deployment|HyperEVM Mainnet and Testnet|Validate transaction inclusion and gas under the large-block policy|
|Medium|Other EVM destinations|Establish actual fork rules, RPC/genesis and deployment fees. Test real asset and issuer behavior per deployment.|
|Medium|Large configurations|Recompile exact pair, check creation data, deployed code and headroom. Vault narrowly fits measured configurations.|
|Unsupported|Non-EVM source execution and two GenVM simulation profiles|Native adapters, consensus verification and separate approval required|

Generate A and B from the preserved profile. Export the review and full Solidity for each. Compare all wallet addresses, capacities, route masks and fees. Send the pair and these results to an independent reviewer. No existing deployment is upgraded. No public test or live transaction, migration or production release is authorized by this review.
