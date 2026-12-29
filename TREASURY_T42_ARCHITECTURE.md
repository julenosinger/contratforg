# ContractForge Treasury T4.2 architecture

Experimental. Internal engineering review only. The starting revision is `61c19f89de2a2bbb52e8f63182a473c7d93ff8ba`.

## Deployment boundary

The generator in `contractforge-deploy/treasury-t1` specializes the Solidity source at build time. Missing `capacity` and explicit `fixed` select the T4.1 source. Only `unlimited` selects the new code. Unknown values are invalid. Basic Multisig bypasses this generator. Generated contracts have no function that flips the mode, no proxy, no new spender and no privileged off-chain configuration service.

| Component | Responsibility | Capacity decision |
|---|---|---|
| A, Governance Treasury | Custody of recognized capital, multisig, delays, token enrollment, incident controls and funding B | Positive transaction and period budgets replace the permanent amount ceilings in Unlimited |
| TreasuryRouteRegistry, created by A on Arc | Domain and pair identity, lifecycle, versioned routes, nonce and exposure checks | Each revision carries a full-width operating limit. A new revision shares the lane's outstanding exposure |
| B, Protocol Vault | Accounting, custody, reserve, payment, recovery and fee collection | Enrollment is independent of the deposit, withdrawal and fulfillment amounts |
| TreasuryEvidence, created by B | EIP-712 order, verifier quorum, source and application bindings, scopes, billing and verification of the reimbursement message | Explicit scope presence and full-width caps. Checked arithmetic and overflow-safe fee calculation |

Neither auxiliary has its own withdrawal right. B owns its balances and validates every transfer. On Arc the native USDC path belongs to A and B measures the ERC-20 representation. A sends only multiples of 10^12 native base units to fund B. A retains smaller residue. Never add the two representations of one account.

## Pairing and change control

A takes no arguments. In the Elligentt preset B takes one address, `initialGovernance`. A creates the registry, then B creates Evidence and seeds its lanes. Verify chain, runtime, bytecode provenance, signer independence and directory before pairing. Bind the Vault once on the directory through governance. The distinct T4.2 authority marker prevents a routine cross-mode pairing. A marker alone cannot authenticate a malicious contract. Inspect code and constructor values before signing. Migrating governance follows the existing delayed successor checks. Linking incompatible modes or repointing the live Vault is outside this release.

Use the same mode on A and B. Test Lab caches A by mode, network, preset and compiler. Changing a draft invalidates the current build. Generate, compile and export again. The signing boundary checks the source, compiler, network, constructor and bytecode binding. The deployment size check counts encoded constructor arguments. Code, ABI and manifest hashes identify the exact variant.

## Compatibility

The T4.1 storage layout belongs to the old deployment. Never interpret an existing storage slot with the Unlimited layout. Regenerate and review new artifacts in a separate project. See [capacity](TREASURY_T42_UNLIMITED_CAPACITY.md), [ABI](TREASURY_T42_ABI_COMPATIBILITY.md) and [release gates](TREASURY_T42_MAINNET_READINESS.md).
