# T4.1 internal security review

Independent review is outstanding. Slither 0.11.6 with native solc 0.8.24, optimizer 200, no disabled detectors. See [all detector headings](tests/treasury/t41-results.json) and [regressions](tests/treasury/T1.t.sol). A is the Arc governance fixture, V the three-asset Circle Vault, W the funded-only version, N a generic native Vault. Scanning includes embedded R and E. Separate scans of the two privately imported T4.1 outputs reproduced the A and V counts.

| Build | High | Medium | Low | Informational | Optimization |
|---|---:|---:|---:|---:|---:|
| A | 2 | 7 | 12 | 14 | 1 |
| V | 1 | 14 | 29 | 11 | 4 |
| W | 0 | 10 | 20 | 10 | 1 |
| N | 2 | 9 | 20 | 9 | 1 |

## Five High findings, all retained for independent disposition

| Site and detector | Condition and impact | Mitigation, test and residual risk |
|---|---|---|
| A._fund ERC-20 reentrancy-balance | Callback during fundCapital changes a measured balance and could distort funding credit | Non-reentrant execution, owner and code check, finite allowance from zero back to zero, exact sender debit and both actual and booked receiver credits. testFundingRoundTripAndAllowance. Dishonest tokens can counterfeit views or deny service. |
| A._fund native reentrancy-balance | Receiver returns value or a third party forces funds while beforeFrom is cached | Exact sender delta plus 18-to-6 divisibility and independent B balance and capital checks revert inconsistent funding. testArcFundingDustAndRealConstructor. A forced mismatch can grief a transaction. |
| V.receiveCctp reentrancy-balance | External transmitter or service callback affects custody mid-call. A balance delta by itself could miscredit an obligation. | Role, state, pinned dependency hashes, immutable route terms, nonce before/after, attestation acceptance, exact one-shot callback for CCTPx and net delta under lock. testExcessAndMaliciousDependencies and testCCTPxCallbackMock. Malicious implementation plus compensating donation or dishonest token remains a trust risk. |
| N._push arbitrary-send-eth | A dynamic recipient receives native value. Substitution would lose principal. | Only signed beneficiary, owner, recorded refund payer or approved rebalancing destination via restricted callers. Verify exact recipient and scope. testNativeReentryAndRollback and testDigestReplayEpochAndDestination. A compromised signer quorum can still approve a harmful destination. |
| N._push reentrancy-balance | Native receiver callback can attempt another debit or change balance | Coverage check, pre-debit, nonReentrant entry and exact post-balance revert mismatch. testNativeReentryAndRollback. A reverting receiver can prevent progress. |

These tests establish specific behavior under local assumptions. They do not establish that each detector is a false positive. No financial check was removed. Both native findings apply to the generic branch. Arc B uses the ERC-20 ledger.

## Other findings and release gates

- Exact equalities intentionally reject transfer tax, inconsistent views and excess mint. Separate verified excess against debt is quarantined. Review default-initialized locals, discarded tuple fields and non-value callbacks per generated output. ERC-20-only deployments risk stranded forced native value. On Arc sub-micro USDC cannot enter six-decimal capital.
- Timelocked policy hashes include owner and version. Competing changes invalidate queued work. Governance epoch revokes stale votes. Guardians can disrupt scheduling. Revoke them through governance, review queued actions and reissue. Disable compromised operators, rotate compromised verifiers, cancel stale unpaid orders and preserve paid recovery. A compromised quorum or correlated keys may fabricate origin claims inside limits.
- Strict asset fingerprint, exact pull/push and route service checks fail closed. A proxy implementation can change under an unchanged code hash. Monitor implementation, issuer, pause/blacklist status, domain, token manager and service events independently. Isolate before accepting more exposure. Registry binding is irreversible. A wrong binding or lost quorum may lock administration.
- Four view encoders now read fixed Solidity layouts. Preserve the layout or replace the encoders when editing structs. testStaticTupleEncoding runs under both compilers. Independent differential review, economic stress, live hook acceptance and service outage exercises remain release gates.
