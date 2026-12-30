# Circle evidence and qualification

Status pending on every route. [Structured results](tests/treasury/t43-results.json) include the per-environment catalog, RPC block observations and runtime code hashes. Hash order is USDC, TokenMessenger, MessageTransmitter followed for each extra by token, manager and service. These are independent RPC reads at latest, not an atomic global snapshot.

## Primary references consulted

- [Supported networks and domains](https://developers.circle.com/crosschain-transfers/supported-blockchains) and [2026 changes](https://developers.circle.com/release-notes/cctp-2026)
- [CCTP addresses](https://developers.circle.com/cctp/references/contract-addresses) and [message formats and reattestation](https://developers.circle.com/cctp/references/technical-guide)
- [Expanded asset services](https://developers.circle.com/cctp/expanded-assets/references/contract-addresses) and [service contract reference](https://developers.circle.com/cctp/expanded-assets/references/contract-reference)
- [Arc documentation](https://docs.arc.io/)

`inspect-routes.mjs` checked the 24 EVM sources and Arc in both environments. It reads chain ID, block, token precision, transmitter localDomain, contract code and configured service resolutions. Official address and Fast availability comparisons cover the catalog. Fast eligibility is a capability flag, not a guarantee of allowance, live liquidity, attestation or fee. The owner import selects Standard only. The seven available Mainnet CCTPx candidate pairs include WETH. The three-asset Vault must enroll WETH separately before use. No CCTPx pair starts active. Testnet has a separate eighth candidate. Gateway balances and Forwarding Service delivery are not proof paths.

## Receipt requirements

The V2 header is 148 bytes. Version 1, source and destination occupy three big-endian uint32 fields. Nonce occupies [12,44), followed by sender, recipient, destination caller and two finality fields. The USDC body starts at 148. The token starts at 152, mint recipient 184, amount 216, message sender 248, fee maximum 280, executed fee 312, expiry 344 and hook 376. The Vault requires 408 bytes with the exact ID. Confirm caller and mint recipient equal the Vault. Confirm version, domain 26, source token and messenger, destination messenger, burn amount and fee bounds. Standard uses 2000. Eligible Fast uses 1000 and may execute at 2000. Expired proof requires a fresh attestation and complete revalidation under the same nonce. No request was sent to reattest.

For CCTPx validate the exact signed body hash, service identity, receiver, token manager and expected callback hash. Only the local service may consume a pending callback once. Validate source domain, source address bytes, token ID, amount, destination address, executed finality 2000 and ABI-encoded intent. A zero caller is permitted by the service path. A direct transmitter call cannot establish a pending callback in the Vault. Confirm this behavior against the live service before enabling. The synthetic callback body in tests is an adapter double, not an official signed wire fixture.

## Evidence boundary

The [historical Arc transaction](https://explorer.arc.io/tx/0x3aa6048ac448a369af7ce12c7f2548c185f14eeeea7c24c80dfce6b0063eed56) contains a 376-byte message and 130-byte attestation. Read-only transmitter replay at 38647566 returned success. The same nonce changed from unused to used at 38647567. The order hook is absent. This demonstrates the nonce lookup and historical transmitter result only. Local tests use mock signatures, transmitters and services. Solana, Sui, Aptos, Starknet and Stellar remain planning only for this EVM generator. BNB USYC support does not qualify a USDC lane.

## Next separately authorized qualification

Pin the official contracts, implementation identities and block hashes again. Rehearse a capped Standard transfer and, separately, each eligible Fast and expanded-asset lane with a registered beneficiary, finalized source log, verifier attestations, exact caller and hook. Capture signed bytes and public receipts, independently reconcile net mint, fee, exposure and any excess. Repeat paused, expired, late, replay, cancellation and dispute paths. Do not consume a live attestation on behalf of a test. A public burn or mint and any transaction signature require separate approval.

## Network matrix

For each environment the table records the chain ID and block read. All rows support Standard in the catalog. Fast indicates source eligibility only. Each asset listed beyond USDC is an inactive candidate. All rows have read-only evidence and no positive live Vault settlement.

| Network | Domain | Mainnet chain / block | Testnet chain / block | Fast | Mainnet assets | Testnet assets |
| --- | ---: | --- | --- | --- | --- | --- |
| Ethereum Mainnet | 0 | 1 / 26739436 | 11155111 / 12439685 | Eligible | USDC, cirBTC, WETH, EURC | USDC, EURC, cirBTC, WETH |
| Avalanche Mainnet | 1 | 43114 / 104410874 | 43113 / 63538822 | No | USDC, EURC | USDC, EURC |
| Optimism Mainnet | 2 | 10 / 161495215 | 11155420 / 53393348 | Eligible | USDC | USDC, EURC |
| Arbitrum Mainnet | 3 | 42161 / 537891529 | 421614 / 342311688 | Eligible | USDC | USDC |
| Base Mainnet | 6 | 8453 / 76994178 | 84532 / 78336857 | Eligible | USDC, EURC | USDC, EURC |
| Polygon Mainnet | 7 | 137 / 99922450 | 80002 / 56766382 | No | USDC | USDC |
| Unichain Mainnet | 10 | 130 / 67840855 | 1301 / 71736813 | Eligible | USDC | USDC |
| Linea Mainnet | 11 | 59144 / 33033911 | 59141 / 34573210 | Eligible | USDC | USDC |
| Codex Mainnet | 12 | 81224 / 34845575 | 812242 / 34831590 | Eligible | USDC | USDC |
| Sonic Mainnet | 13 | 146 / 84790507 | 14601 / 20708558 | No | USDC | USDC |
| World Chain | 14 | 480 / 39626791 | 4801 / 39020911 | Eligible | USDC, EURC | USDC, EURC |
| Monad Mainnet | 15 | 143 / 135156779 | 10143 / 92493881 | No | USDC | USDC |
| Sei Mainnet | 16 | 1329 / 251591881 | 1328 / 292864900 | No | USDC | USDC |
| XDC Mainnet | 18 | 50 / 110857034 | 51 / 87278001 | No | USDC | USDC |
| HyperEVM Mainnet | 19 | 999 / 55237473 | 998 / 73584803 | No | USDC | USDC |
| Ink Mainnet | 21 | 57073 / 65090811 | 763373 / 69585954 | Eligible | USDC, EURC | USDC, EURC |
| Plume Mainnet | 22 | 98866 / 115639586 | 98867 / 24107761 | Eligible | USDC | USDC |
| Edge Mainnet | 28 | 3343 / 904417 | 33431 / 2880776 | Eligible | USDC | USDC |
| Injective Mainnet | 29 | 1776 / 198196057 | 1439 / 155507824 | No | USDC | USDC |
| Morph Mainnet | 30 | 2818 / 32168415 | 2910 / 14168359 | Eligible | USDC | USDC |
| Pharos Mainnet | 31 | 1672 / 26914555 | 688689 / 35995578 | No | USDC | USDC |
| Cronos Mainnet | 32 | 25 / 114721142 | 338 / 136823884 | No | USDC | USDC |
| Plasma Mainnet | 33 | 9745 / 41612710 | 9746 / 42751387 | No | USDC | USDC |
| X Layer Mainnet | 37 | 196 / 79820197 | 1952 / 50130421 | Eligible | USDC | USDC |
| Arc Mainnet | 26 | 5042 / 38992056 | 5042002 / 79959589 | No | USDC, cirBTC, WETH, EURC | USDC, EURC, cirBTC, WETH |
