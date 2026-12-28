# T4 internal implementation review

Experimental. No independent audit. Do not activate a financial lane based on these results.

| Threat | Enforced control | Residual risk |
|---|---|---|
| Forged source payment | Typed Admin order and at least two distinct ordered verifier signatures, source log key, epoch, nonce and route checks | Signer collusion, unreliable RPC, emitter or log interpretation. No source light client |
| Route takeover | Append-only domain and pair identities, review hash, typed selectors, quorum, delay and owner-controlled lane activation | A malicious quorum can approve false foreign data. A permissionless manager is not issuer validation |
| Stale approvals | Policy version and control receipts. Guardian route changes invalidate queued Evidence call receipts. No cross-version replay of a consumed source log or nonce | Independent Vaults need an external deduplication ledger. Pending approved orders may continue during a starts-only stop |
| Dependency change | Verify registry code, local service, messenger, transmitter, token and exact settlement results. Isolation blocks payments and mints | A proxy implementation can change without the address code changing. Monitor implementations and pause on drift |
| Incorrect payment | Versioned exposure, token/beneficiary binding, cap checks, non-reentrant payments and exact balance changes | Nonstandard, rebasing, hostile or frozen tokens remain unsuitable |
| Duplicate recovery | Credited gross capped, proof and nonce consumption, surplus segregation | Misattributed recovery provenance or wrong governance reconciliation requires manual incident response |

## Unsuppressed Slither 0.11.6

Solidity 0.8.24 with optimization. See [detector inventory](tests/treasury/t4-results.json) for each heading. A is the user governance fixture. V is the linked Arc Vault. W is a linked funded-only Vault. N is a generic native-asset Vault.

| Profile | High | Medium | Low | Informational | Optimization |
|---|---:|---:|---:|---:|---:|
| A | 2 | 5 | 12 | 14 | 2 |
| V | 1 | 15 | 38 | 7 | 4 |
| W | 0 | 11 | 28 | 6 | 1 |
| N | 2 | 10 | 27 | 5 | 1 |

Both A reentrancy-balance findings concern funding across the external Vault call. Execution is non-reentrant and checks owner, target hash, allowance cleanup, sender debit, destination balance and accounted credit. V has one reentrancy-balance finding at receiveCctp. The delta across receiveMessage is necessary. The guarded entry requires the correct role, state, proof, exact nonce movement, dependency hashes and expected token delta. The sole hook is hash-bound and single-use. Local tests reject callbacks, short or excess mint and wrong hook data. A compromised transmitter combined with a donation or falsified token behavior is still outside this assurance. Retain the alert for independent review.

N flags arbitrary-send-eth and reentrancy-balance in _push. Only authorized flows choose recipients. The state change, non-reentrancy and post-send balance check protect accounting. A reverting recipient can prevent execution. Medium findings include strict equalities, discarded return fields, default locals, non-value reentrancy and locked native funds. Equality is deliberate for atomic cash movements. Inspect state across token callbacks and do not send native funds to an ERC-20-only deployment. Arc dust below six decimals cannot be credited. No detector was suppressed. T3 control-path code scanning is a heuristic. Verify exact source, implementation, manager policy and all external addresses independently.
