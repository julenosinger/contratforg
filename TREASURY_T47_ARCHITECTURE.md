# T4.7 · Responsibility boundaries

Base a69d781bf926ebdec083be3f41040b21a898e0f4. Changes apply to newly generated Advanced Governance and Protocol Vault contracts, including custom and preset configurations. Existing deployments retain their original code. Basic Multisig remains independent.

|Component|T4.7 changes|Authority|
|---|---|---|
|A · Governance|Verify exact temporary allowance and full native credit|Quorum, delay and spending ledger|
|B · Vault|Repeat expanded message validation after callback|Custody, solvency and payment state|
|E · Evidence|Check successor strength and relay a restricted postcondition|Verification and policy bookkeeping only|
|R · Registry|Sequence source commitments, constrain historical escrow, pin manager and service, restrict caller|Arc Circle profiles only. No withdrawal authority|
|Off-chain tools|Durable delivery, incident journal and drained-ledger gate|Decisions for participating services. No keys or transaction sender|

Fixed retains structural limits. Unlimited removes commercial ceilings. Finite operational budgets, integer ranges, issuer restrictions, network gas and fee ceilings still apply. Zero reserves never authorize spending commitments.

All active EVM templates use the same financial logic with compile-time specialization. The funded path uses E directly without the Circle lane. Arc uses R for scoped policy and signature work in the Circle profile. The source chain ID, protocol domain and destination contract are separate values. Neither module offers an unrestricted call or delegatecall. Neither module is a recovery wallet.

[Matrix](TREASURY_T47_MULTICHAIN_MATRIX.md) covers the application catalog and the separate Circle directory. Compilation, Workspace selection, Test Lab pairing, deployment binding and source recovery use the generated target. Registry history continues through the existing artifact pipeline. Security Center diagnostics remain advisory. No new explorer verification, network client or production monitoring service is implied.

[Evidence and tool versions](tests/treasury/t47-results.json) · [Release gates](TREASURY_T47_MAINNET_READINESS.md)
