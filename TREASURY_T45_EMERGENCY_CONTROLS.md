# Incident playbook

|Domain bits|Effect|
|---|---|
|0, 1, 2|Block new orders, locks and payments independently. Normal fulfillment disablement stops new orders. Stop bit 2 is required to interrupt previously admitted payments.|
|3, 4, 5|Stop deposits, withdrawals and rebalancing. User cancellation claims also require withdrawals open.|
|6, 7|Settlement finalization and reimbursement intake can be stopped separately. A funded unsettled amount stays in escrow.|
|8|Block recovery, binding changes and cancellation claims. An issuer compromise also warrants reimbursement stop and lane isolation.|

A guardian may restrict. Only governance resumes. The effective mask is the union of the individual incident mask and bits 0–5 while broadPause is set. Clearing one incident cannot lift the broad freeze. Unpause preserves independent incidents. A newly effective restriction advances permission and policy epochs and clears pending ownership. This invalidates stale policy schedules. A's pause invalidates old proposals by epoch. Role revocations and named recovery controls remain possible during a Treasury stop. Scope reductions do not cancel already paid obligations.

For a coordinated incident independently trigger A.pause and B.pause, confirm receipts and effective masks, disable verifier admission and isolate affected lanes. The two guardians are separate. This is not atomic across contracts. Monitor transactions in flight and evaluate all pending proposals, including approvals affecting E and R. Revoke operators, rotate compromised verifiers, reconcile balances, verify dependency provenance and resume only verified domains through governance. If a quorum is unavailable the procedure stops. No wallet has an emergency payment authority.

`testBroadPauseWinsOverIndividualResume`, `testStalePolicyOnIncident`, `testIncidentCancelsPendingSuccessor` and the stop-domain tests cover the changes. Full external incident coordination remains operational work.
