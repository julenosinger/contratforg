# Mainnet readiness decision

**Withhold financial release.** This is an experimental generator and an internal engineering review.

| Stage | Evidence and outstanding gate |
|---|---|
| Generated | Both exact T4 inputs recovered locally. T4.1 preserves the wallets, 2/3 multisig, seven distinct B addresses, two verifiers, three assets and Standard-only reference. |
| Compiled | Both compiler versions passed. Principal Vault remains above the preferred target by 1,858 bytes with solc 0.8.24. |
| Locally tested | See [test record](TREASURY_T41_TEST_REPORT.md). Models cannot establish production behavior. |
| Fork tested | Constructors and estimates on Arc state. No live origin operation or corresponding Vault receipt. |
| Internally reviewed | [Five High findings](TREASURY_T41_SECURITY_AUDIT.md) retained. Review 40 Medium detector occurrences across the four scan profiles, including repeated code. |
| Independently audited | No independent sign-off on T4.1. |
| Financially qualified | No complete real CCTP or CCTPx acceptance for the generated recipient and hook. |
| Deployment ready | No. Requires independent review, service qualification, production key policy, operational approval and explicit user authorization. |

All three A signers also appear as B Admin, Operator and Settlement respectively. The Guardian is shared. The two verifier addresses are distinct but control independence was not established. Preserve the reference for testing. Before release assess custody devices, organizational separation, backup rotation, common failure modes and a 2-of-3 verifier roster. No key access was assumed. Review the intentionally different imported time windows and bind the registry exactly once.

The [integration handoff](TREASURY_T41_ELLIGENTT_INTEGRATION.md) still requires backend idempotency, fee reconciliation, canonical event checks and new settlement orchestration. Neither the current application nor any public financial address has been changed.
