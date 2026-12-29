# Circle qualification record

**Pending for every lane.** The [Circle transfer table](https://developers.circle.com/crosschain-transfers/supported-blockchains), [wire reference](https://developers.circle.com/cctp/references/technical-guide), [expanded-asset hook](https://developers.circle.com/cctp/expanded-assets/howtos/build-hook-receiver) and [Arc directory](https://docs.arc.io/arc/references/contract-addresses) inform the checks. Discovery does not demonstrate receipt.

| Evidence | Observed | Exclusion |
|---|---|---|
| Public historical USDC | [Replay script](tests/treasury/circle_history.py) verifies Arc transaction `0x3aa6048ac448a369af7ce12c7f2548c185f14eeeea7c24c80dfce6b0063eed56` at 38647567, receipt and block, and eth_call at 38647566. Transmitter returned true. | 376-byte message, 130-byte attestation. Missing the required 32-byte intent hook and T4.1 Vault bindings. |
| Arc forks | Local constructor executions with real chain state, including expanded presets | No burn, public signature or live Vault mint |
| Local models | Successful Standard and opt-in Fast paths, callback validation, fee differences, interrupted finalization, duplicate, expired, manipulated and late messages | Synthetic financial dependencies. The EURC callback uses a synthetic body and mock service. |
| Public CCTPx | Directory, token and manager reads | No verified attestation for this recipient and payload. No financial qualification. |

USDC uses a 408-byte message. Check header wire version 1, source and destination 26, reserved nonce at byte 12, sender/recipient/caller at 44/76/108, requested and executed finality at 140/144. Require 2000 or expressly enabled 1000, allowing a stronger result. Check burn body version at 148, source token, mint recipient, amount, sender, maximum fee, executed fee, expiry and exact ID at 376. The transmitter must consume a previously free nonce and deliver the exact net amount. Burn excess is bounded by the signed maximum fee, itself limited to 10% of gross. This bound is not a quote.

CCTPx uses the registered service and token ID, exact signed body hash and Standard-only callback commitment. The destination caller may be zero or B in this branch. Require the exact authenticated service callback with domain, sender bytes, token ID, destination asset, amount, finality and encoded ID, consumed once during receiveMessage. Validate the live source service encoding, permissionless delivery behavior and zero-caller risks before activation. A changed hook format or manager requires isolation. No inference from Gateway, Forwarding Service or USYC.

## Procedure requiring separate authorization

1. Obtain explicit authorization for named test networks, participants, asset, maximum spend, gas, recipient, rollback and observers. Use freshly verified deployments and a restricted issuer policy. Preserve the existing Elligentt Vault.
2. Select one lane, start with minimal Standard USDC and a unique ID. Query live fees, limits, supported source contracts, proxy implementations, allowance, domain, precision and finality. Set B as caller and recipient with the exact ID hook. Independently archive raw event, transaction, log index, block hash and confirmation evidence.
3. Retrieve the issued message and attestation from the correct Iris environment. Resolve the actual nonce before signing. If nonce issuance requires waiting for attestation, do not promise earlier payment. Two independent verifiers must match economic terms, event and message. Admin and quorum sign EIP-712 with the live policy epoch. Submit through E, lock, pay the verified beneficiary once and bind the nonce.
4. Execute B.receiveCctp through Settlement. Record hashes, finality, used nonce, exact balance delta, progress, escrow, final exposure and fee revenue. Re-attest expired messages and repeat all checks. A changed nonce needs delayed correction. Verify late and replay handling on an isolated fork.
5. Repeat separately for eligible Fast, then for every CCTPx asset, service and environment. Require payload decoding and a real hook trace. Stop at the first mismatch. Isolate starts, reconcile funded exposure and quarantine surplus. No public step was executed here.
