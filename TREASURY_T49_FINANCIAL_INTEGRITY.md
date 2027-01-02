# T4.9 · Receipt assignment and accounting

In T4.8 a delayed owner call could increase the capital ledger against an unidentified delta without reserving its destination receipt. A later historical recognition could fail for lack of physical cover or be covered by an unrelated transfer. T4.9 removes this balance-only path. Every advanced Vault uses this gate, even without Circle.

|Quantity per asset|Source and meaning|
|---|---|
|Physical custody H|getVaultBalance, from verified balance interface. Includes unidentified funds.|
|Accounted balance C|accounted. Only tracked flows add to this gross stock.|
|Free capital|getAvailableLiquidity. Uses C, commitments and policy floor. A shortfall fails closed.|
|Reserved|locked for an authorized payment before fulfillment.|
|Committed|Locks, realized but unwithdrawn revenue, escrow and quarantined surplus constrain free capital.|
|Receivables|Pending settlement tracks already paid obligations outside the available stock. Never subtract paid principal twice.|
|Revenue|Earned and retained are different. Only received or settled income can be withdrawn.|
|Unidentified|quarantine(asset) = max(H − C, 0). A zero here cannot distinguish exact cover from a deficit. Compare H and C explicitly.|
|Under investigation|Unassigned stock plus separately disputed ledger entries. Inspect CreditPermit, Attributed, HistoricalMint, Credit and incident reports.|
|Recoverable excess|surplus is already part of C. Delayed release decreases surplus without adding physical custody or recognizing revenue.|

## Acceptance rules

* Ordinary pull, paired funding, service collection and funded recovery use actual transaction deltas. The new permit never substitutes for those checks. Native value uses exact msg.value. On Arc, only the ERC-20 view enters Vault accounting and 10^12 native units fund one ERC-20 base unit.
* Institutional direct credit needs independent review and the Vault delay. B calls E.takeCredit, spends the same receipt key as bookMint and rechecks cover. No token transfer occurs. Any revert restores the permit, proposal state and usage flag.
* Historical reimbursement needs the original authenticated order and issuer proof. It reduces the outstanding requirement only through its own classification path. Cancellation produces beneficiary escrow. Late excess is held.
* A remains a separate multisig ledger. Recognize requires unallocated cover and a fresh reference. Use the exact receiptIdentity as the reference. A does not run a historic mint engine or verify the external log itself. Batch admission still requires contemporaneous received capital.

The check is a single classification per canonical key on this Vault. It cannot identify a transfer unobserved by the chain, authenticate an operator's RPC or prove that two inconsistent attestations refer to the same real-world event. A dishonest review coalition or an incomplete importer remains a high-impact risk. Fail closed on uncertain attribution.

[Structured evidence](tests/treasury/t49-results.json) · [Release gates](TREASURY_T49_MAINNET_READINESS.md)
