# T3 Circle CCTP V2 evidence and open gates

The [registry](contractforge-deploy/treasury-t1/routes.js) contains independent rows for each environment. The source TokenMessenger for each listed mainnet row and the Arc destination is 0x28b5a0e9C621a5BadaA536219b3a228C8168cf5d. For each listed test row and Arc Testnet it is 0x8FE6B999Dc680CcFDD5Bf7EB0974218be2542DAA. Matches reflect the current directory. No fallback for unknown domains. Only selected rows exist on chain. Disable affects new authorizations. Re-enabling an installed row requires governance delay. No ad hoc messenger or token replacement.

| Domain | Mainnet source | Chain | USDC burn token | Test source | Chain | Test USDC |
| --- | --- | --- | --- | --- | --- | --- |
| 0 | Ethereum | 1 | 0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48 | Ethereum Sepolia | 11155111 | 0x1c7D4B196Cb0C7B01d743Fbc6116a902379C7238 |
| 1 | Avalanche | 43114 | 0xB97EF9Ef8734C71904D8002F8b6Bc66Dd9c48a6E | Fuji | 43113 | 0x5425890298aed601595a70AB815c96711a31Bc65 |
| 2 | Optimism | 10 | 0x0b2C639c533813f4Aa9D7837CAf62653d097Ff85 | OP Sepolia | 11155420 | 0x5fd84259d66Cd46123540766Be93DFE6D43130D7 |
| 3 | Arbitrum | 42161 | 0xaf88d065e77c8cC2239327C5EDb3A432268e5831 | Arbitrum Sepolia | 421614 | 0x75faf114eafb1BDbe2F0316DF893fd58CE46AA4d |
| 6 | Base | 8453 | 0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913 | Base Sepolia | 84532 | 0x036CbD53842c5426634e7929541eC2318f3dCF7e |
| 7 | Polygon PoS | 137 | 0x3c499c542cEF5E3811e1192ce70d8cC03d5c3359 | Polygon Amoy | 80002 | 0x41E94Eb019C0762f9Bfcf9Fb1E58725BfB0e7582 |

Both destinations use domain 26 and ERC-20 USDC 0x3600000000000000000000000000000000000000. MessageTransmitterV2 is 0x81D40F21F12A8F0E3252Bccb954D722d4c464B64 on 5042 and 0xE737e5cEBEEBa77EFE34D4aa090756590b1CE275 on 5042002. EURC, cirBTC and other assets use separately funded recovery. No Circle support is inferred for them.

## Acceptance rules

The Order binds source chain, domain, burn token, message sender, burn amount and maximum fee. Admin and verifier quorum sign the source terms and reserved nonce. Admin binds that nonce to a Fulfilled or already Settled ID. The Vault is the exclusive destination caller and mint recipient. Use a hook-capable burn and a raw 32-byte ID. Reimbursement requires standard finality even when the Treasury advances a payment early. The following are byte offsets in the complete 408-byte message, with big-endian numbers and fully padded address words.

| Start | Validation |
| --- | --- |
| 0, 4, 8 | Header version 1, signed source domain, destination 26 |
| 12 | Nonzero, assigned, locally unused nonce. Authorized transmitter reports unused before and used after |
| 44, 76, 108 | Source TokenMessenger, destination TokenMessenger, Vault |
| 140, 144 | Requested and executed finality both exactly 2000 |
| 148, 152, 184 | Body version 1, route token and Vault |
| 216, 248 | Signed burn amount and source message sender |
| 280, 312 | Signed maximum fee and actual executed fee within the cap |
| 344, 376 | Zero or future expiration block, exact intent ID with no trailing data |

Burn must cover gross, overfunding cannot exceed the signed maximum fee, and that maximum is capped at 10% of gross. The limit is a Treasury guard, not a quote from Circle. The actual token increase must equal burn less executed fee. A mismatch against gross follows [reconciliation](TREASURY_T3_RECOVERY_ENGINE.md). The authorized transmitter verifies the attestation. Message hash, nonce assignment and order are independently checked. The financial origin transaction hash and log index do not exist as authenticated fields of the Circle body. Their association with this nonce depends on the signing quorum and any delayed correction by governance.

## Evidence and limits

Reviewed [Circle addresses](https://developers.circle.com/cctp/references/contract-addresses), [supported networks](https://developers.circle.com/crosschain-transfers/supported-blockchains), [USDC addresses](https://developers.circle.com/stablecoins/usdc-contract-addresses), [message layout](https://developers.circle.com/cctp/references/technical-guide) and [Circle implementation](https://github.com/circlefin/evm-cctp-contracts) including MessageV2, BurnMessageV2, TokenMessengerV2 and MessageTransmitterV2. Arc RPC checks found destination code on both networks. The test suite compiled both environments, checked route subsets and exercised all six mainnet rows with local mocks. This does not establish live route availability or source-side implementation integrity.

### Positive transmitter check, pending Vault acceptance

[Public transaction](https://explorer.arc.io/tx/0x3aa6048ac448a369af7ce12c7f2548c185f14eeeea7c24c80dfce6b0063eed56) succeeded at 38647567. The [read-only script](tests/treasury/circle_history.py) fetched its receipt and original calldata including the 130-byte attestation. Historical eth_call at 38647566 returned true from the Mainnet transmitter. This consumed no public nonce. A separate local Anvil replay failed on the Arc-specific USDC system call to 0x1800000000000000000000000000000000000001. Generic Anvil cannot be used as evidence of a successful Arc-native mint.

The 376-byte Base message has finality 1000, no restricted caller and no intent hook. The rejection test deliberately refuses it. It cannot demonstrate the positive 408-byte path, even with a valid attestation. No matching public message addressed to this undeployed B exists in the evidence. All successful Vault mints used local doubles. Real route-by-route qualification requires separate authorization and compatible source events.

On expiry, obtain a refreshed attestation for the exact pending operation. Recheck nonce, caller, hook, finality and all fees. An unrecognized, consumed or retired nonce is an incident. Do not substitute an unrelated mint, change the ID or mark the debt closed. A route stop preserves the immutable source data for existing messages. Freeze reimbursements separately if dependencies change. Code hashes do not identify upgrades behind unchanged proxies.
