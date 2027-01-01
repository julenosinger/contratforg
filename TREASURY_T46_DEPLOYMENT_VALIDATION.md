# T4.6 · Deployment checklist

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

HyperEVM requires the account's actual large-block setting and estimate. The local 30M model is insufficient. Metadata fallbacks do not receive private constructors. The signer RPC can see estimate data. Provider independence, finality, explorer verification, implementation provenance and runtime response procedures still require external controls.

[Evidence and tool versions](tests/treasury/t46-results.json) · [Release gates](TREASURY_T46_MAINNET_READINESS.md)
