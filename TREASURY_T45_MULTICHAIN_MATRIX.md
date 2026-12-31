# Network matrix, 2026-12-31

Generated from app.js, routes.js and origins.js. See tests/treasury/t45-results.json for deployed sizes, creation gas, source hashes, code fingerprints, RPC heights, service addresses, token IDs, precision and token managers. None of the rows represents financial authorization.

## Builder destinations

Each EVM row was generated, round-tripped, compiled and constructed locally for Fixed and Unlimited, Governance and Vault, under both compilers. Gas below is the largest local creation receipt per principal. No public constructor was sent. The two GenVM rows are excluded. Native decimals come from the app catalog. Token listings outside Arc are catalog hints. Custom ERC-20 assets require reviewed addresses and metadata. Funded settlement is supported on EVM. The Circle destination adapter is only emitted on Arc. A listed source domain never implies a receiving adapter.

|Network|Chain|Family|Environment|Gas / decimals|Catalog tokens|Circle role|A / B gas max|App RPC and block gas|
|---|---:|---|---|---|---|---|---:|---|
|Ethereum|1|evm|Mainnet|ETH / 18|USDC, EURC|Source 0|5467858 / 9641486|Pending: curl exit 22 |
|Polygon|137|evm|Mainnet|POL / 18|USDC|Source 7|5467855 / 9641471|Pending: curl exit 22 |
|Base|8453|evm|Mainnet|ETH / 18|USDC, EURC|Source 6|5467871 / 9641727|Read 40000000|
|Arbitrum One|42161|evm|Mainnet|ETH / 18|USDC|Source 3|5467871 / 9641727|Read 1125899906842624|
|Optimism|10|evm|Mainnet|ETH / 18|USDC|Source 2|5467855 / 9641483|Read 40000000|
|Avalanche C-Chain|43114|evm|Mainnet|AVAX / 18|USDC|Source 1|5467871 / 9641743|Read 80000000|
|BNB Chain|56|evm|Mainnet|BNB / 18|USDC|Unavailable|5467855 / 9641483|Read 80000000|
|Robinhood Chain|4663|evm|Mainnet|ETH / 18|—|Unavailable|5467871 / 9641727|Read 1125899906842624|
|Arc Mainnet|5042|evm|Mainnet|USDC / 18|USDC, EURC, cirBTC|USDC + CCTPx destination 26|13224853 / 14010489|Read 60000000|
|Elysium Mainnet|99901|evm|Mainnet|HYPE / 18|—|Unavailable|5467887 / 9641975|Read 1125899906842624|
|HyperEVM Mainnet|999|evm|Mainnet|HYPE / 18|—|Source 19|5467871 / 9641731|Read 3000000|
|Arc Testnet|5042002|evm|Testnet|USDC / 18|USDC, EURC, cirBTC|USDC + CCTPx destination 26|13290599 / 14010721|Read 60000000|
|Robinhood Testnet|46630|evm|Testnet|ETH / 18|—|Unavailable|5467871 / 9641703|Read 1125899906842624|
|Ethereum Sepolia|11155111|evm|Testnet|ETH / 18|USDC, EURC|Source 0|5467899 / 9641959|Pending: curl exit 22 |
|Polygon Amoy|80002|evm|Testnet|POL / 18|USDC|Source 7|5467899 / 9641959|Pending: curl exit 22 |
|Base Sepolia|84532|evm|Testnet|ETH / 18|USDC|Source 6|5467899 / 9641959|Read 120000000|
|Arbitrum Sepolia|421614|evm|Testnet|ETH / 18|USDC|Source 3|5467899 / 9641947|Read 1125899906842624|
|Optimism Sepolia|11155420|evm|Testnet|ETH / 18|USDC|Source 2|5467899 / 9641959|Read 40000000|
|GenLayer Studionet|61999|genvm-sim|Testnet|GEN / 18|—|Unavailable|— / —|GenVM only |
|GenLayer Studio Dev|61997|genvm-sim|Testnet|GEN / 18|—|Unavailable|— / —|GenVM only |
|GenLayer Clarke (Testnet)|4221|evm|Testnet|GEN / 18|—|Unavailable|5467871 / 9641727|Read 1125899906842624|
|Elysium Testnet|99801|evm|Testnet|HYPE / 18|—|Unavailable|5467887 / 9641975|Read 1125899906842624|
|HyperEVM Testnet|998|evm|Testnet|HYPE / 18|—|Source 19|5467871 / 9641743|Read 3000000|

