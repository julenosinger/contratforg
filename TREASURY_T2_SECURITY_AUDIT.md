# T2 internal security review

Scope is the diff from 6e0ed353e92582c074738eebd4da5b00f4b13868 on feature/treasury-security-mainnet-readiness. Experimental. No independent opinion or production approval. [Execution evidence](TREASURY_T2_TEST_REPORT.md).

## Change assessment

| T1 boundary | T2 control | Remaining exposure |
| --- | --- | --- |
| Shared buffer could mislabel Basic as the new build | Selection invalidation, read-only local source archive, separate draft, artifact and operation checks | Browser storage is local and mutable. Review exported bytes offline. |
| Broad allowlisted calls | Direct control ABI, runtime fingerprint at proposal, enrollment and execution, receipt precondition, postconditions | An intentionally malicious authorized contract can imitate the interface and lie. Audit each address. |
| Single pause | Nine domains and independent escrow finalization | Guardian can interrupt service until governance revokes its role. |
| Origin declared by a role | EIP-712 Admin authorization, one-time canonical event, order and nonce | One compromised Admin can invent source data. Advance requires a separate Operator, which may be automated. |
| Exact settlement only | Typed CCTP checks, immutable evidence contract, nonce transitions, shortfall escrow, quarantined excess | A compromised issuer, proxy admin or dishonest token remains a trust dependency. |
| Fixed risk, voluntary revenue | Delayed policies and versioned, funded receivables | Admin is responsible for real commercial IDs. Recovery liveness requires an active quorum. |

## Governance authority

Signers vote separately. Two or more approvals are mandatory. Quorum starts the delay, losing quorum clears readiness. Only current, unexpired, open proposals can execute. Marking closed before interaction prevents duplicate execution. A revert rolls back closure and spending. Retry only after reviewing the cause. Epoch changes invalidate historical votes on membership, threshold, guardian, route, administrative execution, pause and resume. The proposer can cancel. The guardian can veto transfers and freeze calls without a permanent veto over its own replacement. No unilateral guardian resume. A lost quorum has no back door.

Transfers use dedicated per-token caps. The native Arc cap also governs shared USDC. Administrative calls have zero native value, exact calldata length and a fixed selector catalog in [methods.js](contractforge-deploy/treasury-t1/methods.js). No generic execute, approval, arbitrary transfer or upgrade selector. Enrollment scans runtime opcodes for callcode and delegatecall, skipping PUSH data and common Solidity metadata. This is a conservative filter with possible false positives and cannot establish code safety. Compare deployed bytecode with reviewed direct code independently. The target must implement controlReceipt. A call must return no bytes, succeed, preserve the fingerprint and advance the previous receipt by hashing the previous value, caller and calldata hash together with ABI encoding. An intervening receipt change invalidates the proposal. Additional getter checks cover full pause/resume, ownership transfer/acceptance, Turbo fee and operator/depositor wrappers. Other operations rely on the pinned implementation and its receipt. SafeERC20 allows empty successful ERC-20 responses with code or true, subject to exact balance deltas. A native transfer expects call success. Vault outflows use Vault limits and require separate consideration from the multisig's own caps.

Linked ownership requires the T2 authority marker. Transfer to a contract also requires this marker and active acceptance. A marker can be imitated. Verify quorum, signers, bytecode and control routes. A generic fixed owner can be an EOA or arbitrary contract by design. Only use independently verified governance for protocol funds. No Safe presence or service coverage is inferred from EVM compatibility. [Safe network directory](https://docs.safe.global/supported-networks) and [installation requirements](https://docs.safe.global/core-api/safe-installation-overview) distinguish contracts and services. A Safe deployment, compatible guard, modules, chain-specific addresses and recovery procedures would need separate verification. The T2 linked path uses the restricted generator to enforce epochs, caps, receipts and selector policies. It lacks Safe's independent review history.

## Authorization model

The Vault creates TreasuryEvidence with no transfer authority. Its domain uses ContractForge Treasury, version 2, chain ID and the Vault address. Only the Vault consumes signatures. Admin signs with an ECDSA account. Relay may be permissionless. Operators cannot edit the order. The canonical operation is keccak256 of ABI-encoded source chain, transaction hash and log index. Use the actual canonical log index. A second nonce protects against repeated authorizations. Both are single-use within this Vault, including after cancellation. Role changes, ownership acceptance, route changes and new stops invalidate unsubmitted signatures by permission epoch. Accepted orders remain committed. Pause fulfillment and cancel unsafe Created orders separately.

A source verifier must check canonical receipts, finality, emitting contract, transfer details, origin sender, destination, hook and unique business ID before signing. The Vault does not read arbitrary remote chains. A source light client or an independent quorum could reduce unilateral Admin trust. Neither is implemented. Circle authenticates a later burn message, not the initial advance. Coordinate cross-Vault uniqueness in the verifier. Set small absolute and daily limits and monitor aggregate exposure. Any one Admin plus a compliant Operator can consume those limits. The Admin also binds the observed Circle nonce. A mistaken binding needs delayed governance correction.

## Slither disposition

No detector suppression. Solc 0.8.24 optimized fixture counts below are findings, not independent exploit confirmations.

| Generated path | High | Medium |
| --- | --- | --- |
| Governance | 0 | 2 incorrect-equality, 2 unused-return, 1 reentrancy-no-eth |
| Arc Vault with CCTP | 1 reentrancy-balance | 4 incorrect-equality, 1 unused-return, 2 reentrancy-no-eth |
| Funded ERC-20 Vault | 0 | 3 incorrect-equality, 1 unused-return, 1 reentrancy-no-eth |
| Generic native Vault | 1 arbitrary-send-eth, 1 reentrancy-balance | 3 incorrect-equality, 1 unused-return, 1 reentrancy-no-eth |

The high CCTP finding reflects a real external trust boundary. An exact balance delta alone would accept unrelated inflows. Here the entry is nonReentrant, checks the committed message before interaction, checks transmitter nonce 0 to 1 and true result, and compares pinned dependencies and the exact increase. Failure atomically reverses local and transmitter effects. Stable financial views reject callbacks. The tests cover short, excess and false mint results, missing nonce transition, code substitution and callback attempts. A compromised proxy implementation that supplies matching funds and lies about authentication can still fool these checks. Pinning proxy shell code cannot detect changes behind it. Monitor upgrades and freeze reimbursement on discrepancies. Raw ERC-20 balances, nonce flags and some public counters can be observed mid-call. Never use those as an intra-transaction price or settlement oracle.

Native sends are limited to the owner, recorded payer, approved rebalancing destination or signed beneficiary with caps and protected paths. Exact outgoing balance checks intentionally revert on forced balance changes. A rejecting recipient can delay payment. NativeTest covers rejection, rollback and read/write callbacks. The native path is excluded from Arc vaults. Medium equality checks enforce exact transfers or enumerated governance conditions. Unused read values are ABI probes at registration. Medium state-after-call findings involve guarded execution, the Vault-created verifier and transmitter. Review these findings again on each final build, including low and informational results. No claim of zero vulnerabilities.
