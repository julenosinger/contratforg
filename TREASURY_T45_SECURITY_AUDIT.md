# Internal security review

This is an implementation review, not independent assurance. The test records and Slither findings are in `tests/treasury/t45-results.json`.

|Condition|Control and observed regression|Remaining risk|
|---|---|---|
|Issuer nonce spent outside the local mapping|Check global status before admission, bind, correction and verification. Both consumed replacement and consumed prior nonce rejected.|Transmitter outage or incorrect response stops processing. A real prior mint requires forensic reconciliation.|
|Third-party orphan beneficiary|The order digest requires a separate scheduled owner review in addition to financial signatures. Tested native approval and unauthorized Circle attempt.|Colluding reviewers, false provenance and forged payer statements off chain remain material.|
|Broad pause cleared by a domain resume|Domain incidents compose with the broad mask. A new stop invalidates policy schedules and pending ownership.|Same-mask repetition is not a new stop. Recheck outstanding proposals at every incident.|
|Migration to new runtime|Governor review of exact code, epoch, vault and parties plus paused exposure, authority delay and two-step handover.|Code inspection and operational independence are external requirements. A dishonest governance quorum can approve bad logic.|
|Cross-service billing|Scoped rate overrides, immutable fee cap, reservation root and unique movement proofs in the reference writer.|A client bypassing that writer has no cross-contract exclusion.|
|Proxy upgrade|Direct code pins and off-chain slot and bytecode comparison at a block. Simulated upgrades rejected by admission.|An intra-block change, custom proxy or compromised RPC may evade a watcher.|
|Constructor failure|Bound artifact, byte limits, identity and wallet provider estimate, repeated before send.|Provider estimates and chain limits can change. No real signing was exercised.|

The added packed selector table uses exactly five bytes per record. The word load starts four bytes into the bytes object plus the record offset. Its low four bytes are the selector, shifted to the high end of bytes4. The next byte gives static ABI arity. There are 41 unique entries in the reference profile. The code scan rejects delegatecall and callcode opcodes outside recognized compiler metadata. It is a conservative filter, not a proof of target behavior. Verify actual runtime and storage externally.

The internal tests do not model issuer freezes, total loss of quorum, prolonged finality failures or malicious replacement governance end to end. Treat these as release blockers until incident and integration exercises are approved.