The live RPC checks above read chain ID and a latest block, not consensus rules. curl exit 22 indicates an HTTP error. App endpoints differ from Circle inspection endpoints. Confirm a trusted genesis for Clarke. Robinhood 4663 is a separate profile. The legacy 46623 key remains review-only. HyperEVM small blocks at 3M rejected creation. No blanket EIP-170 or EIP-3860 equivalence is asserted.

## Origin directory

Recognized means in the catalog. Compatible means the message format can be processed. Configured means a selected mask and version in one specific build. Tested here means directory checks and read-only RPC, with representative local mock receipts. Financially homologated requires a real matching proof. Authorized requires a separate release decision. The last two sets are empty. Fast eligibility requires a fresh fee and allowance check and is off by default. CCTPx entries require independent pair and lane approval. BNB USYC is not a USDC route.

### Arc 5042 · domain 26

Destination USDC `0x3600000000000000000000000000000000000000` · Messenger `0x28b5a0e9C621a5BadaA536219b3a228C8168cf5d` · Transmitter `0x81D40F21F12A8F0E3252Bccb954D722d4c464B64` · service `0x431871229103b780868f8C6BB820cd16ECf942BC`

|EVM origin|Chain|Domain|USDC transfer|CCTPx candidates|USDC|Messenger|Transmitter|
|---|---:|---:|---|---|---|---|---|
|Ethereum Mainnet|1|0|Standard + Fast|cirBTC, WETH, EURC|0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48|0x28b5a0e9C621a5BadaA536219b3a228C8168cf5d|0x81D40F21F12A8F0E3252Bccb954D722d4c464B64|
|Avalanche Mainnet|43114|1|Standard|EURC|0xB97EF9Ef8734C71904D8002F8b6Bc66Dd9c48a6E|0x28b5a0e9C621a5BadaA536219b3a228C8168cf5d|0x81D40F21F12A8F0E3252Bccb954D722d4c464B64|
|Optimism Mainnet|10|2|Standard + Fast|—|0x0b2C639c533813f4Aa9D7837CAf62653d097Ff85|0x28b5a0e9C621a5BadaA536219b3a228C8168cf5d|0x81D40F21F12A8F0E3252Bccb954D722d4c464B64|
|Arbitrum Mainnet|42161|3|Standard + Fast|—|0xaf88d065e77c8cC2239327C5EDb3A432268e5831|0x28b5a0e9C621a5BadaA536219b3a228C8168cf5d|0x81D40F21F12A8F0E3252Bccb954D722d4c464B64|
|Base Mainnet|8453|6|Standard + Fast|EURC|0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913|0x28b5a0e9C621a5BadaA536219b3a228C8168cf5d|0x81D40F21F12A8F0E3252Bccb954D722d4c464B64|
|Polygon Mainnet|137|7|Standard|—|0x3c499c542cEF5E3811e1192ce70d8cC03d5c3359|0x28b5a0e9C621a5BadaA536219b3a228C8168cf5d|0x81D40F21F12A8F0E3252Bccb954D722d4c464B64|
|Unichain Mainnet|130|10|Standard + Fast|—|0x078D782b760474a361dDA0AF3839290b0EF57AD6|0x28b5a0e9C621a5BadaA536219b3a228C8168cf5d|0x81D40F21F12A8F0E3252Bccb954D722d4c464B64|
|Linea Mainnet|59144|11|Standard + Fast|—|0x176211869cA2b568f2A7D4EE941E073a821EE1ff|0x28b5a0e9C621a5BadaA536219b3a228C8168cf5d|0x81D40F21F12A8F0E3252Bccb954D722d4c464B64|
|Codex Mainnet|81224|12|Standard + Fast|—|0xd996633a415985DBd7D6D12f4A4343E31f5037cf|0x28b5a0e9C621a5BadaA536219b3a228C8168cf5d|0x81D40F21F12A8F0E3252Bccb954D722d4c464B64|
|Sonic Mainnet|146|13|Standard|—|0x29219dd400f2Bf60E5a23d13Be72B486D4038894|0x28b5a0e9C621a5BadaA536219b3a228C8168cf5d|0x81D40F21F12A8F0E3252Bccb954D722d4c464B64|
|World Chain|480|14|Standard + Fast|EURC|0x79A02482A880bCE3F13e09Da970dC34db4CD24d1|0x28b5a0e9C621a5BadaA536219b3a228C8168cf5d|0x81D40F21F12A8F0E3252Bccb954D722d4c464B64|
|Monad Mainnet|143|15|Standard|—|0x754704Bc059F8C67012fEd69BC8A327a5aafb603|0x28b5a0e9C621a5BadaA536219b3a228C8168cf5d|0x81D40F21F12A8F0E3252Bccb954D722d4c464B64|
|Sei Mainnet|1329|16|Standard|—|0xe15fC38F6D8c56aF07bbCBe3BAf5708A2Bf42392|0x28b5a0e9C621a5BadaA536219b3a228C8168cf5d|0x81D40F21F12A8F0E3252Bccb954D722d4c464B64|
|XDC Mainnet|50|18|Standard|—|0xfA2958CB79b0491CC627c1557F441eF849Ca8eb1|0x28b5a0e9C621a5BadaA536219b3a228C8168cf5d|0x81D40F21F12A8F0E3252Bccb954D722d4c464B64|
|HyperEVM Mainnet|999|19|Standard|—|0xb88339CB7199b77E23DB6E890353E22632Ba630f|0x28b5a0e9C621a5BadaA536219b3a228C8168cf5d|0x81D40F21F12A8F0E3252Bccb954D722d4c464B64|
|Ink Mainnet|57073|21|Standard + Fast|EURC|0x2D270e6886d130D724215A266106e6832161EAEd|0x28b5a0e9C621a5BadaA536219b3a228C8168cf5d|0x81D40F21F12A8F0E3252Bccb954D722d4c464B64|
|Plume Mainnet|98866|22|Standard + Fast|—|0x222365EF19F7947e5484218551B56bb3965Aa7aF|0x28b5a0e9C621a5BadaA536219b3a228C8168cf5d|0x81D40F21F12A8F0E3252Bccb954D722d4c464B64|
|Edge Mainnet|3343|28|Standard + Fast|—|0x98d2919b9A214E6Fa5384AC81E6864bA686Ad74c|0x98706A006bc632Df31CAdFCBD43F38887ce2ca5c|0x5b61381Fc9e58E70EfC13a4A97516997019198ee|
|Injective Mainnet|1776|29|Standard|—|0xa00C59fF5a080D2b954d0c75e46E22a0c371235a|0x28b5a0e9C621a5BadaA536219b3a228C8168cf5d|0x81D40F21F12A8F0E3252Bccb954D722d4c464B64|
|Morph Mainnet|2818|30|Standard + Fast|—|0xCfb1186F4e93D60E60a8bDd997427D1F33bc372B|0x28b5a0e9C621a5BadaA536219b3a228C8168cf5d|0x81D40F21F12A8F0E3252Bccb954D722d4c464B64|
|Pharos Mainnet|1672|31|Standard|—|0xC879C018dB60520F4355C26eD1a6D572cdAC1815|0x28b5a0e9C621a5BadaA536219b3a228C8168cf5d|0x81D40F21F12A8F0E3252Bccb954D722d4c464B64|
|Cronos Mainnet|25|32|Standard|—|0x3D7F2C478aAfdB65542BCB44bCeeC05849999d2D|0x28b5a0e9C621a5BadaA536219b3a228C8168cf5d|0x81D40F21F12A8F0E3252Bccb954D722d4c464B64|
|Plasma Mainnet|9745|33|Standard|—|0x2d661C89D812261039AF9764eceaAee884f5F67F|0x28b5a0e9C621a5BadaA536219b3a228C8168cf5d|0x81D40F21F12A8F0E3252Bccb954D722d4c464B64|
|X Layer Mainnet|196|37|Standard + Fast|—|0xB6CEceAB302E2E4948951eE7843FC24E92933061|0x28b5a0e9C621a5BadaA536219b3a228C8168cf5d|0x81D40F21F12A8F0E3252Bccb954D722d4c464B64|

