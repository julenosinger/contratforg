# T4.9 · Financial recovery

Earlier templates looked up the current source revision. Replacing it or suspending ingress could prevent a valid unregistered funded transfer from reaching escrow. Scoped source creation now records a reverse commitment lookup. A historical recovery must match the recorded chain, asset, app, token and emitter under that key. A previously unscoped emitter can be considered for recovery after scoping, subject to review. New payment authorizations still require the active policy and capacity.

1. Establish the original finalized event, payer and actual beneficial owner independently. Check prior intent, consumption, signatures, delivery journal, balance and issuer restrictions. Do not assign an unidentified deposit to an operator.
2. For a missing order use recoverOrder with zero operator and fee, net equal to gross, fresh epoch and deadline. Preserve the economic event. For a retired source commitment or a different beneficiary, schedule and execute E.review for the exact post-review digest with a nonzero report. Compute the epoch after the policy change. Other intervening epoch changes require fresh approval. Obtain Admin plus verifier quorum. The review is consumed atomically. This instruction can create only a Failed claim record.
3. For an existing cancelled or expired order preserve its original binding. Confirm actual inbound funds through receiveCctp or the authorized funded path. No settlement is inferred from a retry, HTTP success, proof hash or donation. Relay claimCancelled in permitted installments to the recorded creditor. Both withdrawal and recovery must be open.
4. For an already paid order use the original reimbursement. A partial arrival leaves the remaining debt. The explicit restore path requires approval, provenance and actual funding. A late duplicate mint cannot earn another fee. Quarantine excess. For interrupted settlement finalize only after coverage is complete.
5. On RPC loss, fail closed on new work. Reconstruct canonical logs and on-chain usage before retry. An isolated lane blocks minting until reviewed. Suspension and retirement alone do not rewrite revision history. Never substitute an unapproved transmitter.

Reproduction in T42.t.sol covers HistoricSourceReviewAndFundedEscrow, ThirdPartyOrphanNeedsIndependentReview, RecoveryOnlyAfterRetirement, RecoveryIsolationAndCorrection, IncidentCancelsPendingSuccessor and ResidualBudgetsNeverReopen. T1.t.sol covers expired, partial and late Circle outcomes. Both solc suites passed.

## Recovery V5

T4.6 could reject historical funded events once a Circle lane occupied the same domain and asset. A monotone sequence records scoped source birth and first expanded lane registration, including multiple changes in one block. A later commitment cannot claim precedence. Legacy unscoped evidence must match a constructor emitter and still needs individual review. This applies to version-zero funded escrow only. USDC in Circle profiles retains its original restrictions. Existing Circle receipts keep their original revision, nonce and isolation policy.

FuzzHistoricalLaneConflict exercises the collision and replay boundary. A prior source policy establishes eligibility for review only. Actual source time, beneficiary and finality still require independent authentication. If evidence is absent, freeze and investigate. No unbacked cancellation debt becomes revenue. Recovery cannot override an issuer freeze, missing funding or a rejecting beneficiary.

## Funded settlement

The Vault can operate without a Circle destination. Use a scoped policy for each source chain, local asset and application. Governance reviews the service, emitter, remote token, cap and evidence hash. Configuration checks the expected previous version. The commitment covers the local chain, policy contract, scope, revision and calldata. Suspension advances the revision. The emitter list alone is a weaker legacy trust model.

Independent observers must validate finality, canonical transaction, event index, origin, beneficiary and amount. The accepted order needs the current Admin and verifier quorum. A version-zero funded order has no Circle nonce, finality, burn or Circle fee. It cannot enter a reserved Circle channel. A payment creates debt. settleLiquidity pulls tokens from an authorized settlement role, or use settleNative on a native build. No arbitrary balance observation clears debt. Recovery-only orders require the [escrow procedure](TREASURY_T49_FINANCIAL_RECOVERY.md).

Local cases include SourceGovernance, HistoricSourceReviewAndFundedEscrow, NativeFundedRecovery, FuzzFundedOrphan and PairGovernanceOutsideArc. The 21-chain matrix exercises creation, not individual service integrations. Off-chain source adapters, production verifiers, reliable settlement counterparties and finality policies remain unqualified. Native non-EVM event normalization is planning support only.

