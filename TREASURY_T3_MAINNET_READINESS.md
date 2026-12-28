# Release decision for T3

**Experimental. Hold all financial activation and public deployment.** The preview is intended for a new review. Production and the existing Elligentt Vault are outside this change.

| Evidence level | Status |
| --- | --- |
| Generated | A with user-supplied public addresses and caps. B with independent test policy and roles. |
| Compiled | Both templates, Solidity 0.8.24. [Size limits and gas](TREASURY_T3_BYTECODE_OPTIMIZATION.md). |
| Locally tested | [Regression and financial test results](TREASURY_T3_TEST_REPORT.md). |
| Fork tested | Limited to pinned Arc Mainnet creation calls and dependency reads. No live financial lifecycle. |
| Security reviewed | Internal review only. High scanner findings need independent disposition. |
| Independently audited | No |
| Deployment ready | No |

## Arc identity

| Token | 5042 ERC-20 | Decimals |
| --- | --- | ---: |
| USDC | 0x3600000000000000000000000000000000000000 | 6 |
| EURC | 0xbEf5f6d51CB62b58e6A8f77868681825C6fe21c1 | 6 |
| cirBTC | 0x171A4217b86A807A64eB94757Db6849fb4bDbAA0 | 8 |

Compared [Arc directory](https://docs.arc.io/arc/references/contract-addresses), the [network profiles](contractforge-deploy/treasury-t1/generator.js) and live code, symbol and decimals reads. A positive balance sample on both Arc environments matched the native balance divided by 10^12, rounded down. The observed sample had no residual. Integer tests and a local shared-balance mock covered dust. Gas is separate. Recheck on the intended block and verify implementation addresses behind external proxies.

## Before any release

1. Obtain separate approval for final B liquidity, exposure, role separation and verifier operations. Confirm the real signers can meet quorum without exposing keys. Do not import test identities.
2. Review signed-source validation, correction power, emergency paths and the unresolved [scanner findings](TREASURY_T3_SECURITY_AUDIT.md) with an independent auditor. Verify runtime fingerprints and protocol upgrade monitoring.
3. Prove positive hook-bound Circle reimbursement on the exact destination and routes. Qualify fee divergence and re-attestation. Standard finality and restricted caller requirements limit compatible traffic.
4. Complete a separate application integration, recovery rehearsal and liability-by-liability migration plan. Test restricted funding and withdrawals against authentic shared-balance semantics. Re-estimate gas, check init and runtime margins and rerun all gates on the final configuration.
5. Obtain new authorization for deployment and later activation. No automated real-chain activity is scheduled.
