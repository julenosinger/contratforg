# Security review for T1

Experimental and unaudited. Neither a clean compile nor the test results authorize real deposits. No private keys, production write, production contract creation or change to Elligentt was needed.

## Trust boundaries

- **Governance.** A compromised quorum can change signers, rates, roles, ownership, destinations and call permissions. The threshold protects against fewer approvals. A timelock gives observers time to respond. Monitor proposal calldata and target code, especially upgradeable proxies. Selector approval cannot constrain all nested effects of an approved function. Never authorize an arbitrary executor, fallback router, proxy upgrader or approval proxy without separate review. Low-level calls accept empty bytes or true. A permissive fallback can return success without the intended state change. Re-read the remote state.
- **Liveness.** Lost quorum has no bypass. A guardian can pause, including during settlement. The governance guardian cannot veto its own replacement through cancellation. The owner can replace a vault role. Two-step ownership acceptance proves ability to call acceptOwnership, not ability to govern. The initial linked owner code check does not verify semantics. Rehearse the entire route and replacement policy. Transfer to an incompatible address or losing keys can strand funds.
- **Authorization.** Admin plus Operator can collude or make the same mistake. T1 has no light client proving the source lock before fronting liquidity. The admin must enforce source finality, unique references and beneficiary integrity off chain. An operator alone cannot modify a locked amount, fee or beneficiary. The source hash is trusted at authorization. Circle authenticates the later mint. A malicious or missing burn can leave real outstanding debt. There is no owner shortcut to erase it. Do not use the same principal across roles.
- **Tokens.** SafeERC20 from the pinned OpenZeppelin 5.4.0 set supports missing return data. Exact sender/receiver deltas reject short payment and deflationary transfers. Rebasing assets, dishonest balanceOf, callback-heavy tokens, blacklists, token upgrades and chain-specific transfer fees need separate qualification. Code and decimals checks cannot prove token identity. Third parties can force transfers. Unrecognized tokens have no rescue route. Basic is the legacy generator with optional filtering and retains its original signer and streaming behavior.
- **Execution.** ReentrancyGuard surrounds financial methods. State reverts with failed transfers. The CCTP route sets the nonce guard before external execution and checks a transaction-local delta before settlement. Read-only callers can still observe intermediate balances. No callback-driven integration should treat transient reads as final. Deadline and daily buckets use block time, so two daily limits can be spent around midnight. The exposure cap is per asset. No FX conversion or aggregate solvency guarantee is implied.
- **Revenue.** Any caller can fund its own non-Turbo fee. The receipt proves payment, not invoice identity or the truth of the reported gross. Separate payer attribution, receipt IDs and reconciliation are necessary. Governance may change rates, subject to the embedded ceiling. Rates are rounded down per operation. Dust amounts may pay zero. Repeated splitting needs an off-chain minimum-size policy.
- **Bridge.** CCTP supports USDC from Ethereum or Sepolia only in this build. The ID hook must come from a matching burn. Fee drift, unsupported finality, a different caller, missing hooks or nonmatching value prevent settlement. No partial reimbursement is accepted. The operator cannot substitute a transfer for a CCTP proof. Re-attestation, delivery and monitoring require external services. No live Circle attestation was consumed.
- **Application.** Browser checks reject duplicate or malformed inputs and use integer arithmetic. Source exports are deterministic for validated input and pinned dependencies. Treat the exact source and constructor as the approval object. Independently compile, verify the current chain, check bytecode limits and compare deployment inputs after any network or form change. Existing Basic and portable controls are separate.

## Static analysis and residual risk

Slither 0.11.6, native Solidity 0.8.24, optimizer 200. No detector suppressions were added.

| Generated fixture | High | Medium | Low | Informational |
| --- | ---: | ---: | ---: | ---: |
| Arc governance | 0 | 2 | 6 | 6 |
| Arc three-token vault with CCTP, each environment | 1 | 6 | 6 | 6 |
| Arc three-token ERC-20 vault without CCTP | 0 | 4 | 5 | 6 |
| Generic mixed native and ERC-20 vault | 2 | 4 | 5 | 6 |

The remaining high Arc finding is reentrancy-balance in receiveCctp. The pre-call balance is intentional. The contract compares the post-call balance with the old one plus the authorized gross. Nonreentrancy, pinned endpoints, nonce reservation, the exact hook and rollback constrain the risk. A malicious upgraded dependency or forged token accounting remains outside the local proof. Obtain independent review before activation. The generic native build additionally needs review of destination authorization and the external native transfer with subsequent balance comparison. ERC-20-only builds omit that branch entirely.

Medium findings cover exact equalities used for transfer deltas, a constructor balanceOf probe whose numeric result is discarded, and state changes following the transmitter call. The remaining findings include timestamp reliance, library assembly, unused library code, numeric literals and low-level calls. The older project Slither triage does not certify these new contracts.

## Safe decision

A verified Safe account can own B using normal CALL operations. Check the exact network's contracts, signer policy, guards and modules before use. A specific Safe singleton, factory or hosted service is not assumed available on Arc. A is an optional on-chain proposal implementation to expose explicit epoch invalidation, expiry, per-asset caps and a selector policy from a standalone source. It has less independent assurance than an established deployment. Prefer a verified, reviewed Safe configuration for real custody if available and compatible. No Safe module, API connection or import of Safe signatures is claimed.

References include [Safe documentation](https://docs.safe.global/), [OpenZeppelin ERC-20](https://docs.openzeppelin.com/contracts/5.x/api/token/erc20) and [ReentrancyGuard](https://docs.openzeppelin.com/contracts/5.x/api/utils).
