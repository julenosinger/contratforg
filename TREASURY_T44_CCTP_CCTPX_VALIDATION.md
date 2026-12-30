# Circle validation boundaries

The two supported Circle destination profiles remain Arc 5042 and 5042002, domain 26. The [network matrix](TREASURY_T44_MULTICHAIN_MATRIX.md) and machine evidence distinguish source capability from destination deployment. 24 source selections remain in the private profile. No automatic Fast or CCTPx activation.

|Layer|What the check proves|What remains|
|---|---|---|
|Directory and RPC|50 chain IDs, bytecode presence, USDC decimals, local domain, selected service token and manager lookups|Issuer identity, implementation changes under proxies, updated fee quotes, limits and real availability|
|USDC message|Header version 1, matching domains, nonce at bytes 12–43, sender, recipient, Vault caller, requested and executed finality|Source log, identity and beneficiary still require independent signers|
|Burn|Body version 1 at 148, token 152, Vault 184, amount 216, sender 248, max fee 280, executed fee 312, expiry 344, exact ID 376–407|A missing or different hook cannot be repaired locally|
|Service asset|Versioned pair, on-chain token resolution, manager code presence, precision, committed payload hash and exact single-use callback|The callback test uses a mock service. Code presence cannot prove issuer policy or manager integrity|
|Receipt|Destination transmitter call, usedNonces zero then one, unchanged dependency hashes, exact custody delta, mandatory callback completion when applicable|No live Vault-specific positive attestation, actual callback or reattestation|

Standard requires executed 2000. A permitted Fast request at 1000 accepts execution at 1000 or 2000. Reattest an expired message through the issuer and recheck the bound nonce, all fields and current status. Do not change beneficiary or hook. A lane may reject new obligations but still accept historical receipts. Isolation prevails even after retirement. Governance can explicitly lift receipt isolation without opening starts.

[Historical transaction](https://arcscan.app/tx/0x3aa6048ac448a369af7ce12c7f2548c185f14eeeea7c24c80dfce6b0063eed56) was read by `circle_history.py` with historical eth_call and nonce checks. Its hook is incompatible. `testPublicBaseMessageRejected` is a negative test. Mocked positive tests include `testCctpAndAccounting`, `testCCTPxCallbackMock` and `testCancelledCCTPxAfterIsolationAndClosure`.

For future qualification, first obtain separate authorization for a restricted test deployment, verified recipient, operator budget, real source burn and applicable fees. Record finalized source log, original intent hook and message, Iris status, attestation, nonce, finality, verified token and manager history. Record signature quorum, exact beneficiary payment, mint delta, fee receipt, settlement, released scopes, duplicate rejection and any recovery. Repeat separately per environment, route, asset and finality mode. Stop on any mismatch.

Official references reviewed 2026-12-30 include [Circle domains](https://developers.circle.com/crosschain-transfers/supported-blockchains), [contracts](https://developers.circle.com/cctp/references/contract-addresses), [message layout](https://developers.circle.com/cctp/references/technical-guide), [service contracts](https://developers.circle.com/cctp/expanded-assets/references/contract-addresses), [service API](https://developers.circle.com/cctp/expanded-assets/references/contract-reference) and [Arc](https://docs.arc.io/arc/references/contract-addresses).