|Non-EVM planning only|Domain|Catalog|USDC decimals|Finality evidence required|
|---|---:|---|---:|---|
|Solana|5|V2 · Standard / Fast|6|finalized|
|Sui|8|V2 · Standard|6|checkpoint|
|Aptos|9|V2 · Standard|6|committed|
|Starknet|25|V2 · Standard / Fast|6|ACCEPTED_ON_L1|
|Stellar|27|V2 · Standard|7|closed ledger|

### Arc 5042002 · domain 26

Destination USDC `0x3600000000000000000000000000000000000000` · Messenger `0x8FE6B999Dc680CcFDD5Bf7EB0974218be2542DAA` · Transmitter `0xE737e5cEBEEBa77EFE34D4aa090756590b1CE275` · service `0x63753E722bd2C2A5DF6EE19C5106662208B81077`

|EVM origin|Chain|Domain|USDC transfer|CCTPx candidates|USDC|Messenger|Transmitter|
|---|---:|---:|---|---|---|---|---|
|Ethereum Sepolia Testnet|11155111|0|Standard + Fast|EURC, cirBTC, WETH|0x1c7D4B196Cb0C7B01d743Fbc6116a902379C7238|0x8FE6B999Dc680CcFDD5Bf7EB0974218be2542DAA|0xE737e5cEBEEBa77EFE34D4aa090756590b1CE275|
|Avalanche Fuji Testnet|43113|1|Standard|EURC|0x5425890298aed601595a70AB815c96711a31Bc65|0x8FE6B999Dc680CcFDD5Bf7EB0974218be2542DAA|0xE737e5cEBEEBa77EFE34D4aa090756590b1CE275|
|Optimism Sepolia Testnet|11155420|2|Standard + Fast|EURC|0x5fd84259d66Cd46123540766Be93DFE6D43130D7|0x8FE6B999Dc680CcFDD5Bf7EB0974218be2542DAA|0xE737e5cEBEEBa77EFE34D4aa090756590b1CE275|
|Arbitrum Sepolia Testnet|421614|3|Standard + Fast|—|0x75faf114eafb1BDbe2F0316DF893fd58CE46AA4d|0x8FE6B999Dc680CcFDD5Bf7EB0974218be2542DAA|0xE737e5cEBEEBa77EFE34D4aa090756590b1CE275|
|Base Sepolia Testnet|84532|6|Standard + Fast|EURC|0x036CbD53842c5426634e7929541eC2318f3dCF7e|0x8FE6B999Dc680CcFDD5Bf7EB0974218be2542DAA|0xE737e5cEBEEBa77EFE34D4aa090756590b1CE275|
|Polygon Amoy Testnet|80002|7|Standard|—|0x41E94Eb019C0762f9Bfcf9Fb1E58725BfB0e7582|0x8FE6B999Dc680CcFDD5Bf7EB0974218be2542DAA|0xE737e5cEBEEBa77EFE34D4aa090756590b1CE275|
|Unichain Sepolia Testnet|1301|10|Standard + Fast|—|0x31d0220469e10c4E71834a79b1f276d740d3768F|0x8FE6B999Dc680CcFDD5Bf7EB0974218be2542DAA|0xE737e5cEBEEBa77EFE34D4aa090756590b1CE275|
|Linea Sepolia Testnet|59141|11|Standard + Fast|—|0xFEce4462D57bD51A6A552365A011b95f0E16d9B7|0x8FE6B999Dc680CcFDD5Bf7EB0974218be2542DAA|0xE737e5cEBEEBa77EFE34D4aa090756590b1CE275|
|Codex Testnet|812242|12|Standard + Fast|—|0x6d7f141b6819C2c9CC2f818e6ad549E7Ca090F8f|0x8FE6B999Dc680CcFDD5Bf7EB0974218be2542DAA|0xE737e5cEBEEBa77EFE34D4aa090756590b1CE275|
|Sonic Testnet|14601|13|Standard|—|0x0BA304580ee7c9a980CF72e55f5Ed2E9fd30Bc51|0x8FE6B999Dc680CcFDD5Bf7EB0974218be2542DAA|0xE737e5cEBEEBa77EFE34D4aa090756590b1CE275|
|World Chain Sepolia|4801|14|Standard + Fast|EURC|0x66145f38cBAC35Ca6F1Dfb4914dF98F1614aeA88|0x8FE6B999Dc680CcFDD5Bf7EB0974218be2542DAA|0xE737e5cEBEEBa77EFE34D4aa090756590b1CE275|
|Monad Testnet|10143|15|Standard|—|0x534b2f3A21130d7a60830c2Df862319e593943A3|0x8FE6B999Dc680CcFDD5Bf7EB0974218be2542DAA|0xE737e5cEBEEBa77EFE34D4aa090756590b1CE275|
|Sei Test Network|1328|16|Standard|—|0x4fCF1784B31630811181f670Aea7A7bEF803eaED|0x8FE6B999Dc680CcFDD5Bf7EB0974218be2542DAA|0xE737e5cEBEEBa77EFE34D4aa090756590b1CE275|
|Apothem Network|51|18|Standard|—|0xb5AB69F7bBada22B28e79C8FFAECe55eF1c771D4|0x8FE6B999Dc680CcFDD5Bf7EB0974218be2542DAA|0xE737e5cEBEEBa77EFE34D4aa090756590b1CE275|
|HyperEVM Test Network|998|19|Standard|—|0x2B3370eE501B4a559b57D449569354196457D8Ab|0x8FE6B999Dc680CcFDD5Bf7EB0974218be2542DAA|0xE737e5cEBEEBa77EFE34D4aa090756590b1CE275|
|Ink Sepolia Testnet|763373|21|Standard + Fast|EURC|0xFabab97dCE620294D2B0b0e46C68964e326300Ac|0x8FE6B999Dc680CcFDD5Bf7EB0974218be2542DAA|0xE737e5cEBEEBa77EFE34D4aa090756590b1CE275|
|Plume Test Network|98867|22|Standard + Fast|—|0xcB5f30e335672893c7eb944B374c196392C19D18|0x8FE6B999Dc680CcFDD5Bf7EB0974218be2542DAA|0xE737e5cEBEEBa77EFE34D4aa090756590b1CE275|
|Edge Testnet|33431|28|Standard + Fast|—|0x2d9F7CAD728051AA35Ecdc472a14cf8cDF5CFD6B|0x8FE6B999Dc680CcFDD5Bf7EB0974218be2542DAA|0xE737e5cEBEEBa77EFE34D4aa090756590b1CE275|
|Injective Testnet|1439|29|Standard|—|0x0C382e685bbeeFE5d3d9C29e29E341fEE8E84C5d|0x8FE6B999Dc680CcFDD5Bf7EB0974218be2542DAA|0xE737e5cEBEEBa77EFE34D4aa090756590b1CE275|
|Morph Hoodi Testnet|2910|30|Standard + Fast|—|0x7433b41C6c5e1d58D4Da99483609520255ab661B|0x8FE6B999Dc680CcFDD5Bf7EB0974218be2542DAA|0xE737e5cEBEEBa77EFE34D4aa090756590b1CE275|
|Pharos Atlantic Testnet|688689|31|Standard|—|0xcfC8330f4BCAB529c625D12781b1C19466A9Fc8B|0x8FE6B999Dc680CcFDD5Bf7EB0974218be2542DAA|0xE737e5cEBEEBa77EFE34D4aa090756590b1CE275|
|Cronos Testnet|338|32|Standard|—|0xEb33dc5fac03833e132593659e1dE7256aB59794|0x8FE6B999Dc680CcFDD5Bf7EB0974218be2542DAA|0xE737e5cEBEEBa77EFE34D4aa090756590b1CE275|
|Plasma Testnet|9746|33|Standard|—|0xE67Fb267022cBA8064Dd388CC2FED724F3120D9D|0x8FE6B999Dc680CcFDD5Bf7EB0974218be2542DAA|0xE737e5cEBEEBa77EFE34D4aa090756590b1CE275|
|X Layer Testnet|1952|37|Standard + Fast|—|0xDec90b78111Ba2fc6FC6d84d8B9ec159A2d4b9B3|0x8FE6B999Dc680CcFDD5Bf7EB0974218be2542DAA|0xE737e5cEBEEBa77EFE34D4aa090756590b1CE275|

