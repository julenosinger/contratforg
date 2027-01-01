# T4.8 · Deployment checklist

Preparation never constitutes signing authorization. Review and simulate in isolation. Any public creation, pairing, funding, policy approval or activation is a separate future action.

1. Compile A on the correct network and capacity. Verify source, ABI, compiler digest, runtime, creation code and constructor.
2. Run checkBuild, verify selected and connected chain, compare genesis or an independent historical header and estimate gas from the actual account. The application compiler is .24, optimizer 200, Shanghai, no IR. .30 is a compatibility test.
3. For a future approved A, independently verify deployed runtime, exact ordered profile, threshold, guardian, timelock, TTL, pause, empty pairing and directory. Record proof and receipt before continuing. Recover by transaction hash before any retry.
4. Generate and compile B in the same tab. A matching A build is required for linked preflight.
5. Bind the confirmed constructor and initial governance, including an embedded owner where applicable. Validate token code and declared decimals. Validate configured endpoint presence at a pinned block. Recheck the hash after reads.
6. Verify E is the B-created child and R is the reviewed directory. Compare runtime against audit artifacts and verify parent pointers, dependency implementations, token managers and signers independently.
7. Rehearse binding under multisig. Require matching B.owner, E.vault, directory governor and pairedVault. Do not assume an arbitrary getter proves correct governance.
8. Recheck both rosters, signing infrastructure, quorum independence and operational role separation. Verify guardian replacement and safe cancellation.
9. Verify limits, activation state, origin commitments, fee versions, finality and independent review. Default to frozen exposure.
10. Simulate authorized funding, token allowance reset, Arc conversion, exact two-sided deltas, accounting and return.
11. Simulate the nine pause domains, selective resume, orphan escrow, role change and late recovery.
12. After separate qualification and approval only, activate gradually and continuously reconcile.

HyperEVM requires the account's actual large-block setting and estimate. Even a successful local fork pinned to a 30M block cannot establish future acceptance. Metadata fallbacks do not receive private constructors. The signer RPC can see estimate data. Provider independence, finality, explorer verification, implementation provenance and runtime response procedures still require external controls.

Simulate exact creation input on the selected provider and compare returned runtime hash against the compiled target. Read dependencies again afterwards. Both creation simulations reject altered hashes on Anvil. Use only a trusted local provider for private simulations. Generation, local compilation, Test Lab simulation, source export and review export are separate actions. Publish requires renewed confirmation and exposes creation calldata to the selected provider.

## Version 5 handoff

The sealed review records the generation mode, chain, constructor summary, deployment order, applicable children, parent reference when present, compiler settings, runtime and initcode measurements. A missing parent hash is unresolved. Require verification before any real action. T4.8 has no standalone child input. Compare the expected child code against its actual creation receipt through an independent node. Review storage initialization, balances and the network administrator separately. The wizard is a preflight and audit interface. It cannot approve any governance action.

Tests cover identity drift, separated local simulations, creation, child binding, initial mask, denial of a direct resume and governed calls. A browser test validates the review plan and local artifacts. No production publish was initiated. See [interruption handling](TREASURY_T48_MODULAR_DEPLOYMENT.md).

[Structured evidence](tests/treasury/t48-results.json) · [Release gates](TREASURY_T48_MAINNET_READINESS.md)
