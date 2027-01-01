# T4.6 · Treasury architecture

Base `b33ca7c0efa6e3ac7b93666f21e5de54bc598d78`. Only newly generated advanced contracts use these changes. Existing deployed bytecode and consumer addresses do not change. Basic Multisig continues on its original path.

|Component|Responsibility and boundary|Change from 4.5|
|---|---|---|
|Governance A|Signers, timelock, controls, recognition, funding, managed routes|Commit to the full ordered signer profile. Bind a compiled parent to the child deployment plan.|
|Vault B|Custody, reservations, fulfillment, debt, escrow and withdrawals|Revalidate live precision alongside code. Make first storage writes explicit. Invalidate administrative work on newly raised incidents.|
|Evidence E|Order signatures, origin consumption, revenue receipts, proof and review commitments|Route pricing, application-independent service replay check, reviewed historical recovery and changed-code endorsements.|
|Registry R|Shared Arc directory deployed by A, bound through B and E|Retain historical source commitments and guard migration with separate signed approval. No withdrawal authority.|
|Off-chain tools|Preflight, detached signatures, monitoring and billing journal|Verify a signed checkpoint against two providers and a governance review. Operations still need independent infrastructure.|

All active EVM templates use the same financial logic with compile-time specialization. The funded path uses E directly without the Circle lane. Arc uses R for scoped policy and signature work in the Circle profile. The source chain ID, protocol domain and destination contract are separate values. Neither module offers an unrestricted call or delegatecall. Neither module is a recovery wallet.

[Matrix](TREASURY_T46_MULTICHAIN_MATRIX.md) covers the application catalog and the separate Circle directory. Compilation, Workspace selection, Test Lab pairing, deployment binding and source recovery use the generated target. Registry history continues through the existing artifact pipeline. Security Center diagnostics remain advisory. No new explorer verification, network client or production monitoring service is implied.

[Evidence and tool versions](tests/treasury/t46-results.json) · [Release gates](TREASURY_T46_MAINNET_READINESS.md)
