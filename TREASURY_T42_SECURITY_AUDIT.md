# T4.2 implementation review

Internal work by the implementation team. No independent certification. All profiles remain experimental. Use [evidence](tests/treasury/t42-results.json) to inspect each detector, severity and function.

## Slither 0.11.6

Native Solidity 0.8.24 with optimization, all default detectors, no filtering. A is the public regression governance fixture, V the three-asset CCTP Vault, W the same assets with funded settlement and N a generic native-asset Vault. Counts are detector occurrences across builds. A shared finding may appear in several builds. These are not four deployments.

| Profile | High Fixed → Unlimited | Medium Fixed → Unlimited | Low Fixed → Unlimited |
|---|---:|---:|---:|
| A | 2 → 2 | 7 → 7 | 12 → 12 |
| V | 1 → 1 | 14 → 15 | 29 → 29 |
| N | 2 → 2 | 9 → 10 | 20 → 20 |
| W | 0 → 0 | 10 → 11 | 20 → 20 |

Each new Medium is `divide-before-multiply` in Evidence.bill. Integer decomposition restores the discarded remainder explicitly. For g = 10000q + r the result is q × rate + floor(r × rate / 10000). At the largest uint256 gross and 200 bps the expected result is floor(g / 50). Test `testFeeMaxAndImmutableCeiling` executes that branch. The fee calculator in the offline adapter uses exact bigint multiplication as a separate oracle. Keep auditing actual token precision and backend rounding. Existing medium findings include equality checks on exact receipts, intentionally unused guard reads and potential callback ordering. The detector reports also cover accidental native balance traps. Token code hashes do not attest to proxy implementations.

## Five High observations retained

| Occurrence | Condition and risk | Guard and regression evidence | Remaining decision |
|---|---|---|---|
| A._fund, balance before external funding | A callback can change measured balance and misstate the outflow or force a revert | Execution lock, code identity, owner, exact balance checks, budget debit and atomic rollback. Test `testArcScaleAndDust` | Verify destination and token implementation independently, including unsolicited transfers |
| A._fund, second measurement path | A lying token or changed destination can falsify the apparent credit or break funding | Exact authorization, recognized capital, recipient accounting checks, no standing unlimited approval. Local Treasury-to-Vault tests | Review both branches of funding and test production dependencies before approval |
| B.receiveCctp, reentrancy-balance | External transmitter or service callbacks affect before/after reads. An unauthenticated mint would misclassify capital | Guarded writes and sensitive reads, bound proof, nonce, hook and recipient, exact delta, dependency snapshot. CCTP and CCTPx tests use local doubles | Real hooked positive flow remains unverified. External issuer semantics and implementation updates remain dependencies |
| N._push, arbitrary-send-eth | A wrong caller policy could direct native funds to an arbitrary recipient | Only internal entry paths, prior role, beneficiary or destination checks, balance and period accounting. `testNativeReentryAndRollback` is the original native regression | Native generic profile needs separate review. The Arc Vault has no generic native payout path |
| N._push, reentrancy-balance | Recipient code can revert or perturb a delta on return | Locked mutation, checked accounting and exact debit after the call. Native rollback test in the inherited suite | Recipient denial of service and forced transfers remain possible. Rehearse exact native variant separately |

These controls mitigate risk. The five warnings are still open for independent disposition. The native regression runs on the inherited profile, while static scans cover both variants.

## Review of the five reported integration risks

1. **Burn followed by cancellation before payment.** `testKnownCancelledCircleReceiptGap` exercises cancellation, denied binding and rejected receipt. A real burn was not performed. A Failed intent cannot use the normal message path. Prevent off-chain cancellation after irreversible initiation and design an authenticated refund path separately.
2. **Surplus after closure.** `testKnownClosedAssetSurplusGap` demonstrates the exact sequence with local dependencies. A paid intent is restored, the asset is closed and a late receipt goes to surplus. Reconciliation as capital then reverts. Keep the asset open while late receipts are possible. An authenticated, limited post-close resolution requires a separate design.
3. **Relayer.** Direct fulfillment without authorized evidence and reservation cannot operate this Vault. Migrate the workflow before acceptance.
4. **Nonce.** The backend's message hash lookup is inconsistent with the CCTP V2 nonce field. Validate the actual nonce and finalized receipt jointly.
5. **Rounding.** Nearest decimal rounding and flooring integer basis points can differ. Require exact service-by-service quote agreement. See [ABI and integration](TREASURY_T42_ABI_COMPATIBILITY.md).

## Operating constraints

An attacker controlling a quorum can authorize very large new budgets after delay. A guardian can halt operations, including by repeated restrictive actions. An operator alone cannot sign a valid order. Compromised independent verifiers and administrator together can attest to a false origin. Rotate compromised keys, pause affected domains and lanes, monitor pending proposals, invalidate stale approvals and reconcile signed, paid and unpaid intents separately. Never authorize solely from a wallet count, an unconfirmed RPC response or a source hash.

Checked counters can exhaust. Keep headroom for future inflows, the asset supply, gas and the remaining issuance capacity of the external protocol. Do not operate near these boundaries. No claim of financial homologation, formal proof or elimination of all reentrancy risks is made.
