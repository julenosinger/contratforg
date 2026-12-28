# Future activation runbook

This sequence is for review. It does not authorize a deployment, signature, approval or transfer.

## Preflight

1. Start on Arc Testnet, 5042002. Repeat the full qualification on an isolated fork of Arc Mainnet, 5042. Check chain ID, explorer, RPC independence, runtime, proxy implementation, symbol and decimals. Verify Circle domain 26 separately from the chain ID.
2. Confirm signers independently, quorum, guardian, role separation, destinations, thresholds, maximum downtime, daily limits, timelock, fee rounding and recovery drills. Keep enough independent signers to replace a lost account. Set positive caps from actual policy. Record gross and net in base units. Keep the gas budget separate.
3. Export exact single-file sources, ABI, constructor and bytecode. Reproduce with Solidity 0.8.24, optimizer 200. Verify the compiler, settings, runtime size, chain support and complete initialization gas. Resolve all review findings. Never reuse test wallets or mock addresses.

| Contract | Constructor | Dependency |
| --- | --- | --- |
| Basic single | () | Original generator embeds signers and gas alias |
| Basic portable | (address gasTokenAlias_) | See the existing constructor panel |
| Governance A | () | Signers, threshold, routes, tokens, caps and chain embedded |
| Vault B linked | (address initialGovernance) | Confirm verified A or approved Safe. Reject zero, EOA and wrong chain. |
| Vault B fixed owner | () | Owner embedded, optional code check. Verify the receiving account independently. |

## Controlled sequence after separate authorization

1. Create A only once. Recover by hash if the receipt is ambiguous. Verify source, runtime, quorum, signers, native limits, chain, guardian and epoch. Do not pre-authorize an uncreated address. A target must already have code.
2. Create B using A as initialGovernance. Verify owner(), paused(), roles, tokens, policies, feeBps and the Circle endpoints. B starts paused. Test the two-step ownership path using disposable local contracts, including rejection by the wrong account.
3. For each permitted function use A.propose with action 6, target B, zero replacement, value 1 and four selector bytes. Collect explicit approvals, wait DELAY and execute. Each successful policy change invalidates other open proposals. Serialize route additions. Read route(B,selector) back. Authorize only essential operations including pause/unpause, role changes, controlled withdrawals and ownership recovery.
4. For a permitted administrative call use action 1, target B, zero replacement, native value 0 and complete ABI calldata. Verify target, function and arguments on independent devices. Approve, wait and execute. Confirm policy and events. An execution revert keeps the proposal retryable until expiry. Cancel stale items. Never blindly resubmit after an ambiguous receipt.
5. Before enabling activity prove authorization, explicit lock, exact payout and proof-bound settlement in testnet. Use a hook-capable burn, 32-byte intent ID, destination caller and mint recipient equal to B. Use the source-domain token address. Rehearse expiry, failed authentication, retry, replay refusal and recovery under pause. A signed message must credit the exact authorized gross after Circle charges. This external rehearsal is still pending.
6. Review the legacy inventory and reconcile every open lock, payment, reimbursement, revenue balance and destination before cutover. Freeze new submissions in a planned window. Retain the old endpoint for old burns until discharged. Do not move claims to the new ledger or replay old intents. Migrate positive balances only through separately authorized, receipt-verified transfers and reconstruct opening balances explicitly.
7. Version the Elligentt browser configuration, server, relayers, ABI, guard, sync, indexer, all direct fee recipients and address caches together. Use a new chain + vault + block namespace. Confirm receipt finality before indexing. Compare on-chain balances per token. Verify that native USDC is not counted a second time. The current address remains unchanged in T1.
8. Only after independent approval, authorize unpause through A and confirm the event and resulting state. Begin with limited exposure. Observe pending age, available liquidity, daily headroom, rebalances, rates and signer changes. A keeper may propose an outbound rebalance. It is confirmed only by a canonical receipt and balance reconciliation.

## Containment

On anomalies, stop new submissions, pause B using its guardian and preserve receipts, nonces, messages and logs. Pausing A alone does not pause B. Pausing B suspends reimbursement as well. Monitor attestation expiry and plan re-attestation. Resolve the cause, confirm access and reconcile already paid intents before resumption. Do not roll the UI back to an address unable to receive an outstanding burn. There is no upgrade proxy, debt erasure or guaranteed rollback.