|Non-EVM planning only|Domain|Catalog|USDC decimals|Finality evidence required|
|---|---:|---|---:|---|
|Solana|5|V2 · Standard / Fast|6|finalized|
|Sui|8|V2 · Standard|6|checkpoint|
|Aptos|9|V2 · Standard|6|committed|
|Starknet|25|V2 · Standard / Fast|6|ACCEPTED_ON_L1|
|Stellar|27|V2 · Standard|7|closed ledger|

## Sources

[Circle domains](https://developers.circle.com/crosschain-transfers/supported-blockchains), [contract directory](https://developers.circle.com/cctp/references/contract-addresses), [expanded assets](https://developers.circle.com/cctp/expanded-assets/references/contract-addresses), [Arc](https://docs.arc.io/arc/references/contract-addresses), [Polygon](https://docs.polygon.technology/pos/reference/rpc-endpoints), [Arbitrum](https://docs.arbitrum.io/run-a-node/start-here), [Base](https://docs.base.org/base-chain/api-reference/ethereum-json-rpc-api/eth_chainId), [Optimism](https://docs.optimism.io/op-mainnet/network-information/connecting-to-op), [BNB](https://docs.bnbchain.org/bnb-smart-chain/developers/wallet-configuration/), [Avalanche](https://build.avax.network/docs/primary-network), [Robinhood](https://docs.robinhood.com/chain/connecting/), [HyperEVM](https://hyperliquid.gitbook.io/hyperliquid-docs/for-developers/hyperevm), [GenLayer](https://docs.genlayer.com/developers/networks). Independent chain-specific size and gas qualification including Elysium is pending.

## Constructability and observed identity

Local construction covered all EVM rows above. A successful fork means only local creation against a remote state snapshot. GenVM supports neither Solidity nor funded EVM settlement here. Fork rows outside Arc use native assets. Arc used synthetic configurations on a pinned fork. An unavailable token means unvalidated here, not proven absence. The directory contains historical snapshot fields. Current public reads are listed separately.

|Chain|Fork result|Genesis or identity fallback|Explorer|
|---:|---|---|---|
|1|4 creation receipts|0xd4e56740f876aef8c010b86a40d5f56745a118d0906a34e69aec8c0db1cb8fa3|https://etherscan.io|
|137|HTTP 403 archival access|0xa9c28ce2141b56c474f1dc504bee9b01eb1bd7d1a507580d5519d4437a97de1b|https://polygonscan.com|
|8453|4 creation receipts|0xf712aa9241cc24369b143cf6dce85f0902a9731e70d66818a3a5845b296c73dd|https://basescan.org|
|42161|4 creation receipts|0x7ee576b35482195fc49205cec9af72ce14f003b9ae69f6ba0faef4514be8b442|https://arbiscan.io|
|10|4 creation receipts|0x7ca38a1916c42007829c55e69d3e9a73265554b586a499015373241b8a3fa48b|https://optimistic.etherscan.io|
|43114|4 creation receipts|0x31ced5b9beb7f8782b014660da0cb18cc409f121f408186886e1ca3e8eeca96b|https://snowtrace.io|
|56|4 creation receipts|0x0d21840abff46b96c84b2ac9e10e4f5cdaeb5693cb665db62a2f3b02d2d57b5b|https://bscscan.com|
|4663|4 creation receipts|0xaad15f3d702aaea00caf3e9bb56395efe9127bc3b31b24921abf1eee3409305c|https://robinhoodchain.blockscout.com|
|5042|Arc constructor checks|0x09944e07412986bb417fd0006c89ffb71ee523d68ce2017ec2dabc944c42edad|https://explorer.arc.io|
|99901|4 creation receipts|0x14cd46a8e7cfd201c7a79d307c320213f984e7a2b3297cd4e2c4b514538db600|https://elysium.kinetiq.xyz/explorer|
|999|3M receipt reverted|Header comparison required|https://hyperevmscan.io|
|5042002|Arc constructor checks|0xe20e653af4441e8c6088e172b129d56420139824400477287b46e7101ae2bb1f|https://explorer.testnet.arc.io|
|46630|4 creation receipts|0x829a42e6d68c872aafcef3abb2123fe371138fc415dd8b44381bbbf23049dd32|https://explorer.testnet.chain.robinhood.com|
|11155111|4 creation receipts|0x25a5cc106eea7138acab33231d7160d69cb777ee0c2c553fcddf5138993e6dd9|https://sepolia.etherscan.io|
|80002|4 creation receipts|0x7202b2b53c5a0836e773e319d18922cc756dd67432f9a1f65352b61f4406c697|https://amoy.polygonscan.com|
|84532|4 creation receipts|Header comparison required|https://sepolia.basescan.org|
|421614|4 creation receipts|0x77194da4010e549a7028a9c3c51c3e277823be6ac7d138d0bb8a70197b5c004c|https://sepolia.arbiscan.io|
|11155420|4 creation receipts|0x102de6ffb001480cc9b8b548fd05c34cd4f46ae4aa91759393db90ea0409887d|https://sepolia-optimism.etherscan.io|
|61999|GenVM only|N/A|https://explorer-studio.genlayer.com|
|61997|GenVM only|N/A|https://explorer-studio-dev.genlayer.com|
|4221|4 creation receipts|0x17d89764d4f4f963158fc4c5e8f2cb670c2837740b35f37081c12860c3df97e4|https://scan.testnet-chain.genlayer.com|
|99801|4 creation receipts|0x559f45c7750d119be7ada9ec71061c6aafdf74c7d492535772a3ac648ecf9270|https://elysium.kinetiq.xyz/testnet-explorer|
|998|3M receipt reverted|Header comparison required|https://testnet.purrsec.com|

## Current Circle endpoint checks

For each destination the numbers below are source or destination domains. A missing public check is pending. Never infer asset authorization from these results.
- 5042 · checked [0, 1, 2, 3, 6, 7, 10, 11, 13, 14, 15, 16, 18, 19, 21, 22, 26, 28, 29, 30, 31, 32, 33, 37] · pending [12]
- 5042002 · checked [0, 1, 2, 3, 6, 7, 10, 11, 13, 14, 15, 16, 18, 19, 21, 22, 26, 28, 29, 30] · pending [12, 31, 32, 33, 37]
