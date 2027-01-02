# T4.9 · Regression log

Baseline uses 8f9a39d774337cc36e4569d1ef9db408ee389cbc. See baseline and regression in the JSON for process results, test names, invocation counts and separate compiler outcomes. The 31 browser suites include recorded network responses in the creation flow. A replay does not verify a current endpoint.

|Intermediate finding|Resolution and rerun|
|---|---|
|Dense Fixed creation exceeded the local size gate in the first build|Reused validation and state access code. Repeated both compilers, original sizes, expanded capacity and constructor tests. See final measured sizes.|
|Former private policy test expected a raw balance release|Both compilers rejected the operation. Added the required failure assertion and exercised the original positive accounting path after test-only governed enrollment. Existing positive direct-reconciliation fixtures now certify the receipt first. Unauthorized paths remain negative.|
|Mixed-case topics caused a false token rejection|Normalize fixed-width hex representations. Reran integration adapter checks.|
|Initial native quarantine fixture reverted on both compilers|A getter consumed a one-call Forge impersonation. Read the Evidence address first, traced the isolated call, then repeated both complete suites.|
|Ethereum, BSC, Sepolia and Amoy fork attempts failed|Preserved first failures and fresh-head retry results in forks. Alternate Polygon RPC used.|
|HyperEVM Mainnet and Testnet creation rejected at 3M|No limit override. Four local receipts each at verified historical 30M headers. Live eligibility unresolved.|
|Unsupported, disabled or missing infrastructure|GenVM and retired chain excluded from Solidity totals. Explorer HTTP issues remain. Arc fork B only had a constructor call and estimate. A historical issuer replay lacked the required hook.|

Source-format and version assertions now expect T4.9 on new builds. Historical generator output is independently checked with archived renderers. Tests on broad builders, shell, project persistence, recovery, security and registry passed in the exercised environment. No exhaustive guarantee follows. Operational migration, dependency behavior and real receipt matching require independent validation.

[Structured evidence](tests/treasury/t49-results.json) · [Release gates](TREASURY_T49_MAINNET_READINESS.md)
