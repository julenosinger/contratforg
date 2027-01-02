# T4.9 · Circle V2 validation

**Financial qualification is blocked.** The [network table](TREASURY_T49_MULTICHAIN_MATRIX.md) includes 24 EVM sources and Arc per environment. The official directory is keyed by environment and domain. inspect-routes.mjs matched 50 chain and localDomain identities, USDC precision, TokenMessengerV2, MessageTransmitterV2, TokenMinterV2 code and localMinter. Latest-batch reads span blocks and do not prove unchanging implementations, attestation availability or lane capacity.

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

FuzzAuthenticatedEnvelopeMutation adds 2,048 iterations per compiler. Positive qualification needs separate authorization for the test pair, asset, maximum gross and fee, sender, beneficiary, Vault, version, timing and stop conditions. Stop before burn if caller, token or hook is unrepresentable. Retain issuer response, source and destination log coordinates, finality and before/after ledgers. Do not repeat an uncertain transfer.

## Separate authorization required for a future qualification

Use Sepolia 11155111, domain 0, to Arc Testnet 5042002, domain 26, with test USDC only. Pin the chain-specific TokenMessengerV2, MessageTransmitterV2, minter and token in official and circle for each row of t49-results.json. Require a new expressly approved bound test Vault and an independent verifier team. No account, deployment or funds are provisioned here.

Start with Standard only. The [sandbox fee endpoint](https://iris-api-sandbox.circle.com/v2/burn/USDC/fees/0/26) returned 0 for 2000 and 0.25 for 1000 in this read. This is a fee schedule, not a fee quote or gas estimate. The smallest positive accounting unit is 0.000001 test USDC. The issuer minimum and executable net must be checked again. Proposed pilot ceiling is 1 test USDC only if approved, the accepted minimum fits, the net is positive and current fees are within policy. Otherwise abort. Cost per chain is estimated gas times current gas price plus data costs. Use the final calldata for allowance, burn, order, reservation, payment, receive and settlement simulations. No reliable end-to-end price exists without the approved accounts, hook and live issuer response. Budget both chains and recovery separately before signing.

Record source receipts and finality, exact message, attestation and nonce, destination caller and hook, independent authorization, actual token transfer, balance deltas and accounting before and after. Accept only one delivery with correct beneficiary, debt, escrow, released exposure and earned fee. On ambiguity freeze intake, preserve the proof, check issuer consumption and obtain reattestation only for an unspent eligible message. For a spent message investigate V6 instead. Revoke temporary permissions and reconcile all claims before closing. Fast requires separate explicit approval and a fresh fee and finality assessment. This trial has not run.

## Accounting boundary

The read-only historical sample does not contain the Vault hook. It cannot qualify a financial path. Reimbursement and historical recognition share the receipt ledger with institutional credits. A consumed nonce without a provable order, compatible envelope and individually attributed final receipt is blocked. Neither a burn nor successful RPC replay grants an operational approval. Explicit public test authorization is still required.

[Structured evidence](tests/treasury/t49-results.json) · [Release gates](TREASURY_T49_MAINNET_READINESS.md)
