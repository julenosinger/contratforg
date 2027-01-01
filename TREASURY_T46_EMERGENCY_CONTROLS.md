# T4.6 · Incident response

|Index|Domain|Stop effect|
|---:|---|---|
|0|New intents|Block fresh exposure|
|1|Reservations|No new locks|
|2|Fulfillments|No new payout|
|3|Deposits|Stop capital ingress and service collections|
|4|Withdrawals|Stop outflow including escrow claims|
|5|Rebalancing|No keeper transfer|
|6|Settlement|Keep fully backed debt pending finalization|
|7|Reimbursement|Block incoming settlement submissions|
|8|Recovery|Stop exceptional recovery and creditor claims|

The broad mask is 63. Owner resume removes only that layer. A Guardian can add individual restrictions but cannot remove one or redirect a payment. A fresh incident now advances permission and policy versions and clears pending ownership even inside an existing broad freeze. Repetition of the same active bit does not repeatedly advance epochs. Signed orders already recorded keep their accounting. Review old proposals and receipts before governance executes any relaxation.

Use domain 7 plus lane isolation for compromised mint infrastructure. Keep 6 stopped if the ledger is suspect. Stop 8 and 4 if refund provenance is in doubt. After independent reconciliation, leadership should revoke compromised roles first, authorize incident closure, resume only the required bits, verify the live mask and settle in bounded batches. StopDomainsHoldAndRelease, BroadPauseWinsOverIndividualResume, SelectiveStopInsideGeneralFreezeInvalidatesSchedule, IncidentPersistsAndGuardianRevocationCannotBeVetoed and IncidentCancelsPendingSuccessor exercise these transitions locally. Guardians still pose liveness risk.

[Evidence and tool versions](tests/treasury/t46-results.json) · [Release gates](TREASURY_T46_MAINNET_READINESS.md)
