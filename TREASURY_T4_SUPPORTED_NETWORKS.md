# T4 supported networks and qualification matrix

Snapshot taken 2026-12-28, São Paulo. All source combinations are pending end-to-end financial qualification. A listing means the builder can prepare the configuration. No real transfer to a generated Vault was observed.

## Sources and method

Cross-checked [Circle domains and features](https://developers.circle.com/crosschain-transfers/supported-blockchains), [V2 contracts](https://developers.circle.com/cctp/references/contract-addresses), [USDC](https://developers.circle.com/stablecoins/usdc-contract-addresses), [expanded assets](https://developers.circle.com/cctp/expanded-assets/references/contract-addresses), Bridge Kit 1.17.7 and Iris token IDs. Use [routes.js](contractforge-deploy/treasury-t1/routes.js) for the exact chain, RPC, explorer template, token, messenger, transmitter and additional token manager addresses. The public RPCs and explorer templates are review metadata. Explorer navigation and endpoint availability are not guaranteed.

The [observations](tests/treasury/rpc-observations.json) record block heights and Keccak hashes of runtime code. Hash order is USDC, TokenMessenger, MessageTransmitter, then token, manager and service for each additional asset in order. Reads used latest, so the height indicates the observation window, not an atomic historical snapshot. The [probe](tests/treasury/inspect-routes.mjs) checks chain ID, code, decimals, localDomain and service resolutions. It does not establish proxy implementation, liquidity, fee quotes, issuer, attestation availability or correct mint behavior.

Each EVM row passed RPC checks and individual generator tests. The 24-route configuration was compiled and its constructor simulated per environment. S means Standard permitted. F means optional Fast for USDC only, subject to a fresh service check. Other assets are Standard-only candidates disabled until governance acts. A dash means no qualifying asset entry, including any combination absent from the row. Mock covers Vault message flow with substitutes. No mock is financial qualification. Domain 17 is excluded because Circle lists USYC only.

## Mainnet → Arc 5042

Destination domain 26, USDC 0x3600000000000000000000000000000000000000, TokenMessenger 0x28b5a0e9C621a5BadaA536219b3a228C8168cf5d, MessageTransmitter 0x81D40F21F12A8F0E3252Bccb954D722d4c464B64, expanded service 0x431871229103b780868f8C6BB820cd16ECf942BC.

| Origin | Domain | Chain ID | USDC | Other assets | Additional checks | Status |
|---|---:|---:|---|---|---|---|
| Ethereum Mainnet | 0 | 1 | S / F | cirBTC, WETH, EURC | USDC mock, Fast and EURC mock | Pending |
| Avalanche Mainnet | 1 | 43114 | S | EURC | USDC mock | Pending |
| Optimism Mainnet | 2 | 10 | S / F | — | USDC mock | Pending |
| Arbitrum Mainnet | 3 | 42161 | S / F | — | USDC mock | Pending |
| Base Mainnet | 6 | 8453 | S / F | EURC | USDC mock | Pending |
| Polygon Mainnet | 7 | 137 | S | — | USDC mock | Pending |
| Unichain Mainnet | 10 | 130 | S / F | — | — | Pending |
| Linea Mainnet | 11 | 59144 | S / F | — | — | Pending |
| Codex Mainnet | 12 | 81224 | S / F | — | — | Pending |
| Sonic Mainnet | 13 | 146 | S | — | — | Pending |
| World Chain | 14 | 480 | S / F | EURC | — | Pending |
| Monad Mainnet | 15 | 143 | S | — | — | Pending |
| Sei Mainnet | 16 | 1329 | S | — | — | Pending |
| XDC Mainnet | 18 | 50 | S | — | — | Pending |
| HyperEVM Mainnet | 19 | 999 | S | — | Auth and isolation mock | Pending |
| Ink Mainnet | 21 | 57073 | S / F | EURC | — | Pending |
| Plume Mainnet | 22 | 98866 | S / F | — | — | Pending |
| Edge Mainnet | 28 | 3343 | S / F | — | — | Pending |
| Injective Mainnet | 29 | 1776 | S | — | — | Pending |
| Morph Mainnet | 30 | 2818 | S / F | — | — | Pending |
| Pharos Mainnet | 31 | 1672 | S | — | — | Pending |
| Cronos Mainnet | 32 | 25 | S | — | — | Pending |
| Plasma Mainnet | 33 | 9745 | S | — | — | Pending |
| X Layer Mainnet | 37 | 196 | S / F | — | — | Pending |
| Solana | 5 | — | V2 · Standard / Fast | — | Native format only | Planning only |
| Sui | 8 | — | V1 only | — | Native format only | Planning only |
| Aptos | 9 | — | V1 only | — | Native format only | Planning only |
| Starknet | 25 | — | V2 · Standard / Fast | — | Native format only | Planning only |
| Stellar | 27 | — | V2 · Standard | — | Native format only | Planning only |

## Testnet → Arc 5042002

Destination domain 26, USDC 0x3600000000000000000000000000000000000000, TokenMessenger 0x8FE6B999Dc680CcFDD5Bf7EB0974218be2542DAA, MessageTransmitter 0xE737e5cEBEEBa77EFE34D4aa090756590b1CE275, expanded service 0x63753E722bd2C2A5DF6EE19C5106662208B81077.

| Origin | Domain | Chain ID | USDC | Other assets | Additional checks | Status |
|---|---:|---:|---|---|---|---|
| Ethereum Sepolia Testnet | 0 | 11155111 | S / F | EURC, cirBTC, WETH | — | Pending |
| Avalanche Fuji Testnet | 1 | 43113 | S | EURC | — | Pending |
| Optimism Sepolia Testnet | 2 | 11155420 | S / F | EURC | — | Pending |
| Arbitrum Sepolia Testnet | 3 | 421614 | S / F | — | — | Pending |
| Base Sepolia Testnet | 6 | 84532 | S / F | EURC | — | Pending |
| Polygon Amoy Testnet | 7 | 80002 | S | — | — | Pending |
| Unichain Sepolia Testnet | 10 | 1301 | S / F | — | — | Pending |
| Linea Sepolia Testnet | 11 | 59141 | S / F | — | — | Pending |
| Codex Testnet | 12 | 812242 | S / F | — | — | Pending |
| Sonic Testnet | 13 | 14601 | S | — | — | Pending |
| World Chain Sepolia | 14 | 4801 | S / F | EURC | — | Pending |
| Monad Testnet | 15 | 10143 | S | — | — | Pending |
| Sei Test Network | 16 | 1328 | S | — | — | Pending |
| Apothem Network | 18 | 51 | S | — | — | Pending |
| HyperEVM Test Network | 19 | 998 | S | — | — | Pending |
| Ink Sepolia Testnet | 21 | 763373 | S / F | EURC | — | Pending |
| Plume Test Network | 22 | 98867 | S / F | — | — | Pending |
| Edge Testnet | 28 | 33431 | S / F | — | — | Pending |
| Injective Testnet | 29 | 1439 | S | — | — | Pending |
| Morph Hoodi Testnet | 30 | 2910 | S / F | — | — | Pending |
| Pharos Atlantic Testnet | 31 | 688689 | S | — | — | Pending |
| Cronos Testnet | 32 | 338 | S | — | — | Pending |
| Plasma Testnet | 33 | 9746 | S | — | — | Pending |
| X Layer Testnet | 37 | 1952 | S / F | — | — | Pending |
| Solana | 5 | — | V2 · Standard / Fast | — | Native format only | Planning only |
| Sui | 8 | — | V1 only | — | Native format only | Planning only |
| Aptos | 9 | — | V1 only | — | Native format only | Planning only |
| Starknet | 25 | — | V2 · Standard / Fast | — | Native format only | Planning only |
| Stellar | 27 | — | V2 · Standard | — | Native format only | Planning only |

The five native source entries in each environment use Circle USDC IDs in [origins.js](contractforge-deploy/treasury-t1/origins.js). Neither V1 nor non-EVM data can be selected in the financial route mask. The Fast column is a network capability, not an Iris or allowance check. Require Standard where finality or pricing is uncertain.
