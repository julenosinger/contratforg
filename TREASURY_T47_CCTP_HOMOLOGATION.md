# T4.7 · Circle V2 validation

**Financial qualification is blocked.** The [network table](TREASURY_T47_MULTICHAIN_MATRIX.md) includes 24 EVM sources and Arc per environment. The official directory is keyed by environment and domain. inspect-routes.mjs matched 50 chain and localDomain identities, USDC precision, TokenMessengerV2, MessageTransmitterV2, TokenMinterV2 code and localMinter. Latest-batch reads span blocks and do not prove unchanging implementations, attestation availability or lane capacity.

|Stage|Local evidence and release requirement|
|---|---|
|Origin through registration|Verify the canonical receipt and emitting address independently. Admin and sorted financial quorum sign the Vault-specific order. Check epoch, nonce, origin and revision. DigestReplayEpochAndDestination and AllConfiguredDomainsOutOfOrder use fixtures.|
|Reservation through payout|Lock verified gross, pay signed net and record pending debt. No new credit from receivables. CctpAndAccounting, FuzzConcurrent and Commitments cover local moves.|
|Binding and receive|Reserve the bytes32 nonce at bytes 12–43, bind once, match domain, padded messenger, recipient, caller, mint recipient, sender and hook. The Vault requires the 408-byte version-1 message with exact 32-byte intent hook. Expiry, executed and maximum fees, source token, burn and finality must match. Correcting a binding retires the previous nonce.|
|Settlement and revenue|Only the pinned transmitter may confirm consumption. Require exact balance delta and proof uniqueness. On partial credit hold escrow and await real top-up. Finalize once and release exposure. AllMessageFieldsAndExpiry, RestoreWithoutMintAndLateCircle, FastOnlyByOptIn and ExcessAndMaliciousDependencies use mocks.|

Standard requires 2000. An approved Fast lane may request 1000 and accept executed 1000 or 2000. For expiration request a fresh attestation through the official service. Recheck full fields and unused nonce. Never retry the beneficiary payment. Gateway and Forwarding are not settlement proofs.

**Historical read.** circle_history.py used Arc transaction `0x3aa6048ac448a369af7ce12c7f2548c185f14eeeea7c24c80dfce6b0063eed56`. The 376-byte message and 130-byte attestation passed a read-only transmitter call at 38647566. The nonce changed from unused to used at 38647567. There was no Vault hook. It cannot qualify the new flow.

A future controlled trial needs explicit approval, approved identities and a funded test lane. Save finalized origin logs, signed order and issuer attestation. Check hook, caller, mint delta, nonce, obligation, receipts, fee, scope release, reorg and crash recovery independently for each selected route and finality. Do not initiate this during review.

Sources: [Circle networks](https://developers.circle.com/crosschain-transfers/supported-blockchains), [contracts](https://developers.circle.com/cctp/references/contract-addresses), [message layout](https://developers.circle.com/cctp/references/technical-guide).

FuzzAuthenticatedEnvelopeMutation adds 512 iterations per compiler. Positive qualification needs separate authorization for the test pair, asset, maximum gross and fee, sender, beneficiary, Vault, version, timing and stop conditions. Stop before burn if caller, token or hook is unrepresentable. Retain issuer response, source and destination log coordinates, finality and before/after ledgers. Do not repeat an uncertain transfer.

[Evidence and tool versions](tests/treasury/t47-results.json) · [Release gates](TREASURY_T47_MAINNET_READINESS.md)
