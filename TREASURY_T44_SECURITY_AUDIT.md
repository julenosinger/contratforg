# Implementer security review

This is an internal review, not independent assurance.

|Priority|Boundary|Change or evidence|Remaining risk and release action|
|---|---|---|---|
|High|Unregistered transfer|Signed recovery-only Order, replay sets, real credit and escrow. Negative quorum, beneficiary and repeated receipt tests|Independent parties must authenticate the true beneficiary and log. Stop on ambiguous history.|
|High|Wrong nonce on cancelled order|Delayed correction permitted after cancellation. Old nonce stays assigned. Isolation tested|Conflicting or externally consumed nonce needs issuer investigation. Malicious binding can delay recovery.|
|High|Closed asset|Only residual budgets may change. No restart or reserve reset|No claim redirection for blocked recipients. A pause or hostile owner can delay service.|
|High|Governance continuity|Non-Arc roster pairing, role checks, scheduled policy and epoch invalidation|Pairing must actually occur. Same-code and marker checks cannot prove key independence. Validate runtime, operator ownership and timelock.|
|High|External execution|Fixed control selectors, checks before and after calls, explicit code checks and allowance reset|Runtime hashes do not cover proxy storage, issuer privileges, dishonest balance getters or delegate paths hidden by custom bytecode. Restrict issuers and monitor implementations.|
|High|Legacy relayer|Read-only reference extracts real nonce and fee identity|Existing backend cannot be used unchanged. Cross-domain double billing depends on durable coordination.|
|High|Robinhood legacy ID|Builder warning and Treasury publish guard for 46623|Official documentation indicates 4663. Do not sign or repurpose an existing export. Resolve separately in the global network catalog.|
|Medium|Draft tampering|Exact generator replay for old code. Recomputed source, checksum, internal confirmation and fresh address review|Hashes prove consistency only. A malicious party can generate a valid file containing its own wallets. Independently reconcile all roles.|
|Medium|Availability|Bounded rolling windows and checked amounts. Dual-solc matrix and stress tests|Tight bytecode and variable gas limits, plus denial of service under upstream outages. Review every target separately.|

The new recovery branch has no operator, cannot lock or pay and cannot inherit authority from an expired signature. Role changes can invalidate unpaid work while paid debt and immutable beneficiary remain recorded. A new source policy must not discard reservations on release. Selective incidents, fee caps, withdrawal gates and reconciliation checks remain in force. Failures in external dependencies favor stopping. Read-only state snapshots during callbacks still require care.

See [Slither findings](TREASURY_T44_SLITHER_REVIEW.md) and the machine results for tests, detector IDs and scope. No assurance is implied for untested configurations.
