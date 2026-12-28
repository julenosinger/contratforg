# T3 implementation review

Internal engineering assessment. No independent auditor has signed off. The contracts remain experimental.

## Threats and changes

| Threat | Mitigation and evidence | Remaining exposure |
| --- | --- | --- |
| Stale votes or keys | Governance epochs on policy changes, delay after quorum, generation checks on operator removal and verifier rotation. Rotation and retry tests passed. | Loss of voting quorum has no hidden override. Preserve key continuity. |
| Guardian veto and broad restart | Reasoned incident bits survive unpause. Exact role removal can proceed during a pause despite changed receipts. Repeated-pause test passed. | A guardian can interrupt service until removed. A and B have separate controls. |
| Unsafe calls | Fixed selectors, exact payload sizes, pinned code, zero call value, empty return, chained receipts and specific postconditions. Tested empty success, code changes and proxy opcode rejection. | A malicious approved implementation can imitate receipts. A bytecode scan is a heuristic. Approve audited runtime hashes only. |
| Token or proxy changes | Code and decimals checks, SafeERC20 and precise deltas. Tests cover no return, false return, wrong amounts and callback attempts. | Stable proxy code does not pin implementation storage. Dishonest balanceOf, rebasing or fees can block recovery. |
| Invented source funds | Signed entire order, distinct verifier quorum, scope caps, consumed canonical operation and nonce. | Quorum collusion, source RPC compromise, false event interpretation and cross-vault duplicate signing remain material risks. |
| Transfer bypass | Separate registration, recognition and activation, no recovery of disabled tokens, native Arc alias excluded, exact funding allowance. | Governance can still approve a bad destination or misattribute actual donations. |
| Size and deployment | Per-build checks on init, constructor and runtime. Test Lab validates the local helper and stop mask. | Large configurations can exceed EVM budgets. Failed or timed-out RPC calls require receipt recovery. |

The optimizer exposed a false proxy rejection. The compiler can place the Turbo Bridge constant between INVALID and the IPFS trailer. The scanner now recognizes the bounded compiler trailer with or without that exact constant. A synthetic digest containing 0xf4 is accepted while executable delegatecall before the same trailer is rejected. This is not a general verifier for arbitrary EVM control flow.

## Unsuppressed Slither review

Solidity 0.8.24, optimizer 200. Raw findings from four generated builds. Counts overlap across variants.

| Build | High | Medium | Low |
| --- | ---: | ---: | ---: |
| A, real configuration | 2 | 5 | 8 |
| B, three assets and six routes | 1 | 16 | 35 |
| B, funded only | 0 | 12 | 28 |
| Generic native Vault | 2 | 11 | 27 |

- A has two reentrancy-balance findings around funding. execute is nonReentrant. Spend is charged before calling B. Endpoint owner and fingerprint, treasury debit, custody gain, ledger gain and allowance cleanup are postconditions. The round-trip test includes a short-credit rollback. Exact approved code is still a trust assumption.
- B has reentrancy-balance around receiveCctp. Keep the balance checks. The guarded entry reserves the bound nonce, checks code fingerprints and relies on the authorized transmitter, nonce transition and exact token increase. Tests exercised false returns, absent nonce consumption, over/under mint, callbacks into reads and writes, helper receipt reads and dependency changes. A compromised transmitter plus a compensating transfer or a lying token cannot be ruled out by a delta alone.
- Generic native B has arbitrary-send-eth and reentrancy-balance in _push. Callers restrict the recipient to the signed beneficiary, owner, recorded payer or authorized rebalancing destination. Outflow is debited before interaction and checked after. Native callback rejection and rollback passed. Reject unexpected native balance variations even if benign.
- Medium exact equalities intentionally reject incompatible deltas or changed code. Ignored probe returns check interface availability or enforce the stable read guard. The signature ordering sentinel defaults to address zero. External-call ordering warnings include the fixed helper and owner-controlled receipt paths. The locked-ether detector sees payable funding. Arc native funds are accounted through the shared interface. Non-Arc ERC-20-only builds reject value. Forced native funds on unsupported networks may remain inaccessible.

These findings were reviewed by the implementer. No detector suppression was added. Reproduce before release, inspect indirect routes, all informational findings and implementation upgrades independently, and require adversarial integration on the exact linked pair. Financial release remains blocked pending review.