## V6 · Historical receipt recognition

|Observed condition|Allowed resolution|
|---|---|
|Unspent Circle nonce and live dependencies|Normal bindMessage and receiveCctp, or approved correction of a wrong unused binding. Never issue a second burn to repair an uncertain result.|
|Consumed by this Vault|Reconstruct the first receipt. Local nonce use excludes V6, even with an extra donation.|
|Consumed externally or missing record|Freeze attribution. Prove the exact mint and unallocated credit. For a missing order, register a zero-operator recovery claim first. A spent nonce forces a separate historical review for this order.|
|Missing proof, unidentified balance or ambiguous economic leg|No recovery. Hold in investigation. Ordinary Vault reconciliation now also rejects missing, stale or used authorizations on-chain.|
|Expired or cancelled claim|Credit only the authenticated beneficiary escrow up to remaining gross. No new fulfillment. Any excess goes to surplus.|
|Paid, partially funded or already settled|Apply only the outstanding amount. Settlement requires full coverage and domain 6. A later authenticated receipt after alternative funding can only increase surplus beyond the remaining gross.|
|Suspended or retired revision|Check original revision and current isolation. Do not reauthorize the lane. Isolation prevents historical credit too.|
|Nonce, log, report, epoch, beneficiary or dependency mismatch|Reject. Refresh evidence and review, keeping old obligations. No issuer override.|

1. Authenticate both finalized receipts on independent providers. Reconstruct the source event, issuer and charged fee. Match destination MessageReceived, attestation, transfer log, amount, precision, hook, payer and rightful beneficiary. Prove no intervening withdrawal, recognition, other claim or external posting consumed the same capital. Reconcile the whole per-asset ledger across the interval. This attribution remains an explicit trust assumption.
2. Fetch R.historical from the E caller context to obtain the expected amount and current pin. Use coordinator48.recoverySubject with the frozen signed order. Its prefix is five ABI words for destination transaction, log index, finalized block hash, audit report root and expiration. It checks local consistency of a supplied token log. It cannot authenticate an RPC, attestation or log.
3. E.review must commit that exact subject and nonzero report through delayed governance. Plan for the post-review permission epoch. Re-fetch pins and epoch, then collect Admin and verifier quorum signatures in the current registry format. Pass prefix followed by those signatures to E.recoverMint as Settlement. Receipt key is keccak256 of ABI encoding of destination chain and the first 64 prefix bytes as dynamic bytes. Save HistoricalMint, key, report, nonce, state and balances.
4. B.bookMint is nonreentrant and requires reimbursement and recovery open, a terminal payment or cancellation record and balance covering prior capital plus the entire credit. Both nonce and proof are consumed atomically. No second issuer call. Failed transfers create beneficiary escrow. Settlement can remain paused. Withdrawals, fee withdrawal and beneficiary claims keep their own checks.

The transmitter proves consumption only. Neither its bit nor an isolated surplus proves a recipient, log or value. A compromised review quorum plus Admin and verifiers could misattribute unrelated deposits. Fail closed without authenticated attribution. Legacy credits lacking the required signed fields or matching hook remain unresolved. Tests are synthetic. See [historical pins](TREASURY_T49_DEPENDENCY_SECURITY.md).

## Competing claims

Neither restoration nor a normal free-capital decision overrides a spent destination key. CommonRecognitionCannotFrontRunHistoricalCredit tests recovery first. ConflictingReceiptCannotClearDebt tests ordinary recognition first, followed by a new donation. The second attempt leaves debt intact and earns nothing. CreditQuarantineDuringRecoveryStop exercises selective pause. The independent review still has to prevent incorrect first attribution. Compare [the review protocol](TREASURY_T49_QUARANTINE_ACCOUNTING.md).

[Structured evidence](tests/treasury/t49-results.json) · [Release gates](TREASURY_T49_MAINNET_READINESS.md)
