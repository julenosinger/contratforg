# Invariants and adversarial checks

For each asset let C be measured custody and A be recognized capital. Let L, T, R, E and S be locked principal, retained fees, available revenue, escrow and quarantined surplus respectively. F is the selected operational floor.

- C below A causes free liquidity to read zero and blocks ordinary outflows. Positive unrecognized C minus A does not create capital. With sufficient coverage, free liquidity is A minus L, T, R, E, S and F. A payment already debited from custody must never be subtracted again as pending debt.
- Normal gross equals net plus fee. Lock and pay require the original operator generation, asset, gross, beneficiary and valid deadline. Repeated source logs, nonces and intent IDs cannot start another order. Paid debt releases once after verified funding. Paying a late receipt does not earn a second fee.
- For failed funded orders, receipts to date are at most gross. A claim reduces escrow and refundable together. Previous claims never reset the amount received. For failed Circle orders, the authenticated net receipt is escrowed once. There is no operating credit from registration.
- Risk changes never write spend buckets. Changes to governance, permission or policy epoch do not erase settled facts. A broad resume does not clear an independent incident.

Evidence includes `invariantGovernedCapital` and `invariantSolvency` (128 runs × 64 calls each per compiler), concurrent orders, four 512-run fuzz tests, fee collection and cancellation tests. These handlers explore bounded local states, not a formal proof. Dishonest tokens, issuer interventions, cross-Vault replay by a compromised external ledger and correlated verifier failures remain material.
