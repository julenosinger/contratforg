# T4 decision record

**Hold financial activation.** Development, local compilation, simulation, review and export are available. The reference fixture is a test input. No custody keys or user signatures were used.

| Stage | Evidence for tested configurations |
|---|---|
| Generated and compiled | Both public contracts and the two child contracts. Deterministic outputs, ABI and size checks |
| Locally tested | Foundry, browser, Test Lab and synthetic callbacks. See [tests](TREASURY_T4_TEST_REPORT.md) |
| Fork tested | Constructor simulation on pinned Arc Mainnet and Testnet. No proof of crosschain delivery |
| Security reviewed | Internal review with unresolved [Slither findings](TREASURY_T4_SECURITY_AUDIT.md) |
| Independently audited | No |
| Financially qualified routes | Zero |
| Deployment ready | No |

Required gates include an independent assessment of all four generated contracts, roles and limits, review of proxy implementations behind external services, final fee and finality policies, source verification services and deduplication across Vaults. Verify real Standard and Fast messages separately for each intended route. Rehearse expired proofs, chain interruption and funded recovery with the actual integration. Verify expanded hook encoding for each token manager. Non-EVM support requires further engineering. Validate exact compiler, init size and gas with the final addresses. Validate the cutover plan against the live legacy debt ledger. Seek separate approval for any public operation. No preview status, RPC observation or local test substitutes for that approval.
