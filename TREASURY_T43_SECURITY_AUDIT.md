# T4.3 internal security review

Experimental. No independent certification. [Machine evidence](tests/treasury/t43-results.json) records the seven audit items, affected files, test identifiers, initial failures, and a classification per High and Medium occurrence. Residual risk remains material.

## Full Slither analysis

Solc 0.8.24 optimized. Slither ran with default detectors on four profiles for each mode. A is Governance, V is the Circle Vault, W is the funded-only Arc profile and N is a generic native Vault. The actual imported A and B were also scanned privately. T4.2 recorded five High and 40 Medium in Fixed, five High and 43 Medium in Unlimited. T4.3 retains five High in each set with 33 and 36 Medium respectively. The private pair accounts for three High and 19 Medium. The remaining two High occur in the generic native profile. Counts overlap across modes. Factoring common guards changes detector multiplicity without resolving the trust concerns.

| High | Condition and impact | Mitigation and test | Disposition |
| --- | --- | --- | --- |
| A1, _fund native | A callback or a false Vault report could misstate recognized capital | Charge first, pin owner and code, require exact divisibility, compare source balance, destination physical delta and accounting. testArcFundingDustAndRealConstructor, testReferenceFunding | Partially mitigated. Verify recipient source independently |
| A2, _fund ERC-20 | Reentering token or incorrect allowance could leak funds or record false credit | Require zero allowance, approve exact amount, revoke, check both physical deltas and accounted delta. testFundingRoundTripAndAllowance rejects short transfers atomically | Trust assumption. Malicious tokens can lie |
| V1, receiveCctp | Substituted transmitter or a balance change during mint could credit an unrelated payment | Verify bound message before interaction, exact transmitter nonce consumption, pinned code before and after, callback, recipient and exact mint delta. testAllMessageFieldsAndExpiry, testExcessAndMaliciousDependencies and testCancelledCCTPxAfterIsolationAndClosure | Partially mitigated. Proxy changes and dishonest dependencies require monitoring |
| N1, _push arbitrary-send-eth | A caller-controlled destination would allow diversion | Inspect each caller. Withdrawals go to owner, rebalancing to allowlisted destinations, payments to the signed beneficiary, refunds to the recorded payer. testNativeReentryAndRollback, testCommitments | Residual governance and beneficiary risk. No broad public withdrawal |
| N2, _push stale balance | Native callbacks can reject payment, reenter or force a donation | Consume spend and capital before interaction. Stable reads and guarded mutations plus exact post-balance. testNativeReentryAndRollback tests rollback and read/write attempts | Residual denial of service. Receiver refusal and forced balance changes may prevent completion |

Explicit deltas are intentional. A guard cannot make a compromised external dependency honest. Monitor implementations and freeze the affected domain when the relationship between the proof and balance becomes uncertain. Public getters may expose transient counters during external calls. Do not consume those counters as a price or proof oracle.

## Additional review

- Proposal epochs and route revisions keep stale authorizations from silently changing terms. Concurrent proposals can require rescheduling. Guardians can deny service, never disburse. Only paired, compatible contracts should be activated.
- The evidence contract can register signed orders and consume governed policy changes. Neither helper has a direct payment capability. Operators cannot alter signed gross, fee, net, recipient or source commitment. Relayer availability, verifier independence and source finality remain trust assumptions.
- The user escrow branch requires an already registered order. An unverifiable burn, unsupported callback or sanctioned beneficiary still requires an incident process. Do not extend a recovery role into a discretionary transfer role.
- The current backend cannot be pointed at this Vault without migration. Duplicate commercial IDs across applications require durable backend exclusivity. Read the [release gates](TREASURY_T43_MAINNET_READINESS.md) before any authorization.
