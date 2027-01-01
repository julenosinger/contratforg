# T4.8 · Continuity without route reactivation

Normal mint and historical recognition share R._validate. Both require the archived revision, original domain, destination chain, payload and active absence of isolation. A normal mint also needs the designated Vault caller, live expiry, previously pinned manager and issuer processing. A consumed proof allows a legacy zero caller and historical expiry only to recognize an already completed receipt. No one can use this mode to execute a new issuer message.

|Change|Guard and decision|
|---|---|
|Lane replaced or closed|Pin archived identity plus live version and state in the review. Do not grant new exposure. A new restriction invalidates review or blocks eligibility.|
|Manager changed|For CCTPx, commit original manager pin plus current resolution of token, manager and code. Recompute on consumption. Validate the same asset and precision. A new manager cannot substitute for a pending normal mint.|
|Service, messenger or transmitter changed|Current code hashes participate in the historical subject. Reconstruct original dependencies at the original block from the signed report and compare them to the deployment manifest. If nonce history is inaccessible or the issuer rejects the operation, stop. No general setter exists.|
|Token code or decimals drift|B balance checks remain mandatory. A token migration, absent code or a conflicting asset requires investigation. No automatic rescaling.|
|Proxy implementation, beacon or administrator changed|Runtime hash may be unchanged. Compare independent historical reads of slots, implementation code, manager resolution and token policy. Pin these external observations in the report. Freeze if unavailable. This cannot exclude invisible same-transaction proxy changes.|
|Review or membership changes mid-flow|Current permission epoch and quorum, report hash and expiry must all match. Refresh exact authorization. Reorgs after approval require incident controls and a new canonical snapshot.|

Replay keys live within E and B. Moving to a new ledger requires a coordinated freeze and replay inventory. This architecture does not grant a migration operator power to substitute contracts or mint. HistoricSourceReviewAndFundedEscrow covers the independent funded path. HistoricalManagerChange, StaleAndIsolatedReceipt, ReceiptAfterPermissionChangeAndExactOrderReadback, SameCodePrecisionDriftIsRejected and OrphanConsumedBeforeRegistration exercise local paths. Missing issuer history, ambiguous source evidence and malicious dependencies remain release blockers.

[Structured evidence](tests/treasury/t48-results.json) · [Release gates](TREASURY_T48_MAINNET_READINESS.md)
