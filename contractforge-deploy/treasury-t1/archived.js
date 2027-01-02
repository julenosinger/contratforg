// Generated with tests/treasury/archive.py. Hash verification only.
const m0=(()=>{
// methods.js
const methods={
 'admitPair(uint32,address,address,bytes32,uint8,bytes32)':6,
 'admitDomain(uint32,uint256,address,address,address,bytes32)':6,
 'configureRoute(uint32,address,uint32,uint128,uint8,bool)':6,'setFulfillment(address,bool)':2,'addAsset(address,uint8,uint128,bytes32)':4,
 'respond(uint8,bool,bytes32)':3,'rotate(address,address,uint256)':3,'setScope(address,uint8,bytes32,uint256)':4,
 'approveRecovery(bytes32,address,uint256,bytes32)':4,'recoverToken(address,uint256)':2,'reconcile(address,uint256,bool)':3,
 'addOperator(address)':1,'removeOperator(address)':1,'addAuthorizedDepositor(address)':1,'removeAuthorizedDepositor(address)':1,
 'setTurboFeeBps(uint256)':1,'setFee(address,bytes32,uint256)':3,'pause()':0,'unpause()':0,'setStop(uint8,bool)':2,
 'transferOwnership(address)':1,'acceptOwnership()':0,'cancelOwnershipTransfer()':0,'setRole(uint8,address,bool)':3,
 'setDestination(address,bool)':2,'withdraw(address,uint256)':2,'withdrawUSDC(uint256)':1,'withdrawEURC(uint256)':1,
 'withdrawCirBTC(uint256)':1,'disburse(bytes32,uint256,bool)':3,'setRoute(uint32,bool)':2,'schedule(bytes32)':1,
 'updateRisk(address,uint256[10])':11,'updateGlobal(uint256,uint256)':2,'correctBinding(bytes32,bytes32,bytes32)':3,'closeAsset(address)':1,'unlockLiquidity(address,uint256,bytes32)':3
};
const allowed=k=>Object.keys(methods).some(sig=>ethers.utils.id(sig).slice(0,10)===k.toLowerCase());

return {methods,allowed};
})();
const m1=(()=>{
// routes.js
// Circle directories, Bridge Kit 1.17.7 and Iris snapshot. See TREASURY_T4_SUPPORTED_NETWORKS.md.
// Blocks identify independent read checks. They do not certify settlement.
const directory={
5042:[
  {"name":"Ethereum Mainnet","domain":0,"chain":1,"token":"0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48","messenger":"0x28b5a0e9C621a5BadaA536219b3a228C8168cf5d","transmitter":"0x81D40F21F12A8F0E3252Bccb954D722d4c464B64","fast":true,"rpc":"https://ethereum-rpc.publicnode.com","block":26731042,"explorer":"https://etherscan.io/tx/{hash}","extra":{"cirBTC":{"token":"0x72DFB2E44f59C5AD2bAFE84314E5b99a7cd5075E","decimals":8,"id":"0x3d26699fb5d40190fc3fa0dcbc1cd24e558355043c1997572ff9fd6efbb3fdca","manager":"0xa1DB0FDA2d1BfEBE2E5701FE73b252bc2b25700E"},"WETH":{"token":"0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2","decimals":18,"id":"0x5c2cf12eccf48ab63313169ce192dc00af7c37a58bbc546ba4becf54df4962ea","manager":"0x8b86d0A92d779BbCc3208a98Df0ab1926B3Ac4Dd"},"EURC":{"token":"0x1aBaEA1f7C830bD89Acc67eC4af516284b1bC33c","decimals":6,"id":"0x6ca9e29fa53becc29becaf4a90b9ca7a995ad4d2234880da13ca38c657fb241c","manager":"0x8c27579e24F9f19D96724e19fC059dAcd1469e10"}}},
  {"name":"Avalanche Mainnet","domain":1,"chain":43114,"token":"0xB97EF9Ef8734C71904D8002F8b6Bc66Dd9c48a6E","messenger":"0x28b5a0e9C621a5BadaA536219b3a228C8168cf5d","transmitter":"0x81D40F21F12A8F0E3252Bccb954D722d4c464B64","fast":false,"rpc":"https://api.avax.network/ext/bc/C/rpc","block":104320825,"explorer":"https://subnets.avax.network/c-chain/tx/{hash}","extra":{"EURC":{"token":"0xC891EB4cbdEFf6e073e859e987815Ed1505c2ACD","decimals":6,"id":"0x6ca9e29fa53becc29becaf4a90b9ca7a995ad4d2234880da13ca38c657fb241c","manager":"0x8c27579e24F9f19D96724e19fC059dAcd1469e10"}}},
  {"name":"Optimism Mainnet","domain":2,"chain":10,"token":"0x0b2C639c533813f4Aa9D7837CAf62653d097Ff85","messenger":"0x28b5a0e9C621a5BadaA536219b3a228C8168cf5d","transmitter":"0x81D40F21F12A8F0E3252Bccb954D722d4c464B64","fast":true,"rpc":"https://mainnet.optimism.io","block":161444491,"explorer":"https://optimistic.etherscan.io/tx/{hash}","extra":{}},
  {"name":"Arbitrum Mainnet","domain":3,"chain":42161,"token":"0xaf88d065e77c8cC2239327C5EDb3A432268e5831","messenger":"0x28b5a0e9C621a5BadaA536219b3a228C8168cf5d","transmitter":"0x81D40F21F12A8F0E3252Bccb954D722d4c464B64","fast":true,"rpc":"https://arb1.arbitrum.io/rpc","block":537535723,"explorer":"https://arbiscan.io/tx/{hash}","extra":{}},
  {"name":"Base Mainnet","domain":6,"chain":8453,"token":"0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913","messenger":"0x28b5a0e9C621a5BadaA536219b3a228C8168cf5d","transmitter":"0x81D40F21F12A8F0E3252Bccb954D722d4c464B64","fast":true,"rpc":"https://mainnet.base.org","block":76486874,"explorer":"https://basescan.org/tx/{hash}","extra":{"EURC":{"token":"0x60a3E35Cc302bFA44Cb288Bc5a4F316Fdb1adb42","decimals":6,"id":"0x6ca9e29fa53becc29becaf4a90b9ca7a995ad4d2234880da13ca38c657fb241c","manager":"0x8c27579e24F9f19D96724e19fC059dAcd1469e10"}}},
  {"name":"Polygon Mainnet","domain":7,"chain":137,"token":"0x3c499c542cEF5E3811e1192ce70d8cC03d5c3359","messenger":"0x28b5a0e9C621a5BadaA536219b3a228C8168cf5d","transmitter":"0x81D40F21F12A8F0E3252Bccb954D722d4c464B64","fast":false,"rpc":"https://polygon.publicnode.com","block":99854819,"explorer":"https://polygonscan.com/tx/{hash}","extra":{}},
  {"name":"Unichain Mainnet","domain":10,"chain":130,"token":"0x078D782b760474a361dDA0AF3839290b0EF57AD6","messenger":"0x28b5a0e9C621a5BadaA536219b3a228C8168cf5d","transmitter":"0x81D40F21F12A8F0E3252Bccb954D722d4c464B64","fast":true,"rpc":"https://mainnet.unichain.org","block":67739406,"explorer":"https://unichain.blockscout.com/tx/{hash}","extra":{}},
  {"name":"Linea Mainnet","domain":11,"chain":59144,"token":"0x176211869cA2b568f2A7D4EE941E073a821EE1ff","messenger":"0x28b5a0e9C621a5BadaA536219b3a228C8168cf5d","transmitter":"0x81D40F21F12A8F0E3252Bccb954D722d4c464B64","fast":true,"rpc":"https://rpc.linea.build","block":33021937,"explorer":"https://lineascan.build/tx/{hash}","extra":{}},
  {"name":"Codex Mainnet","domain":12,"chain":81224,"token":"0xd996633a415985DBd7D6D12f4A4343E31f5037cf","messenger":"0x28b5a0e9C621a5BadaA536219b3a228C8168cf5d","transmitter":"0x81D40F21F12A8F0E3252Bccb954D722d4c464B64","fast":true,"rpc":"https://rpc.codex.xyz","block":34794841,"explorer":"https://explorer.codex.xyz/tx/{hash}","extra":{}},
  {"name":"Sonic Mainnet","domain":13,"chain":146,"token":"0x29219dd400f2Bf60E5a23d13Be72B486D4038894","messenger":"0x28b5a0e9C621a5BadaA536219b3a228C8168cf5d","transmitter":"0x81D40F21F12A8F0E3252Bccb954D722d4c464B64","fast":false,"rpc":"https://rpc.soniclabs.com","block":84741450,"explorer":"https://sonicscan.org/tx/{hash}","extra":{}},
  {"name":"World Chain","domain":14,"chain":480,"token":"0x79A02482A880bCE3F13e09Da970dC34db4CD24d1","messenger":"0x28b5a0e9C621a5BadaA536219b3a228C8168cf5d","transmitter":"0x81D40F21F12A8F0E3252Bccb954D722d4c464B64","fast":true,"rpc":"https://worldchain-mainnet.g.alchemy.com/public","block":39576063,"explorer":"https://worldscan.org/tx/{hash}","extra":{"EURC":{"token":"0x1C60ba0A0eD1019e8Eb035E6daF4155A5cE2380B","decimals":6,"id":"0x6ca9e29fa53becc29becaf4a90b9ca7a995ad4d2234880da13ca38c657fb241c","manager":"0x8c27579e24F9f19D96724e19fC059dAcd1469e10"}}},
  {"name":"Monad Mainnet","domain":15,"chain":143,"token":"0x754704Bc059F8C67012fEd69BC8A327a5aafb603","messenger":"0x28b5a0e9C621a5BadaA536219b3a228C8168cf5d","transmitter":"0x81D40F21F12A8F0E3252Bccb954D722d4c464B64","fast":false,"rpc":"https://rpc.monad.xyz","block":134820414,"explorer":"https://monadscan.com/tx/{hash}","extra":{}},
  {"name":"Sei Mainnet","domain":16,"chain":1329,"token":"0xe15fC38F6D8c56aF07bbCBe3BAf5708A2Bf42392","messenger":"0x28b5a0e9C621a5BadaA536219b3a228C8168cf5d","transmitter":"0x81D40F21F12A8F0E3252Bccb954D722d4c464B64","fast":false,"rpc":"https://evm-rpc.sei-apis.com","block":251374399,"explorer":"https://seiscan.io/tx/{hash}","extra":{}},
  {"name":"XDC Mainnet","domain":18,"chain":50,"token":"0xfA2958CB79b0491CC627c1557F441eF849Ca8eb1","messenger":"0x28b5a0e9C621a5BadaA536219b3a228C8168cf5d","transmitter":"0x81D40F21F12A8F0E3252Bccb954D722d4c464B64","fast":false,"rpc":"https://rpc.ankr.com/xdc","block":110824327,"explorer":"https://xdcscan.io/tx/{hash}","extra":{}},
  {"name":"HyperEVM Mainnet","domain":19,"chain":999,"token":"0xb88339CB7199b77E23DB6E890353E22632Ba630f","messenger":"0x28b5a0e9C621a5BadaA536219b3a228C8168cf5d","transmitter":"0x81D40F21F12A8F0E3252Bccb954D722d4c464B64","fast":false,"rpc":"https://rpc.hyperliquid.xyz/evm","block":55134311,"explorer":"https://hyperevmscan.io/tx/{hash}","extra":{}},
  {"name":"Ink Mainnet","domain":21,"chain":57073,"token":"0x2D270e6886d130D724215A266106e6832161EAEd","messenger":"0x28b5a0e9C621a5BadaA536219b3a228C8168cf5d","transmitter":"0x81D40F21F12A8F0E3252Bccb954D722d4c464B64","fast":true,"rpc":"https://rpc-gel.inkonchain.com","block":64989345,"explorer":"https://explorer.inkonchain.com/tx/{hash}","extra":{"EURC":{"token":"0x7956dB5b0e49d12CF9f1216BBb8f60e2D719A63f","decimals":6,"id":"0x6ca9e29fa53becc29becaf4a90b9ca7a995ad4d2234880da13ca38c657fb241c","manager":"0x8c27579e24F9f19D96724e19fC059dAcd1469e10"}}},
  {"name":"Plume Mainnet","domain":22,"chain":98866,"token":"0x222365EF19F7947e5484218551B56bb3965Aa7aF","messenger":"0x28b5a0e9C621a5BadaA536219b3a228C8168cf5d","transmitter":"0x81D40F21F12A8F0E3252Bccb954D722d4c464B64","fast":true,"rpc":"https://rpc.plume.org","block":115382774,"explorer":"https://explorer.plume.org/tx/{hash}","extra":{}},
  {"name":"Arc Mainnet","domain":26,"chain":5042,"token":"0x3600000000000000000000000000000000000000","messenger":"0x28b5a0e9C621a5BadaA536219b3a228C8168cf5d","transmitter":"0x81D40F21F12A8F0E3252Bccb954D722d4c464B64","fast":false,"rpc":"https://rpc.mainnet.arc.io/","block":38789142,"explorer":"https://explorer.arc.io/tx/{hash}","extra":{"cirBTC":{"token":"0x171A4217b86A807A64eB94757Db6849fb4bDbAA0","decimals":8,"id":"0x3d26699fb5d40190fc3fa0dcbc1cd24e558355043c1997572ff9fd6efbb3fdca","manager":"0xa1DB0FDA2d1BfEBE2E5701FE73b252bc2b25700E"},"WETH":{"token":"0x128cC466B61f542da60c70e3aA11c10e19B84EDB","decimals":18,"id":"0x5c2cf12eccf48ab63313169ce192dc00af7c37a58bbc546ba4becf54df4962ea","manager":"0x8b86d0A92d779BbCc3208a98Df0ab1926B3Ac4Dd"},"EURC":{"token":"0xbEf5f6d51CB62b58e6A8f77868681825C6fe21c1","decimals":6,"id":"0x6ca9e29fa53becc29becaf4a90b9ca7a995ad4d2234880da13ca38c657fb241c","manager":"0x8c27579e24F9f19D96724e19fC059dAcd1469e10"}}},
  {"name":"Edge Mainnet","domain":28,"chain":3343,"token":"0x98d2919b9A214E6Fa5384AC81E6864bA686Ad74c","messenger":"0x98706A006bc632Df31CAdFCBD43F38887ce2ca5c","transmitter":"0x5b61381Fc9e58E70EfC13a4A97516997019198ee","fast":true,"rpc":"https://edge-mainnet.g.alchemy.com/public","block":903502,"explorer":"https://pro.edgex.exchange/en-US/explorer/tx/{hash}","extra":{}},
  {"name":"Injective Mainnet","domain":29,"chain":1776,"token":"0xa00C59fF5a080D2b954d0c75e46E22a0c371235a","messenger":"0x28b5a0e9C621a5BadaA536219b3a228C8168cf5d","transmitter":"0x81D40F21F12A8F0E3252Bccb954D722d4c464B64","fast":false,"rpc":"https://sentry.evm-rpc.injective.network","block":198027077,"explorer":"https://injscan.com/transaction/{hash}","extra":{}},
  {"name":"Morph Mainnet","domain":30,"chain":2818,"token":"0xCfb1186F4e93D60E60a8bDd997427D1F33bc372B","messenger":"0x28b5a0e9C621a5BadaA536219b3a228C8168cf5d","transmitter":"0x81D40F21F12A8F0E3252Bccb954D722d4c464B64","fast":true,"rpc":"https://rpc.morphl2.io","block":32110534,"explorer":"https://explorer.morph.network/tx/{hash}","extra":{}},
  {"name":"Pharos Mainnet","domain":31,"chain":1672,"token":"0xC879C018dB60520F4355C26eD1a6D572cdAC1815","messenger":"0x28b5a0e9C621a5BadaA536219b3a228C8168cf5d","transmitter":"0x81D40F21F12A8F0E3252Bccb954D722d4c464B64","fast":false,"rpc":"https://rpc.pharos.xyz","block":26818557,"explorer":"https://pharos.socialscan.io/tx/{hash}","extra":{}},
  {"name":"Cronos Mainnet","domain":32,"chain":25,"token":"0x3D7F2C478aAfdB65542BCB44bCeeC05849999d2D","messenger":"0x28b5a0e9C621a5BadaA536219b3a228C8168cf5d","transmitter":"0x81D40F21F12A8F0E3252Bccb954D722d4c464B64","fast":false,"rpc":"https://evm.cronos.org","block":114520458,"explorer":"https://cronoscan.com/tx/{hash}","extra":{}},
  {"name":"Plasma Mainnet","domain":33,"chain":9745,"token":"0x2d661C89D812261039AF9764eceaAee884f5F67F","messenger":"0x28b5a0e9C621a5BadaA536219b3a228C8168cf5d","transmitter":"0x81D40F21F12A8F0E3252Bccb954D722d4c464B64","fast":false,"rpc":"https://rpc.plasma.to","block":41511239,"explorer":"https://plasmascan.to/tx/{hash}","extra":{}},
  {"name":"X Layer Mainnet","domain":37,"chain":196,"token":"0xB6CEceAB302E2E4948951eE7843FC24E92933061","messenger":"0x28b5a0e9C621a5BadaA536219b3a228C8168cf5d","transmitter":"0x81D40F21F12A8F0E3252Bccb954D722d4c464B64","fast":true,"rpc":"https://xlayerrpc.okx.com","block":79718730,"explorer":"https://www.oklink.com/xlayer/tx/{hash}","extra":{}},
],
5042002:[
  {"name":"Ethereum Sepolia Testnet","domain":0,"chain":11155111,"token":"0x1c7D4B196Cb0C7B01d743Fbc6116a902379C7238","messenger":"0x8FE6B999Dc680CcFDD5Bf7EB0974218be2542DAA","transmitter":"0xE737e5cEBEEBa77EFE34D4aa090756590b1CE275","fast":true,"rpc":"https://ethereum-sepolia-rpc.publicnode.com","block":12431976,"explorer":"https://sepolia.etherscan.io/tx/{hash}","extra":{"EURC":{"token":"0x08210F9170F89Ab7658F0B5E3fF39b0E03C594D4","decimals":6,"id":"0x2587821a0ee7daa174b95436b5dab1731cfa1844775b010217d3c0dd02a4eecd","manager":"0xE5D6eacf2eD5A7F81cC89d2a216F004092c0C2E0"},"cirBTC":{"token":"0x3a3fe695F684Bf9b9e43CF43C2b895Ea5e392bB3","decimals":8,"id":"0x7c27b7b6485f3ea49b7d1a439e288d3c3116f533302afabb7e372dfc0770cc7d","manager":"0xb995F4060c38b7608626d0CCaBE547cdc2c7390A"},"WETH":{"token":"0xfFf9976782d46CC05630D1f6eBAb18b2324d6B14","decimals":18,"id":"0xaa3cf4df2d82ec4b91da19afe54d414f637d068fe9cd52ba5e0e7e0d94f9eac8","manager":"0xB1cc779E865d84421E218A010f3193Bcf0A3332D"}}},
  {"name":"Avalanche Fuji Testnet","domain":1,"chain":43113,"token":"0x5425890298aed601595a70AB815c96711a31Bc65","messenger":"0x8FE6B999Dc680CcFDD5Bf7EB0974218be2542DAA","transmitter":"0xE737e5cEBEEBa77EFE34D4aa090756590b1CE275","fast":false,"rpc":"https://api.avax-test.network/ext/bc/C/rpc","block":63465314,"explorer":"https://subnets-test.avax.network/c-chain/tx/{hash}","extra":{"EURC":{"token":"0x5E44db7996c682E92a960b65AC713a54AD815c6B","decimals":6,"id":"0x2587821a0ee7daa174b95436b5dab1731cfa1844775b010217d3c0dd02a4eecd","manager":"0xE5D6eacf2eD5A7F81cC89d2a216F004092c0C2E0"}}},
  {"name":"Optimism Sepolia Testnet","domain":2,"chain":11155420,"token":"0x5fd84259d66Cd46123540766Be93DFE6D43130D7","messenger":"0x8FE6B999Dc680CcFDD5Bf7EB0974218be2542DAA","transmitter":"0xE737e5cEBEEBa77EFE34D4aa090756590b1CE275","fast":true,"rpc":"https://sepolia.optimism.io","block":53342609,"explorer":"https://sepolia-optimistic.etherscan.io/tx/{hash}","extra":{"EURC":{"token":"0xA50ECd01f4AE5F83fB3ff4122F41EBA14cb24e32","decimals":6,"id":"0x2587821a0ee7daa174b95436b5dab1731cfa1844775b010217d3c0dd02a4eecd","manager":"0xE5D6eacf2eD5A7F81cC89d2a216F004092c0C2E0"}}},
  {"name":"Arbitrum Sepolia Testnet","domain":3,"chain":421614,"token":"0x75faf114eafb1BDbe2F0316DF893fd58CE46AA4d","messenger":"0x8FE6B999Dc680CcFDD5Bf7EB0974218be2542DAA","transmitter":"0xE737e5cEBEEBa77EFE34D4aa090756590b1CE275","fast":true,"rpc":"https://sepolia-rollup.arbitrum.io/rpc","block":341948931,"explorer":"https://sepolia.arbiscan.io/tx/{hash}","extra":{}},
  {"name":"Base Sepolia Testnet","domain":6,"chain":84532,"token":"0x036CbD53842c5426634e7929541eC2318f3dCF7e","messenger":"0x8FE6B999Dc680CcFDD5Bf7EB0974218be2542DAA","transmitter":"0xE737e5cEBEEBa77EFE34D4aa090756590b1CE275","fast":true,"rpc":"https://sepolia.base.org","block":77829408,"explorer":"https://sepolia.basescan.org/tx/{hash}","extra":{"EURC":{"token":"0x808456652fdb597867f38412077A9182bf77359F","decimals":6,"id":"0x2587821a0ee7daa174b95436b5dab1731cfa1844775b010217d3c0dd02a4eecd","manager":"0xE5D6eacf2eD5A7F81cC89d2a216F004092c0C2E0"}}},
  {"name":"Polygon Amoy Testnet","domain":7,"chain":80002,"token":"0x41E94Eb019C0762f9Bfcf9Fb1E58725BfB0e7582","messenger":"0x8FE6B999Dc680CcFDD5Bf7EB0974218be2542DAA","transmitter":"0xE737e5cEBEEBa77EFE34D4aa090756590b1CE275","fast":false,"rpc":"https://polygon-amoy-bor-rpc.publicnode.com","block":56664902,"explorer":"https://amoy.polygonscan.com/tx/{hash}","extra":{}},
  {"name":"Unichain Sepolia Testnet","domain":10,"chain":1301,"token":"0x31d0220469e10c4E71834a79b1f276d740d3768F","messenger":"0x8FE6B999Dc680CcFDD5Bf7EB0974218be2542DAA","transmitter":"0xE737e5cEBEEBa77EFE34D4aa090756590b1CE275","fast":true,"rpc":"https://sepolia.unichain.org","block":71635336,"explorer":"https://unichain-sepolia.blockscout.com/tx/{hash}","extra":{}},
  {"name":"Linea Sepolia Testnet","domain":11,"chain":59141,"token":"0xFEce4462D57bD51A6A552365A011b95f0E16d9B7","messenger":"0x8FE6B999Dc680CcFDD5Bf7EB0974218be2542DAA","transmitter":"0xE737e5cEBEEBa77EFE34D4aa090756590b1CE275","fast":true,"rpc":"https://rpc.sepolia.linea.build","block":34547035,"explorer":"https://sepolia.lineascan.build/tx/{hash}","extra":{}},
  {"name":"Codex Testnet","domain":12,"chain":812242,"token":"0x6d7f141b6819C2c9CC2f818e6ad549E7Ca090F8f","messenger":"0x8FE6B999Dc680CcFDD5Bf7EB0974218be2542DAA","transmitter":"0xE737e5cEBEEBa77EFE34D4aa090756590b1CE275","fast":true,"rpc":"https://rpc.codex-stg.xyz","block":34780843,"explorer":"https://explorer.codex-stg.xyz/tx/{hash}","extra":{}},
  {"name":"Sonic Testnet","domain":13,"chain":14601,"token":"0x0BA304580ee7c9a980CF72e55f5Ed2E9fd30Bc51","messenger":"0x8FE6B999Dc680CcFDD5Bf7EB0974218be2542DAA","transmitter":"0xE737e5cEBEEBa77EFE34D4aa090756590b1CE275","fast":false,"rpc":"https://rpc.testnet.soniclabs.com","block":20678558,"explorer":"https://testnet.sonicscan.org/tx/{hash}","extra":{}},
  {"name":"World Chain Sepolia","domain":14,"chain":4801,"token":"0x66145f38cBAC35Ca6F1Dfb4914dF98F1614aeA88","messenger":"0x8FE6B999Dc680CcFDD5Bf7EB0974218be2542DAA","transmitter":"0xE737e5cEBEEBa77EFE34D4aa090756590b1CE275","fast":true,"rpc":"https://worldchain-sepolia.g.alchemy.com/public","block":38970173,"explorer":"https://sepolia.worldscan.org/tx/{hash}","extra":{"EURC":{"token":"0xe479EcA5740Ac65d6E1823bea2f1C08Bc14e954F","decimals":6,"id":"0x2587821a0ee7daa174b95436b5dab1731cfa1844775b010217d3c0dd02a4eecd","manager":"0xE5D6eacf2eD5A7F81cC89d2a216F004092c0C2E0"}}},
  {"name":"Monad Testnet","domain":15,"chain":10143,"token":"0x534b2f3A21130d7a60830c2Df862319e593943A3","messenger":"0x8FE6B999Dc680CcFDD5Bf7EB0974218be2542DAA","transmitter":"0xE737e5cEBEEBa77EFE34D4aa090756590b1CE275","fast":false,"rpc":"https://testnet-rpc.monad.xyz","block":92165182,"explorer":"https://testnet.monadscan.com/tx/{hash}","extra":{}},
  {"name":"Sei Test Network","domain":16,"chain":1328,"token":"0x4fCF1784B31630811181f670Aea7A7bEF803eaED","messenger":"0x8FE6B999Dc680CcFDD5Bf7EB0974218be2542DAA","transmitter":"0xE737e5cEBEEBa77EFE34D4aa090756590b1CE275","fast":false,"rpc":"https://evm-rpc-testnet.sei-apis.com","block":292619799,"explorer":"https://testnet.seiscan.io/tx/{hash}","extra":{}},
  {"name":"Apothem Network","domain":18,"chain":51,"token":"0xb5AB69F7bBada22B28e79C8FFAECe55eF1c771D4","messenger":"0x8FE6B999Dc680CcFDD5Bf7EB0974218be2542DAA","transmitter":"0xE737e5cEBEEBa77EFE34D4aa090756590b1CE275","fast":false,"rpc":"https://erpc.apothem.network","block":87228288,"explorer":"https://testnet.xdcscan.com/tx/{hash}","extra":{}},
  {"name":"HyperEVM Test Network","domain":19,"chain":998,"token":"0x2B3370eE501B4a559b57D449569354196457D8Ab","messenger":"0x8FE6B999Dc680CcFDD5Bf7EB0974218be2542DAA","transmitter":"0xE737e5cEBEEBa77EFE34D4aa090756590b1CE275","fast":false,"rpc":"https://rpc.hyperliquid-testnet.xyz/evm","block":73481615,"explorer":"https://app.hyperliquid-testnet.xyz/explorer/tx/{hash}","extra":{}},
  {"name":"Ink Sepolia Testnet","domain":21,"chain":763373,"token":"0xFabab97dCE620294D2B0b0e46C68964e326300Ac","messenger":"0x8FE6B999Dc680CcFDD5Bf7EB0974218be2542DAA","transmitter":"0xE737e5cEBEEBa77EFE34D4aa090756590b1CE275","fast":true,"rpc":"https://rpc-gel-sepolia.inkonchain.com","block":69484460,"explorer":"https://explorer-sepolia.inkonchain.com/tx/{hash}","extra":{"EURC":{"token":"0x14e4Ae1e59676865C8C76362E2D13156880315D6","decimals":6,"id":"0x2587821a0ee7daa174b95436b5dab1731cfa1844775b010217d3c0dd02a4eecd","manager":"0xE5D6eacf2eD5A7F81cC89d2a216F004092c0C2E0"}}},
  {"name":"Plume Test Network","domain":22,"chain":98867,"token":"0xcB5f30e335672893c7eb944B374c196392C19D18","messenger":"0x8FE6B999Dc680CcFDD5Bf7EB0974218be2542DAA","transmitter":"0xE737e5cEBEEBa77EFE34D4aa090756590b1CE275","fast":true,"rpc":"https://testnet-rpc.plume.org","block":24106088,"explorer":"https://testnet-explorer.plume.org/tx/{hash}","extra":{}},
  {"name":"ArcTestnet","domain":26,"chain":5042002,"token":"0x3600000000000000000000000000000000000000","messenger":"0x8FE6B999Dc680CcFDD5Bf7EB0974218be2542DAA","transmitter":"0xE737e5cEBEEBa77EFE34D4aa090756590b1CE275","fast":false,"rpc":"https://rpc.testnet.arc.io","block":79756684,"explorer":"https://testnet.arcscan.app/tx/{hash}","extra":{"EURC":{"token":"0x89B50855Aa3bE2F677cD6303Cec089B5F319D72a","decimals":6,"id":"0x2587821a0ee7daa174b95436b5dab1731cfa1844775b010217d3c0dd02a4eecd","manager":"0xE5D6eacf2eD5A7F81cC89d2a216F004092c0C2E0"},"cirBTC":{"token":"0xf0C4a4CE82A5746AbAAd9425360Ab04fbBA432BF","decimals":8,"id":"0x7c27b7b6485f3ea49b7d1a439e288d3c3116f533302afabb7e372dfc0770cc7d","manager":"0xb995F4060c38b7608626d0CCaBE547cdc2c7390A"},"WETH":{"token":"0x2c4047028a72803939b6fb674D01bC059B5C4961","decimals":18,"id":"0xaa3cf4df2d82ec4b91da19afe54d414f637d068fe9cd52ba5e0e7e0d94f9eac8","manager":"0xB1cc779E865d84421E218A010f3193Bcf0A3332D"}}},
  {"name":"Edge Testnet","domain":28,"chain":33431,"token":"0x2d9F7CAD728051AA35Ecdc472a14cf8cDF5CFD6B","messenger":"0x8FE6B999Dc680CcFDD5Bf7EB0974218be2542DAA","transmitter":"0xE737e5cEBEEBa77EFE34D4aa090756590b1CE275","fast":true,"rpc":"https://edge-testnet.g.alchemy.com/public","block":2879225,"explorer":"https://edge-testnet.explorer.alchemy.com/tx/{hash}","extra":{}},
  {"name":"Injective Testnet","domain":29,"chain":1439,"token":"0x0C382e685bbeeFE5d3d9C29e29E341fEE8E84C5d","messenger":"0x8FE6B999Dc680CcFDD5Bf7EB0974218be2542DAA","transmitter":"0xE737e5cEBEEBa77EFE34D4aa090756590b1CE275","fast":false,"rpc":"https://k8s.testnet.json-rpc.injective.network","block":155330629,"explorer":"https://testnet.explorer.injective.network/transaction/{hash}","extra":{}},
  {"name":"Morph Hoodi Testnet","domain":30,"chain":2910,"token":"0x7433b41C6c5e1d58D4Da99483609520255ab661B","messenger":"0x8FE6B999Dc680CcFDD5Bf7EB0974218be2542DAA","transmitter":"0xE737e5cEBEEBa77EFE34D4aa090756590b1CE275","fast":true,"rpc":"https://rpc-hoodi.morphl2.io","block":14091130,"explorer":"https://explorer-hoodi.morphl2.io/tx/{hash}","extra":{}},
  {"name":"Pharos Atlantic Testnet","domain":31,"chain":688689,"token":"0xcfC8330f4BCAB529c625D12781b1C19466A9Fc8B","messenger":"0x8FE6B999Dc680CcFDD5Bf7EB0974218be2542DAA","transmitter":"0xE737e5cEBEEBa77EFE34D4aa090756590b1CE275","fast":false,"rpc":"https://atlantic.dplabs-internal.com","block":35915940,"explorer":"https://atlantic.pharosscan.xyz/tx/{hash}","extra":{}},
  {"name":"Cronos Testnet","domain":32,"chain":338,"token":"0xEb33dc5fac03833e132593659e1dE7256aB59794","messenger":"0x8FE6B999Dc680CcFDD5Bf7EB0974218be2542DAA","transmitter":"0xE737e5cEBEEBa77EFE34D4aa090756590b1CE275","fast":false,"rpc":"https://evm-t3.cronos.org","block":136606296,"explorer":"https://explorer.cronos.org/testnet/tx/{hash}","extra":{"EURC":{"token":"0x31f7538adb53cF16350e6B0c89d03D91b7D12c46","decimals":6,"id":"0x2587821a0ee7daa174b95436b5dab1731cfa1844775b010217d3c0dd02a4eecd","manager":"0xE5D6eacf2eD5A7F81cC89d2a216F004092c0C2E0"}}},
  {"name":"Plasma Testnet","domain":33,"chain":9746,"token":"0xE67Fb267022cBA8064Dd388CC2FED724F3120D9D","messenger":"0x8FE6B999Dc680CcFDD5Bf7EB0974218be2542DAA","transmitter":"0xE737e5cEBEEBa77EFE34D4aa090756590b1CE275","fast":false,"rpc":"https://testnet-rpc.plasma.to","block":42649891,"explorer":"https://testnet.plasmascan.to/tx/{hash}","extra":{"EURC":{"token":"0x98AfA0F93Dd993B736399f9074eDcEBD1985A330","decimals":6,"id":"0x2587821a0ee7daa174b95436b5dab1731cfa1844775b010217d3c0dd02a4eecd","manager":"0xE5D6eacf2eD5A7F81cC89d2a216F004092c0C2E0"}}},
  {"name":"X Layer Testnet","domain":37,"chain":1952,"token":"0xDec90b78111Ba2fc6FC6d84d8B9ec159A2d4b9B3","messenger":"0x8FE6B999Dc680CcFDD5Bf7EB0974218be2542DAA","transmitter":"0xE737e5cEBEEBa77EFE34D4aa090756590b1CE275","fast":true,"rpc":"https://testrpc.xlayer.tech","block":50028930,"explorer":"https://web3.okx.com/explorer/x-layer-testnet/tx/{hash}","extra":{}},
],
};
const initialDomains=[0,1,2,3,6,7];
const service=chain=>({5042:'0x431871229103b780868f8C6BB820cd16ECf942BC',5042002:'0x63753E722bd2C2A5DF6EE19C5106662208B81077'})[chain];
const destination=chain=>directory[chain]?.find(r=>r.domain===26);
function routes(chain){
  return (directory[chain]||[]).filter(r=>r.domain!==26).map(r=>({...r,type:'EVM',environment:chain===5042?'Mainnet':'Testnet',
    standard:true,qualified:false,decimals:6,asset:'USDC',destination:chain,destinationDomain:26}));
}
function pairs(chain){
  return routes(chain).flatMap(r=>Object.entries(r.extra).flatMap(([symbol,t])=>{
    const dest=destination(chain).extra[symbol];
    // Require an official deployment of the service in both environments for this source.
    if(![0,1,2,3,6,7,14,19,21].includes(r.domain)||!dest||dest.id!==t.id||dest.decimals!==t.decimals)return [];
    return [{domain:r.domain,chain:r.chain,symbol,source:t.token,token:dest.token,tokenId:t.id,decimals:t.decimals,service:service(chain)}];
  }));
}

return {initialDomains,service,destination,routes,pairs};
})();
const m2=(()=>{
// registry.js
const {routes,service,pairs,destination}=m1;

const schema='Order(bytes32 id,uint256 sourceChain,uint32 source,address sourceToken,address sourceSender,bytes32 sourceTx,uint256 logIndex,address asset,address beneficiary,uint256 gross,uint256 fee,uint256 net,uint256 deadline,bytes32 nonce,bytes32 application,uint256 burnAmount,uint256 maxFee,uint256 epoch,address emitter,address operator,bytes32 circleNonce,uint32 routeVersion,uint32 finality,bytes32 payloadHash)';
const orderType='struct Order {\n    '+schema.slice(6,-1).split(',').join(';\n    ')+';\n}';
const registryInterface=`
interface IRouteAuthority { function directory() external view returns(address); }
interface IRouteBook {
    function destinationChain() external view returns(uint256);
    function verifyQuorum(bytes32 d,bytes calldata sig) external view returns(address);
    function seed(uint256 selected,uint256 fast,uint256 cap) external;
    function change(uint32 d,address a,uint32 version,uint128 cap,uint8 action,bool fast) external;
    function legacy(uint32 d) external view returns(uint256,address,address,bool);
    function status(uint32 d,address a) external view returns(uint32,uint8);
    function reserve(bytes32 id) external;
    function release(bytes32 id) external;
    function validate(bytes32 id,bytes calldata m,address vault) external view returns(uint256,bytes32);
}`;

// Created by Governance on Arc. Each Evidence instance has a private namespace keyed by
// msg.sender. The directory has no call, approval, callback receiver or asset withdrawal API.
function registry(c){
 const check=ethers.utils.getAddress;
 const usdc=destination(c.chain);
 return `
${orderType}
interface ICircleTokens {
    function resolveTokenAddress(bytes32 tokenId) external view returns(address);
    function resolveTokenManager(bytes32 tokenId) external view returns(address);
}
interface ISignedOrigin {function emitter(uint256 chain) external view returns(address);function threshold() external view returns(uint256);function verifier(address who) external view returns(bool);function order(bytes32 id) external view returns(Order memory);}
contract TreasuryRouteRegistry {
    uint256 public constant destinationChain=${c.chain};
    address private constant USD=0x3600000000000000000000000000000000000000;
    address private constant TM=${check(usdc.messenger)};
    address private constant SERVICE=${check(service(c.chain))};
    struct Network {uint256 chain;address token;address messenger;address transmitter;bool fast;}
    struct Pair {address token;bytes32 tokenId;uint8 decimals;}
    struct Revision {uint128 cap;uint64 activated;bool fast;bytes32 identity;}
    struct Lane {uint32 version;uint8 state;uint256 gross;mapping(uint32=>Revision) revisions;}
    mapping(uint32=>Network) public networks;
    mapping(uint256=>bool) private chainUsed;
    mapping(uint256=>uint32) private domainOf;
    address private governor;
    bytes32 public controlReceipt;
    event NetworkAdded(uint32 indexed domain,uint256 indexed chain,bytes32 indexed review,address token,address messenger,address transmitter);
    // The remote deployments cannot be introspected from Arc. Require an explicit
    // review record, a separate Lane approval, and quorum on every signed order.
    function admitDomain(uint32 domain,uint256 chain,address token,address messenger,address transmitter,bytes32 review) external {
        require(msg.sender==governor && block.chainid==destinationChain && review!=0);
        require(domain>37 && networks[domain].chain==0 && !chainUsed[chain] && chain!=0);
        require(uint160(token)>65535 && uint160(messenger)>65535 && uint160(transmitter)>65535);
        require(token!=messenger && messenger!=transmitter && transmitter!=token);
        networks[domain]=Network(chain,token,messenger,transmitter,false);
        chainUsed[chain]=true;domainOf[chain]=domain;
        controlReceipt=keccak256(abi.encode(controlReceipt,msg.sender,keccak256(msg.data)));
        emit NetworkAdded(domain,chain,review,token,messenger,transmitter);
    }
    mapping(uint32=>mapping(address=>Pair)) public assets;
    event PairAdded(uint32 indexed domain,address indexed asset,bytes32 indexed tokenId,address source,bytes32 review);
    // Token IDs are permissionless. Governance must independently establish issuer,
    // remote token, manager policy, precision, liquidity and service availability.
    function admitPair(uint32 d,address asset,address source,bytes32 tokenId,uint8 decimals,bytes32 review) external {
        require(msg.sender==governor && block.chainid==destinationChain && review!=0);
        require(networks[d].chain!=0 && assets[d][asset].token==address(0));
        require(asset!=USD && source!=networks[d].token && uint160(source)>65535 && tokenId!=0 && decimals<=36);
        Pair memory p=Pair(source,tokenId,decimals);
        _resolve(asset,p);
        assets[d][asset]=p;
        controlReceipt=keccak256(abi.encode(controlReceipt,msg.sender,keccak256(msg.data)));
        emit PairAdded(d,asset,tokenId,source,review);
    }
    function _resolve(address asset,Pair memory p) private view {
        require(ICircleTokens(SERVICE).resolveTokenAddress(p.tokenId)==asset);
        require(ICircleTokens(SERVICE).resolveTokenManager(p.tokenId).code.length>0);
        require(ITokenDecimals(asset).decimals()==p.decimals);
    }
    mapping(address=>mapping(uint32=>mapping(address=>Lane))) private lanes;
    mapping(address=>bool) private seeded;
    event RouteChange(address indexed evidence,uint32 indexed domain,address indexed asset,uint32 version,uint8 state,uint256 cap,bool fast,bytes32 identity);
    constructor(){
        require(block.chainid==destinationChain);
        governor=msg.sender;
        uint256[50] memory known=[uint256(5042),5042002,${[...routes(5042),...routes(5042002)].map(x=>x.chain).join(',')}];
        for(uint256 i=0;i<known.length;++i)chainUsed[known[i]]=true;
${routes(c.chain).map(r=>'        domainOf['+r.chain+']='+r.domain+';networks['+r.domain+']=Network('+[r.chain,check(r.token),check(r.messenger),check(r.transmitter),r.fast].join(',')+');').join('\n')}
${pairs(c.chain).map(p=>'        assets['+p.domain+']['+check(p.token)+']=Pair('+[check(p.source),p.tokenId,p.decimals].join(',')+');').join('\n')}
    }
    function route(address evidence,uint32 domain,address asset,uint32 version) external view returns(Revision memory,uint32,uint8,uint256){
        Lane storage l=lanes[evidence][domain][asset];
        return(l.revisions[version],l.version,l.state,l.gross);
    }
    function status(uint32 d,address a) external view returns(uint32,uint8){
        Lane storage l=lanes[msg.sender][d][a];return(l.version,l.state);
    }
    function legacy(uint32 d) external view returns(uint256,address,address,bool){
        Network storage r=networks[d];
        return(r.chain,r.token,r.messenger,lanes[msg.sender][d][USD].state==1);
    }
    function seed(uint256 selected,uint256 fast,uint256 cap) external {
        require(!seeded[msg.sender] && cap<=type(uint128).max && (fast & ~selected)==0);
        seeded[msg.sender]=true;
        for(uint32 d=0;selected!=0;++d){
            if((selected&1)!=0){
                _change(d,USD,0,uint128(cap),0,(fast&1)!=0);
                _change(d,USD,1,0,1,false);
            }
            selected>>=1; fast>>=1;
        }
    }
    // 0 stage new revision, 1 activate, 2 suspend starts, 3 isolate mints, 4 retire.
    function change(uint32 d,address a,uint32 version,uint128 cap,uint8 action,bool fast) external {
        require(seeded[msg.sender]);
        _change(d,a,version,cap,action,fast);
    }
    function _change(uint32 d,address a,uint32 version,uint128 cap,uint8 action,bool fast) private {
        Network storage n=networks[d];
        Lane storage l=lanes[msg.sender][d][a];
        require(n.chain!=0 && version==l.version && l.state!=4 && action<=4);
        if(action==0){
            require(cap>0 && (!fast || (a==USD && n.fast)));
            Pair storage p=assets[d][a];
            if(a!=USD){require(p.token!=address(0));_resolve(a,p);}
            bytes32 lane=keccak256(abi.encode(block.chainid,address(this),msg.sender,d,a));
            bytes32 identity=keccak256(abi.encode(lane,n,p,cap,fast,version+1));
            l.revisions[++l.version]=Revision(cap,0,fast,identity);
            if(l.state!=3)l.state=2;
        }else{
            require(version!=0 && cap==0 && !fast);
            if(action==1){
                if(l.revisions[version].activated==0)l.revisions[version].activated=uint64(block.timestamp);
            }else if(action==4)require(l.gross==0);
            else require(l.state!=3 || action==3);
            l.state=action;
        }
        Revision storage v=l.revisions[l.version];
        emit RouteChange(msg.sender,d,a,l.version,l.state,v.cap,v.fast,v.identity);
    }
    function reserve(bytes32 id) external {
        Order memory o=ISignedOrigin(msg.sender).order(id);
        Lane storage l=lanes[msg.sender][o.source][o.asset];
        Network storage n=networks[o.source];
        require(o.sourceChain!=destinationChain && o.sourceChain!=0 && o.sourceTx!=0);
        require(o.application!=0 && o.emitter!=address(0) && o.nonce!=0);
        require(o.sourceToken!=address(0) && o.sourceSender!=address(0));
        if(o.routeVersion==0){
            // Independent funded settlement is never an alternative ingress to a Circle lane.
            require(o.asset!=USD && o.finality==0 && o.payloadHash==0 && o.circleNonce==0 && o.maxFee==0 && o.burnAmount==0);
            require(o.emitter==ISignedOrigin(msg.sender).emitter(o.sourceChain));
            uint32 known=domainOf[o.sourceChain];
            require(networks[known].chain!=o.sourceChain || (o.source==known && lanes[msg.sender][known][o.asset].version==0));
            return;
        }
        require(l.state==1 && l.version==o.routeVersion && o.sourceChain==n.chain);
        Revision storage v=l.revisions[l.version];
        require((l.gross+=o.gross)<=v.cap);
        require(o.finality==2000 || (o.finality==1000 && v.fast));
        if(o.asset==USD){
            require(o.emitter==n.messenger && o.sourceToken==n.token && o.payloadHash==0);
            require(o.burnAmount>=o.gross && o.maxFee<o.burnAmount && o.maxFee<=o.gross/10 && o.burnAmount-o.gross<=o.maxFee);
        }else{
            Pair storage p=assets[o.source][o.asset];
            _resolve(o.asset,p);
            require(o.emitter==SERVICE && o.sourceToken==p.token && o.payloadHash!=0);
            require(o.burnAmount==o.gross && o.maxFee==0);
        }
    }
    function release(bytes32 id) external {
        Order memory o=ISignedOrigin(msg.sender).order(id);
        lanes[msg.sender][o.source][o.asset].gross-=o.gross;
    }
    function _word(address a) private pure returns(bytes32){return bytes32(uint256(uint160(a)));}
    function validate(bytes32 id,bytes calldata m,address vault) external view returns(uint256,bytes32){
        Order memory o=ISignedOrigin(msg.sender).order(id);
        Lane storage l=lanes[msg.sender][o.source][o.asset];
        require(block.chainid==destinationChain && l.state!=3 && l.revisions[o.routeVersion].identity!=0);
        require(uint32(bytes4(m[:4]))==1 && uint32(bytes4(m[4:8]))==o.source && uint32(bytes4(m[8:12]))==26);
        require(bytes32(m[44:76])==_word(o.emitter) && uint32(bytes4(m[140:144]))==o.finality);
        uint32 executed=uint32(bytes4(m[144:148]));
        require(executed==2000 || (o.finality==1000 && executed==1000));
        bytes32 caller=bytes32(m[108:140]);
        if(o.asset!=USD){
            _resolve(o.asset,assets[o.source][o.asset]);
            require(bytes32(m[76:108])==_word(SERVICE) && (caller==0 || caller==_word(vault)));
            require(m.length>148 && keccak256(m[148:])==o.payloadHash);
            return (o.gross,_callback(o));
        }
        require(m.length==408 && bytes32(m[76:108])==_word(TM) && caller==_word(vault));
        require(uint32(bytes4(m[148:152]))==1 && bytes32(m[152:184])==_word(o.sourceToken));
        require(bytes32(m[184:216])==_word(vault) && bytes32(m[376:408])==id);
        require(bytes32(m[248:280])==_word(o.sourceSender));
        uint256 charged=uint256(bytes32(m[312:344]));
        require(charged<=o.maxFee && uint256(bytes32(m[280:312]))==o.maxFee && uint256(bytes32(m[216:248]))==o.burnAmount);
        uint256 expiry=uint256(bytes32(m[344:376]));
        require(expiry==0 || expiry>block.number);
        return (o.burnAmount-charged,0);
    }
    function verifyQuorum(bytes32 d,bytes calldata sig) external view returns(address admin){
        require(sig.length==65*(ISignedOrigin(msg.sender).threshold()+1));
        admin=ECDSA.recover(d,sig[:65]);
        address previous=address(0);
        for(uint256 j=65;j<sig.length;j+=65){
            address current=ECDSA.recover(d,sig[j:j+65]);
            require(current>previous && current!=admin && ISignedOrigin(msg.sender).verifier(current));
            previous=current;
        }
    }
    function _callback(Order memory o) private view returns(bytes32){
        return keccak256(abi.encodeWithSignature("executeWithCrossChainToken(uint32,bytes,bytes32,address,uint256,uint32,bytes)",
            o.source,abi.encodePacked(o.sourceSender),assets[o.source][o.asset].tokenId,o.asset,o.gross,uint32(2000),abi.encode(o.id)));
    }
}`;
}

return {schema,orderType,registryInterface,registry};
})();
const m3=(()=>{
// limits.js
// All UI amounts are strings. Legacy three-column rows are already in base units.
function governanceLimits(c){
 return `
    mapping(address=>uint256) public recognized;
    mapping(address=>bool) public enabled;
    mapping(address=>uint8) public precision;
    mapping(address=>uint256) public absoluteSingle;
    mapping(address=>uint256) public absoluteDay;
    mapping(bytes32=>bool) public recognizedReference;
    mapping(address=>uint256) public hardSingle;
    mapping(address=>uint256) public hardDay;
    mapping(address=>bytes32) public fundingVault;
    struct Brake {uint128 one;uint128 day;uint256 until;}
    mapping(address=>Brake) public brake;
    event Limits(address indexed asset,uint256 one,uint256 day,uint256 hardOne,uint256 hardDaily,bool enabled);
    event Restricted(address indexed asset,uint256 one,uint256 day,uint256 until,bytes32 reason);
    event Recognized(address indexed asset,uint256 amount,bytes32 indexed referenceId);
    event Recovered(address indexed asset,address indexed to,uint256 amount);
    event Funding(address indexed vault,address indexed asset,uint256 debited,uint256 credited);
    event Destination(address indexed vault,bytes32 fingerprint);
    function _read(address a) private view returns(uint256){
        if(a==address(0))return address(this).balance;
        require(a.codehash==tokenCode[a] && ITokenDecimals(a).decimals()==precision[a]);
        return IERC20(a).balanceOf(address(this));
    }
    function unreconciled(address a) external view returns(uint256){
        uint256 balance=_read(a);
        return balance>recognized[a]?balance-recognized[a]:0;
    }
    function _set(address a,uint256 one,uint256 day,bool active) private {
        require(accepted[a] && one>0 && one<=day && one<=hardSingle[a] && day<=hardDay[a]);
        maximum[a]=one;daily[a]=day;enabled[a]=active;
        emit Limits(a,one,day,hardSingle[a],hardDay[a],active);
    }
    function _asset(address a,uint256 one,uint256 day,uint8 decimals,uint256 ceiling,uint256 period) private {
        require(!accepted[a] && a!=address(this) && fundingVault[a]==0 && scanned[a]==0);
        ${c.arc?'require(a!=ARC_USDC);':''}
        if(a!=address(0)){
            require(a.code.length!=0);
            uint8 actual=ITokenDecimals(a).decimals();
            require(actual<=36 && (decimals==255 || actual==decimals));
            precision[a]=actual;
            tokenCode[a]=a.codehash;
            _read(a);
        }else precision[a]=18;
        require(ceiling<=period && period<=type(uint128).max);
        absoluteSingle[a]=ceiling; absoluteDay[a]=period;
        hardSingle[a]=ceiling; hardDay[a]=period;
        accepted[a]=true;
        _set(a,one,day,true);
    }
    function effective(address a) public view returns(uint256 one,uint256 day){
        if(!enabled[a])return(0,0);
        one=maximum[a];day=daily[a];
        Brake storage b=brake[a];
        if(block.timestamp<b.until){
            if(one>b.one)one=b.one;
            if(day>b.day)day=b.day;
        }
    }
    function restrict(address a,uint128 one,uint128 day,uint256 until,bytes32 reason) external nonReentrant {
        require(msg.sender==guardian && enabled[a] && reason!=0 && one<=day);
        (uint256 m,uint256 d)=effective(a);
        require(one<=m && day<=d && until>block.timestamp && until<=block.timestamp+3 days && until>=brake[a].until);
        brake[a]=Brake(one,day,until);
        emit Restricted(a,one,day,until,reason);
    }
    ${c.rolling?`// Include every overlapping hour. The oldest bucket is conservative by < 1 hour.
    function rollingSpent(address a) public view returns(uint256 total){
        uint256 h=block.timestamp/1 hours;
        for(uint256 j=0;j<=24 && j<=h;j++)total+=spent[a][h-j];
    }`:''}
    function _charge(address a,uint256 n) private {
        (uint256 one,uint256 day)=effective(a);
        require(n>0 && n<=one && _read(a)>=recognized[a]);
        recognized[a]-=n;
        ${c.rolling?'require(rollingSpent(a)+n<=day);spent[a][block.timestamp/1 hours]+=n;':'require((spent[a][block.timestamp/1 days]+=n)<=day);'}
    }
    function _policy(Proposal memory p) private {
        address a=p.target;Action k=p.action;
        if(k==Action.Register){
            (uint8 decimals,uint256 day,uint256 ceiling,uint256 period)=abi.decode(p.data,(uint8,uint256,uint256,uint256));
            require(decimals<=36 && period<=${c.newCap} * uint256(10)**decimals);
            _asset(a,p.value,day,decimals,ceiling,period);
        }else if(k==Action.Ceilings){
            uint256 day=abi.decode(p.data,(uint256));
            require(p.value<=day && p.value<=absoluteSingle[a] && day<=absoluteDay[a]);
            hardSingle[a]=p.value;
            hardDay[a]=day;
            _set(a,maximum[a],daily[a],enabled[a]);
        }else if(k==Action.Configure){
            _set(a,p.value,abi.decode(p.data,(uint256)),enabled[a]);
        }else if(k==Action.Activate){
            require(p.value<=1 && enabled[a]!=(p.value==1));
            // No debts accrue here. Unexecuted payments expire with this epoch.
            _read(a);
            _set(a,maximum[a],daily[a],p.value==1);
        }else if(k==Action.Recognize){
            require(accepted[a] && p.value>0 && (recognized[a]+=p.value)<=_read(a) && p.data.length==32 && bytes32(p.data)!=0);
            require(!recognizedReference[bytes32(p.data)]);
            recognizedReference[bytes32(p.data)]=true;
            emit Recognized(a,p.value,bytes32(p.data));
        }else if(k==Action.FundingRoute){
            require(p.value<=1 && !accepted[a] && a!=address(this));
            if(p.value==1){
                _direct(a);
                require(ITreasuryTarget(a).owner()==address(this));
                fundingVault[a]=a.codehash;
            }else delete fundingVault[a];
            emit Destination(a,fundingVault[a]);
        }else revert();
    }
    function _recover(Proposal memory p) private {
        address a=p.target;
        require(!accepted[a] && a!=address(this) && a.code.length>0 && p.value!=0);
        ${c.arc?'require(a!=ARC_USDC);':''}
        require(ITokenDecimals(a).decimals()<=36);
        _transfer(a,p.replacement,p.value);
        emit Recovered(a,p.replacement,p.value);
    }
    function _fund(Proposal memory p) private {
        address a=p.target;address dest=p.replacement;
        require(fundingVault[dest]!=0 && dest.codehash==fundingVault[dest]);
        ITreasuryTarget vault=ITreasuryTarget(dest);
        require(vault.owner()==address(this));
        uint256 n=p.value;
        _charge(a,n);
        address token=a;
        uint256 credit=n;
        ${c.arc?'if(a==address(0)){require(n%1e12==0);token=ARC_USDC;credit=n/1e12;}':''}
        uint256 beforeVault=vault.accounted(token);
        uint256 beforeBalance=vault.getVaultBalance(token);
        uint256 beforeFrom=_read(a);
        if(a==address(0))vault.fundCapital{value:n}(token,credit);
        else{
            IERC20 t=IERC20(a);
            require(t.allowance(address(this),dest)==0);
            t.forceApprove(dest,n);
            vault.fundCapital(token,n);
            t.forceApprove(dest,0);
            require(t.allowance(address(this),dest)==0);
        }
        require(_read(a)+n==beforeFrom && vault.getVaultBalance(token)==beforeBalance+credit);
        require(vault.accounted(token)==beforeVault+credit && dest.codehash==fundingVault[dest]);
        emit Funding(dest,a,n,credit);
    }`;
}

return {governanceLimits};
})();
const m4=(()=>{
// governance.js
const {registry}=m2;
const {governanceLimits}=m3;
const {methods}=m0;
// No arbitrary self-execution. Only named governance actions can mutate the policy.
function governance(c) {
  return `
${c.arc?registry(c):''}
interface ITokenDecimals {function decimals() external view returns(uint8);}
interface ITreasuryTarget {
    function getVaultBalance(address a) external view returns(uint256);
    function accounted(address a) external view returns(uint256);
    function fundCapital(address a,uint256 n) external payable;
    function controlReceipt() external view returns(bytes32);
    function owner() external view returns(address);
    function pendingOwner() external view returns(address);
    function isOperator(address) external view returns(bool);
    function authorizedDepositors(address) external view returns(bool);
    function turboFeeBps() external view returns(uint256);
    function broadPause() external view returns(bool);
    function stops() external view returns(uint256);
}
contract ${c.name} is ReentrancyGuard {
    using SafeERC20 for IERC20;
    enum Action { Transfer, Call, AddSigner, RemoveSigner, ReplaceSigner, Threshold, Route, Guardian, Resume, Register, Configure, Activate, Recognize, Recover, FundingRoute, Fund, Ceilings }
    struct Proposal {
        Action action;
        address target;
        address replacement;
        uint256 value;
        bytes data;
        uint256 epoch;
        uint256 votes;
        uint256 ready;
        uint256 expires;
        address proposer;
        bool closed;
    }
    mapping(uint256 => Proposal) private proposals;
    mapping(uint256 => mapping(address => bool)) public approved;
    mapping(address => bool) public signer;
    mapping(address => mapping(bytes4 => bool)) public route;
    mapping(address=>mapping(bytes4=>bytes32)) public pinned;
    mapping(uint256=>bytes32) public proposedCode;
    mapping(uint256=>bytes32) public proposedReceipt;
    mapping(address=>bytes32) private scanned;
    mapping(address=>bytes32) public tokenCode;
    function treasuryAuthority() external pure returns(bytes32){return keccak256("ContractForge Governance V4");}
    mapping(address => bool) public accepted;
    mapping(address => mapping(uint256 => uint256)) public spent;
    mapping(address => uint256) public maximum;
    mapping(address => uint256) public daily;
    uint256 public epoch = 1;
    uint256 public threshold = ${c.threshold};
    uint256 public count;
    uint256 public sequence;
    address public guardian = ${c.guardian};
    bool public paused;
    uint256 public constant DELAY = ${c.delay};
    uint256 public constant TTL = ${c.ttl};
    event Proposed(uint256 indexed id, address indexed proposer, Action action, address target, address replacement, uint256 value, bytes data, uint256 epoch, uint256 expires);
    event Vote(uint256 indexed id, address indexed signer, bool approved, uint256 ready);
    event Cancelled(uint256 indexed id, address indexed by);
    event Executed(uint256 indexed id, address indexed by);
    event Policy(uint256 indexed epoch, uint256 threshold, uint256 count);
    event Membership(address indexed account, bool active);
    event Route(address indexed target, bytes4 selector, bool enabled);
    event Emergency(address indexed guardian, bool paused);
    event Payment(address indexed token, address indexed recipient, uint256 amount);
    event Received(address indexed from, uint256 amount);

    ${c.arc?'address constant ARC_USDC=0x3600000000000000000000000000000000000000;':''}
    ${c.arc?'TreasuryRouteRegistry public directory;':''}
    constructor() {
        ${c.arc?'directory=new TreasuryRouteRegistry();':''}
        require(block.chainid == ${c.chain});
${c.signers.map(a=>'        _member('+a+', true);').join('\n')}
        require(threshold >= 2 && threshold <= count);
        _asset(address(0), ${c.max}, ${c.daily},18,${c.hardMax},${c.hardDaily});
${c.tokens.map(t=>'        _asset('+t.join(', ')+');').join('\n')}
${c.routes.map(t=>'        _route('+t.join(', ')+', true);').join('\n')}
        emit Policy(epoch, threshold, count);
    }
    receive() external payable { emit Received(msg.sender, msg.value); }
    modifier member() { require(signer[msg.sender]); _; }
    function _member(address a,bool yes) private {
        require(a != address(0) && a != address(this) && signer[a] != yes && (!yes || a!=guardian));
        signer[a] = yes;
        if (yes) count++; else count--;
        emit Membership(a,yes);
    }
    ${governanceLimits(c)}
    // Reject delegation opcodes on enrollment. PUSH operands are data, not instructions.
    // solc can place a referenced constant between INVALID and the IPFS
    // trailer. Never interpret the digest bytes as executable instructions.
    function _trailer(bytes memory code,uint256 start) private pure returns(bool){
        uint256 tail=code.length-start;
        if(tail!=53 && tail!=85)return false;
        bytes32 first;
        assembly ("memory-safe") { first := mload(add(add(code,32),start)) }
        if(tail==85){
            if(first!=keccak256("Turbo Bridge"))return false;
            start+=32;
        }
        bytes10 prefix;
        bytes7 suffix;
        assembly ("memory-safe") {
            prefix := mload(add(add(code,32),start))
            suffix := mload(add(add(code,74),start))
        }
        return prefix==hex"a2646970667358221220" && suffix==hex"64736f6c634300"
            && code[start+51]==0 && code[start+52]==0x33;
    }
    function _direct(address a) private view {
        bytes memory code=a.code;
        for(uint256 j=0;j<code.length;++j){
            uint8 op=uint8(code[j]);
            if(op==0xfe && _trailer(code,j+1))break;
            require(op!=0xf4 && op!=0xf2);
            if(op>=0x60 && op<=0x7f)j+=op-0x5f;
        }
    }
    function _length(bytes4 k) private pure returns(uint256) {
${Object.entries(methods).map(([sig,n])=>'        if(k==bytes4(keccak256("'+sig+'")))return '+(4+32*n)+';').join('\n')}
        return 0;
    }
    function _route(address a,bytes4 selector,bool yes) private {
        require(a != address(this) && !accepted[a] && selector != bytes4(0));
        ${c.arc?'require(a != 0x3600000000000000000000000000000000000000);':''}
        if(yes){
            require(a.code.length>0 && _length(selector)!=0);
            if(scanned[a]!=a.codehash){_direct(a);scanned[a]=a.codehash;}
            ITreasuryTarget(a).controlReceipt();
            pinned[a][selector]=a.codehash;
        } else delete pinned[a][selector];
        require(selector != IERC20.transfer.selector && selector != IERC20.approve.selector && selector != IERC20.transferFrom.selector);
        route[a][selector]=yes;
        emit Route(a,selector,yes);
    }
    function proposal(uint256 id) external view returns(Proposal memory) { return proposals[id]; }
    function pending(uint256 id) public view returns(bool) {
        Proposal storage p=proposals[id];
        return !p.closed && p.epoch==epoch && block.timestamp < p.expires;
    }
    function propose(Action action,address target,address replacement,uint256 value,bytes calldata data) external member nonReentrant returns(uint256 id) {
        if(action==Action.Call){
            require(value==0 && replacement==address(0) && data.length>=4);
            bytes4 k=bytes4(data[:4]);
            require(route[target][k] && pinned[target][k]==target.codehash && data.length==_length(k));
        }
        if(action==Action.Route)require(data.length==4 && value<=1 && (value==0 || target.code.length>0));
        id=++sequence;
        if(action==Action.Call)proposedReceipt[id]=ITreasuryTarget(target).controlReceipt();
        if(action==Action.Fund)proposedCode[id]=replacement.codehash;
        if(action==Action.Route || action==Action.Call || action==Action.Register || action==Action.FundingRoute || action==Action.Recover)proposedCode[id]=target.codehash;
        uint256 expiry=block.timestamp+TTL;
        proposals[id]=Proposal(action,target,replacement,value,data,epoch,0,0,expiry,msg.sender,false);
        emit Proposed(id,msg.sender,action,target,replacement,value,data,epoch,expiry);
    }
    function approve(uint256 id) external member nonReentrant {
        require(pending(id) && !approved[id][msg.sender]);
        Proposal storage p=proposals[id];
        approved[id][msg.sender]=true;
        if (++p.votes == threshold) p.ready=block.timestamp+DELAY;
        emit Vote(id,msg.sender,true,p.ready);
    }
    function revoke(uint256 id) external member nonReentrant {
        require(pending(id) && approved[id][msg.sender]);
        Proposal storage p=proposals[id];
        approved[id][msg.sender]=false;
        if (--p.votes < threshold) p.ready=0;
        emit Vote(id,msg.sender,false,p.ready);
    }
    function cancel(uint256 id) external nonReentrant {
        require(pending(id) && ((msg.sender==guardian && proposals[id].action==Action.Transfer) || msg.sender==proposals[id].proposer));
        proposals[id].closed=true;
        emit Cancelled(id,msg.sender);
    }
    function pause() external nonReentrant {
        require(msg.sender==guardian && !paused);
        paused=true;
        ++epoch;
        emit Emergency(guardian,true);
    }
    function _send(address a,address to,uint256 n) private {
        _charge(a,n);
        _transfer(a,to,n);
        emit Payment(a,to,n);
    }
    function _transfer(address a,address to,uint256 n) private {
        require(to!=address(0) && to!=address(this));
        if (a==address(0)) {
            (bool ok,)=to.call{value:n}("");
            require(ok);
        } else {

            IERC20 token=IERC20(a);
            uint256 beforeFrom=token.balanceOf(address(this));
            uint256 beforeTo=token.balanceOf(to);
            token.safeTransfer(to,n);
            require(token.balanceOf(to)==beforeTo+n && token.balanceOf(address(this))+n==beforeFrom);
        }
    }
    function _checkedCall(Proposal memory p) private {
        address a=p.target;
        ITreasuryTarget target=ITreasuryTarget(a);
        bytes4 k=bytes4(p.data);
        require(route[a][k] && a.codehash==pinned[a][k] && a.code.length!=0 && p.data.length==_length(k));
        bytes32 expected=keccak256(abi.encode(target.controlReceipt(),address(this),keccak256(p.data)));
        (bool ok,bytes memory result)=a.call(p.data);
        require(ok && result.length==0 && target.controlReceipt()==expected && a.codehash==pinned[a][k]);
        uint256 value;
        if(p.data.length>=36){
            bytes memory data=p.data;
            assembly ("memory-safe") { value := mload(add(data,36)) }
        }
        address user=address(uint160(value));
        if(k==bytes4(keccak256("pause()")))require(target.stops()&63==63);
        if(k==bytes4(keccak256("unpause()")))require(!ITreasuryTarget(a).broadPause());
        if(k==bytes4(keccak256("transferOwnership(address)")))require(target.pendingOwner()==user);
        if(k==bytes4(keccak256("acceptOwnership()")))require(target.owner()==address(this));
        if(k==bytes4(keccak256("setTurboFeeBps(uint256)")))require(target.turboFeeBps()==value);
        if(k==bytes4(keccak256("addOperator(address)")))require(target.isOperator(user));
        if(k==bytes4(keccak256("removeOperator(address)")))require(!target.isOperator(user));
        if(k==bytes4(keccak256("addAuthorizedDepositor(address)")))require(target.authorizedDepositors(user));
        if(k==bytes4(keccak256("removeAuthorizedDepositor(address)")))require(!target.authorizedDepositors(user));
    }
    function execute(uint256 id) external nonReentrant {
        Proposal memory p=proposals[id];
        require(pending(id) && p.votes>=threshold && block.timestamp>=p.ready);
        proposals[id].closed=true;
        Action k=p.action;
        address a=p.target;
        if (k==Action.Transfer) {
            require(!paused);
            _send(a,p.replacement,p.value);
        } else if (k==Action.Call) {
            // Revocation alone may cross a changed control receipt. A compromised
            // guardian must not be able to veto removal by repeatedly pausing.
            bool revokeRole;
            if(bytes4(p.data)==bytes4(keccak256("setRole(uint8,address,bool)")) && p.data.length==100){
                bytes memory payload=p.data;
                assembly ("memory-safe") { revokeRole := iszero(mload(add(payload,100))) }
            }
            if(paused && !revokeRole){
                bytes4 selector=bytes4(p.data);
                require(selector==bytes4(keccak256("pause()")) ||
                    selector==bytes4(keccak256("removeOperator(address)")) ||
                    selector==bytes4(keccak256("removeAuthorizedDepositor(address)")) ||
                    selector==bytes4(keccak256("unlockLiquidity(address,uint256,bytes32)")) ||
                    selector==bytes4(keccak256("schedule(bytes32)")) ||
                    selector==bytes4(keccak256("approveRecovery(bytes32,address,uint256,bytes32)")) ||
                    selector==bytes4(keccak256("correctBinding(bytes32,bytes32,bytes32)")));
            }
            require(a.codehash==proposedCode[id]);
            require(revokeRole || ITreasuryTarget(a).controlReceipt()==proposedReceipt[id]);
            _checkedCall(p);
            emit Policy(++epoch,threshold,count);
        } else if(k==Action.Fund){
            require(!paused && proposedCode[id]==p.replacement.codehash);
            _fund(p);
        } else if(k==Action.Recover){
            require(!paused && proposedCode[id]==a.codehash);
            _recover(p);
        } else {
            if(k>=Action.Register){
                if(k==Action.Register || (k==Action.FundingRoute && p.value==1))require(proposedCode[id]==a.codehash);
                _policy(p);
            }
            if (k==Action.AddSigner) _member(a,true);
            if (k==Action.RemoveSigner) _member(a,false);
            if (k==Action.ReplaceSigner) { _member(a,false); _member(p.replacement,true); }
            if (k==Action.Threshold) threshold=p.value;
            if (k==Action.Route) {
                require(p.value==0 || a.codehash==proposedCode[id]);
                _route(a,bytes4(p.data),p.value==1);
            }
            if (k==Action.Guardian) { require(a!=address(0) && a!=address(this) && !signer[a]); guardian=a; emit Emergency(a,paused); }
            if (k==Action.Resume) { require(paused); paused=false; emit Emergency(guardian,false); }
            require(threshold>=2 && threshold<=count && count<=32);
            emit Policy(++epoch,threshold,count);
        }
        emit Executed(id,msg.sender);
    }
}`;
}

return {governance};
})();
const m5=(()=>{
// control.js
// All time-locked changes are bound to their complete ABI calldata and the current policy epoch.
function controls(c){
 return `
    enum Domain { Intents, Reservations, Fulfillments, Deposits, Withdrawals, Rebalancing, Settlement, Reimbursement, Recovery }
    uint256 public stops=63;
    uint256 private incident;
    bool public broadPause=true;
    uint256 private generation;
    event Incident(uint8 indexed domain,bool blocked,bytes32 reason,address indexed actor);
    uint256 public policyVersion=1;
    uint256 public permissionEpoch=1;
    uint256 public feeVersion=1;
    uint256 public feeLimit=MAX_FEE;
    uint256 public lifetime=MAX_LIFETIME;
    uint256 public constant POLICY_DELAY=${c.policyDelay};
    mapping(bytes32=>uint256) public eta;
    mapping(address=>uint256) public outstanding;
    function depositLimit(address a) external view returns(uint256){return policies[a].deposit?policies[a].limits[7]:0;}
    mapping(address=>bool) public closed;
    bytes32 public controlReceipt;
    event Breaker(uint256 previous,uint256 current,address indexed caller);
    event Scheduled(bytes32 indexed key,uint256 ready);
    event Risk(address indexed asset,uint256 indexed version,uint256[10] beforePolicy,uint256[10] afterPolicy);
    event Closed(address indexed asset);
    event GlobalPolicy(uint256 version,uint256 oldFee,uint256 newFee,uint256 oldLife,uint256 newLife);
    function _active(uint256 mask) private view {require(stops & mask==0);}
    modifier open(uint256 mask){_active(mask);_;}
    function _stable() private view {require(!_reentrancyGuardEntered());}
    modifier stable(){_stable();_;}
    function _receipt() private {controlReceipt=keccak256(abi.encode(controlReceipt,msg.sender,keccak256(msg.data)));}
    function paused() external view returns(bool){return stops!=0;}
    function _stop(uint256 next) private {
        emit Breaker(stops,next,msg.sender);
        if((next & ~stops)!=0)++permissionEpoch;
        stops=next;
        emit Halt(msg.sender,next!=0);
        _receipt();
    }
    function pause() external stable {
        require(roles[Role.Guardian][msg.sender]||msg.sender==owner);
        broadPause=true;
        emit Incident(9,true,keccak256("exposure freeze"),msg.sender);
        _stop(stops|63);
    }
    function unpause() external {
        _checkOwner();
        broadPause=false;
        emit Incident(9,false,keccak256("resume exposure"),msg.sender);
        _stop(incident);
    }
    function setStop(uint8 domain,bool stop) external {respond(domain,stop,keccak256("manual control"));}
    function respond(uint8 domain,bool stop,bytes32 reason) public stable {
        require(reason!=0 && domain<9 && (msg.sender==owner || (stop && roles[Role.Guardian][msg.sender])));
        uint256 bit=1<<domain;
        incident=stop?incident|bit:incident & ~bit;
        emit Incident(domain,stop,reason,msg.sender);
        _stop(stop?stops|bit:stops & ~bit);
    }
    function consumeChange(address principal,bytes32 hash,bool rotation) external stable {
        require(msg.sender==address(evidence) && principal==owner);
        if(hash==0)++policyVersion;else _wait(hash);
        ++permissionEpoch;
        if(rotation)++generation;
    }

    function independent(address a) external view returns(bool){
        return a!=owner && a!=pendingOwner && occupied[a]==0 && a!=address(this);
    }
    function schedule(bytes32 callHash) external governance {
        bytes32 key=keccak256(abi.encode(callHash,policyVersion,owner));
        eta[key]=block.timestamp+POLICY_DELAY;
        emit Scheduled(key,eta[key]);
    }
    function _delay() private {_wait(keccak256(msg.data));}
    function _wait(bytes32 hash) private {
        bytes32 key=keccak256(abi.encode(hash,policyVersion,owner));
        require(eta[key]>0 && block.timestamp>=eta[key] && block.timestamp<eta[key]+7 days);
        delete eta[key];
        ++policyVersion;
    }
    function updateGlobal(uint256 cap,uint256 life) external governance {
        _delay();
        require(cap<=2000 && life>0 && life<=30 days);
        emit GlobalPolicy(policyVersion,feeLimit,cap,lifetime,life);
        feeLimit=cap;lifetime=life;
        ++feeVersion;
    }
    event AssetControl(address indexed token,uint256 ceiling,bool fulfillment);
    function addAsset(address a,uint8 decimals,uint128 ceiling,bytes32 fingerprint) external governance {
        _delay();
        Policy storage p=policies[a];
        require(a.code.length>0 && a!=address(this) && p.single==0 && ceiling>0 && a.codehash==fingerprint && decimals<=36);
        require(IMetadata(a).decimals()==decimals);
        tokenHash[a]=fingerprint;
        _balance(a,address(this));
        p.decimals=decimals;
        p.deposit=true;
        p.withdraw=true;
        p.single=ceiling;
        // Zero operating limits until the governance risk policy is executed.
        emit AssetControl(a,ceiling,false);
    }
    function setFulfillment(address a,bool enabled) external governance {
        _delay();
        Policy storage p=policies[a];
        require(!closed[a] && p.single!=0 && (!enabled || p.limits[5]>0));
        p.fulfill=enabled;
        ++permissionEpoch;
        emit AssetControl(a,p.single,enabled);
    }
    function applyRisk(address a,uint256[10] calldata x) external {
        require(msg.sender==address(evidence));
        Policy storage p=policies[a];
        Book storage b=_books[a];
        require(!closed[a] && x[7]<=p.single && x[8]<=p.single && x[5]<=p.single);
        require(b.locked+b.pending<=x[3] && b.pending<=x[4]);
        if(outstanding[a]!=0){
            require(x[0]==p.limits[0] && x[4]>=p.limits[4] && x[5]>=p.limits[5] && x[6]>=p.limits[6] && x[9]>=p.limits[9]);
        }
        emit Risk(a,policyVersion,p.limits,x);
        p.limits=x;
    }
    function reduceExposure(address a,uint256 cap) external only(Role.Guardian) stable {
        Policy storage p=policies[a];
        require(cap<p.limits[3] && cap>=_books[a].locked+_books[a].pending);
        uint256[10] memory old=p.limits;
        _receipt();
        p.limits[3]=cap;
        emit Risk(a,++policyVersion,old,p.limits);
    }
    function closeAsset(address a) external governance {
        _delay();
        require(!closed[a] && policies[a].single>0 && outstanding[a]==0 && _books[a].locked==0 && _books[a].pending==0);
        closed[a]=true;
        policies[a].limits[0]=0;
        policies[a].deposit=false;
        policies[a].fulfill=false;
        policies[a].withdraw=true;
        emit Closed(a);
    }
`;
}

return {controls};
})();
const m6=(()=>{
// fees.js
function ledger(c){
 return `
    bytes32 private constant TURBO=keccak256("Turbo Bridge");
    mapping(address=>mapping(bytes32=>uint256)) public earnedByModule;
    struct Receipt {
        address asset;
        bytes32 module;
        bytes32 application;
        bytes32 operation;
        address payer;
        uint256 version;
        uint256 due;
        uint256 received;
        uint256 refunded;
        uint256 withdrawn;
    }
    mapping(bytes32=>Receipt) private receipts;
    mapping(address=>uint256) public withdrawnRevenue;
    mapping(address=>uint256) public refundedRevenue;
    event Billed(bytes32 indexed key,bytes32 indexed app,bytes32 indexed operation,address asset,bytes32 module,address payer,uint256 due,uint256 version);
    event Disbursed(bytes32 indexed key,uint256 amount,bool refund);
    function receipt(bytes32 key) external view returns(Receipt memory){IReview(vault).accounted(address(0));return receipts[key];}
    function _bill(bytes32 key,Receipt memory r) private {
        require(r.payer!=address(0) && r.operation!=0 && receipts[key].payer==address(0));
        receipts[key]=r;
        emit Billed(key,r.application,r.operation,r.asset,r.module,r.payer,r.due,r.version);
    }
    function bill(address a,bytes32 module,bytes32 application,bytes32 operation,address payer,uint256 gross)
      external returns(bytes32 key) {
        IReview v=IReview(vault);
        v.accounted(a);
        require(v.roles(0,msg.sender) && v.stops()&8==0);
        require(module!=TURBO && application!=0 && gross<=type(uint128).max);
        key=keccak256(abi.encode(application,operation));
        uint256 rate=v.feeBps(a,module);
        uint256 due=gross*rate/10000;
        require(rate<=v.feeLimit() && due>0 && due<=v.depositLimit(a));
        _bill(key,Receipt(a,module,application,operation,payer,v.feeVersion(),due,0,0,0));
    }
    function charge(bytes32 id) external onlyVault {
        Order storage o=orders[id];
        ${c.cctp?`if(o.routeVersion!=0){
            (,uint8 state)=registry.status(o.source,o.asset);
            require(state!=3 && address(registry).codehash==registryCode);
        }`:''}
        _bill(keccak256(abi.encode(TURBO,id,vault)),Receipt(o.asset,TURBO,o.application,id,o.sourceSender,orderFeeVersion[id],o.fee,0,0,0));
    }
    function collect(address a,bytes32 m,bytes32 key,uint256 n,address payer) external onlyVault {
        Receipt storage r=receipts[key];
        require(m!=TURBO && r.module==m && r.asset==a && r.payer==payer);
        require((r.received+=n)<=r.due);
        earnedByModule[a][m]+=n;
    }
    function debit(bytes32 key,uint256 n,bool refund) external onlyVault returns(address a,address payer){
        Receipt storage r=receipts[key];
        a=r.asset;
        require(r.refunded+r.withdrawn+n<=r.received);
        if(refund){
            require(r.module!=TURBO);
            r.refunded+=n;refundedRevenue[a]+=n;
            payer=r.payer;
        }else{
            r.withdrawn+=n;withdrawnRevenue[a]+=n;
        }
        emit Disbursed(key,n,refund);
    }`;
}
function fees(native){
 return `
    function collectFee(address a,bytes32 module,bytes32 key,uint256 amount) external ${native?'payable ':''}open(8) nonReentrant {
        require(policies[a].deposit && amount<=policies[a].limits[7]);
        evidence.collect(a,module,key,amount,msg.sender);
        _pull(a,amount);
        _earn(a,module,key,amount);
    }
    function disburse(bytes32 key,uint256 n,bool refund) external governance open(16) nonReentrant {
        (address a,address payer)=evidence.debit(key,n,refund);
        require(policies[a].withdraw && n<=policies[a].limits[8]);
        if(!refund)emit RevenuePaid(a,n);
        _books[a].revenue-=n;
        _push(a,refund?payer:owner,n);
    }`;
}

return {ledger,fees};
})();
const m7=(()=>{
// quorum.js
// A non-custodial verifier. There is no path from this component to an asset transfer.
function quorum(c){
 return `
    mapping(address=>bool) public verifier;
    mapping(uint256=>address) public emitter;
    uint256 public threshold=${c.quorum};
    uint256 public count=${c.verifiers.length};
    mapping(bytes32=>uint256) public limit;
    mapping(bytes32=>uint256) public exposure;
    mapping(bytes32=>uint256) private orderFeeVersion;
    mapping(bytes32=>bytes32) public reservedNonce;
    mapping(bytes32=>bytes32) public approval;
    bytes32 public controlReceipt;
    event Verifiers(address indexed oldKey,address indexed newKey,uint256 quorum);
    event ScopeLimit(bytes32 indexed scope,uint256 previous,uint256 current);
    event RecoveryApproved(bytes32 indexed id,address indexed from,uint256 amount,bytes32 provenance);
    modifier policy(){
        IReview(vault).consumeChange(msg.sender,keccak256(msg.data),msg.sig==this.rotate.selector);
        _;
        controlReceipt=keccak256(abi.encode(controlReceipt,msg.sender,keccak256(msg.data)));
    }
    function updateRisk(address a,uint256[10] calldata x) external policy {
        require(x[2]<=x[0] && x[0]<=x[1]);
        for(uint256 j=0;j<10;j++)require(x[j]<=type(uint128).max);
        require(x[3]>=x[4] && x[4]>=x[5] && x[6]>=x[5]);
        require(x[7]>0 && x[8]>0 && x[9]>=x[8] && x[9]>=x[5]);
        IReview(vault).applyRisk(a,x);
    }
    function rotate(address previous,address next,uint256 quorum) external policy {
        if(previous!=address(0)){require(verifier[previous]);verifier[previous]=false;--count;}
        if(next!=address(0)){
            require(!verifier[next] && next!=previous && IReview(vault).independent(next));
            verifier[next]=true;++count;
        }

        require(quorum>=2 && quorum<=count && count<=8);
        threshold=quorum;
        emit Verifiers(previous,next,quorum);
    }
    function setScope(address asset,uint8 kind,bytes32 key,uint256 cap) external policy {
        require(kind<3 && cap<=type(uint128).max);
        bytes32 scope=keccak256(abi.encode(asset,kind,key));
        emit ScopeLimit(scope,limit[scope]==0?type(uint256).max:limit[scope]-1,cap);
        limit[scope]=cap+1;
    }
    function approveRecovery(bytes32 id,address from,uint256 amount,bytes32 provenance) external policy {
        require(from!=address(0) && amount!=0 && provenance!=0 && orders[id].id!=0);
        approval[id]=keccak256(abi.encode(from,amount,provenance));
        emit RecoveryApproved(id,from,amount,provenance);
    }
    function recover(bytes32 id,address from,uint256 n,bytes32 provenance) external onlyVault {
        require(approval[id]==keccak256(abi.encode(from,n,provenance)));
        delete approval[id];
    }
    function _reserve(Order memory o,uint256 cap,bool add) private {
        bytes32[3] memory keys=[o.application,bytes32(o.sourceChain),bytes32(uint256(uint160(o.operator)))];
        for(uint8 i=0;i<3;i++){
            bytes32 scope=keccak256(abi.encode(o.asset,i,keys[i]));
            if(add){
                uint256 ceiling=limit[scope];
                require((exposure[scope]+=o.gross)<=(ceiling==0?cap:ceiling-1));
            }else exposure[scope]-=o.gross;
        }
    }
    function release(bytes32 id,bool paid) external onlyVault {
        Order memory o=orders[id];
        _reserve(o,0,false);
        ${c.cctp?'if(o.routeVersion!=0)registry.release(id);':''}
        if(paid){
            receipts[keccak256(abi.encode(TURBO,id,vault))].received=o.fee;
            earnedByModule[o.asset][TURBO]+=o.fee;
        }
    }
${c.cctp?'':`    function _verifyQuorum(bytes32 d,bytes calldata sig) private view returns(address admin){
        require(sig.length==65*(threshold+1));
        admin=ECDSA.recover(d,sig[:65]);
        address previous;
        for(uint256 j=65;j<sig.length;j+=65){
            address current=ECDSA.recover(d,sig[j:j+65]);
            require(current>previous && current!=admin && verifier[current]);
            previous=current;
        }
    }`}`;
}

return {quorum};
})();
const m8=(()=>{
// evidence.js
const {ledger}=m6;
const {quorum}=m7;
// The evidence contract has no spending authority. Only the deploying vault can consume orders.
const {schema,orderType,registryInterface}=m2;

function evidence(c){
 return `
${orderType}
${c.cctp?registryInterface:''}
interface IReview {
    function applyRisk(address a,uint256[10] calldata x) external;
    function owner() external view returns(address);
    function intentState(bytes32 id) external view returns(uint8);

    function register(bytes32,address,address,address,uint256,uint256,uint256) external returns(uint256,uint256);
    function roles(uint8,address) external view returns(bool);
    function permissionEpoch() external view returns(uint256);
    function feeBps(address,bytes32) external view returns(uint256);
    function feeLimit() external view returns(uint256);
    function feeVersion() external view returns(uint256);
    function depositLimit(address) external view returns(uint256);
    function stops() external view returns(uint256);
    function accounted(address a) external view returns(uint256);

    function consumeChange(address principal,bytes32 hash,bool rotation) external;
    function independent(address a) external view returns(bool);
}
contract TreasuryEvidence {
    ${quorum(c)}
    ${ledger(c)}
    address public immutable vault;
    bytes32 public immutable separator;
    bytes32 public constant TYPEHASH=keccak256("${schema}");
    mapping(bytes32=>bool) public consumed;
    mapping(bytes32=>bool) public nonces;
    mapping(bytes32=>Order) private orders;
    ${c.cctp?'IRouteBook public registry; bytes32 private registryCode;':''}
    mapping(bytes32=>bytes32) public expected;
    mapping(bytes32=>bytes32) public assigned;
    event Bound(bytes32 indexed id,bytes32 indexed operation,bytes32 indexed digest,address signer);
    event Replaced(bytes32 indexed id,bytes32 indexed previous,bytes32 indexed next);
    event MessageBound(bytes32 indexed id,bytes32 indexed nonce);
    event RouteStatus(uint32 indexed domain,bool enabled);
    modifier onlyVault(){require(msg.sender==vault);_;}
    constructor(${c.cctp?'address directory':''}){
        vault=msg.sender;
${c.verifiers.map(v=>'        verifier['+v+']=true;').join('\n')}
${c.emitters.map(([id,v])=>'        emitter['+id+']='+v+';').join('\n')}
        separator=keccak256(abi.encode(
            keccak256("EIP712Domain(string name,string version,uint256 chainId,address verifyingContract)"),
            keccak256("ContractForge Treasury"),keccak256("4"),block.chainid,msg.sender));
${c.cctp?`        registry=IRouteBook(directory);
        require(registry.destinationChain()==block.chainid);
        registryCode=directory.codehash;
        registry.seed(${c.mask},${c.fastMask},${c.routeCap});`:''}
    }
    ${c.cctp?`
    function routes(uint32 d) external view returns(uint256,address,address,bool){return registry.legacy(d);}
    function setRoute(uint32 d,bool enabled) external {
        (uint32 version,)=registry.status(d,0x3600000000000000000000000000000000000000);
        configureRoute(d,0x3600000000000000000000000000000000000000,version,0,enabled?1:2,false);
        emit RouteStatus(d,enabled);
    }
    function configureRoute(uint32 d,address asset,uint32 version,uint128 cap,uint8 action,bool fast) public {
        IReview v=IReview(vault);
        require(address(registry).codehash==registryCode);
        v.accounted(asset);
        if(msg.sender==v.owner()){
            v.consumeChange(msg.sender,(action==2||action==3)?bytes32(0):keccak256(msg.data),false);
        }else require((action==2||action==3) && v.roles(1,msg.sender));
        controlReceipt=keccak256(abi.encode(controlReceipt,msg.sender,keccak256(msg.data)));
        registry.change(d,asset,version,cap,action,fast);
    }
`:''}
    function order(bytes32 id) external view returns(Order memory){return orders[id];}
    function digest(Order calldata o) public view returns(bytes32){
        return keccak256(abi.encodePacked(hex"1901",separator,keccak256(abi.encode(TYPEHASH,o))));
    }
    function authorize(Order calldata o,bytes calldata signature) external {
        IReview v=IReview(vault);
        require(o.id!=0 && o.beneficiary!=address(0) && o.beneficiary!=vault && o.deadline>block.timestamp);
        require(o.epoch==v.permissionEpoch() && v.roles(3,o.operator));
        require(block.chainid==${c.chain});
        ${c.cctp?'':`require(o.sourceChain!=0 && o.sourceChain!=block.chainid && o.sourceTx!=0);
        require(o.application!=0 && o.emitter!=address(0));
        require(o.sourceSender!=address(0) && o.sourceToken!=address(0) && o.nonce!=0);`}
        require(o.net+o.fee==o.gross && o.net>0 && orders[o.id].id==0);
        bytes32 op=keccak256(abi.encode(o.sourceChain,o.sourceTx,o.logIndex));
        require(!consumed[op] && !nonces[o.nonce]);
        bytes32 d=digest(o);
        address signer=${c.cctp?'registry.verifyQuorum':'_verifyQuorum'}(d,signature);
        require(v.roles(0,signer));
        consumed[op]=true;
        nonces[o.nonce]=true;
        orders[o.id]=o;
        ${c.cctp?`require(address(registry).codehash==registryCode);
        if(o.routeVersion!=0){
            require(o.circleNonce!=0 && reservedNonce[o.circleNonce]==0);
            reservedNonce[o.circleNonce]=o.id;
        }
        registry.reserve(o.id);`:`
        require(o.routeVersion==0 && o.finality==0 && o.payloadHash==0 && o.emitter==emitter[o.sourceChain] && o.circleNonce==0 && o.maxFee==0 && o.burnAmount==0);`}
        _register(o);
        emit Bound(o.id,op,d,signer);
    }
    function _register(Order calldata o) private {
        (uint256 cap,uint256 version)=IReview(vault).register(o.id,o.asset,o.beneficiary,o.operator,o.gross,o.fee,o.deadline);
        orderFeeVersion[o.id]=version;
        _reserve(o,cap,true);
    }
    ${c.cctp?`
    mapping(bytes32=>bool) public usedNonce;
    function bindMessage(bytes32 id,bytes32 nonce) external {
        IReview v=IReview(vault);
        require(v.roles(0,msg.sender) && (v.stops()&256)==0 && (v.intentState(id)==2 || v.intentState(id)==3));
        require(reservedNonce[nonce]==id && nonce!=0 && assigned[nonce]==0 && expected[id]==0 && orders[id].burnAmount!=0);
        assigned[nonce]=id;
        expected[id]=nonce;
        emit MessageBound(id,nonce);
    }
    // Keep the prior nonce assigned forever, even after correction.
    function correctBinding(bytes32 id,bytes32 oldNonce,bytes32 next) external policy {
        require(IReview(vault).stops()&256==0 && !usedNonce[oldNonce]);
        require(oldNonce!=0 && expected[id]==oldNonce && next!=0 && assigned[next]==0 && reservedNonce[next]==0);
        reservedNonce[next]=id;
        expected[id]=next;
        assigned[next]=id;
        emit Replaced(id,oldNonce,next);
    }
    function verify(bytes32 id,bytes calldata m) external onlyVault returns(uint256 received,bytes32 nonce,bytes32 hook) {
        nonce=bytes32(m[12:44]);
        require(nonce!=0 && nonce==expected[id] && assigned[nonce]==id && address(registry).codehash==registryCode);
        require(!usedNonce[nonce] && ITransmitter(${c.transmitter}).usedNonces(nonce)==0);
        usedNonce[nonce]=true;
        (received,hook)=registry.validate(id,m,vault);
    }`:''}
}
`;
}

return {evidence};
})();
const m9=(()=>{
// settlement.js
const {service}=m1;
function settlement(c) {
  return `
    enum Resolution { None, Due, Partial, Funded, Finalized }
    struct Reconciliation {uint256 paidAt; uint256 received; uint256 excess; Resolution status;}
    mapping(bytes32=>Reconciliation) private _progress;
    mapping(address=>uint256) public escrowed;
    mapping(address=>uint256) public surplus;
    event Credit(bytes32 indexed id,bytes32 indexed proof,uint256 amount,uint256 received,uint256 excess);
    function progress(bytes32 id) external view stable returns(Reconciliation memory){return _progress[id];}
    function _credit(bytes32 id,bytes32 proof,uint256 n) private {
        Intent storage i=intents[id];
        Reconciliation storage r=_progress[id];
        require(n>0 && proof!=0 && !usedProof[proof]);
        usedProof[proof]=true;
        if(i.proof==0)i.proof=proof;
        uint256 due=i.gross-r.received;
        uint256 credited=n>due?due:n;
        r.received+=credited;
        r.excess+=n-credited;
        surplus[i.asset]+=n-credited;
        escrowed[i.asset]+=credited;
        if(credited>0)r.status=r.received==i.gross?Resolution.Funded:Resolution.Partial;
        emit Credit(id,proof,n,r.received,r.excess);
        if(r.status==Resolution.Funded && (stops&64)==0)_settle(id);
    }
    function finalize(bytes32 id) external open(64) nonReentrant {_settle(id);}
    function _settle(bytes32 id) private {
        Intent storage i=intents[id];
        Reconciliation storage r=_progress[id];
        require(_state[id]==State.Fulfilled && r.status==Resolution.Funded && r.received==i.gross);
        require(_balance(i.asset,address(this))>=_capital[i.asset]);
        r.status=Resolution.Finalized;
        _state[id]=State.Settled;
        escrowed[i.asset]-=i.gross;
        evidence.release(id,true);
        outstanding[i.asset]--;
        Book storage b=_books[i.asset];
        b.pending-=i.gross;
        b.retained-=i.fee;
        b.reimbursed+=i.gross;

        _earn(i.asset,TURBO,id,i.fee);
        emit Reimbursed(id,i.asset,i.proof,i.gross);
        emit IntentSettled(id);
    }
    event Restored(bytes32 indexed id,address indexed asset,address indexed from,uint256 amount,bytes32 provenance);
    function restore(bytes32 id,uint256 n,bytes32 provenance) external ${c.assets.some(a=>a.native)?'payable ':''}open(384) nonReentrant {
        evidence.recover(id,msg.sender,n,provenance);
        address a=intents[id].asset;
        _fund(a,n,id);
        emit Restored(id,a,msg.sender,n,provenance);
    }
    function settleLiquidity(address asset,uint256 amount,bytes32 intentId) external only(Role.Settlement) open(128) nonReentrant {
        require(asset!=address(0));
        ${c.cctp?'if(asset==USDC)require(_progress[intentId].status==Resolution.Partial);':''}
        _fund(asset,amount,intentId);
    }
${c.assets.some(a=>a.native)?`    function settleNative(bytes32 id) external payable only(Role.Settlement) open(128) nonReentrant {
        _fund(address(0),msg.value,id);
    }`:''}
    function _fund(address a,uint256 n,bytes32 id) private {
        Intent storage i=intents[id];
        require(_state[id]==State.Fulfilled && i.asset==a);
        uint256 prior=_progress[id].received;
        if(prior!=0)require((stops&256)==0);
        require(n<=i.gross-prior);
        _pull(a,n);
        _credit(id,keccak256(abi.encode("funded",address(this),block.chainid,id,a,n,msg.sender,prior)),n);
    }
${c.cctp?`
    address public constant TRANSMITTER=${c.transmitter};
    address public constant MESSENGER=${c.messenger};

    bytes32 private dependencies;
    bytes32 private pendingHook;
    address private constant SERVICE=${ethers.utils.getAddress(service(c.chain))};
    // Only the exact ABI-encoded executeWithCrossChainToken payload committed by
    // the registry is accepted. No forwarding or user-chosen target.
    fallback(bytes calldata input) external returns(bytes memory){
        require(msg.sender==SERVICE && pendingHook!=0 && pendingHook==keccak256(input));
        delete pendingHook;
        return abi.encode(keccak256("circle-cctpx-execute-success"));
    }
    event Mint(bytes32 indexed id,bytes32 indexed nonce,bytes32 indexed messageHash);
    function _dependencies() private view returns(bytes32){
        return keccak256(abi.encode(TRANSMITTER.codehash,MESSENGER.codehash,USDC.codehash,SERVICE.codehash));
    }
    function receiveCctp(bytes32 id,bytes calldata m,bytes calldata attestation) external only(Role.Settlement) open(128) nonReentrant {
        require((_state[id]==State.Fulfilled || _state[id]==State.Settled) && attestation.length>0);
        require(dependencies==_dependencies());
        address asset=intents[id].asset;
        (uint256 n,bytes32 nonce,bytes32 hook)=evidence.verify(id,m);
        pendingHook=hook;
        uint256 held=_balance(asset,address(this));
        require(ITransmitter(TRANSMITTER).receiveMessage(m,attestation));
        require(ITransmitter(TRANSMITTER).usedNonces(nonce)==1);
        require(pendingHook==0 && dependencies==_dependencies() && _balance(asset,address(this))==held+n);
        _capital[asset]+=n;
        bytes32 proof=keccak256(m);
        _credit(id,proof,n);
        emit Mint(id,nonce,proof);
    }`:''}`;
}

return {settlement};
})();
const m10=(()=>{
// vault.js
const {controls}=m5;
const {fees}=m6;
const {evidence}=m8;
const {settlement}=m9;

function vault(c) {
  // Emit each distinct rate table once. Calls are constructor-only, so the
  // optimizer can omit all initialization helpers from deployed bytecode.
  const rates=new Map();
  const init=c.assets.map(a=>{
    const key=a.fees.map(([module,bps])=>module+'='+bps).join('|');
    if(!rates.has(key))rates.set(key,{index:rates.size,entries:a.fees});
    const limits=[5,6,7,10,11,12,8,8,9].map(i=>a.values[i]);
    return `        _register(${a.token},"${a.symbol}",Policy(${a.values.slice(0,4).join(',')},${a.structural},[uint256(${a.values[4]}),${limits.join(',')}]));
        _fees${rates.get(key).index}(${a.token});`;
  });
  const native=c.assets.some(a=>a.native);
  const legacy=c.assets.filter(a=>['USDC','EURC','cirBTC'].includes(a.symbol)&&!a.native);
  const turbo=legacy.find(a=>a.symbol==='USDC')?.token||c.assets[0].token;
  return `
${evidence(c)}
interface IMetadata { function decimals() external view returns(uint8); }
interface IAuthority {function treasuryAuthority() external view returns(bytes32);}
interface ITransmitter { function usedNonces(bytes32 nonce) external view returns(uint256); function receiveMessage(bytes calldata message, bytes calldata attestation) external returns(bool); }

contract ${c.name} is ReentrancyGuard {
    using SafeERC20 for IERC20;
    struct Policy {
        uint8 decimals;
        bool deposit;
        bool withdraw;
        bool fulfill;
        uint256 single;
        uint256[10] limits;
    }
    struct Book {
        uint256 deposits;
        uint256 withdrawn;
        uint256 locked;
        uint256 pending;
        uint256 retained;
        uint256 payments;
        uint256 reimbursed;
        uint256 earned;
        uint256 revenue;
    }
    struct Intent {
        address asset;
        address beneficiary;
        uint256 gross;
        uint256 fee;
        uint256 net;
        uint256 deadline;

        bytes32 proof;
        bool locked;
        address operator;
        uint256 epoch;
    }
    enum State { None, Created, Fulfilled, Settled, Failed }
    enum Role { Admin, Guardian, Depositor, Operator, Settlement, Rebalancer }
    address public owner;
    address public pendingOwner;
    TreasuryEvidence public evidence;
    mapping(address=>uint256) private _capital;
    function accounted(address a) external view stable returns(uint256){return _capital[a];}
    mapping(address=>bytes32) private tokenHash;

    ${controls(c)}
    ${fees(native)}
    uint256 private constant MAX_FEE = ${c.cap};
    uint256 private constant MAX_LIFETIME = ${c.life};
    bytes32 public constant TURBO = keccak256("Turbo Bridge");
    address private constant PRIMARY = ${turbo};
${legacy.map(a=>'    address public constant '+a.symbol.toUpperCase()+' = '+a.token+';').join('\n')}
    mapping(Role=>mapping(address=>bool)) public roles;
    mapping(address=>uint8) private occupied;
    mapping(address=>bool) public destinations;
    mapping(address=>Policy) private policies;
    mapping(address=>Book) private _books;
    mapping(address=>mapping(uint256=>uint256)) public dailyOut;
    mapping(address=>mapping(uint256=>uint256)) public dailyPaid;
    mapping(bytes32=>Intent) private intents;
    mapping(bytes32=>State) private _state;

    mapping(bytes32=>bool) public usedProof;
    mapping(address=>mapping(bytes32=>uint256)) public feeBps;

    event Deposited(address indexed asset,address indexed from,uint256 amount);
    event Withdrawn(address indexed asset,address indexed to,uint256 amount);
    event LiquidityLocked(address indexed asset,uint256 amount,bytes32 indexed intentId);
    event LiquidityUnlocked(address indexed asset,uint256 amount,bytes32 indexed intentId);
    event IntentCreated(bytes32 indexed intentId,address indexed user,address asset,uint256 amount);
    event IntentFulfilled(bytes32 indexed intentId,address indexed recipient,address asset,uint256 amount);
    event IntentSettled(bytes32 indexed intentId);
    event IntentFailed(bytes32 indexed intentId,string reason);
    event FeesCollected(address indexed asset,uint256 amount);
    event TurboFeeCollected(bytes32 indexed intentId,address indexed asset,uint256 feeAmount);
    event OperatorAdded(address indexed operator);
    event OperatorRemoved(address indexed operator);
    event TurboFeeUpdated(uint256 oldBps,uint256 newBps);
    event Ownership(address indexed current,address indexed proposed);
    event Permission(Role indexed role,address indexed account,bool enabled);
    event Destination(address indexed account,bool enabled);
    event Halt(address indexed actor,bool paused);
    event Rebalanced(address indexed asset,address indexed destination,uint256 amount);
    event Reimbursed(bytes32 indexed id,address indexed asset,bytes32 indexed proof,uint256 amount);
    event FeeRate(address indexed asset,bytes32 indexed module,uint256 bps);
    event Revenue(address indexed asset,bytes32 indexed module,bytes32 indexed referenceId,uint256 fee);
    event RevenuePaid(address indexed asset,uint256 amount);
    event Asset(address indexed asset,string symbol,uint8 decimals);

    function _checkOwner() private view {require(msg.sender==owner && !_reentrancyGuardEntered());}
    modifier governance(){ _checkOwner(); _; _receipt(); }
    function _checkRole(Role role) private view {require(roles[role][msg.sender]);}
    modifier only(Role role){ _checkRole(role); _; }
    function books(address a) external view stable returns(Book memory){return _books[a];}
    function intentState(bytes32 id) external view stable returns(State){return _state[id];}
    constructor(${c.linked?"address initialGovernance":""}) {
        require(block.chainid==${c.chain});
        ${c.linked?'require(initialGovernance!=address(0));':''}
        evidence=new TreasuryEvidence(${c.cctp?'IRouteAuthority('+c.owner+').directory()':''});
        owner=${c.owner};
        ${c.linked||c.cctp?'require(IAuthority(owner).treasuryAuthority()==keccak256("ContractForge Governance V4"));':''}
        require(!evidence.verifier(owner) && owner!=address(this) ${c.contractOwner?'&& owner.code.length>0':''});
        emit Ownership(owner,address(0));
${c.roles.map(([k,v])=>'        _role(Role.'+k+','+v+',true);').join('\n')}
${c.destinations.map(v=>'        _destination('+v+',true);').join('\n')}
${init.join('\n')}
${c.cctp?'        require(TRANSMITTER.code.length>0 && MESSENGER.code.length>0);dependencies=_dependencies();':''}
    }
${Array.from(rates.values(),({index,entries})=>`    function _fees${index}(address asset) private {
${entries.map(([k,v])=>'        _rate(asset,keccak256("'+k+'"),'+v+');').join('\n')}
    }`).join('\n')}
    function _register(address a,string memory symbol,Policy memory p) private {
        require(policies[a].single==0 && p.single>0);
        if(a!=address(0)) {
            require(a.code.length>0 && IMetadata(a).decimals()==p.decimals);
            IERC20(a).balanceOf(address(this));
        }
        policies[a]=p;
        tokenHash[a]=a.codehash;

        emit Asset(a,symbol,p.decimals);
    }
    function policy(address a) external view returns(Policy memory){return policies[a];}
    function _eligible(address a) private view {
        require(a!=address(0) && a!=address(this) && a!=owner && occupied[a]==0 && !evidence.verifier(a));
    }
    function transferOwnership(address next) external governance {
        _eligible(next);
        ${c.contractOwner?"require(next.code.length>0);":""}
        if(next.code.length>0)require(IAuthority(next).treasuryAuthority()==keccak256("ContractForge Governance V4"));
        pendingOwner=next;
        emit Ownership(owner,next);
    }
    function acceptOwnership() external stable {
        require(msg.sender==pendingOwner && !evidence.verifier(msg.sender));
        owner=msg.sender;
        ++permissionEpoch;++policyVersion;_receipt();
        pendingOwner=address(0);
        emit Ownership(owner,address(0));
    }
    function cancelOwnershipTransfer() external governance {
        pendingOwner=address(0);
        emit Ownership(owner,address(0));
    }
    function _role(Role r,address a,bool yes) private {
        require(roles[r][a]!=yes);
        if(yes){
            require(a!=pendingOwner);
            _eligible(a);
        }
        occupied[a]=yes?1:0;
        if(!yes && (r==Role.Admin || r==Role.Operator))++generation;
        roles[r][a]=yes;
        ++permissionEpoch;
        emit Permission(r,a,yes);
        if(r==Role.Operator){
            if(yes) emit OperatorAdded(a); else emit OperatorRemoved(a);
        }
    }
    function setRole(Role r,address a,bool yes) external governance { _role(r,a,yes); }
    function addOperator(address a) external governance { _role(Role.Operator,a,true); }
    function removeOperator(address a) external governance { _role(Role.Operator,a,false); }
    function operators(address a) external view returns(bool){return roles[Role.Operator][a];}
    function isOperator(address a) external view returns(bool){return roles[Role.Operator][a];}
    function addAuthorizedDepositor(address a) external governance { _role(Role.Depositor,a,true); }
    function removeAuthorizedDepositor(address a) external governance { _role(Role.Depositor,a,false); }
    function authorizedDepositors(address a) external view returns(bool){return roles[Role.Depositor][a];}
    function _destination(address to,bool yes) private {
        require(to!=address(0) && to!=address(this));
        destinations[to]=yes;
        emit Destination(to,yes);
    }
    function setDestination(address to,bool yes) external governance {_destination(to,yes);}
    function _rate(address a,bytes32 module,uint256 bps) private {
        require(policies[a].single!=0 && bps<=feeLimit && module!=0);
        if(a==PRIMARY && module==TURBO) emit TurboFeeUpdated(feeBps[a][module],bps);
        ++feeVersion;
        feeBps[a][module]=bps;
        emit FeeRate(a,module,bps);
    }
    function setFee(address a,bytes32 module,uint256 bps) external governance {_rate(a,module,bps);}
    function setTurboFeeBps(uint256 bps) external governance {_rate(PRIMARY,TURBO,bps);}
    function turboFeeBps() external view returns(uint256){return feeBps[PRIMARY][TURBO];}
    function _earn(address a,bytes32 module,bytes32 id,uint256 fee) private {
        if(fee==0) return;
        _books[a].earned+=fee;
        _books[a].revenue+=fee;

        emit Revenue(a,module,id,fee);
        emit FeesCollected(a,fee);
        if(module==TURBO) emit TurboFeeCollected(id,a,fee);
    }
    function _balance(address a,address who) private view returns(uint256) {
        if(a!=address(0))require(a.codehash==tokenHash[a]);
        return ${native?"a==address(0)?who.balance:":""}IERC20(a).balanceOf(who);
    }
    function getVaultBalance(address a) public view stable returns(uint256){
        require(policies[a].single>0);
        return _balance(a,address(this));
    }
    function _coverage(address a,uint256 floor) private view returns(bool,uint256){
        Book storage b=_books[a];
        uint256 held=_capital[a];
        uint256 committed=b.locked+b.retained+b.revenue+floor+escrowed[a]+surplus[a];
        if(_balance(a,address(this))<held || held<committed)return(false,0);
        return(true,held-committed);
    }
    function _free(address a,uint256 floor) private view returns(uint256 free){
        (,free)=_coverage(a,floor);
    }
    function getAvailableLiquidity(address a) public view stable returns(uint256){return _free(a,policies[a].limits[0]);}
    function getAssetData(address a) external view returns(uint256 totalDeposited,uint256 available,uint256 locked,uint256 pendingSettlement,uint256 feesEarned){
        Book storage b=_books[a];
        return (b.deposits,getAvailableLiquidity(a),b.locked,b.pending,b.earned);
    }
    function emergency(address a) external view stable returns(bool){return _free(a,0)<=policies[a].limits[2];}
    function _pull(address a,uint256 n) private {
        require(n!=0 && n<=policies[a].single);
        _capital[a]+=n;
        ${native?`if(a==address(0)){require(msg.value==n);return;}
        require(msg.value==0);`:''}
        uint256 beforeBalance=_balance(a,address(this));
        uint256 beforeUser=_balance(a,msg.sender);
        IERC20(a).safeTransferFrom(msg.sender,address(this),n);
        require(_balance(a,address(this))==beforeBalance+n && _balance(a,msg.sender)+n==beforeUser);
    }
    function _push(address a,address to,uint256 n) private {
        Policy storage p=policies[a];
        require(to!=address(this) && to!=address(0) && n>0 && n<=p.single);
        require((dailyOut[a][block.timestamp/1 days]+=n)<=p.limits[9]);
        uint256 beforeBalance=_balance(a,address(this));
        require(beforeBalance>=_capital[a]);
        _capital[a]-=n;
        ${native?`if(a==address(0)){
            (bool ok,)=to.call{value:n}("");
            require(ok);
        }else`:''}{
            _tokenOut(a,to,n);
        }
        require(_balance(a,address(this))+n==beforeBalance);
    }
    function _tokenOut(address a,address to,uint256 n) private {
        IERC20 t=IERC20(a);
        uint256 beforeTo=t.balanceOf(to);
        uint256 beforeFrom=t.balanceOf(address(this));
        t.safeTransfer(to,n);
        require(t.balanceOf(to)==beforeTo+n && t.balanceOf(address(this))+n==beforeFrom);
    }
    function _deposit(address a,uint256 n) private open(8) nonReentrant {
        if(msg.sender!=owner)_checkRole(Role.Depositor);
        require(policies[a].deposit && n<=policies[a].limits[7]);
        ${c.arc?`if(msg.sender==owner && a==0x3600000000000000000000000000000000000000){
            require(n!=0 && msg.value==n*1e12);
            _capital[a]+=n;
        }else {require(msg.value==0);_pull(a,n);}`:native?'_pull(a,n);':'require(msg.value==0);_pull(a,n);'}
        _books[a].deposits+=n;
        emit Deposited(a,msg.sender,n);
    }
    function deposit(address a,uint256 n) external ${native?"payable ":""}{_deposit(a,n);}
    event Reconciled(address indexed asset,uint256 amount,bool fromSurplus);
    function reconcile(address a,uint256 n,bool excess) external governance open(264) {
        _delay();
        require(policies[a].deposit && n>0 && n<=policies[a].limits[7]);
        if(excess)surplus[a]-=n;else _capital[a]+=n;
        require(_balance(a,address(this))>=_capital[a]);
        emit Reconciled(a,n,excess);
    }
    function recoverToken(address a,uint256 n) external governance open(272) nonReentrant {
        _delay();
        require(a.code.length>0 && policies[a].single==0 && n>0${c.arc?' && a!=0x3600000000000000000000000000000000000000':''});
        _tokenOut(a,owner,n);
        emit Withdrawn(a,owner,n);
    }
    function fundCapital(address a,uint256 n) external payable {require(msg.sender==owner);_deposit(a,n);}
    function _withdraw(address a,uint256 n) private governance open(16) nonReentrant {
        require(policies[a].withdraw && n<=policies[a].limits[8] && n<=_free(a,policies[a].limits[0]));
        _books[a].withdrawn+=n;
        _push(a,owner,n);
        emit Withdrawn(a,owner,n);
    }
    function withdraw(address a,uint256 n) external {_withdraw(a,n);}
${legacy.map(a=>['deposit','withdraw'].map(k=>'    function '+k+(a.symbol==='cirBTC'?'CirBTC':a.symbol)+'(uint256 amount) external { _'+k+'('+a.symbol.toUpperCase()+',amount); }').join('\n')).join('\n')}
    function rebalance(address a,address to,uint256 n) external only(Role.Rebalancer) open(32) nonReentrant {
        require(policies[a].withdraw && !closed[a] && n<=policies[a].limits[8] && destinations[to] && n<=_free(a,policies[a].limits[1]));
        _books[a].withdrawn+=n;
        _push(a,to,n);
        emit Rebalanced(a,to,n);
    }
    function intent(bytes32 id) external view stable returns(Intent memory){return intents[id];}
    function register(bytes32 id,address asset,address to,address operator,uint256 gross,uint256 fee,uint256 deadline)
        external open(1) stable returns(uint256 cap,uint256 version){
        require(msg.sender==address(evidence) && _state[id]==State.None);
        Policy storage p=policies[asset];
        require(p.fulfill && gross<=p.limits[5] && deadline<=block.timestamp+lifetime);
        uint256 rate=feeBps[asset][TURBO];
        require(rate<=feeLimit && fee==gross*rate/10000);
        outstanding[asset]++;
        intents[id]=Intent(asset,to,gross,fee,gross-fee,deadline,0,false,operator,generation);
        _state[id]=State.Created;
        emit IntentCreated(id,to,asset,gross);
        return(p.limits[3],feeVersion);
    }
    function lockLiquidity(address asset,uint256 amount,bytes32 intentId) external only(Role.Operator) open(2) nonReentrant {
        Intent storage i=intents[intentId];
        require(_state[intentId]==State.Created && !i.locked && block.timestamp<=i.deadline);
        require(i.asset==asset && i.gross==amount && amount<=_free(asset,policies[asset].limits[0]));
        Book storage b=_books[asset];
        require(b.locked+b.pending+amount<=policies[asset].limits[3]);
        require(i.operator==msg.sender && i.epoch==generation);
        i.locked=true;
        b.locked+=amount;
        emit LiquidityLocked(asset,amount,intentId);
    }
    function unlockLiquidity(address asset,uint256 amount,bytes32 intentId) external open(256) nonReentrant {
        Intent storage i=intents[intentId];
        require(_state[intentId]==State.Created && i.asset==asset && i.gross==amount);
        require(msg.sender==owner || roles[Role.Admin][msg.sender] || block.timestamp>i.deadline || i.epoch!=generation);
        if(i.locked){
            _books[asset].locked-=amount;
            i.locked=false;
            emit LiquidityUnlocked(asset,amount,intentId);
        }
        if(msg.sender==owner)_receipt();
        evidence.release(intentId,false);
        outstanding[asset]--;
        _state[intentId]=State.Failed;
        emit IntentFailed(intentId,block.timestamp>i.deadline?"expired":"cancelled");
    }
    function fulfillAndPay(address asset,uint256 amount,bytes32 intentId,address recipient) external {
        _pay(asset,amount,0,intentId,recipient);
    }
    function fulfillAndPayWithFee(address asset,uint256 grossAmount,uint256 feeAmount,bytes32 intentId,address recipient) external {
        _pay(asset,grossAmount,feeAmount,intentId,recipient);
    }
    function _pay(address a,uint256 gross,uint256 fee,bytes32 id,address to) private only(Role.Operator) open(4) nonReentrant {
        Intent storage i=intents[id];
        require(_state[id]==State.Created && i.locked && block.timestamp<=i.deadline);
        require(i.asset==a && i.gross==gross && i.fee==fee && i.beneficiary==to);
        require(i.operator==msg.sender && i.epoch==generation);
        Policy storage p=policies[a];
        Book storage b=_books[a];
        (bool covered,)=_coverage(a,p.limits[0]);
        require(covered);
        require((dailyPaid[a][block.timestamp/1 days]+=gross)<=p.limits[6]);
        require((b.pending+=gross)<=p.limits[4]);
        b.locked-=gross;
        b.payments+=i.net;
        b.retained+=fee;
        _progress[id]=Reconciliation(block.timestamp,0,0,Resolution.Due);
        evidence.charge(id);
        _state[id]=State.Fulfilled;
        i.locked=false;
        _push(a,to,i.net);
        emit IntentFulfilled(id,to,a,i.net);
    }
${settlement(c)}
}`;
}

return {vault};
})();
const m11=(()=>{
// generator.js
const {allowed}=m0;
const {routes,destination,pairs}=m1;
const {governance}=m4;
const {vault}=m10;

// Arc contract directory. Addresses are chain-scoped, including testnet.
const arc={
  5042:['0xbEf5f6d51CB62b58e6A8f77868681825C6fe21c1','0x171A4217b86A807A64eB94757Db6849fb4bDbAA0',
    '0x81D40F21F12A8F0E3252Bccb954D722d4c464B64','0x28b5a0e9C621a5BadaA536219b3a228C8168cf5d','0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48'],
  5042002:['0x89B50855Aa3bE2F677cD6303Cec089B5F319D72a','0xf0C4a4CE82A5746AbAAd9425360Ab04fbBA432BF',
    '0xE737e5cEBEEBa77EFE34D4aa090756590b1CE275','0x8FE6B999Dc680CcFDD5Bf7EB0974218be2542DAA','0x1c7d4b196cb0c7b01d743fbc6116a902379c7238']
};
const usdc='0x3600000000000000000000000000000000000000';
const modules=['Turbo Bridge','Settlement','Payment Links','Invoices','Send Assets','MultiSend','Crosschain'];
const risk=['minimum','target','emergency','exposure','single','daily','maxPending','maxPayment','dailyPayments'];
const permissions=['Admin','Guardian','Depositor','Operator','Settlement','Rebalancer'];
function profile(chain){
  if(!arc[chain])return [];
  return [usdc,...arc[chain].slice(0,2)].map((token,i)=>({
    symbol:['USDC','EURC','cirBTC'][i],token,decimals:[6,6,8][i],deposit:true,withdraw:true,fulfill:i===0,
    fees:Object.fromEntries(modules.map((k,j)=>[k,[100,5,200,200,20,20,10][j]]))
  }));
}
function check(ok,message){if(!ok)throw Error(message);}
function number(n,label,max=2n**128n-1n,min=0){
  check(/^(0|[1-9][0-9]{0,77})$/.test(String(n)) && (!Number.isInteger(n)||Number.isSafeInteger(n)) &&
    BigInt(n)>=min && BigInt(n)<=max,label+' must be an integer between '+min+' and '+max);
  return BigInt(n);
}
function units(value,decimals){
  const [whole,frac='']=String(value).split('.');
  check(typeof value==='string' && /^(0|[1-9][0-9]*)(\.[0-9]+)?$/.test(value) && frac.length<=decimals,'Enter a positive decimal amount with at most '+decimals+' decimal places, or 0');
  return number(BigInt(whole+frac.padEnd(decimals,'0')),'Token amount');
}
function arcUnits(native){
  const wei=number(native,'Native units',2n**256n-1n);
  return {units:wei/1000000000000n,dust:wei%1000000000000n};
}
function address(x){
  const v=String(x||'').trim();
  check(/^0x[0-9a-fA-F]{40}$/.test(v) && BigInt(v)>65535n && !/^0x(.)\1{39}$/i.test(v),'Enter a nonzero public address, without placeholders: '+v);
  return ethers.utils.getAddress(v);
}
function unique(items,label){check(items.length===new Set(items).size,'Duplicate '+label);return items;}
function lines(input){return String(input||'').trim().split(/\n/).map(s=>s.trim()).filter(Boolean);}
function dependencies(oz){
  const paths=['token/ERC20/IERC20','utils/introspection/IERC165','interfaces/IERC1363','token/ERC20/utils/SafeERC20','utils/ReentrancyGuard','utils/cryptography/ECDSA'];
  return paths.map(p=>oz['@openzeppelin/contracts/'+p+'.sol'].replace(/^(\/\/ SPDX-License-Identifier:|pragma solidity |import ).*$/gm,'').trim()).join('\n\n');
}
function policy(a,c){
  const s=a.symbol;
  check(/^[A-Za-z][A-Za-z0-9_]{0,15}$/.test(s),'Invalid asset symbol');
  const native=a.native===true;
  check(!native||!c.arc,'Arc uses only ERC-20 USDC for vault accounting');
  const token=native?'address(0)':address(a.token);
  const decimals=Number(number(a.decimals,s+' decimals',36));
  check(!native||decimals===18,'Native assets use 18 decimals');
  const weth=destination(c.chain)?.extra.WETH;
  for(const t of profile(c.chain).concat(weth?[{...weth,symbol:"WETH"}]:[])){
    if(s.toLowerCase()===t.symbol.toLowerCase()||t.token.toLowerCase()===token.toLowerCase())
      check(s===t.symbol && token===t.token && decimals===t.decimals,'Use the verified '+t.symbol+' on this network');
  }
  const flags=[a.deposit,a.withdraw,a.fulfill];
  check(flags.every(v=>typeof v==='boolean') && (a.withdraw||a.fulfill),'Enable an exit for '+s);
  const limits=risk.map(k=>limitAmount(a[k],decimals,s+' '+k));
  const structural=limitAmount(a.structural||a.single,decimals,s+' structural transaction ceiling');
  check(structural>=limits[4],s+': structural ceiling must cover the operating single limit');
  const [min,target,emergency,exposure,single,daily,pending,payment,cap]=limits;
  check(emergency<=min && min<=target && single>0n && daily>=single && pending<=exposure &&
    payment<=pending && payment<=single && cap>=payment && (!a.fulfill||payment>0n),s+': check reserve order, exposure, per-operation and daily caps');
  const fees=Object.entries(a.fees).sort(([a],[b])=>a<b?-1:a>b?1:0).map(([k,v])=>{
    check(/^[A-Za-z][A-Za-z0-9 _-]{0,31}$/.test(k),'Invalid fee module');
    return [k,number(v,k,c.cap)];
  });
  check(fees.length<=16,'At most 16 fee modules per asset');
  return {symbol:s,token,native,structural,values:[decimals,...flags,...limits],fees};
}
function limitAmount(value,decimals,label){
  try{return units(value,decimals);}
  catch{throw Error(label+': enter a non-negative token amount with at most '+decimals+' decimal places. Do not enter scaled units.');}
}
function tokenRows(input){
  const known=profile(Number(input.chain));
  return lines(input.tokens).map((line,i)=>{
    const label='Accepted Tokens row '+(i+1);
    const [a,...cols]=line.split(/\s+/);
    let v;
    try{v=address(a);}catch{throw Error(label+': invalid token address');}
    const token=known.find(t=>t.token===v);
    check(!known.length||v!==usdc,label+': Arc USDC uses the native limits only');
    const legacy=cols.length===2;
    check(legacy||cols.length===3||cols.length===5,label+': use address decimals single daily [hardSingle hardDaily]');
    const dec=legacy?(token?.decimals??255):Number(number(cols.shift(),label+' decimals',36));
    check(!token||dec===token.decimals,label+': '+token?.symbol+' requires '+token?.decimals+' decimals');
    const [one,day,upper=one,total=day]=cols.map((x,j)=>legacy?number(x,label+' legacy base units'):limitAmount(x,dec,label+' '+['transaction','daily','hard transaction','hard daily'][j]));
    check(one>0n&&day>=one&&upper>=one&&total>=day&&total>=upper,label+': check transaction, daily and safety ceilings');
    return [v,one,day,dec,upper,total];
  });
}
function generate(input,oz){
  const c={name:input.name,chain:Number(number(input.chain,'Chain ID',Number.MAX_SAFE_INTEGER,1))};
  c.arc=!!arc[c.chain];
  check(input.confirmed===true,'Review and confirm all public addresses');
  check(/^[A-Z][A-Za-z0-9_]{0,62}$/.test(c.name)&&!['ICircleTokens','IRouteBook','IRouteAuthority','TreasuryRouteRegistry','ISignedOrigin','Brake','IReview','ITokenDecimals','IAuthority','ITreasuryTarget','Order','TreasuryEvidence','ECDSA','Receipt','Domain','Resolution','Reconciliation','IERC20','IERC165','IERC1363','SafeERC20','ReentrancyGuard','IMetadata','ITransmitter','Policy','Intent','Book','State','Role','Action','Proposal'].includes(c.name),'Use a unique Solidity name starting with a capital letter');
  let body;
  if(input.kind==='governance'){
    c.signers=unique(lines(input.signers).map(address),'signer');
    check(c.signers.length<=32,'At most 32 signers');
    c.threshold=number(input.threshold,'Threshold',c.signers.length,2);
    c.guardian=address(input.guardian);
    check(!c.signers.includes(c.guardian),'Use a separate guardian');
    c.delay=number(input.delay,'Timelock',2592000,60);
    c.ttl=number(input.ttl,'Lifetime',31536000,c.delay+1n);
    c.max=limitAmount(input.max,18,'Native transaction cap');
    c.daily=limitAmount(input.daily,18,'Native daily cap');
    c.hardMax=limitAmount(input.hardMax||input.max,18,'Native transaction ceiling');
    c.hardDaily=limitAmount(input.hardDaily||input.daily,18,'Native daily ceiling');
    c.newCap=number(input.newCap||'1000000','Future token daily ceiling in whole tokens',10n**30n,1);
    c.rolling=input.rolling===true;
    check(c.max>0n && c.daily>=c.max,'Native daily cap must cover the positive transaction cap');
    check(c.hardMax>=c.max && c.hardDaily>=c.daily && c.hardDaily>=c.hardMax,'Native safety ceilings must cover both limits');
    c.tokens=tokenRows(input);
    unique(c.tokens.map(t=>t[0]),'token');
    c.routes=lines(input.routes).map(line=>{
      const [t,k,...extra]=line.split(/\s+/), v=address(t);
      check(!extra.length && /^0x[a-fA-F0-9]{8}$/.test(k) && allowed(k) &&
        !c.tokens.some(([a])=>v===a) && !(c.arc&&v===usdc),'Invalid route or reserved selector');
      return [v,k.toLowerCase()];
    });
    unique(c.routes.map(t=>t.join()),'route');
    check(c.tokens.length<=16 && c.routes.length<=64,'Too many tokens or routes');
    body=governance(c);
  }else{
    check(input.kind==='vault','Unknown treasury mode');
    c.linked=input.linked===true;
    c.contractOwner=c.linked||input.contractOwner===true;
    c.owner=c.linked?'initialGovernance':address(input.owner);
    c.roles=permissions.flatMap(k=>lines(input[k]).map(v=>[k,address(v)]));
    for(const key of permissions.slice(0,5))check(c.roles.some(([k])=>k===key),'Enter '+key+' address');
    unique(c.roles.map(t=>t[1]),'role address');
    check(!c.roles.some(t=>t[1]===c.owner),'Owner must be separate from operational roles');
    c.verifiers=unique(lines(input.verifiers).map(address),'verifier');
    check(c.verifiers.length>=2 && c.verifiers.length<=8 && c.verifiers.every(a=>a!==c.owner && !c.roles.some(t=>t[1]===a)),'Use 2–8 independent financial verifiers, separate from operational roles');
    c.quorum=number(input.quorum,'Verifier quorum',c.verifiers.length,2);
    c.emitters=lines(input.emitters).map(line=>{
      const [id,emitter,...extra]=line.split(/\s+/);
      check(!extra.length,'Use source chain and event emitter per line');
      return [number(id,'Origin chain',Number.MAX_SAFE_INTEGER,1),address(emitter)];
    });
    check(c.emitters.length<=16,'At most 16 source emitters');
    unique(c.emitters.map(t=>t[0]),'source chain');
    c.destinations=unique(lines(input.destinations).map(address),'destination');
    check(c.roles.length<=32 && c.destinations.length<=32 && (!!c.destinations.length===c.roles.some(([k])=>k==='Rebalancer')),'Pair rebalancers with approved destinations (up to 32 entries)');
    c.cap=number(input.cap,'Fee ceiling',2000);
    c.life=number(input.life,'Intent lifetime',2592000,1);
    check(input.assets.length>0 && input.assets.length<=8,'Choose 1–8 assets');
    c.assets=input.assets.map(a=>policy(a,c));
    unique(c.assets.map(a=>a.token),'asset');
    unique(c.assets.map(a=>a.symbol.toUpperCase()),'symbol');
    c.policyDelay=number(input.policyDelay??86400,'Policy delay',2592000,3600);
    c.cctp=input.cctp===true;
    if(c.cctp){
      c.contractOwner=true;
      check(c.arc && c.assets.some(a=>a.token===usdc),'CCTP requires the Arc USDC asset');
      [c.transmitter,c.messenger]=arc[c.chain].slice(2,4).map(address);
      const selected=unique(input.domains??[0],'CCTP domain');
      c.sources=routes(c.chain).filter(r=>selected.includes(r.domain));
      c.fast=unique(input.fastDomains??[],'Fast domain');
      check(c.fast.every(d=>c.sources.some(r=>r.domain===d&&r.fast)),'Fast requires an eligible selected source');
      c.routeCap=limitAmount(input.routeCap||input.assets.find(a=>a.symbol==='USDC').exposure,6,'USDC route exposure');
      check(c.routeCap>0n,'USDC route exposure must be positive');
      c.mask=c.sources.reduce((mask,r)=>mask|(1n<<BigInt(r.domain)),0n);
      c.fastMask=c.fast.reduce((mask,d)=>mask|(1n<<BigInt(d)),0n);
      check(c.sources.length>0 && c.sources.length===selected.length,'Choose at least one listed EVM origin');
    }
    check(!c.assets.some(a=>a.values[3]&&(!c.cctp||(a.token!==usdc&&!pairs(c.chain).some(p=>p.token===a.token))))||c.emitters.length,'Enter an approved event emitter for non-CCTP fulfillment');
    body=vault(c);
  }
  const code='// SPDX-License-Identifier: MIT\n// ContractForge T4 | maturity: experimental | NOT AUDITED\npragma solidity ^0.8.24;\n\n// OpenZeppelin Contracts 5.4.0 (MIT)\n'+dependencies(oz)+'\n'+body+'\n';
  const labTokens=c.tokens?.map(([a,,,d])=>[a,d])||c.assets?.filter(a=>!a.native).map(a=>[a.token,a.values[0]])||[];
  const labEndpoints=c.cctp?[c.messenger,c.transmitter]:[];
  return {name:c.name,code,labTokens,labEndpoints,template:'treasury-'+input.kind,problems:[],chain:c.chain};
}

return {arc,modules,risk,permissions,profile,units,arcUnits,limitAmount,tokenRows,generate};
})();
const m12=(()=>{
// methods.js
const methods={
 'bindVault(address)':1,
 'admitPair(uint32,address,address,bytes32,uint8,bytes32)':6,
 'admitDomain(uint32,uint256,address,address,address,bytes32)':6,
 'configureRoute(uint32,address,uint32,uint128,uint8,bool)':6,'setFulfillment(address,bool)':2,'addAsset(address,uint8,uint128,bytes32)':4,
 'respond(uint8,bool,bytes32)':3,'rotate(address,address,uint256)':3,'setScope(address,uint8,bytes32,uint256)':4,
 'approveRecovery(bytes32,address,uint256,bytes32)':4,'recoverToken(address,uint256)':2,'reconcile(address,uint256,bool)':3,
 'addOperator(address)':1,'removeOperator(address)':1,'addAuthorizedDepositor(address)':1,'removeAuthorizedDepositor(address)':1,
 'setTurboFeeBps(uint256)':1,'setFee(address,bytes32,uint256)':3,'pause()':0,'unpause()':0,'setStop(uint8,bool)':2,
 'transferOwnership(address)':1,'acceptOwnership()':0,'cancelOwnershipTransfer()':0,'setRole(uint8,address,bool)':3,
 'setDestination(address,bool)':2,'withdraw(address,uint256)':2,'withdrawUSDC(uint256)':1,'withdrawEURC(uint256)':1,
 'withdrawCirBTC(uint256)':1,'disburse(bytes32,uint256,bool)':3,'setRoute(uint32,bool)':2,'schedule(bytes32)':1,
 'updateRisk(address,uint256[10])':11,'updateGlobal(uint256,uint256)':2,'correctBinding(bytes32,bytes32,bytes32)':3,'closeAsset(address)':1,'unlockLiquidity(address,uint256,bytes32)':3
};
const allowed=k=>Object.keys(methods).some(sig=>ethers.utils.id(sig).slice(0,10)===k.toLowerCase());

return {methods,allowed};
})();
const m13=(()=>{
// registry.js
const {routes,service,pairs,destination}=m1;

const schema='Order(bytes32 id,uint256 sourceChain,uint32 source,address sourceToken,address sourceSender,bytes32 sourceTx,uint256 logIndex,address asset,address beneficiary,uint256 gross,uint256 fee,uint256 net,uint256 deadline,bytes32 nonce,bytes32 application,uint256 burnAmount,uint256 maxFee,uint256 epoch,address emitter,address operator,bytes32 circleNonce,uint32 routeVersion,uint32 finality,bytes32 payloadHash)';
const orderType='struct Order {\n    '+schema.slice(6,-1).split(',').join(';\n    ')+';\n}';
const registryInterface=`
interface IRouteAuthority { function directory() external view returns(address); }
interface IRouteBook {
    function governor() external view returns(address);
    function checkSuccessor(address vault,address next) external view;
    function destinationChain() external view returns(uint256);
    function verifyQuorum(bytes32 d,bytes calldata sig) external view returns(address);
    function seed(uint256 selected,uint256 fast,uint256 cap) external;
    function change(uint32 d,address a,uint32 version,uint128 cap,uint8 action,bool fast) external;
    function legacy(uint32 d) external view returns(uint256,address,address,bool);
    function status(uint32 d,address a) external view returns(uint32,uint8);
    function reserve(bytes32 id) external;
    function release(bytes32 id) external;
    function validate(bytes32 id,bytes calldata m,address vault) external view returns(uint256,bytes32);
}`;

// Created by Governance on Arc. Each Evidence instance has a private namespace keyed by
// msg.sender. The directory has no call, approval, callback receiver or asset withdrawal API.
function registry(c){
 const check=ethers.utils.getAddress;
 const usdc=destination(c.chain);
 return `
${orderType}
interface IGovernanceProfile {
    function threshold() external view returns(uint256);
    function count() external view returns(uint256);
    function paused() external view returns(bool);
}
interface IVaultLink {
    function owner() external view returns(address);
    function evidence() external view returns(address);
}
interface IEvidenceLink {
    function registry() external view returns(address);
    function vault() external view returns(address);
}
interface ICircleTokens {
    function resolveTokenAddress(bytes32 tokenId) external view returns(address);
    function resolveTokenManager(bytes32 tokenId) external view returns(address);
}
interface ISignedOrigin {function emitter(uint256 chain) external view returns(address);function threshold() external view returns(uint256);function verifier(address who) external view returns(bool);function order(bytes32 id) external view returns(Order memory);}
contract TreasuryRouteRegistry {
    uint256 public constant destinationChain=${c.chain};
    address private constant USD=0x3600000000000000000000000000000000000000;
    address private constant TM=${check(usdc.messenger)};
    address private constant SERVICE=${check(service(c.chain))};
    struct Network {uint256 chain;address token;address messenger;address transmitter;bool fast;}
    struct Pair {address token;bytes32 tokenId;uint8 decimals;}
    struct Revision {uint128 cap;uint64 activated;bool fast;bytes32 identity;}
    struct Lane {uint32 version;uint8 state;bool isolated;uint256 gross;mapping(uint32=>Revision) revisions;}
    mapping(uint32=>Network) public networks;
    mapping(uint256=>bool) private chainUsed;
    mapping(uint256=>uint32) private domainOf;
    address private founder;
    address public authorityVault;
    bytes32 private authorityCode;
    bytes32 private vaultCode;
    event AuthorityBound(address indexed vault, address indexed governance, bytes32 fingerprint);
    // Only a governed, one-time opt-in can anchor registry admission to a Vault.
    // Resolve the current owner on every admission, including after migration.
    function governor() public view returns(address current){
        if(authorityVault==address(0))return founder;
        require(authorityVault.codehash==vaultCode);
        current=IVaultLink(authorityVault).owner();
        require(current.codehash==authorityCode);
    }
    function bindVault(address vault) external {
        require(authorityVault==address(0) && msg.sender==founder && IVaultLink(vault).owner()==founder);
        address e=IVaultLink(vault).evidence();
        require(seeded[e] && IEvidenceLink(e).vault()==vault && IEvidenceLink(e).registry()==address(this));
        authorityVault=vault;
        vaultCode=vault.codehash;
        authorityCode=msg.sender.codehash;
        controlReceipt=keccak256(abi.encode(controlReceipt,msg.sender,keccak256(msg.data)));
        emit AuthorityBound(vault,msg.sender,authorityCode);
        delete founder;
    }
    function checkSuccessor(address vault,address next) external view {
        require(vault==authorityVault && vault!=address(0) && next.codehash==authorityCode);
        require(next!=governor() && IVaultLink(vault).evidence()==msg.sender);
        require(IGovernanceProfile(next).threshold()>=2 && IGovernanceProfile(next).count()>=IGovernanceProfile(next).threshold());
        require(!IGovernanceProfile(next).paused());
    }
    bytes32 public controlReceipt;
    event NetworkAdded(uint32 indexed domain,uint256 indexed chain,bytes32 indexed review,address token,address messenger,address transmitter);
    // The remote deployments cannot be introspected from Arc. Require an explicit
    // review record, a separate Lane approval, and quorum on every signed order.
    function admitDomain(uint32 domain,uint256 chain,address token,address messenger,address transmitter,bytes32 review) external {
        require(msg.sender==governor() && block.chainid==destinationChain && review!=0);
        // Explicit unsupported families, USYC-only BNB, Arc destination and CCTP broadcast domain.
        require(domain!=4 && domain!=5 && domain!=8 && domain!=9 && domain!=17 && domain!=25 && domain!=26 && domain!=27 && domain!=type(uint32).max);
        require(networks[domain].chain==0 && !chainUsed[chain] && chain!=0 && chain!=56 && chain!=97);
        require(messenger==TM && transmitter==${check(usdc.transmitter)});
        require(uint160(token)>65535 && uint160(messenger)>65535 && uint160(transmitter)>65535);
        require(token!=messenger && messenger!=transmitter && transmitter!=token);
        networks[domain]=Network(chain,token,messenger,transmitter,false);
        chainUsed[chain]=true;domainOf[chain]=domain;
        controlReceipt=keccak256(abi.encode(controlReceipt,msg.sender,keccak256(msg.data)));
        emit NetworkAdded(domain,chain,review,token,messenger,transmitter);
    }
    mapping(uint32=>mapping(address=>Pair)) public assets;
    event PairAdded(uint32 indexed domain,address indexed asset,bytes32 indexed tokenId,address source,bytes32 review);
    // Token IDs are permissionless. Governance must independently establish issuer,
    // remote token, manager policy, precision, liquidity and service availability.
    function admitPair(uint32 d,address asset,address source,bytes32 tokenId,uint8 decimals,bytes32 review) external {
        require(msg.sender==governor() && block.chainid==destinationChain && review!=0);
        require(networks[d].chain!=0 && assets[d][asset].token==address(0));
        require(asset!=USD && source!=networks[d].token && uint160(source)>65535 && tokenId!=0 && decimals<=36);
        Pair memory p=Pair(source,tokenId,decimals);
        _resolve(asset,p);
        assets[d][asset]=p;
        controlReceipt=keccak256(abi.encode(controlReceipt,msg.sender,keccak256(msg.data)));
        emit PairAdded(d,asset,tokenId,source,review);
    }
    function _resolve(address asset,Pair memory p) private view {
        require(ICircleTokens(SERVICE).resolveTokenAddress(p.tokenId)==asset);
        require(ICircleTokens(SERVICE).resolveTokenManager(p.tokenId).code.length>0);
        require(ITokenDecimals(asset).decimals()==p.decimals);
    }
    mapping(address=>mapping(uint32=>mapping(address=>Lane))) private lanes;
    mapping(address=>bool) private seeded;
    event LateReceiptPolicy(address indexed evidence,uint32 indexed domain,address indexed asset,bool isolated);
    event RouteChange(address indexed evidence,uint32 indexed domain,address indexed asset,uint32 version,uint8 state,uint256 cap,bool fast,bytes32 identity);
    function _standard(uint32 d,uint256 chain,address token,bool fast) private {
        _network(d,chain,token,TM,${check(usdc.transmitter)},fast);
    }
    function _network(uint32 d,uint256 chain,address token,address messenger,address transmitter,bool fast) private {
        domainOf[chain]=d;
        networks[d]=Network(chain,token,messenger,transmitter,fast);
    }
    function _pair(uint32 d,address a,address source,bytes32 id,uint8 precision) private {
        assets[d][a]=Pair(source,id,precision);
    }
    constructor(){
        require(block.chainid==destinationChain);
        founder=msg.sender;
        uint256[50] memory known=[uint256(5042),5042002,${[...routes(5042),...routes(5042002)].map(x=>x.chain).join(',')}];
        for(uint256 i=0;i<known.length;++i)chainUsed[known[i]]=true;
${routes(c.chain).map(r=>check(r.messenger)===check(usdc.messenger)&&check(r.transmitter)===check(usdc.transmitter)?'        _standard('+[r.domain,r.chain,check(r.token),r.fast].join(',')+');':'        _network('+[r.domain,r.chain,check(r.token),check(r.messenger),check(r.transmitter),r.fast].join(',')+');').join('\n')}
${pairs(c.chain).map(p=>'        _pair('+[p.domain,check(p.token),check(p.source),p.tokenId,p.decimals].join(',')+');').join('\n')}
    }
    function isolated(address evidence,uint32 d,address asset) external view returns(bool){return lanes[evidence][d][asset].isolated;}
    function route(address evidence,uint32 domain,address asset,uint32 version) external view returns(Revision memory,uint32,uint8,uint256){
        Lane storage l=lanes[evidence][domain][asset];
        return(l.revisions[version],l.version,l.state,l.gross);
    }
    function status(uint32 d,address a) external view returns(uint32,uint8){
        Lane storage l=lanes[msg.sender][d][a];return(l.version,l.state);
    }
    function legacy(uint32 d) external view returns(uint256,address,address,bool){
        Network storage r=networks[d];
        return(r.chain,r.token,r.messenger,lanes[msg.sender][d][USD].state==1);
    }
    function seed(uint256 selected,uint256 fast,uint256 cap) external {
        require(!seeded[msg.sender] && cap<=type(uint128).max && (fast & ~selected)==0);
        seeded[msg.sender]=true;
        for(uint32 d=0;selected!=0;++d){
            if((selected&1)!=0){
                _change(d,USD,0,uint128(cap),0,(fast&1)!=0);
                _change(d,USD,1,0,1,false);
            }
            selected>>=1; fast>>=1;
        }
    }
    // 0 stage new revision, 1 activate, 2 suspend starts, 3 isolate mints, 4 retire.
    function change(uint32 d,address a,uint32 version,uint128 cap,uint8 action,bool fast) external {
        require(seeded[msg.sender]);
        _change(d,a,version,cap,action,fast);
    }
    function _change(uint32 d,address a,uint32 version,uint128 cap,uint8 action,bool fast) private {
        Network storage n=networks[d];
        Lane storage l=lanes[msg.sender][d][a];
        require(n.chain!=0 && version==l.version && action<=5);
        // Retirement is terminal for starts. A separate delayed vote can restore
        // late receipt handling without ever reopening authorizations.
        if(l.state==4){
            require(cap==0 && !fast && (action==3 || (action==5 && l.isolated)));
            l.isolated=action==3;
            emit LateReceiptPolicy(msg.sender,d,a,l.isolated);
            return;
        }
        require(action!=5);
        if(action==0){
            require(cap>0 && (!fast || (a==USD && n.fast)));
            Pair storage p=assets[d][a];
            if(a!=USD){require(p.token!=address(0));_resolve(a,p);}
            bytes32 lane=keccak256(abi.encode(block.chainid,address(this),msg.sender,d,a));
            bytes32 identity=keccak256(abi.encode(lane,n,p,cap,fast,version+1));
            l.revisions[++l.version]=Revision(cap,0,fast,identity);
            if(l.state!=3)l.state=2;
        }else{
            require(version!=0 && cap==0 && !fast);
            if(action==1){
                if(l.revisions[version].activated==0)l.revisions[version].activated=uint64(block.timestamp);
            }else if(action==4)require(l.gross==0);
            else require(l.state!=3 || action==3);
            if(action==3 || action==1)l.isolated=action==3;
            l.state=action;
        }
        Revision storage v=l.revisions[l.version];
        emit RouteChange(msg.sender,d,a,l.version,l.state,v.cap,v.fast,v.identity);
    }
    function reserve(bytes32 id) external {
        Order memory o=ISignedOrigin(msg.sender).order(id);
        Lane storage l=lanes[msg.sender][o.source][o.asset];
        Network storage n=networks[o.source];
        require(o.sourceChain!=destinationChain && o.sourceChain!=0 && o.sourceTx!=0);
        require(o.application!=0 && o.emitter!=address(0) && o.nonce!=0);
        require(o.sourceToken!=address(0) && o.sourceSender!=address(0));
        if(o.routeVersion==0){
            // Independent funded settlement is never an alternative ingress to a Circle lane.
            require(o.asset!=USD && o.finality==0 && o.payloadHash==0 && o.circleNonce==0 && o.maxFee==0 && o.burnAmount==0);
            require(o.emitter==ISignedOrigin(msg.sender).emitter(o.sourceChain));
            uint32 known=domainOf[o.sourceChain];
            require(networks[known].chain!=o.sourceChain || (o.source==known && lanes[msg.sender][known][o.asset].version==0));
            return;
        }
        require(l.state==1 && l.version==o.routeVersion && o.sourceChain==n.chain);
        Revision storage v=l.revisions[l.version];
        require((l.gross+=o.gross)<=v.cap);
        require(o.finality==2000 || (o.finality==1000 && v.fast));
        if(o.asset==USD){
            require(o.emitter==n.messenger && o.sourceToken==n.token && o.payloadHash==0);
            require(o.burnAmount>=o.gross && o.maxFee<o.burnAmount && o.maxFee<=o.gross/10 && o.burnAmount-o.gross<=o.maxFee);
        }else{
            Pair storage p=assets[o.source][o.asset];
            _resolve(o.asset,p);
            require(o.emitter==SERVICE && o.sourceToken==p.token && o.payloadHash!=0);
            require(o.burnAmount==o.gross && o.maxFee==0);
        }
    }
    function release(bytes32 id) external {
        Order memory o=ISignedOrigin(msg.sender).order(id);
        lanes[msg.sender][o.source][o.asset].gross-=o.gross;
    }
    function _word(address a) private pure returns(bytes32){return bytes32(uint256(uint160(a)));}
    function validate(bytes32 id,bytes calldata m,address vault) external view returns(uint256,bytes32){
        Order memory o=ISignedOrigin(msg.sender).order(id);
        Lane storage l=lanes[msg.sender][o.source][o.asset];
        require(block.chainid==destinationChain && !l.isolated && l.revisions[o.routeVersion].identity!=0);
        require(uint32(bytes4(m[:4]))==1 && uint32(bytes4(m[4:8]))==o.source && uint32(bytes4(m[8:12]))==26);
        require(bytes32(m[44:76])==_word(o.emitter) && uint32(bytes4(m[140:144]))==o.finality);
        uint32 executed=uint32(bytes4(m[144:148]));
        require(executed==2000 || (o.finality==1000 && executed==1000));
        bytes32 caller=bytes32(m[108:140]);
        if(o.asset!=USD){
            _resolve(o.asset,assets[o.source][o.asset]);
            require(bytes32(m[76:108])==_word(SERVICE) && (caller==0 || caller==_word(vault)));
            require(m.length>148 && keccak256(m[148:])==o.payloadHash);
            return (o.gross,_callback(o));
        }
        require(m.length==408 && bytes32(m[76:108])==_word(TM) && caller==_word(vault));
        require(uint32(bytes4(m[148:152]))==1 && bytes32(m[152:184])==_word(o.sourceToken));
        require(bytes32(m[184:216])==_word(vault) && bytes32(m[376:408])==id);
        require(bytes32(m[248:280])==_word(o.sourceSender));
        uint256 charged=uint256(bytes32(m[312:344]));
        require(charged<=o.maxFee && uint256(bytes32(m[280:312]))==o.maxFee && uint256(bytes32(m[216:248]))==o.burnAmount);
        uint256 expiry=uint256(bytes32(m[344:376]));
        require(expiry==0 || expiry>block.number);
        return (o.burnAmount-charged,0);
    }
    function verifyQuorum(bytes32 d,bytes calldata sig) external view returns(address admin){
        require(sig.length==65*(ISignedOrigin(msg.sender).threshold()+1));
        admin=ECDSA.recover(d,sig[:65]);
        address previous=address(0);
        for(uint256 j=65;j<sig.length;j+=65){
            address current=ECDSA.recover(d,sig[j:j+65]);
            require(current>previous && current!=admin && ISignedOrigin(msg.sender).verifier(current));
            previous=current;
        }
    }
    function _callback(Order memory o) private view returns(bytes32){
        return keccak256(abi.encodeWithSignature("executeWithCrossChainToken(uint32,bytes,bytes32,address,uint256,uint32,bytes)",
            o.source,abi.encodePacked(o.sourceSender),assets[o.source][o.asset].tokenId,o.asset,o.gross,uint32(2000),abi.encode(o.id)));
    }
}`;
}

return {schema,orderType,registryInterface,registry};
})();
const m14=(()=>{
// limits.js
// All UI amounts are strings. Legacy three-column rows are already in base units.
function governanceLimits(c){
 return `
    mapping(address=>uint256) public recognized;
    mapping(address=>bool) public enabled;
    mapping(address=>uint8) public precision;
    mapping(address=>uint256) public absoluteSingle;
    mapping(address=>uint256) public absoluteDay;
    mapping(bytes32=>bool) public recognizedReference;
    mapping(address=>uint256) public hardSingle;
    mapping(address=>uint256) public hardDay;
    mapping(address=>bytes32) public fundingVault;
    struct Brake {uint128 one;uint128 day;uint256 until;}
    mapping(address=>Brake) public brake;
    event Limits(address indexed asset,uint256 one,uint256 day,uint256 hardOne,uint256 hardDaily,bool enabled);
    event Restricted(address indexed asset,uint256 one,uint256 day,uint256 until,bytes32 reason);
    event Recognized(address indexed asset,uint256 amount,bytes32 indexed referenceId);
    event Recovered(address indexed asset,address indexed to,uint256 amount);
    event Funding(address indexed vault,address indexed asset,uint256 debited,uint256 credited);
    event Destination(address indexed vault,bytes32 fingerprint);
    function _read(address a) private view returns(uint256){
        if(a==address(0))return address(this).balance;
        require(a.codehash==tokenCode[a] && ITokenDecimals(a).decimals()==precision[a]);
        return IERC20(a).balanceOf(address(this));
    }
    function unreconciled(address a) external view returns(uint256){
        uint256 balance=_read(a);
        return balance>recognized[a]?balance-recognized[a]:0;
    }
    function _set(address a,uint256 one,uint256 day,bool active) private {
        require(accepted[a] && one>0 && one<=day && one<=hardSingle[a] && day<=hardDay[a]);
        maximum[a]=one;daily[a]=day;enabled[a]=active;
        emit Limits(a,one,day,hardSingle[a],hardDay[a],active);
    }
    function _asset(address a,uint256 one,uint256 day,uint8 decimals,uint256 ceiling,uint256 period) private {
        require(!accepted[a] && a!=address(this) && fundingVault[a]==0 && scanned[a]==0);
        ${c.arc?'require(a!=ARC_USDC);':''}
        if(a!=address(0)){
            require(a.code.length!=0);
            uint8 actual=ITokenDecimals(a).decimals();
            require(actual<=36 && (decimals==255 || actual==decimals));
            precision[a]=actual;
            tokenCode[a]=a.codehash;
            _read(a);
        }else precision[a]=18;
        require(ceiling<=period && period<=type(uint128).max);
        absoluteSingle[a]=ceiling; absoluteDay[a]=period;
        hardSingle[a]=ceiling; hardDay[a]=period;
        accepted[a]=true;
        _set(a,one,day,true);
    }
    function effective(address a) public view returns(uint256 one,uint256 day){
        if(!enabled[a])return(0,0);
        one=maximum[a];day=daily[a];
        Brake storage b=brake[a];
        if(block.timestamp<b.until){
            if(one>b.one)one=b.one;
            if(day>b.day)day=b.day;
        }
    }
    function restrict(address a,uint128 one,uint128 day,uint256 until,bytes32 reason) external nonReentrant {
        require(msg.sender==guardian && enabled[a] && reason!=0 && one<=day);
        (uint256 m,uint256 d)=effective(a);
        require(one<=m && day<=d && until>block.timestamp && until<=block.timestamp+3 days && until>=brake[a].until);
        brake[a]=Brake(one,day,until);
        emit Restricted(a,one,day,until,reason);
    }
    ${c.rolling?`// Include every overlapping hour. The oldest bucket is conservative by < 1 hour.
    function rollingSpent(address a) public view returns(uint256 total){
        uint256 h=block.timestamp/1 hours;
        for(uint256 j=0;j<=24 && j<=h;j++)total+=spent[a][h-j];
    }`:''}
    function _charge(address a,uint256 n) private {
        (uint256 one,uint256 day)=effective(a);
        require(n>0 && n<=one && _read(a)>=recognized[a]);
        recognized[a]-=n;
        ${c.rolling?'require(rollingSpent(a)+n<=day);spent[a][block.timestamp/1 hours]+=n;':'require((spent[a][block.timestamp/1 days]+=n)<=day);'}
    }
    mapping(address=>bool) public depositSource;
    event SourcePermission(address indexed source,bool enabled);
    event DepositCredit(address indexed source,address indexed token,bytes32 indexed ref,uint256 amount);
    // Only new, exact inflows from the caller. No data path to recognize donations.
    function creditDeposits(address a,uint256[] calldata amounts,bytes32[] calldata refs) external payable nonReentrant {
        require(!paused && depositSource[msg.sender] && enabled[a]);
        require(refs.length>0 && refs.length<=64 && refs.length==amounts.length);
        uint256 total;
        for(uint256 i=0;i<refs.length;++i){
            bytes32 ref=refs[i];
            require(ref!=0 && amounts[i]>0 && !recognizedReference[ref]);
            recognizedReference[ref]=true;
            total+=amounts[i];
            emit DepositCredit(msg.sender,a,ref,amounts[i]);
            emit Recognized(a,amounts[i],ref);
        }
        if(a==address(0))require(msg.value==total);
        else{
            require(msg.value==0);
            uint256 beforeVault=_read(a);
            uint256 beforeSender=IERC20(a).balanceOf(msg.sender);
            IERC20(a).safeTransferFrom(msg.sender,address(this),total);
            require(_read(a)==beforeVault+total && IERC20(a).balanceOf(msg.sender)+total==beforeSender);
        }
        require((recognized[a]+=total)<=_read(a));
    }
    function _policy(Proposal memory p) private {
        address a=p.target;Action k=p.action;
        if(k==Action.DepositSource){
            require(a!=address(0) && a!=address(this) && p.value<=1 && (!paused || p.value==0));
            depositSource[a]=p.value==1;
            emit SourcePermission(a,p.value==1);
        }else if(k==Action.Register){
            (uint8 decimals,uint256 day,uint256 ceiling,uint256 period)=abi.decode(p.data,(uint8,uint256,uint256,uint256));
            require(decimals<=36 && period<=${c.newCap} * uint256(10)**decimals);
            _asset(a,p.value,day,decimals,ceiling,period);
        }else if(k==Action.Ceilings){
            uint256 day=abi.decode(p.data,(uint256));
            require(p.value<=day && p.value<=absoluteSingle[a] && day<=absoluteDay[a]);
            hardSingle[a]=p.value;
            hardDay[a]=day;
            _set(a,maximum[a],daily[a],enabled[a]);
        }else if(k==Action.Configure){
            _set(a,p.value,abi.decode(p.data,(uint256)),enabled[a]);
        }else if(k==Action.Activate){
            require(p.value<=1 && enabled[a]!=(p.value==1));
            // No debts accrue here. Unexecuted payments expire with this epoch.
            _read(a);
            _set(a,maximum[a],daily[a],p.value==1);
        }else if(k==Action.Recognize){
            require(accepted[a] && p.value>0 && (recognized[a]+=p.value)<=_read(a) && p.data.length==32 && bytes32(p.data)!=0);
            require(!recognizedReference[bytes32(p.data)]);
            recognizedReference[bytes32(p.data)]=true;
            emit Recognized(a,p.value,bytes32(p.data));
        }else if(k==Action.FundingRoute){
            require(p.value<=1 && !accepted[a] && a!=address(this));
            if(p.value==1){
                _direct(a);
                require(ITreasuryTarget(a).owner()==address(this));
                fundingVault[a]=a.codehash;
            }else delete fundingVault[a];
            emit Destination(a,fundingVault[a]);
        }else revert();
    }
    function _recover(Proposal memory p) private {
        address a=p.target;
        require(!accepted[a] && a!=address(this) && a.code.length>0 && p.value!=0);
        ${c.arc?'require(a!=ARC_USDC);':''}
        require(ITokenDecimals(a).decimals()<=36);
        _transfer(a,p.replacement,p.value);
        emit Recovered(a,p.replacement,p.value);
    }
    function _fund(Proposal memory p) private {
        address a=p.target;address dest=p.replacement;
        require(fundingVault[dest]!=0 && dest.codehash==fundingVault[dest]);
        ITreasuryTarget vault=ITreasuryTarget(dest);
        require(vault.owner()==address(this));
        uint256 n=p.value;
        _charge(a,n);
        address token=a;
        uint256 credit=n;
        ${c.arc?'if(a==address(0)){require(n%1e12==0);token=ARC_USDC;credit=n/1e12;}':''}
        uint256 beforeVault=vault.accounted(token);
        uint256 beforeBalance=vault.getVaultBalance(token);
        uint256 beforeFrom=_read(a);
        if(a==address(0))vault.fundCapital{value:n}(token,credit);
        else{
            IERC20 t=IERC20(a);
            require(t.allowance(address(this),dest)==0);
            t.forceApprove(dest,n);
            vault.fundCapital(token,n);
            t.forceApprove(dest,0);
            require(t.allowance(address(this),dest)==0);
        }
        require(_read(a)+n==beforeFrom && vault.getVaultBalance(token)==beforeBalance+credit);
        require(vault.accounted(token)==beforeVault+credit && dest.codehash==fundingVault[dest]);
        emit Funding(dest,a,n,credit);
    }`;
}

return {governanceLimits};
})();
const m15=(()=>{
// governance.js
const {registry}=m13;
const {governanceLimits}=m14;
const {methods}=m12;
// No arbitrary self-execution. Only named governance actions can mutate the policy.
function governance(c) {
  return `
${c.arc?registry(c):''}
interface ITokenDecimals {function decimals() external view returns(uint8);}
interface ITreasuryTarget {
    function getVaultBalance(address a) external view returns(uint256);
    function accounted(address a) external view returns(uint256);
    function fundCapital(address a,uint256 n) external payable;
    function controlReceipt() external view returns(bytes32);
    function owner() external view returns(address);
    function pendingOwner() external view returns(address);
    function isOperator(address) external view returns(bool);
    function authorizedDepositors(address) external view returns(bool);
    function turboFeeBps() external view returns(uint256);
    function broadPause() external view returns(bool);
    function stops() external view returns(uint256);
}
contract ${c.name} is ReentrancyGuard {
    using SafeERC20 for IERC20;
    enum Action { Transfer, Call, AddSigner, RemoveSigner, ReplaceSigner, Threshold, Route, Guardian, Resume, Register, Configure, Activate, Recognize, Recover, FundingRoute, Fund, Ceilings, DepositSource }
    struct Proposal {
        Action action;
        address target;
        address replacement;
        uint256 value;
        bytes data;
        uint256 epoch;
        uint256 votes;
        uint256 ready;
        uint256 expires;
        address proposer;
        bool closed;
    }
    mapping(uint256 => Proposal) private proposals;
    mapping(uint256 => mapping(address => bool)) public approved;
    mapping(address => bool) public signer;
    mapping(address => mapping(bytes4 => bool)) public route;
    mapping(address=>mapping(bytes4=>bytes32)) public pinned;
    mapping(uint256=>bytes32) public proposedCode;
    mapping(uint256=>bytes32) public proposedReceipt;
    mapping(address=>bytes32) private scanned;
    mapping(address=>bytes32) public tokenCode;
    function treasuryAuthority() external pure returns(bytes32){return keccak256("ContractForge Governance V4.1");}
    mapping(address => bool) public accepted;
    mapping(address => mapping(uint256 => uint256)) public spent;
    mapping(address => uint256) public maximum;
    mapping(address => uint256) public daily;
    uint256 public epoch = 1;
    uint256 public threshold = ${c.threshold};
    uint256 public count;
    uint256 public sequence;
    address public guardian = ${c.guardian};
    bool public paused;
    bool public constant ROLLING=${c.rolling};
    uint256 public constant DELAY = ${c.delay};
    uint256 public constant TTL = ${c.ttl};
    event Proposed(uint256 indexed id, address indexed proposer, Action action, address target, address replacement, uint256 value, bytes data, uint256 epoch, uint256 expires);
    event Vote(uint256 indexed id, address indexed signer, bool approved, uint256 ready);
    event Cancelled(uint256 indexed id, address indexed by);
    event Executed(uint256 indexed id, address indexed by);
    event Policy(uint256 indexed epoch, uint256 threshold, uint256 count);
    event Membership(address indexed account, bool active);
    event Route(address indexed target, bytes4 selector, bool enabled);
    event Emergency(address indexed guardian, bool paused);
    event Payment(address indexed token, address indexed recipient, uint256 amount);
    event Received(address indexed from, uint256 amount);

    ${c.arc?'address constant ARC_USDC=0x3600000000000000000000000000000000000000;':''}
    ${c.arc?'TreasuryRouteRegistry public directory;':''}
    constructor() {
        ${c.arc?'directory=new TreasuryRouteRegistry();':''}
        require(block.chainid == ${c.chain});
${c.signers.map(a=>'        _member('+a+', true);').join('\n')}
        require(threshold >= 2 && threshold <= count);
        _asset(address(0), ${c.max}, ${c.daily},18,${c.hardMax},${c.hardDaily});
${c.tokens.map(t=>'        _asset('+t.join(', ')+');').join('\n')}
${c.routes.map(t=>'        _route('+t.join(', ')+', true);').join('\n')}
        emit Policy(epoch, threshold, count);
    }
    receive() external payable { emit Received(msg.sender, msg.value); }
    modifier member() { require(signer[msg.sender]); _; }
    function _member(address a,bool yes) private {
        require(a != address(0) && a != address(this) && signer[a] != yes && (!yes || a!=guardian));
        signer[a] = yes;
        if (yes) count++; else count--;
        emit Membership(a,yes);
    }
    ${governanceLimits(c)}
    // Reject delegation opcodes on enrollment. PUSH operands are data, not instructions.
    // solc can place a referenced constant between INVALID and the IPFS
    // trailer. Never interpret the digest bytes as executable instructions.
    function _trailer(bytes memory code,uint256 start) private pure returns(bool){
        uint256 tail=code.length-start;
        if(tail!=53 && tail!=85)return false;
        bytes32 first;
        assembly ("memory-safe") { first := mload(add(add(code,32),start)) }
        if(tail==85){
            if(first!=keccak256("Turbo Bridge"))return false;
            start+=32;
        }
        bytes10 prefix;
        bytes7 suffix;
        assembly ("memory-safe") {
            prefix := mload(add(add(code,32),start))
            suffix := mload(add(add(code,74),start))
        }
        return prefix==hex"a2646970667358221220" && suffix==hex"64736f6c634300"
            && code[start+51]==0 && code[start+52]==0x33;
    }
    function _direct(address a) private view {
        bytes memory code=a.code;
        for(uint256 j=0;j<code.length;++j){
            uint8 op=uint8(code[j]);
            if(op==0xfe && _trailer(code,j+1))break;
            require(op!=0xf4 && op!=0xf2);
            if(op>=0x60 && op<=0x7f)j+=op-0x5f;
        }
    }
    function _length(bytes4 k) private pure returns(uint256) {
${Object.entries(methods).map(([sig,n])=>'        if(k==bytes4(keccak256("'+sig+'")))return '+(4+32*n)+';').join('\n')}
        return 0;
    }
    function _route(address a,bytes4 selector,bool yes) private {
        require(a != address(this) && !accepted[a] && selector != bytes4(0));
        ${c.arc?'require(a != 0x3600000000000000000000000000000000000000);':''}
        if(yes){
            require(a.code.length>0 && _length(selector)!=0);
            if(scanned[a]!=a.codehash){_direct(a);scanned[a]=a.codehash;}
            ITreasuryTarget(a).controlReceipt();
            pinned[a][selector]=a.codehash;
        } else delete pinned[a][selector];
        require(selector != IERC20.transfer.selector && selector != IERC20.approve.selector && selector != IERC20.transferFrom.selector);
        route[a][selector]=yes;
        emit Route(a,selector,yes);
    }
    function proposal(uint256 id) external view returns(Proposal memory) { return proposals[id]; }
    function pending(uint256 id) public view returns(bool) {
        Proposal storage p=proposals[id];
        return !p.closed && p.epoch==epoch && block.timestamp < p.expires;
    }
    function propose(Action action,address target,address replacement,uint256 value,bytes calldata data) external member nonReentrant returns(uint256 id) {
        if(action==Action.Call){
            require(value==0 && replacement==address(0) && data.length>=4);
            bytes4 k=bytes4(data[:4]);
            require(route[target][k] && pinned[target][k]==target.codehash && data.length==_length(k));
        }
        if(action==Action.Route)require(data.length==4 && value<=1 && (value==0 || target.code.length>0));
        id=++sequence;
        if(action==Action.Call)proposedReceipt[id]=ITreasuryTarget(target).controlReceipt();
        if(action==Action.Fund)proposedCode[id]=replacement.codehash;
        if(action==Action.Route || action==Action.Call || action==Action.Register || action==Action.FundingRoute || action==Action.Recover)proposedCode[id]=target.codehash;
        uint256 expiry=block.timestamp+TTL;
        proposals[id]=Proposal(action,target,replacement,value,data,epoch,0,0,expiry,msg.sender,false);
        emit Proposed(id,msg.sender,action,target,replacement,value,data,epoch,expiry);
    }
    function approve(uint256 id) external member nonReentrant {
        require(pending(id) && !approved[id][msg.sender]);
        Proposal storage p=proposals[id];
        approved[id][msg.sender]=true;
        if (++p.votes == threshold) p.ready=block.timestamp+DELAY;
        emit Vote(id,msg.sender,true,p.ready);
    }
    function revoke(uint256 id) external member nonReentrant {
        require(pending(id) && approved[id][msg.sender]);
        Proposal storage p=proposals[id];
        approved[id][msg.sender]=false;
        if (--p.votes < threshold) p.ready=0;
        emit Vote(id,msg.sender,false,p.ready);
    }
    function cancel(uint256 id) external nonReentrant {
        require(pending(id) && ((msg.sender==guardian && proposals[id].action==Action.Transfer) || msg.sender==proposals[id].proposer));
        proposals[id].closed=true;
        emit Cancelled(id,msg.sender);
    }
    function pause() external nonReentrant {
        require(msg.sender==guardian && !paused);
        paused=true;
        ++epoch;
        emit Emergency(guardian,true);
    }
    function _send(address a,address to,uint256 n) private {
        _charge(a,n);
        _transfer(a,to,n);
        emit Payment(a,to,n);
    }
    function _transfer(address a,address to,uint256 n) private {
        require(to!=address(0) && to!=address(this));
        if (a==address(0)) {
            (bool ok,)=to.call{value:n}("");
            require(ok);
        } else {

            IERC20 token=IERC20(a);
            uint256 beforeFrom=token.balanceOf(address(this));
            uint256 beforeTo=token.balanceOf(to);
            token.safeTransfer(to,n);
            require(token.balanceOf(to)==beforeTo+n && token.balanceOf(address(this))+n==beforeFrom);
        }
    }
    function _checkedCall(Proposal memory p) private {
        address a=p.target;
        ITreasuryTarget target=ITreasuryTarget(a);
        bytes4 k=bytes4(p.data);
        require(route[a][k] && a.codehash==pinned[a][k] && a.code.length!=0 && p.data.length==_length(k));
        bytes32 expected=keccak256(abi.encode(target.controlReceipt(),address(this),keccak256(p.data)));
        (bool ok,bytes memory result)=a.call(p.data);
        require(ok && result.length==0 && target.controlReceipt()==expected && a.codehash==pinned[a][k]);
        uint256 value;
        if(p.data.length>=36){
            bytes memory data=p.data;
            assembly ("memory-safe") { value := mload(add(data,36)) }
        }
        address user=address(uint160(value));
        if(k==bytes4(keccak256("pause()")))require(target.stops()&63==63);
        if(k==bytes4(keccak256("unpause()")))require(!ITreasuryTarget(a).broadPause());
        if(k==bytes4(keccak256("transferOwnership(address)")))require(target.pendingOwner()==user);
        if(k==bytes4(keccak256("acceptOwnership()")))require(target.owner()==address(this));
        if(k==bytes4(keccak256("setTurboFeeBps(uint256)")))require(target.turboFeeBps()==value);
        if(k==bytes4(keccak256("addOperator(address)")))require(target.isOperator(user));
        if(k==bytes4(keccak256("removeOperator(address)")))require(!target.isOperator(user));
        if(k==bytes4(keccak256("addAuthorizedDepositor(address)")))require(target.authorizedDepositors(user));
        if(k==bytes4(keccak256("removeAuthorizedDepositor(address)")))require(!target.authorizedDepositors(user));
    }
    function execute(uint256 id) external nonReentrant {
        Proposal memory p=proposals[id];
        require(pending(id) && p.votes>=threshold && block.timestamp>=p.ready);
        proposals[id].closed=true;
        Action k=p.action;
        address a=p.target;
        if (k==Action.Transfer) {
            require(!paused);
            _send(a,p.replacement,p.value);
        } else if (k==Action.Call) {
            // Revocation alone may cross a changed control receipt. A compromised
            // guardian must not be able to veto removal by repeatedly pausing.
            bool revokeRole;
            if(bytes4(p.data)==bytes4(keccak256("setRole(uint8,address,bool)")) && p.data.length==100){
                bytes memory payload=p.data;
                assembly ("memory-safe") { revokeRole := iszero(mload(add(payload,100))) }
            }
            if(paused && !revokeRole){
                bytes4 selector=bytes4(p.data);
                require(selector==bytes4(keccak256("pause()")) ||
                    selector==bytes4(keccak256("removeOperator(address)")) ||
                    selector==bytes4(keccak256("removeAuthorizedDepositor(address)")) ||
                    selector==bytes4(keccak256("unlockLiquidity(address,uint256,bytes32)")) ||
                    selector==bytes4(keccak256("schedule(bytes32)")) ||
                    selector==bytes4(keccak256("approveRecovery(bytes32,address,uint256,bytes32)")) ||
                    selector==bytes4(keccak256("correctBinding(bytes32,bytes32,bytes32)")));
            }
            require(a.codehash==proposedCode[id]);
            require(revokeRole || ITreasuryTarget(a).controlReceipt()==proposedReceipt[id]);
            _checkedCall(p);
            emit Policy(++epoch,threshold,count);
        } else if(k==Action.Fund){
            require(!paused && proposedCode[id]==p.replacement.codehash);
            _fund(p);
        } else if(k==Action.Recover){
            require(!paused && proposedCode[id]==a.codehash);
            _recover(p);
        } else {
            if(k>=Action.Register){
                if(k==Action.Register || (k==Action.FundingRoute && p.value==1))require(proposedCode[id]==a.codehash);
                _policy(p);
            }
            if (k==Action.AddSigner) _member(a,true);
            if (k==Action.RemoveSigner) _member(a,false);
            if (k==Action.ReplaceSigner) { _member(a,false); _member(p.replacement,true); }
            if (k==Action.Threshold) threshold=p.value;
            if (k==Action.Route) {
                require(p.value==0 || a.codehash==proposedCode[id]);
                _route(a,bytes4(p.data),p.value==1);
            }
            if (k==Action.Guardian) { require(a!=address(0) && a!=address(this) && !signer[a]); guardian=a; emit Emergency(a,paused); }
            if (k==Action.Resume) { require(paused); paused=false; emit Emergency(guardian,false); }
            require(threshold>=2 && threshold<=count && count<=32);
            emit Policy(++epoch,threshold,count);
        }
        emit Executed(id,msg.sender);
    }
}`;
}

return {governance};
})();
const m16=(()=>{
// control.js
// All time-locked changes are bound to their complete ABI calldata and the current policy epoch.
function controls(c){
 return `
    enum Domain { Intents, Reservations, Fulfillments, Deposits, Withdrawals, Rebalancing, Settlement, Reimbursement, Recovery }
    uint256 public stops=63;
    uint256 private incident;
    bool public broadPause=true;
    uint256 private generation;
    event Incident(uint8 indexed domain,bool blocked,bytes32 reason,address indexed actor);
    uint256 public policyVersion=1;
    uint256 public permissionEpoch=1;
    uint256 public feeVersion=1;
    uint256 public feeLimit=${c.cap};
    uint256 public lifetime=MAX_LIFETIME;
    uint256 public constant POLICY_DELAY=${c.policyDelay};
    mapping(bytes32=>uint256) public eta;
    mapping(address=>uint256) public outstanding;
    function depositLimit(address a) external view returns(uint256){return policies[a].deposit?policies[a].limits[7]:0;}
    mapping(address=>bool) public closed;
    bytes32 public controlReceipt;
    event Breaker(uint256 previous,uint256 current,address indexed caller);
    event Scheduled(bytes32 indexed key,uint256 ready);
    event Risk(address indexed asset,uint256 indexed version,uint256[10] beforePolicy,uint256[10] afterPolicy);
    event Closed(address indexed asset);
    event GlobalPolicy(uint256 version,uint256 oldFee,uint256 newFee,uint256 oldLife,uint256 newLife);
    function _active(uint256 mask) private view {require(stops & mask==0);}
    modifier open(uint256 mask){_active(mask);_;}
    function _stable() private view {require(!_reentrancyGuardEntered());}
    modifier stable(){_stable();_;}
    function _receipt() private {controlReceipt=keccak256(abi.encode(controlReceipt,msg.sender,keccak256(msg.data)));}
    function paused() external view returns(bool){return stops!=0;}
    function _stop(uint256 next) private {
        emit Breaker(stops,next,msg.sender);
        if((next & ~stops)!=0)++permissionEpoch;
        stops=next;
        emit Halt(msg.sender,next!=0);
        _receipt();
    }
    function pause() external stable {
        require(roles[Role.Guardian][msg.sender]||msg.sender==owner);
        broadPause=true;
        emit Incident(9,true,keccak256("exposure freeze"),msg.sender);
        _stop(stops|63);
    }
    function unpause() external {
        _checkOwner();
        broadPause=false;
        emit Incident(9,false,keccak256("resume exposure"),msg.sender);
        _stop(incident);
    }
    function setStop(uint8 domain,bool stop) external {respond(domain,stop,keccak256("manual control"));}
    function respond(uint8 domain,bool stop,bytes32 reason) public stable {
        require(reason!=0 && domain<9 && (msg.sender==owner || (stop && roles[Role.Guardian][msg.sender])));
        uint256 bit=1<<domain;
        incident=stop?incident|bit:incident & ~bit;
        emit Incident(domain,stop,reason,msg.sender);
        _stop(stop?stops|bit:stops & ~bit);
    }
    function consumeChange(address principal,bytes32 hash,bool rotation) external stable {
        require(msg.sender==address(evidence) && principal==owner);
        if(hash==0)++policyVersion;else _wait(hash);
        ++permissionEpoch;
        if(rotation)++generation;
    }

    function independent(address a) external view returns(bool){
        return a!=owner && a!=pendingOwner && occupied[a]==0 && a!=address(this);
    }
    function schedule(bytes32 callHash) external governance {
        bytes32 key=keccak256(abi.encode(callHash,policyVersion,owner));
        eta[key]=block.timestamp+POLICY_DELAY;
        emit Scheduled(key,eta[key]);
    }
    function _delay() private {_wait(keccak256(msg.data));}
    function _wait(bytes32 hash) private {
        bytes32 key=keccak256(abi.encode(hash,policyVersion,owner));
        require(eta[key]>0 && block.timestamp>=eta[key] && block.timestamp<eta[key]+7 days);
        delete eta[key];
        ++policyVersion;
    }
    function updateGlobal(uint256 cap,uint256 life) external governance {
        _delay();
        require(cap<=MAX_FEE && life>0 && life<=30 days);
        emit GlobalPolicy(policyVersion,feeLimit,cap,lifetime,life);
        feeLimit=cap;lifetime=life;
        ++feeVersion;
    }
    event AssetControl(address indexed token,uint256 ceiling,bool fulfillment);
    function addAsset(address a,uint8 decimals,uint128 ceiling,bytes32 fingerprint) external governance {
        _delay();
        Policy storage p=policies[a];
        require(a.code.length>0 && a!=address(this) && p.single==0 && ceiling>0 && a.codehash==fingerprint && decimals<=36);
        require(IMetadata(a).decimals()==decimals);
        tokenHash[a]=fingerprint;
        _balance(a,address(this));
        p.decimals=decimals;
        p.deposit=true;
        p.withdraw=true;
        p.single=ceiling;
        // Zero operating limits until the governance risk policy is executed.
        emit AssetControl(a,ceiling,false);
    }
    function setFulfillment(address a,bool enabled) external governance {
        _delay();
        Policy storage p=policies[a];
        require(!closed[a] && p.single!=0 && (!enabled || p.limits[5]>0));
        p.fulfill=enabled;
        ++permissionEpoch;
        emit AssetControl(a,p.single,enabled);
    }
    function applyRisk(address a,uint256[10] calldata x) external {
        require(msg.sender==address(evidence));
        Policy storage p=policies[a];
        Book storage b=_books[a];
        require(!closed[a] && x[7]<=p.single && x[8]<=p.single && x[5]<=p.single);
        require(b.locked+b.pending<=x[3] && b.pending<=x[4]);
        if(outstanding[a]!=0){
            require(x[0]==p.limits[0] && x[4]>=p.limits[4] && x[5]>=p.limits[5] && x[6]>=p.limits[6] && x[9]>=p.limits[9]);
        }
        emit Risk(a,policyVersion,p.limits,x);
        p.limits=x;
    }
    function reduceExposure(address a,uint256 cap) external only(Role.Guardian) stable {
        Policy storage p=policies[a];
        require(cap<p.limits[3] && cap>=_books[a].locked+_books[a].pending);
        uint256[10] memory old=p.limits;
        _receipt();
        p.limits[3]=cap;
        emit Risk(a,++policyVersion,old,p.limits);
    }
    function closeAsset(address a) external governance {
        _delay();
        require(!closed[a] && policies[a].single>0 && outstanding[a]==0 && _books[a].locked==0 && _books[a].pending==0);
        closed[a]=true;
        policies[a].limits[0]=0;
        policies[a].deposit=false;
        policies[a].fulfill=false;
        policies[a].withdraw=true;
        emit Closed(a);
    }
`;
}

return {controls};
})();
const m17=(()=>{
// fees.js
function ledger(c){
 return `
    bytes32 private constant TURBO=keccak256("Turbo Bridge");
    mapping(address=>mapping(bytes32=>uint256)) public earnedByModule;
    struct Receipt {
        address asset;
        bytes32 module;
        bytes32 application;
        bytes32 operation;
        address payer;
        uint256 version;
        uint256 due;
        uint256 received;
        uint256 refunded;
        uint256 withdrawn;
    }
    mapping(bytes32=>Receipt) private receipts;
    // One economic operation per application, across all assets and modules.
    mapping(bytes32=>bool) private committed;
    function _claim(bytes32 application,bytes32 operation) private returns(bytes32 key){
        key=keccak256(abi.encode(application,operation));
        require(!committed[key]);
        committed[key]=true;
    }
    mapping(address=>uint256) public withdrawnRevenue;
    mapping(address=>uint256) public refundedRevenue;
    event Billed(bytes32 indexed key,bytes32 indexed app,bytes32 indexed operation,address asset,bytes32 module,address payer,uint256 due,uint256 version);
    event Disbursed(bytes32 indexed key,uint256 amount,bool refund);
    function receipt(bytes32 key) external view returns(Receipt memory){IReview(vault).accounted(address(0));return receipts[key];}
    function _bill(bytes32 key,Receipt memory r) private {
        require(r.payer!=address(0) && r.operation!=0 && receipts[key].payer==address(0));
        receipts[key]=r;
        emit Billed(key,r.application,r.operation,r.asset,r.module,r.payer,r.due,r.version);
    }
    function bill(address a,bytes32 module,bytes32 application,bytes32 operation,address payer,uint256 gross)
      external returns(bytes32 key) {
        IReview v=IReview(vault);
        v.accounted(a);
        require(v.roles(0,msg.sender) && v.stops()&8==0);
        require(module!=TURBO && application!=0 && gross<=type(uint128).max);
        key=_claim(application,operation);
        uint256 rate=v.feeBps(a,module);
        uint256 due=gross*rate/10000;
        require(rate<=v.feeLimit() && due>0 && due<=v.depositLimit(a));
        _bill(key,Receipt(a,module,application,operation,payer,v.feeVersion(),due,0,0,0));
    }
    function charge(bytes32 id) external onlyVault {
        Order storage o=orders[id];
        ${c.cctp?`if(o.routeVersion!=0){
            (,uint8 state)=registry.status(o.source,o.asset);
            require(state!=3 && address(registry).codehash==registryCode);
        }`:''}
        _bill(keccak256(abi.encode(TURBO,id,vault)),Receipt(o.asset,TURBO,o.application,id,o.sourceSender,orderFeeVersion[id],o.fee,0,0,0));
    }
    function collect(address a,bytes32 m,bytes32 key,uint256 n,address payer) external onlyVault {
        Receipt storage r=receipts[key];
        require(m!=TURBO && r.module==m && r.asset==a && r.payer==payer);
        require((r.received+=n)<=r.due);
        earnedByModule[a][m]+=n;
    }
    function debit(bytes32 key,uint256 n,bool refund) external onlyVault returns(address a,address payer){
        Receipt storage r=receipts[key];
        a=r.asset;
        require(r.refunded+r.withdrawn+n<=r.received);
        if(refund){
            require(r.module!=TURBO);
            r.refunded+=n;refundedRevenue[a]+=n;
            payer=r.payer;
        }else{
            r.withdrawn+=n;withdrawnRevenue[a]+=n;
        }
        emit Disbursed(key,n,refund);
    }`;
}
function fees(native){
 return `
    function collectFee(address a,bytes32 module,bytes32 key,uint256 amount) external ${native?'payable ':''}open(8) nonReentrant {
        require(policies[a].deposit && amount<=policies[a].limits[7]);
        evidence.collect(a,module,key,amount,msg.sender);
        _pull(a,amount);
        _earn(a,module,key,amount);
    }
    function disburse(bytes32 key,uint256 n,bool refund) external governance open(16) nonReentrant {
        (address a,address payer)=evidence.debit(key,n,refund);
        require(policies[a].withdraw && n<=policies[a].limits[8]);
        if(!refund)emit RevenuePaid(a,n);
        _books[a].revenue-=n;
        _push(a,refund?payer:owner,n);
    }`;
}

return {ledger,fees};
})();
const m18=(()=>{
// evidence.js
const {ledger}=m17;
const {quorum}=m7;
// The evidence contract has no spending authority. Only the deploying vault can consume orders.
const {schema,orderType,registryInterface}=m13;

function evidence(c){
 return `
${orderType}
${c.cctp?registryInterface:''}
interface IReview {
    function applyRisk(address a,uint256[10] calldata x) external;
    function owner() external view returns(address);
    function intentState(bytes32 id) external view returns(uint8);

    function register(bytes32,address,address,address,uint256,uint256,uint256) external returns(uint256,uint256);
    function roles(uint8,address) external view returns(bool);
    function permissionEpoch() external view returns(uint256);
    function feeBps(address,bytes32) external view returns(uint256);
    function feeLimit() external view returns(uint256);
    function feeVersion() external view returns(uint256);
    function depositLimit(address) external view returns(uint256);
    function stops() external view returns(uint256);
    function accounted(address a) external view returns(uint256);

    function consumeChange(address principal,bytes32 hash,bool rotation) external;
    function independent(address a) external view returns(bool);
}
contract TreasuryEvidence {
    ${quorum(c)}
    ${ledger(c)}
    address public immutable vault;
    bytes32 public immutable separator;
    bytes32 public constant TYPEHASH=keccak256("${schema}");
    mapping(bytes32=>bool) public consumed;
    mapping(bytes32=>bool) public nonces;
    mapping(bytes32=>Order) private orders;
    ${c.cctp?'IRouteBook public registry; bytes32 private registryCode;':''}
    mapping(bytes32=>bytes32) public expected;
    mapping(bytes32=>bytes32) public assigned;
    event Bound(bytes32 indexed id,bytes32 indexed operation,bytes32 indexed digest,address signer);
    event Replaced(bytes32 indexed id,bytes32 indexed previous,bytes32 indexed next);
    event MessageBound(bytes32 indexed id,bytes32 indexed nonce);
    event RouteStatus(uint32 indexed domain,bool enabled);
    modifier onlyVault(){require(msg.sender==vault);_;}
    constructor(${c.cctp?'address initialOwner':''}){
        vault=msg.sender;
${c.verifiers.map(v=>'        verifier['+v+']=true;').join('\n')}
${c.emitters.map(([id,v])=>'        emitter['+id+']='+v+';').join('\n')}
        separator=keccak256(abi.encode(
            keccak256("EIP712Domain(string name,string version,uint256 chainId,address verifyingContract)"),
            keccak256("ContractForge Treasury"),keccak256("4"),block.chainid,msg.sender));
${c.cctp?`        address directory=IRouteAuthority(initialOwner).directory();
        registry=IRouteBook(directory);
        require(registry.governor()==initialOwner);
        require(registry.destinationChain()==block.chainid);
        registryCode=directory.codehash;
        registry.seed(${c.mask},${c.fastMask},${c.routeCap});`:''}
    }
    ${c.cctp?`
    function circleOrder(bytes32 id) external view returns(bool){return orders[id].routeVersion!=0;}
    function checkSuccessor(address next) external view onlyVault {
        require(address(registry).codehash==registryCode);
        registry.checkSuccessor(vault,next);
    }
    function routes(uint32 d) external view returns(uint256,address,address,bool){return registry.legacy(d);}
    function setRoute(uint32 d,bool enabled) external {
        (uint32 version,)=registry.status(d,0x3600000000000000000000000000000000000000);
        configureRoute(d,0x3600000000000000000000000000000000000000,version,0,enabled?1:2,false);
        emit RouteStatus(d,enabled);
    }
    function configureRoute(uint32 d,address asset,uint32 version,uint128 cap,uint8 action,bool fast) public {
        IReview v=IReview(vault);
        require(address(registry).codehash==registryCode);
        v.accounted(asset);
        if(msg.sender==v.owner()){
            v.consumeChange(msg.sender,(action==2||action==3)?bytes32(0):keccak256(msg.data),false);
        }else{
            require((action==2||action==3) && v.roles(1,msg.sender));
            // Invalidate delayed reactivation queued before the incident.
            v.consumeChange(v.owner(),bytes32(0),false);
        }
        controlReceipt=keccak256(abi.encode(controlReceipt,msg.sender,keccak256(msg.data)));
        registry.change(d,asset,version,cap,action,fast);
    }
`:''}
    function order(bytes32 id) external view returns(Order memory){return orders[id];}
    function digest(Order calldata o) public view returns(bytes32){
        return keccak256(abi.encodePacked(hex"1901",separator,keccak256(abi.encode(TYPEHASH,o))));
    }
    function authorize(Order calldata o,bytes calldata signature) external {
        IReview v=IReview(vault);
        require(o.id!=0 && o.beneficiary!=address(0) && o.beneficiary!=vault && o.deadline>block.timestamp);
        require(o.epoch==v.permissionEpoch() && v.roles(3,o.operator));
        require(block.chainid==${c.chain});
        ${c.cctp?'':`require(o.sourceChain!=0 && o.sourceChain!=block.chainid && o.sourceTx!=0);
        require(o.application!=0 && o.emitter!=address(0));
        require(o.sourceSender!=address(0) && o.sourceToken!=address(0) && o.nonce!=0);`}
        require(o.net+o.fee==o.gross && o.net>0 && orders[o.id].id==0);
        bytes32 op=keccak256(abi.encode(o.sourceChain,o.sourceTx,o.logIndex));
        require(!consumed[op] && !nonces[o.nonce]);
        bytes32 d=digest(o);
        address signer=${c.cctp?'registry.verifyQuorum':'_verifyQuorum'}(d,signature);
        require(v.roles(0,signer));
        consumed[op]=true;
        nonces[o.nonce]=true;
        orders[o.id]=o;
        ${c.cctp?`require(address(registry).codehash==registryCode);
        if(o.routeVersion!=0){
            require(o.circleNonce!=0 && reservedNonce[o.circleNonce]==0);
            reservedNonce[o.circleNonce]=o.id;
        }
        registry.reserve(o.id);`:`
        require(o.routeVersion==0 && o.finality==0 && o.payloadHash==0 && o.emitter==emitter[o.sourceChain] && o.circleNonce==0 && o.maxFee==0 && o.burnAmount==0);`}
        _claim(o.application,o.id);
        _register(o);
        emit Bound(o.id,op,d,signer);
    }
    function _register(Order calldata o) private {
        (uint256 cap,uint256 version)=IReview(vault).register(o.id,o.asset,o.beneficiary,o.operator,o.gross,o.fee,o.deadline);
        orderFeeVersion[o.id]=version;
        _reserve(o,cap,true);
    }
    ${c.cctp?`
    mapping(bytes32=>bool) public usedNonce;
    function bindMessage(bytes32 id,bytes32 nonce) external {
        IReview v=IReview(vault);
        require(v.roles(0,msg.sender) && (v.stops()&256)==0 && (v.intentState(id)==2 || v.intentState(id)==3));
        require(reservedNonce[nonce]==id && nonce!=0 && assigned[nonce]==0 && expected[id]==0 && orders[id].burnAmount!=0);
        assigned[nonce]=id;
        expected[id]=nonce;
        emit MessageBound(id,nonce);
    }
    // Keep the prior nonce assigned forever, even after correction.
    function correctBinding(bytes32 id,bytes32 oldNonce,bytes32 next) external policy {
        require(IReview(vault).stops()&256==0 && !usedNonce[oldNonce]);
        require(oldNonce!=0 && expected[id]==oldNonce && next!=0 && assigned[next]==0 && reservedNonce[next]==0);
        reservedNonce[next]=id;
        expected[id]=next;
        assigned[next]=id;
        emit Replaced(id,oldNonce,next);
    }
    function verify(bytes32 id,bytes calldata m) external onlyVault returns(uint256 received,bytes32 nonce,bytes32 hook) {
        nonce=bytes32(m[12:44]);
        require(nonce!=0 && nonce==expected[id] && assigned[nonce]==id && address(registry).codehash==registryCode);
        require(!usedNonce[nonce] && ITransmitter(${c.transmitter}).usedNonces(nonce)==0);
        usedNonce[nonce]=true;
        (received,hook)=registry.validate(id,m,vault);
    }`:''}
}
`;
}

return {evidence};
})();
const m19=(()=>{
// settlement.js
const {service}=m1;
function settlement(c) {
  return `
    enum Resolution { None, Due, Partial, Funded, Finalized }
    struct Reconciliation {uint256 paidAt; uint256 received; uint256 excess; Resolution status;}
    mapping(bytes32=>Reconciliation) private _progress;
    mapping(address=>uint256) public escrowed;
    mapping(address=>uint256) public surplus;
    event Credit(bytes32 indexed id,bytes32 indexed proof,uint256 amount,uint256 received,uint256 excess);
    function progress(bytes32 id) external view stable returns(Reconciliation memory){
        Reconciliation storage r=_progress[id];
        assembly ("memory-safe") {
            let out:=mload(0x40)
            for {let j:=0} lt(j,4) {j:=add(j,1)} {mstore(add(out,mul(j,32)),sload(add(r.slot,j)))}
            return(out,128)
        }
    }
    function _credit(bytes32 id,bytes32 proof,uint256 n) private {
        Intent storage i=intents[id];
        Reconciliation storage r=_progress[id];
        require(n>0 && proof!=0 && !usedProof[proof]);
        usedProof[proof]=true;
        if(i.proof==0)i.proof=proof;
        uint256 due=i.gross-r.received;
        uint256 credited=n>due?due:n;
        r.received+=credited;
        r.excess+=n-credited;
        surplus[i.asset]+=n-credited;
        escrowed[i.asset]+=credited;
        if(credited>0)r.status=r.received==i.gross?Resolution.Funded:Resolution.Partial;
        emit Credit(id,proof,n,r.received,r.excess);
        if(r.status==Resolution.Funded && (stops&64)==0)_settle(id);
    }
    function finalize(bytes32 id) external open(64) nonReentrant {_settle(id);}
    function _settle(bytes32 id) private {
        Intent storage i=intents[id];
        Reconciliation storage r=_progress[id];
        require(_state[id]==State.Fulfilled && r.status==Resolution.Funded && r.received==i.gross);
        require(_balance(i.asset,address(this))>=_capital[i.asset]);
        r.status=Resolution.Finalized;
        _state[id]=State.Settled;
        escrowed[i.asset]-=i.gross;
        evidence.release(id,true);
        outstanding[i.asset]--;
        Book storage b=_books[i.asset];
        b.pending-=i.gross;
        b.retained-=i.fee;
        b.reimbursed+=i.gross;

        _earn(i.asset,TURBO,id,i.fee);
        emit Reimbursed(id,i.asset,i.proof,i.gross);
        emit IntentSettled(id);
    }
    event Restored(bytes32 indexed id,address indexed asset,address indexed from,uint256 amount,bytes32 provenance);
    function restore(bytes32 id,uint256 n,bytes32 provenance) external ${c.assets.some(a=>a.native)?'payable ':''}open(384) nonReentrant {
        evidence.recover(id,msg.sender,n,provenance);
        address a=intents[id].asset;
        _fund(a,n,id);
        emit Restored(id,a,msg.sender,n,provenance);
    }
    function settleLiquidity(address asset,uint256 amount,bytes32 intentId) external only(Role.Settlement) open(128) nonReentrant {
        require(asset!=address(0));
        ${c.cctp?'if(evidence.circleOrder(intentId))require(_progress[intentId].status==Resolution.Partial);':''}
        _fund(asset,amount,intentId);
    }
${c.assets.some(a=>a.native)?`    function settleNative(bytes32 id) external payable only(Role.Settlement) open(128) nonReentrant {
        _fund(address(0),msg.value,id);
    }`:''}
    function _fund(address a,uint256 n,bytes32 id) private {
        Intent storage i=intents[id];
        require(_state[id]==State.Fulfilled && i.asset==a);
        uint256 prior=_progress[id].received;
        if(prior!=0)require((stops&256)==0);
        require(n<=i.gross-prior);
        _pull(a,n);
        _credit(id,keccak256(abi.encode("funded",address(this),block.chainid,id,a,n,msg.sender,prior)),n);
    }
${c.cctp?`
    address public constant TRANSMITTER=${c.transmitter};
    address public constant MESSENGER=${c.messenger};

    bytes32 private dependencies;
    bytes32 private pendingHook;
    address private constant SERVICE=${ethers.utils.getAddress(service(c.chain))};
    // Only the exact ABI-encoded executeWithCrossChainToken payload committed by
    // the registry is accepted. No forwarding or user-chosen target.
    fallback(bytes calldata input) external returns(bytes memory){
        require(msg.sender==SERVICE && pendingHook!=0 && pendingHook==keccak256(input));
        delete pendingHook;
        return abi.encode(keccak256("circle-cctpx-execute-success"));
    }
    event Mint(bytes32 indexed id,bytes32 indexed nonce,bytes32 indexed messageHash);
    function _dependencies() private view returns(bytes32){
        return keccak256(abi.encode(TRANSMITTER.codehash,MESSENGER.codehash,USDC.codehash,SERVICE.codehash));
    }
    function receiveCctp(bytes32 id,bytes calldata m,bytes calldata attestation) external only(Role.Settlement) open(128) nonReentrant {
        require((_state[id]==State.Fulfilled || _state[id]==State.Settled) && attestation.length>0);
        require(dependencies==_dependencies());
        address asset=intents[id].asset;
        (uint256 n,bytes32 nonce,bytes32 hook)=evidence.verify(id,m);
        pendingHook=hook;
        uint256 held=_balance(asset,address(this));
        require(ITransmitter(TRANSMITTER).receiveMessage(m,attestation));
        require(ITransmitter(TRANSMITTER).usedNonces(nonce)==1);
        require(pendingHook==0 && dependencies==_dependencies() && _balance(asset,address(this))==held+n);
        _capital[asset]+=n;
        bytes32 proof=keccak256(m);
        _credit(id,proof,n);
        emit Mint(id,nonce,proof);
    }`:''}`;
}

return {settlement};
})();
const m20=(()=>{
// vault.js
const {controls}=m16;
const {fees}=m17;
const {evidence}=m18;
const {settlement}=m19;

function vault(c) {
  // Emit each distinct rate table once. Calls are constructor-only, so the
  // optimizer can omit all initialization helpers from deployed bytecode.
  const rates=new Map();
  const init=c.assets.map(a=>{
    const key=a.fees.map(([module,bps])=>module+'='+bps).join('|');
    if(!rates.has(key))rates.set(key,{index:rates.size,entries:a.fees});
    const limits=[5,6,7,10,11,12,8,8,9].map(i=>a.values[i]);
    return `        _register(${a.token},"${a.symbol}",Policy(${a.values.slice(0,4).join(',')},${a.structural},[uint256(${a.values[4]}),${limits.join(',')}]));
        _fees${rates.get(key).index}(${a.token});`;
  });
  const native=c.assets.some(a=>a.native);
  const legacy=c.assets.filter(a=>['USDC','EURC','cirBTC'].includes(a.symbol)&&!a.native);
  const turbo=legacy.find(a=>a.symbol==='USDC')?.token||c.assets[0].token;
  return `
${evidence(c)}
interface IMetadata { function decimals() external view returns(uint8); }
interface IAuthority {function treasuryAuthority() external view returns(bytes32);}
interface ITransmitter { function usedNonces(bytes32 nonce) external view returns(uint256); function receiveMessage(bytes calldata message, bytes calldata attestation) external returns(bool); }

contract ${c.name} is ReentrancyGuard {
    using SafeERC20 for IERC20;
    struct Policy {
        uint8 decimals;
        bool deposit;
        bool withdraw;
        bool fulfill;
        uint256 single;
        uint256[10] limits;
    }
    struct Book {
        uint256 deposits;
        uint256 withdrawn;
        uint256 locked;
        uint256 pending;
        uint256 retained;
        uint256 payments;
        uint256 reimbursed;
        uint256 earned;
        uint256 revenue;
    }
    struct Intent {
        address asset;
        address beneficiary;
        uint256 gross;
        uint256 fee;
        uint256 net;
        uint256 deadline;

        bytes32 proof;
        bool locked;
        address operator;
        uint256 epoch;
    }
    enum State { None, Created, Fulfilled, Settled, Failed }
    enum Role { Admin, Guardian, Depositor, Operator, Settlement, Rebalancer }
    address public owner;
    address public pendingOwner;
    bytes32 private successorHash;
    TreasuryEvidence public evidence;
    mapping(address=>uint256) private _capital;
    function accounted(address a) external view stable returns(uint256){return _capital[a];}
    mapping(address=>bytes32) private tokenHash;

    ${controls(c)}
    ${fees(native)}
    uint256 public constant MAX_FEE = ${c.absoluteFee};
    uint256 private constant MAX_LIFETIME = ${c.life};
    bytes32 public constant TURBO = keccak256("Turbo Bridge");
    address private constant PRIMARY = ${turbo};
${legacy.map(a=>'    address public constant '+a.symbol.toUpperCase()+' = '+a.token+';').join('\n')}
    mapping(Role=>mapping(address=>bool)) public roles;
    mapping(address=>uint8) private occupied;
    mapping(address=>bool) public destinations;
    mapping(address=>Policy) private policies;
    mapping(address=>Book) private _books;
    mapping(address=>mapping(uint256=>uint256)) public dailyOut;
    mapping(address=>mapping(uint256=>uint256)) public dailyPaid;
    bool public constant ROLLING=${c.rolling};
    // Both ledgers use the same immutable clock. A policy change never erases buckets.
    function _consume(mapping(uint256=>uint256) storage ledger,uint256 n,uint256 cap) private {
        ${c.rolling?`uint256 h=block.timestamp/1 hours;
        uint256 total=n;
        for(uint256 j=0;j<=24 && j<=h;++j)total+=ledger[h-j];
        require(total<=cap);
        ledger[h]+=n;`:`require((ledger[block.timestamp/1 days]+=n)<=cap);`}
    }
    mapping(bytes32=>Intent) private intents;
    mapping(bytes32=>State) private _state;

    mapping(bytes32=>bool) public usedProof;
    mapping(address=>mapping(bytes32=>uint256)) public feeBps;

    event Deposited(address indexed asset,address indexed from,uint256 amount);
    event Withdrawn(address indexed asset,address indexed to,uint256 amount);
    event LiquidityLocked(address indexed asset,uint256 amount,bytes32 indexed intentId);
    event LiquidityUnlocked(address indexed asset,uint256 amount,bytes32 indexed intentId);
    event IntentCreated(bytes32 indexed intentId,address indexed user,address asset,uint256 amount);
    event IntentFulfilled(bytes32 indexed intentId,address indexed recipient,address asset,uint256 amount);
    event IntentSettled(bytes32 indexed intentId);
    event IntentFailed(bytes32 indexed intentId,string reason);
    event FeesCollected(address indexed asset,uint256 amount);
    event TurboFeeCollected(bytes32 indexed intentId,address indexed asset,uint256 feeAmount);
    event OperatorAdded(address indexed operator);
    event OperatorRemoved(address indexed operator);
    event TurboFeeUpdated(uint256 oldBps,uint256 newBps);
    event Ownership(address indexed current,address indexed proposed);
    event Permission(Role indexed role,address indexed account,bool enabled);
    event Destination(address indexed account,bool enabled);
    event Halt(address indexed actor,bool paused);
    event Rebalanced(address indexed asset,address indexed destination,uint256 amount);
    event Reimbursed(bytes32 indexed id,address indexed asset,bytes32 indexed proof,uint256 amount);
    event FeeRate(address indexed asset,bytes32 indexed module,uint256 bps);
    event Revenue(address indexed asset,bytes32 indexed module,bytes32 indexed referenceId,uint256 fee);
    event RevenuePaid(address indexed asset,uint256 amount);
    event Asset(address indexed asset,string symbol,uint8 decimals);

    function _checkOwner() private view {require(msg.sender==owner && !_reentrancyGuardEntered());}
    modifier governance(){ _checkOwner(); _; _receipt(); }
    function _checkRole(Role role) private view {require(roles[role][msg.sender]);}
    modifier only(Role role){ _checkRole(role); _; }
    // These fixed-size tuples have no dynamic offsets. Read only the documented
    // slots, writing the ABI result directly to fresh memory. No storage writes.
    function books(address a) external view stable returns(Book memory){
        Book storage b=_books[a];
        assembly ("memory-safe") {
            let out:=mload(0x40)
            for {let j:=0} lt(j,9) {j:=add(j,1)} {mstore(add(out,mul(j,32)),sload(add(b.slot,j)))}
            return(out,288)
        }
    }
    function intentState(bytes32 id) external view stable returns(State){return _state[id];}
    constructor(${c.linked?"address initialGovernance":""}) {
        require(block.chainid==${c.chain});
        ${c.linked?'require(initialGovernance!=address(0));':''}
        evidence=new TreasuryEvidence(${c.cctp?c.owner:''});
        owner=${c.owner};
        ${c.linked||c.cctp?'require(IAuthority(owner).treasuryAuthority()==keccak256("ContractForge Governance V4.1"));':''}
        require(!evidence.verifier(owner) && owner!=address(this) ${c.contractOwner?'&& owner.code.length>0':''});
        emit Ownership(owner,address(0));
${c.roles.map(([k,v])=>'        _role(Role.'+k+','+v+',true);').join('\n')}
${c.destinations.map(v=>'        _destination('+v+',true);').join('\n')}
${init.join('\n')}
${c.cctp?'        require(TRANSMITTER.code.length>0 && MESSENGER.code.length>0);dependencies=_dependencies();':''}
    }
${Array.from(rates.values(),({index,entries})=>`    function _fees${index}(address asset) private {
${entries.map(([k,v])=>'        _rate(asset,keccak256("'+k+'"),'+v+');').join('\n')}
    }`).join('\n')}
    function _register(address a,string memory symbol,Policy memory p) private {
        require(policies[a].single==0 && p.single>0);
        if(a!=address(0)) {
            require(a.code.length>0 && IMetadata(a).decimals()==p.decimals);
            IERC20(a).balanceOf(address(this));
        }
        policies[a]=p;
        tokenHash[a]=a.codehash;

        emit Asset(a,symbol,p.decimals);
    }
    function policy(address a) external view stable returns(Policy memory){
        Policy storage p=policies[a];
        assembly ("memory-safe") {
            let out:=mload(0x40)
            let flags:=sload(p.slot)
            // decimals, deposit, withdraw and fulfill occupy one byte each.
            for {let j:=0} lt(j,4) {j:=add(j,1)} {mstore(add(out,mul(j,32)),byte(sub(31,j),flags))}
            // structural single and ten uint256 limits
            for {let j:=1} lt(j,12) {j:=add(j,1)} {mstore(add(out,mul(add(j,3),32)),sload(add(p.slot,j)))}
            return(out,480)
        }
    }
    function _eligible(address a) private view {
        require(a!=address(0) && a!=address(this) && a!=owner && occupied[a]==0 && !evidence.verifier(a));
    }
    function transferOwnership(address next) external governance {
        _eligible(next);
        ${c.contractOwner?"require(next.code.length>0);":""}
        ${c.cctp?'evidence.checkSuccessor(next);':c.linked?'require(next.codehash==owner.codehash);':'if(next.code.length>0)require(IAuthority(next).treasuryAuthority()==keccak256("ContractForge Governance V4.1"));'}
        successorHash=next.codehash;
        pendingOwner=next;
        emit Ownership(owner,next);
    }
    function acceptOwnership() external stable {
        require(msg.sender==pendingOwner && msg.sender.codehash==successorHash && !evidence.verifier(msg.sender));
        ${c.cctp?'evidence.checkSuccessor(msg.sender);':''}
        owner=msg.sender;
        ++permissionEpoch;++policyVersion;_receipt();
        pendingOwner=address(0);
        emit Ownership(owner,address(0));
    }
    function cancelOwnershipTransfer() external governance {
        pendingOwner=address(0);
        emit Ownership(owner,address(0));
    }
    function _role(Role r,address a,bool yes) private {
        require(roles[r][a]!=yes);
        if(yes){
            require(a!=pendingOwner);
            _eligible(a);
        }
        occupied[a]=yes?1:0;
        if(!yes && (r==Role.Admin || r==Role.Operator))++generation;
        roles[r][a]=yes;
        ++permissionEpoch;
        emit Permission(r,a,yes);
        if(r==Role.Operator){
            if(yes) emit OperatorAdded(a); else emit OperatorRemoved(a);
        }
    }
    function setRole(Role r,address a,bool yes) external governance { _role(r,a,yes); }
    function addOperator(address a) external governance { _role(Role.Operator,a,true); }
    function removeOperator(address a) external governance { _role(Role.Operator,a,false); }
    function operators(address a) external view returns(bool){return roles[Role.Operator][a];}
    function isOperator(address a) external view returns(bool){return roles[Role.Operator][a];}
    function addAuthorizedDepositor(address a) external governance { _role(Role.Depositor,a,true); }
    function removeAuthorizedDepositor(address a) external governance { _role(Role.Depositor,a,false); }
    function authorizedDepositors(address a) external view returns(bool){return roles[Role.Depositor][a];}
    function _destination(address to,bool yes) private {
        require(to!=address(0) && to!=address(this));
        destinations[to]=yes;
        emit Destination(to,yes);
    }
    function setDestination(address to,bool yes) external governance {_destination(to,yes);}
    function _rate(address a,bytes32 module,uint256 bps) private {
        require(policies[a].single!=0 && bps<=feeLimit && module!=0);
        if(a==PRIMARY && module==TURBO) emit TurboFeeUpdated(feeBps[a][module],bps);
        ++feeVersion;
        feeBps[a][module]=bps;
        emit FeeRate(a,module,bps);
    }
    function setFee(address a,bytes32 module,uint256 bps) external governance {_rate(a,module,bps);}
    function setTurboFeeBps(uint256 bps) external governance {_rate(PRIMARY,TURBO,bps);}
    function turboFeeBps() external view returns(uint256){return feeBps[PRIMARY][TURBO];}
    function _earn(address a,bytes32 module,bytes32 id,uint256 fee) private {
        if(fee==0) return;
        _books[a].earned+=fee;
        _books[a].revenue+=fee;

        emit Revenue(a,module,id,fee);
        emit FeesCollected(a,fee);
        if(module==TURBO) emit TurboFeeCollected(id,a,fee);
    }
    function _balance(address a,address who) private view returns(uint256) {
        if(a!=address(0))require(a.codehash==tokenHash[a]);
        return ${native?"a==address(0)?who.balance:":""}IERC20(a).balanceOf(who);
    }
    function getVaultBalance(address a) public view stable returns(uint256){
        require(policies[a].single>0);
        return _balance(a,address(this));
    }
    function _coverage(address a,uint256 floor) private view returns(bool,uint256){
        Book storage b=_books[a];
        uint256 held=_capital[a];
        uint256 committed=b.locked+b.retained+b.revenue+floor+escrowed[a]+surplus[a];
        if(_balance(a,address(this))<held || held<committed)return(false,0);
        return(true,held-committed);
    }
    function _free(address a,uint256 floor) private view returns(uint256 free){
        (,free)=_coverage(a,floor);
    }
    function getAvailableLiquidity(address a) public view stable returns(uint256){return _free(a,policies[a].limits[0]);}
    function getAssetData(address a) external view returns(uint256 totalDeposited,uint256 available,uint256 locked,uint256 pendingSettlement,uint256 feesEarned){
        Book storage b=_books[a];
        return (b.deposits,getAvailableLiquidity(a),b.locked,b.pending,b.earned);
    }
    function emergency(address a) external view stable returns(bool){return _free(a,0)<=policies[a].limits[2];}
    function _pull(address a,uint256 n) private {
        require(n!=0 && n<=policies[a].single);
        _capital[a]+=n;
        ${native?`if(a==address(0)){require(msg.value==n);return;}
        require(msg.value==0);`:''}
        uint256 beforeBalance=_balance(a,address(this));
        uint256 beforeUser=_balance(a,msg.sender);
        IERC20(a).safeTransferFrom(msg.sender,address(this),n);
        require(_balance(a,address(this))==beforeBalance+n && _balance(a,msg.sender)+n==beforeUser);
    }
    function _push(address a,address to,uint256 n) private {
        Policy storage p=policies[a];
        require(to!=address(this) && to!=address(0) && n>0 && n<=p.single);
        _consume(dailyOut[a],n,p.limits[9]);
        uint256 beforeBalance=_balance(a,address(this));
        require(beforeBalance>=_capital[a]);
        _capital[a]-=n;
        ${native?`if(a==address(0)){
            (bool ok,)=to.call{value:n}("");
            require(ok);
        }else`:''}{
            _tokenOut(a,to,n);
        }
        require(_balance(a,address(this))+n==beforeBalance);
    }
    function _tokenOut(address a,address to,uint256 n) private {
        IERC20 t=IERC20(a);
        uint256 beforeTo=t.balanceOf(to);
        uint256 beforeFrom=t.balanceOf(address(this));
        t.safeTransfer(to,n);
        require(t.balanceOf(to)==beforeTo+n && t.balanceOf(address(this))+n==beforeFrom);
    }
    function _deposit(address a,uint256 n) private open(8) nonReentrant {
        if(msg.sender!=owner)_checkRole(Role.Depositor);
        require(policies[a].deposit && n<=policies[a].limits[7]);
        ${c.arc?`if(msg.sender==owner && a==0x3600000000000000000000000000000000000000){
            require(n!=0 && msg.value==n*1e12);
            _capital[a]+=n;
        }else {require(msg.value==0);_pull(a,n);}`:native?'_pull(a,n);':'require(msg.value==0);_pull(a,n);'}
        _books[a].deposits+=n;
        emit Deposited(a,msg.sender,n);
    }
    function deposit(address a,uint256 n) external ${native?"payable ":""}{_deposit(a,n);}
    event Reconciled(address indexed asset,uint256 amount,bool fromSurplus);
    function reconcile(address a,uint256 n,bool excess) external governance open(264) {
        _delay();
        require(policies[a].deposit && n>0 && n<=policies[a].limits[7]);
        if(excess)surplus[a]-=n;else _capital[a]+=n;
        require(_balance(a,address(this))>=_capital[a]);
        emit Reconciled(a,n,excess);
    }
    function recoverToken(address a,uint256 n) external governance open(272) nonReentrant {
        _delay();
        require(a.code.length>0 && policies[a].single==0 && n>0${c.arc?' && a!=0x3600000000000000000000000000000000000000':''});
        _tokenOut(a,owner,n);
        emit Withdrawn(a,owner,n);
    }
    function fundCapital(address a,uint256 n) external payable {require(msg.sender==owner);_deposit(a,n);}
    function _withdraw(address a,uint256 n) private governance open(16) nonReentrant {
        require(policies[a].withdraw && n<=policies[a].limits[8] && n<=_free(a,policies[a].limits[0]));
        _returnCapital(a,owner,n);
        emit Withdrawn(a,owner,n);
    }
    function withdraw(address a,uint256 n) external {_withdraw(a,n);}
${legacy.map(a=>['deposit','withdraw'].map(k=>'    function '+k+(a.symbol==='cirBTC'?'CirBTC':a.symbol)+'(uint256 amount) external { _'+k+'('+a.symbol.toUpperCase()+',amount); }').join('\n')).join('\n')}
    function rebalance(address a,address to,uint256 n) external only(Role.Rebalancer) open(32) nonReentrant {
        require(policies[a].withdraw && !closed[a] && n<=policies[a].limits[8] && destinations[to] && n<=_free(a,policies[a].limits[1]));
        _returnCapital(a,to,n);
        emit Rebalanced(a,to,n);
    }
    function _returnCapital(address a,address to,uint256 n) private {
        _books[a].withdrawn+=n;
        _push(a,to,n);
    }
    function intent(bytes32 id) external view stable returns(Intent memory){
        Intent storage i=intents[id];
        assembly ("memory-safe") {
            let out:=mload(0x40)
            // Two full address slots, four uints, proof, packed locked/operator, epoch.
            for {let j:=0} lt(j,7) {j:=add(j,1)} {mstore(add(out,mul(j,32)),sload(add(i.slot,j)))}
            let pair:=sload(add(i.slot,7))
            mstore(add(out,224),and(pair,1))
            mstore(add(out,256),and(shr(8,pair),sub(shl(160,1),1)))
            mstore(add(out,288),sload(add(i.slot,8)))
            return(out,320)
        }
    }
    function register(bytes32 id,address asset,address to,address operator,uint256 gross,uint256 fee,uint256 deadline)
        external open(1) stable returns(uint256 cap,uint256 version){
        require(msg.sender==address(evidence) && _state[id]==State.None);
        Policy storage p=policies[asset];
        require(p.fulfill && gross<=p.limits[5] && deadline<=block.timestamp+lifetime);
        uint256 rate=feeBps[asset][TURBO];
        require(rate<=feeLimit && fee==gross*rate/10000);
        outstanding[asset]++;
        Intent storage i=intents[id];
        i.asset=asset;i.beneficiary=to;i.gross=gross;i.fee=fee;
        i.net=gross-fee;i.deadline=deadline;i.operator=operator;i.epoch=generation;
        _state[id]=State.Created;
        emit IntentCreated(id,to,asset,gross);
        return(p.limits[3],feeVersion);
    }
    function lockLiquidity(address asset,uint256 amount,bytes32 intentId) external only(Role.Operator) open(2) nonReentrant {
        Intent storage i=intents[intentId];
        require(_state[intentId]==State.Created && !i.locked && block.timestamp<=i.deadline);
        require(i.asset==asset && i.gross==amount && amount<=_free(asset,policies[asset].limits[0]));
        Book storage b=_books[asset];
        require(b.locked+b.pending+amount<=policies[asset].limits[3]);
        require(i.operator==msg.sender && i.epoch==generation);
        i.locked=true;
        b.locked+=amount;
        emit LiquidityLocked(asset,amount,intentId);
    }
    function unlockLiquidity(address asset,uint256 amount,bytes32 intentId) external open(256) nonReentrant {
        Intent storage i=intents[intentId];
        require(_state[intentId]==State.Created && i.asset==asset && i.gross==amount);
        require(msg.sender==owner || roles[Role.Admin][msg.sender] || block.timestamp>i.deadline || i.epoch!=generation);
        if(i.locked){
            _books[asset].locked-=amount;
            i.locked=false;
            emit LiquidityUnlocked(asset,amount,intentId);
        }
        if(msg.sender==owner)_receipt();
        evidence.release(intentId,false);
        outstanding[asset]--;
        _state[intentId]=State.Failed;
        emit IntentFailed(intentId,block.timestamp>i.deadline?"expired":"cancelled");
    }
    function fulfillAndPay(address asset,uint256 amount,bytes32 intentId,address recipient) external {
        _pay(asset,amount,0,intentId,recipient);
    }
    function fulfillAndPayWithFee(address asset,uint256 grossAmount,uint256 feeAmount,bytes32 intentId,address recipient) external {
        _pay(asset,grossAmount,feeAmount,intentId,recipient);
    }
    function _pay(address a,uint256 gross,uint256 fee,bytes32 id,address to) private only(Role.Operator) open(4) nonReentrant {
        Intent storage i=intents[id];
        require(_state[id]==State.Created && i.locked && block.timestamp<=i.deadline);
        require(i.asset==a && i.gross==gross && i.fee==fee && i.beneficiary==to);
        require(i.operator==msg.sender && i.epoch==generation);
        Policy storage p=policies[a];
        Book storage b=_books[a];
        (bool covered,)=_coverage(a,p.limits[0]);
        require(covered);
        _consume(dailyPaid[a],gross,p.limits[6]);
        require((b.pending+=gross)<=p.limits[4]);
        b.locked-=gross;
        b.payments+=i.net;
        b.retained+=fee;
        _progress[id].paidAt=block.timestamp;
        _progress[id].status=Resolution.Due;
        evidence.charge(id);
        _state[id]=State.Fulfilled;
        i.locked=false;
        _push(a,to,i.net);
        emit IntentFulfilled(id,to,a,i.net);
    }
${settlement(c)}
}`;
}

return {vault};
})();
const m21=(()=>{
// generator.js
const {allowed}=m12;
const {routes,destination,pairs}=m1;
const {governance}=m15;
const {vault}=m20;

// Arc contract directory. Addresses are chain-scoped, including testnet.
const arc={
  5042:['0xbEf5f6d51CB62b58e6A8f77868681825C6fe21c1','0x171A4217b86A807A64eB94757Db6849fb4bDbAA0',
    '0x81D40F21F12A8F0E3252Bccb954D722d4c464B64','0x28b5a0e9C621a5BadaA536219b3a228C8168cf5d','0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48'],
  5042002:['0x89B50855Aa3bE2F677cD6303Cec089B5F319D72a','0xf0C4a4CE82A5746AbAAd9425360Ab04fbBA432BF',
    '0xE737e5cEBEEBa77EFE34D4aa090756590b1CE275','0x8FE6B999Dc680CcFDD5Bf7EB0974218be2542DAA','0x1c7d4b196cb0c7b01d743fbc6116a902379c7238']
};
const usdc='0x3600000000000000000000000000000000000000';
const modules=['Turbo Bridge','Settlement','Payment Links','Invoices','Send Assets','MultiSend','Crosschain'];
const risk=['minimum','target','emergency','exposure','single','daily','maxPending','maxPayment','dailyPayments'];
const permissions=['Admin','Guardian','Depositor','Operator','Settlement','Rebalancer'];
function profile(chain){
  if(!arc[chain])return [];
  return [usdc,...arc[chain].slice(0,2)].map((token,i)=>({
    symbol:['USDC','EURC','cirBTC'][i],token,decimals:[6,6,8][i],deposit:true,withdraw:true,fulfill:i===0,
    fees:Object.fromEntries(modules.map((k,j)=>[k,[100,5,200,200,20,20,10][j]]))
  }));
}
function check(ok,message){if(!ok)throw Error(message);}
function number(n,label,max=2n**128n-1n,min=0){
  check(/^(0|[1-9][0-9]{0,77})$/.test(String(n)) && (!Number.isInteger(n)||Number.isSafeInteger(n)) &&
    BigInt(n)>=min && BigInt(n)<=max,label+' must be an integer between '+min+' and '+max);
  return BigInt(n);
}
function units(value,decimals){
  const [whole,frac='']=String(value).split('.');
  check(typeof value==='string' && /^(0|[1-9][0-9]*)(\.[0-9]+)?$/.test(value) && frac.length<=decimals,'Enter a positive decimal amount with at most '+decimals+' decimal places, or 0');
  return number(BigInt(whole+frac.padEnd(decimals,'0')),'Token amount');
}
function arcUnits(native){
  const wei=number(native,'Native units',2n**256n-1n);
  return {units:wei/1000000000000n,dust:wei%1000000000000n};
}
function address(x){
  const v=String(x||'').trim();
  check(/^0x[0-9a-fA-F]{40}$/.test(v) && BigInt(v)>65535n && !/^0x(.)\1{39}$/i.test(v),'Enter a nonzero public address, without placeholders: '+v);
  return ethers.utils.getAddress(v);
}
function unique(items,label){check(items.length===new Set(items).size,'Duplicate '+label);return items;}
function lines(input){return String(input||'').trim().split(/\n/).map(s=>s.trim()).filter(Boolean);}
function dependencies(oz){
  const paths=['token/ERC20/IERC20','utils/introspection/IERC165','interfaces/IERC1363','token/ERC20/utils/SafeERC20','utils/ReentrancyGuard','utils/cryptography/ECDSA'];
  return paths.map(p=>oz['@openzeppelin/contracts/'+p+'.sol'].replace(/^(\/\/ SPDX-License-Identifier:|pragma solidity |import ).*$/gm,'').trim()).join('\n\n');
}
function policy(a,c){
  const s=a.symbol;
  check(/^[A-Za-z][A-Za-z0-9_]{0,15}$/.test(s),'Invalid asset symbol');
  const native=a.native===true;
  check(!native||!c.arc,'Arc uses only ERC-20 USDC for vault accounting');
  const token=native?'address(0)':address(a.token);
  const decimals=Number(number(a.decimals,s+' decimals',36));
  check(!native||decimals===18,'Native assets use 18 decimals');
  const weth=destination(c.chain)?.extra.WETH;
  for(const t of profile(c.chain).concat(weth?[{...weth,symbol:"WETH"}]:[])){
    if(s.toLowerCase()===t.symbol.toLowerCase()||t.token.toLowerCase()===token.toLowerCase())
      check(s===t.symbol && token===t.token && decimals===t.decimals,'Use the verified '+t.symbol+' on this network');
  }
  const flags=[a.deposit,a.withdraw,a.fulfill];
  check(flags.every(v=>typeof v==='boolean') && (a.withdraw||a.fulfill),'Enable an exit for '+s);
  const limits=risk.map(k=>limitAmount(a[k],decimals,s+' '+k));
  const structural=limitAmount(a.structural||a.single,decimals,s+' structural transaction ceiling');
  check(structural>=limits[4],s+': structural ceiling must cover the operating single limit');
  const [min,target,emergency,exposure,single,daily,pending,payment,cap]=limits;
  check(emergency<=min && min<=target && single>0n && daily>=single && pending<=exposure &&
    payment<=pending && payment<=single && cap>=payment && (!a.fulfill||payment>0n),s+': check reserve order, exposure, per-operation and daily caps');
  const fees=Object.entries(a.fees).sort(([a],[b])=>a<b?-1:a>b?1:0).map(([k,v])=>{
    check(/^[A-Za-z][A-Za-z0-9 _-]{0,31}$/.test(k),'Invalid fee module');
    return [k,number(v,k,c.cap)];
  });
  check(fees.length<=16,'At most 16 fee modules per asset');
  return {symbol:s,token,native,structural,values:[decimals,...flags,...limits],fees};
}
function limitAmount(value,decimals,label){
  try{return units(value,decimals);}
  catch{throw Error(label+': enter a non-negative token amount with at most '+decimals+' decimal places. Do not enter scaled units.');}
}
function tokenRows(input){
  const known=profile(Number(input.chain));
  return lines(input.tokens).map((line,i)=>{
    const label='Accepted Tokens row '+(i+1);
    const [a,...cols]=line.split(/\s+/);
    let v;
    try{v=address(a);}catch{throw Error(label+': invalid token address');}
    const token=known.find(t=>t.token===v);
    check(!known.length||v!==usdc,label+': Arc USDC uses the native limits only');
    const legacy=cols.length===2;
    check(legacy||cols.length===3||cols.length===5,label+': use address decimals single daily [hardSingle hardDaily]');
    const dec=legacy?(token?.decimals??255):Number(number(cols.shift(),label+' decimals',36));
    check(!token||dec===token.decimals,label+': '+token?.symbol+' requires '+token?.decimals+' decimals');
    const [one,day,upper=one,total=day]=cols.map((x,j)=>legacy?number(x,label+' legacy base units'):limitAmount(x,dec,label+' '+['transaction','daily','hard transaction','hard daily'][j]));
    check(one>0n&&day>=one&&upper>=one&&total>=day&&total>=upper,label+': check transaction, daily and safety ceilings');
    return [v,one,day,dec,upper,total];
  });
}
function generate(input,oz){
  const c={name:input.name,chain:Number(number(input.chain,'Chain ID',Number.MAX_SAFE_INTEGER,1))};
  c.arc=!!arc[c.chain];
  check(input.confirmed===true,'Review and confirm all public addresses');
  check(/^[A-Z][A-Za-z0-9_]{0,62}$/.test(c.name)&&!['IGovernanceProfile','IVaultLink','IEvidenceLink','ICircleTokens','IRouteBook','IRouteAuthority','TreasuryRouteRegistry','ISignedOrigin','Brake','IReview','ITokenDecimals','IAuthority','ITreasuryTarget','Order','TreasuryEvidence','ECDSA','Receipt','Domain','Resolution','Reconciliation','IERC20','IERC165','IERC1363','SafeERC20','ReentrancyGuard','IMetadata','ITransmitter','Policy','Intent','Book','State','Role','Action','Proposal'].includes(c.name),'Use a unique Solidity name starting with a capital letter');
  let body;
  if(input.kind==='governance'){
    c.signers=unique(lines(input.signers).map(address),'signer');
    check(c.signers.length<=32,'At most 32 signers');
    c.threshold=number(input.threshold,'Threshold',c.signers.length,2);
    c.guardian=address(input.guardian);
    check(!c.signers.includes(c.guardian),'Use a separate guardian');
    c.delay=number(input.delay,'Timelock',2592000,60);
    c.ttl=number(input.ttl,'Lifetime',31536000,c.delay+1n);
    c.max=limitAmount(input.max,18,'Native transaction cap');
    c.daily=limitAmount(input.daily,18,'Native daily cap');
    c.hardMax=limitAmount(input.hardMax||input.max,18,'Native transaction ceiling');
    c.hardDaily=limitAmount(input.hardDaily||input.daily,18,'Native daily ceiling');
    c.newCap=number(input.newCap||'1000000','Future token daily ceiling in whole tokens',10n**30n,1);
    c.rolling=input.rolling===true;
    check(c.max>0n && c.daily>=c.max,'Native daily cap must cover the positive transaction cap');
    check(c.hardMax>=c.max && c.hardDaily>=c.daily && c.hardDaily>=c.hardMax,'Native safety ceilings must cover both limits');
    c.tokens=tokenRows(input);
    unique(c.tokens.map(t=>t[0]),'token');
    c.routes=lines(input.routes).map(line=>{
      const [t,k,...extra]=line.split(/\s+/), v=address(t);
      check(!extra.length && /^0x[a-fA-F0-9]{8}$/.test(k) && allowed(k) &&
        !c.tokens.some(([a])=>v===a) && !(c.arc&&v===usdc),'Invalid route or reserved selector');
      return [v,k.toLowerCase()];
    });
    unique(c.routes.map(t=>t.join()),'route');
    check(c.tokens.length<=16 && c.routes.length<=64,'Too many tokens or routes');
    body=governance(c);
  }else{
    check(input.kind==='vault','Unknown treasury mode');
    c.linked=input.linked===true;
    c.contractOwner=c.linked||input.contractOwner===true;
    c.owner=c.linked?'initialGovernance':address(input.owner);
    c.roles=permissions.flatMap(k=>lines(input[k]).map(v=>[k,address(v)]));
    for(const key of permissions.slice(0,5))check(c.roles.some(([k])=>k===key),'Enter '+key+' address');
    unique(c.roles.map(t=>t[1]),'role address');
    check(!c.roles.some(t=>t[1]===c.owner),'Owner must be separate from operational roles');
    c.verifiers=unique(lines(input.verifiers).map(address),'verifier');
    check(c.verifiers.length>=2 && c.verifiers.length<=8 && c.verifiers.every(a=>a!==c.owner && !c.roles.some(t=>t[1]===a)),'Use 2–8 independent financial verifiers, separate from operational roles');
    c.quorum=number(input.quorum,'Verifier quorum',c.verifiers.length,2);
    c.emitters=lines(input.emitters).map(line=>{
      const [id,emitter,...extra]=line.split(/\s+/);
      check(!extra.length,'Use source chain and event emitter per line');
      return [number(id,'Origin chain',Number.MAX_SAFE_INTEGER,1),address(emitter)];
    });
    check(c.emitters.length<=16,'At most 16 source emitters');
    unique(c.emitters.map(t=>t[0]),'source chain');
    c.destinations=unique(lines(input.destinations).map(address),'destination');
    check(c.roles.length<=32 && c.destinations.length<=32 && (!!c.destinations.length===c.roles.some(([k])=>k==='Rebalancer')),'Pair rebalancers with approved destinations (up to 32 entries)');
    c.cap=number(input.cap,'Initial operational fee limit',2000);
    c.absoluteFee=number(input.absoluteFee===''||input.absoluteFee==null?input.cap:input.absoluteFee,'Absolute structural fee ceiling',2000,c.cap);
    c.rolling=input.rolling===true;
    c.life=number(input.life,'Intent lifetime',2592000,1);
    check(input.assets.length>0 && input.assets.length<=8,'Choose 1–8 assets');
    c.assets=input.assets.map(a=>policy(a,c));
    unique(c.assets.map(a=>a.token),'asset');
    unique(c.assets.map(a=>a.symbol.toUpperCase()),'symbol');
    c.policyDelay=number(input.policyDelay??86400,'Policy delay',2592000,3600);
    c.cctp=input.cctp===true;
    if(c.cctp){
      c.contractOwner=true;
      check(c.arc && c.assets.some(a=>a.token===usdc),'CCTP requires the Arc USDC asset');
      [c.transmitter,c.messenger]=arc[c.chain].slice(2,4).map(address);
      const selected=unique(input.domains??[0],'CCTP domain');
      c.sources=routes(c.chain).filter(r=>selected.includes(r.domain));
      c.fast=unique(input.fastDomains??[],'Fast domain');
      check(c.fast.every(d=>c.sources.some(r=>r.domain===d&&r.fast)),'Fast requires an eligible selected source');
      c.routeCap=limitAmount(input.routeCap||input.assets.find(a=>a.symbol==='USDC').exposure,6,'USDC route exposure');
      check(c.routeCap>0n,'USDC route exposure must be positive');
      c.mask=c.sources.reduce((mask,r)=>mask|(1n<<BigInt(r.domain)),0n);
      c.fastMask=c.fast.reduce((mask,d)=>mask|(1n<<BigInt(d)),0n);
      check(c.sources.length>0 && c.sources.length===selected.length,'Choose at least one listed EVM origin');
    }
    check(!c.assets.some(a=>a.values[3]&&(!c.cctp||(a.token!==usdc&&!pairs(c.chain).some(p=>p.token===a.token))))||c.emitters.length,'Enter an approved event emitter for non-CCTP fulfillment');
    body=vault(c);
  }
  const code='// SPDX-License-Identifier: MIT\n// ContractForge T4.1 | maturity: experimental | NOT AUDITED\npragma solidity ^0.8.24;\n\n// OpenZeppelin Contracts 5.4.0 (MIT)\n'+dependencies(oz)+'\n'+body+'\n';
  const labTokens=c.tokens?.map(([a,,,d])=>[a,d])||c.assets?.filter(a=>!a.native).map(a=>[a.token,a.values[0]])||[];
  const labEndpoints=c.cctp?[c.messenger,c.transmitter]:[];
  return {name:c.name,code,labTokens,labEndpoints,template:'treasury-'+input.kind,problems:[],chain:c.chain};
}

return {arc,modules,risk,permissions,profile,units,arcUnits,limitAmount,tokenRows,generate};
})();
const m22=(()=>{
// methods.js
const methods={
 'bindVault(address)':1,
 'admitPair(uint32,address,address,bytes32,uint8,bytes32)':6,
 'admitDomain(uint32,uint256,address,address,address,bytes32)':6,
 'configureRoute(uint32,address,uint32,uint128,uint8,bool)':6,'setFulfillment(address,bool)':2,'addAsset(address,uint8,uint128,bytes32)':4,
 'respond(uint8,bool,bytes32)':3,'rotate(address,address,uint256)':3,'setScope(address,uint8,bytes32,uint256)':4,
 'approveRecovery(bytes32,address,uint256,bytes32)':4,'recoverToken(address,uint256)':2,'reconcile(address,uint256,bool)':3,
 'addOperator(address)':1,'removeOperator(address)':1,'addAuthorizedDepositor(address)':1,'removeAuthorizedDepositor(address)':1,
 'setTurboFeeBps(uint256)':1,'setFee(address,bytes32,uint256)':3,'pause()':0,'unpause()':0,'setStop(uint8,bool)':2,
 'transferOwnership(address)':1,'acceptOwnership()':0,'cancelOwnershipTransfer()':0,'setRole(uint8,address,bool)':3,
 'setDestination(address,bool)':2,'withdraw(address,uint256)':2,'withdrawUSDC(uint256)':1,'withdrawEURC(uint256)':1,
 'withdrawCirBTC(uint256)':1,'disburse(bytes32,uint256,bool)':3,'setRoute(uint32,bool)':2,'schedule(bytes32)':1,
 'updateRisk(address,uint256[10])':11,'updateGlobal(uint256,uint256)':2,'correctBinding(bytes32,bytes32,bytes32)':3,'closeAsset(address)':1,'unlockLiquidity(address,uint256,bytes32)':3
};
// Only the administrative selectors that differ with the amount representation change.
const wideMethods={...methods};
delete wideMethods['configureRoute(uint32,address,uint32,uint128,uint8,bool)'];
delete wideMethods['addAsset(address,uint8,uint128,bytes32)'];
wideMethods['configureRoute(uint32,address,uint32,uint256,uint8,bool)']=6;
wideMethods['addAsset(address,uint8,bytes32)']=3;
const controlMethods=wide=>wide?wideMethods:methods;
const allowed=(k,wide=false)=>Object.keys(controlMethods(wide)).some(sig=>ethers.utils.id(sig).slice(0,10)===k.toLowerCase());

return {methods,controlMethods,allowed};
})();
const m23=(()=>{
// registry.js
const {routes,service,pairs,destination}=m1;

const schema='Order(bytes32 id,uint256 sourceChain,uint32 source,address sourceToken,address sourceSender,bytes32 sourceTx,uint256 logIndex,address asset,address beneficiary,uint256 gross,uint256 fee,uint256 net,uint256 deadline,bytes32 nonce,bytes32 application,uint256 burnAmount,uint256 maxFee,uint256 epoch,address emitter,address operator,bytes32 circleNonce,uint32 routeVersion,uint32 finality,bytes32 payloadHash)';
const orderType='struct Order {\n    '+schema.slice(6,-1).split(',').join(';\n    ')+';\n}';
const registryInterface=c=>`
interface IRouteAuthority { function directory() external view returns(address); }
interface IRouteBook {
    function governor() external view returns(address);
    function checkSuccessor(address vault,address next) external view;
    function destinationChain() external view returns(uint256);
    function verifyQuorum(bytes32 d,bytes calldata sig) external view returns(address);
    function seed(uint256 selected,uint256 fast,uint256 cap) external;
    function change(uint32 d,address a,uint32 version,${c.amountType} cap,uint8 action,bool fast) external;
    function legacy(uint32 d) external view returns(uint256,address,address,bool);
    function status(uint32 d,address a) external view returns(uint32,uint8);
    function reserve(bytes32 id) external;
    function release(bytes32 id) external;
    function validate(bytes32 id,bytes calldata m,address vault) external view returns(uint256,bytes32);
}`;

// Created by Governance on Arc. Each Evidence instance has a private namespace keyed by
// msg.sender. The directory has no call, approval, callback receiver or asset withdrawal API.
function registry(c){
 const check=ethers.utils.getAddress;
 const usdc=destination(c.chain);
 return `
${orderType}
interface IGovernanceProfile {
    function threshold() external view returns(uint256);
    function count() external view returns(uint256);
    function paused() external view returns(bool);
}
interface IVaultLink {
    function owner() external view returns(address);
    function evidence() external view returns(address);
}
interface IEvidenceLink {
    function registry() external view returns(address);
    function vault() external view returns(address);
}
interface ICircleTokens {
    function resolveTokenAddress(bytes32 tokenId) external view returns(address);
    function resolveTokenManager(bytes32 tokenId) external view returns(address);
}
interface ISignedOrigin {function emitter(uint256 chain) external view returns(address);function threshold() external view returns(uint256);function verifier(address who) external view returns(bool);function order(bytes32 id) external view returns(Order memory);}
contract TreasuryRouteRegistry {
    uint256 public constant destinationChain=${c.chain};
    address private constant USD=0x3600000000000000000000000000000000000000;
    address private constant TM=${check(usdc.messenger)};
    address private constant SERVICE=${check(service(c.chain))};
    struct Network {uint256 chain;address token;address messenger;address transmitter;bool fast;}
    struct Pair {address token;bytes32 tokenId;uint8 decimals;}
    struct Revision {${c.amountType} cap;uint64 activated;bool fast;bytes32 identity;}
    struct Lane {uint32 version;uint8 state;bool isolated;uint256 gross;mapping(uint32=>Revision) revisions;}
    mapping(uint32=>Network) public networks;
    mapping(uint256=>bool) private chainUsed;
    mapping(uint256=>uint32) private domainOf;
    address private founder;
    address public authorityVault;
    bytes32 private authorityCode;
    bytes32 private vaultCode;
    event AuthorityBound(address indexed vault, address indexed governance, bytes32 fingerprint);
    // Only a governed, one-time opt-in can anchor registry admission to a Vault.
    // Resolve the current owner on every admission, including after migration.
    function governor() public view returns(address current){
        if(authorityVault==address(0))return founder;
        require(authorityVault.codehash==vaultCode);
        current=IVaultLink(authorityVault).owner();
        require(current.codehash==authorityCode);
    }
    function bindVault(address vault) external {
        require(authorityVault==address(0) && msg.sender==founder && IVaultLink(vault).owner()==founder);
        address e=IVaultLink(vault).evidence();
        require(seeded[e] && IEvidenceLink(e).vault()==vault && IEvidenceLink(e).registry()==address(this));
        authorityVault=vault;
        vaultCode=vault.codehash;
        authorityCode=msg.sender.codehash;
        controlReceipt=keccak256(abi.encode(controlReceipt,msg.sender,keccak256(msg.data)));
        emit AuthorityBound(vault,msg.sender,authorityCode);
        delete founder;
    }
    function checkSuccessor(address vault,address next) external view {
        require(vault==authorityVault && vault!=address(0) && next.codehash==authorityCode);
        require(next!=governor() && IVaultLink(vault).evidence()==msg.sender);
        require(IGovernanceProfile(next).threshold()>=2 && IGovernanceProfile(next).count()>=IGovernanceProfile(next).threshold());
        require(!IGovernanceProfile(next).paused());
    }
    bytes32 public controlReceipt;
    event NetworkAdded(uint32 indexed domain,uint256 indexed chain,bytes32 indexed review,address token,address messenger,address transmitter);
    // The remote deployments cannot be introspected from Arc. Require an explicit
    // review record, a separate Lane approval, and quorum on every signed order.
    function admitDomain(uint32 domain,uint256 chain,address token,address messenger,address transmitter,bytes32 review) external {
        require(msg.sender==governor() && block.chainid==destinationChain && review!=0);
        // Explicit unsupported families, USYC-only BNB, Arc destination and CCTP broadcast domain.
        require(domain!=4 && domain!=5 && domain!=8 && domain!=9 && domain!=17 && domain!=25 && domain!=26 && domain!=27 && domain!=type(uint32).max);
        require(networks[domain].chain==0 && !chainUsed[chain] && chain!=0 && chain!=56 && chain!=97);
        require(messenger==TM && transmitter==${check(usdc.transmitter)});
        require(uint160(token)>65535 && uint160(messenger)>65535 && uint160(transmitter)>65535);
        require(token!=messenger && messenger!=transmitter && transmitter!=token);
        networks[domain]=Network(chain,token,messenger,transmitter,false);
        chainUsed[chain]=true;domainOf[chain]=domain;
        controlReceipt=keccak256(abi.encode(controlReceipt,msg.sender,keccak256(msg.data)));
        emit NetworkAdded(domain,chain,review,token,messenger,transmitter);
    }
    mapping(uint32=>mapping(address=>Pair)) public assets;
    event PairAdded(uint32 indexed domain,address indexed asset,bytes32 indexed tokenId,address source,bytes32 review);
    // Token IDs are permissionless. Governance must independently establish issuer,
    // remote token, manager policy, precision, liquidity and service availability.
    function admitPair(uint32 d,address asset,address source,bytes32 tokenId,uint8 decimals,bytes32 review) external {
        require(msg.sender==governor() && block.chainid==destinationChain && review!=0);
        require(networks[d].chain!=0 && assets[d][asset].token==address(0));
        require(asset!=USD && source!=networks[d].token && uint160(source)>65535 && tokenId!=0 && decimals<=36);
        Pair memory p=Pair(source,tokenId,decimals);
        _resolve(asset,p);
        assets[d][asset]=p;
        controlReceipt=keccak256(abi.encode(controlReceipt,msg.sender,keccak256(msg.data)));
        emit PairAdded(d,asset,tokenId,source,review);
    }
    function _resolve(address asset,Pair memory p) private view {
        require(ICircleTokens(SERVICE).resolveTokenAddress(p.tokenId)==asset);
        require(ICircleTokens(SERVICE).resolveTokenManager(p.tokenId).code.length>0);
        require(ITokenDecimals(asset).decimals()==p.decimals);
    }
    mapping(address=>mapping(uint32=>mapping(address=>Lane))) private lanes;
    mapping(address=>bool) private seeded;
    event LateReceiptPolicy(address indexed evidence,uint32 indexed domain,address indexed asset,bool isolated);
    event RouteChange(address indexed evidence,uint32 indexed domain,address indexed asset,uint32 version,uint8 state,uint256 cap,bool fast,bytes32 identity);
    function _standard(uint32 d,uint256 chain,address token,bool fast) private {
        _network(d,chain,token,TM,${check(usdc.transmitter)},fast);
    }
    function _network(uint32 d,uint256 chain,address token,address messenger,address transmitter,bool fast) private {
        domainOf[chain]=d;
        networks[d]=Network(chain,token,messenger,transmitter,fast);
    }
    function _pair(uint32 d,address a,address source,bytes32 id,uint8 precision) private {
        assets[d][a]=Pair(source,id,precision);
    }
    constructor(){
        require(block.chainid==destinationChain);
        founder=msg.sender;
        uint256[50] memory known=[uint256(5042),5042002,${[...routes(5042),...routes(5042002)].map(x=>x.chain).join(',')}];
        for(uint256 i=0;i<known.length;++i)chainUsed[known[i]]=true;
${routes(c.chain).map(r=>check(r.messenger)===check(usdc.messenger)&&check(r.transmitter)===check(usdc.transmitter)?'        _standard('+[r.domain,r.chain,check(r.token),r.fast].join(',')+');':'        _network('+[r.domain,r.chain,check(r.token),check(r.messenger),check(r.transmitter),r.fast].join(',')+');').join('\n')}
${pairs(c.chain).map(p=>'        _pair('+[p.domain,check(p.token),check(p.source),p.tokenId,p.decimals].join(',')+');').join('\n')}
    }
    function isolated(address evidence,uint32 d,address asset) external view returns(bool){return lanes[evidence][d][asset].isolated;}
    function route(address evidence,uint32 domain,address asset,uint32 version) external view returns(Revision memory,uint32,uint8,uint256){
        Lane storage l=lanes[evidence][domain][asset];
        return(l.revisions[version],l.version,l.state,l.gross);
    }
    function status(uint32 d,address a) external view returns(uint32,uint8){
        Lane storage l=lanes[msg.sender][d][a];return(l.version,l.state);
    }
    function legacy(uint32 d) external view returns(uint256,address,address,bool){
        Network storage r=networks[d];
        return(r.chain,r.token,r.messenger,lanes[msg.sender][d][USD].state==1);
    }
    function seed(uint256 selected,uint256 fast,uint256 cap) external {
        require(!seeded[msg.sender]${c.unlimited?'':' && cap<=type(uint128).max'} && (fast & ~selected)==0);
        seeded[msg.sender]=true;
        for(uint32 d=0;selected!=0;++d){
            if((selected&1)!=0){
                _change(d,USD,0,${c.unlimited?'cap':'uint128(cap)'},0,(fast&1)!=0);
                _change(d,USD,1,0,1,false);
            }
            selected>>=1; fast>>=1;
        }
    }
    // 0 stage new revision, 1 activate, 2 suspend starts, 3 isolate mints, 4 retire.
    function change(uint32 d,address a,uint32 version,${c.amountType} cap,uint8 action,bool fast) external {
        require(seeded[msg.sender]);
        _change(d,a,version,cap,action,fast);
    }
    function _change(uint32 d,address a,uint32 version,${c.amountType} cap,uint8 action,bool fast) private {
        Network storage n=networks[d];
        Lane storage l=lanes[msg.sender][d][a];
        require(n.chain!=0 && version==l.version && action<=5);
        // Retirement is terminal for starts. A separate delayed vote can restore
        // late receipt handling without ever reopening authorizations.
        if(l.state==4){
            require(cap==0 && !fast && (action==3 || (action==5 && l.isolated)));
            l.isolated=action==3;
            emit LateReceiptPolicy(msg.sender,d,a,l.isolated);
            return;
        }
        require(action!=5);
        if(action==0){
            require(cap>0 && (!fast || (a==USD && n.fast)));
            Pair storage p=assets[d][a];
            if(a!=USD){require(p.token!=address(0));_resolve(a,p);}
            bytes32 lane=keccak256(abi.encode(block.chainid,address(this),msg.sender,d,a));
            bytes32 identity=keccak256(abi.encode(lane,n,p,cap,fast,version+1));
            l.revisions[++l.version]=Revision(cap,0,fast,identity);
            if(l.state!=3)l.state=2;
        }else{
            require(version!=0 && cap==0 && !fast);
            if(action==1){
                if(l.revisions[version].activated==0)l.revisions[version].activated=uint64(block.timestamp);
            }else if(action==4)require(l.gross==0);
            else require(l.state!=3 || action==3);
            if(action==3 || action==1)l.isolated=action==3;
            l.state=action;
        }
        Revision storage v=l.revisions[l.version];
        emit RouteChange(msg.sender,d,a,l.version,l.state,v.cap,v.fast,v.identity);
    }
    function reserve(bytes32 id) external {
        Order memory o=ISignedOrigin(msg.sender).order(id);
        Lane storage l=lanes[msg.sender][o.source][o.asset];
        Network storage n=networks[o.source];
        require(o.sourceChain!=destinationChain && o.sourceChain!=0 && o.sourceTx!=0);
        require(o.application!=0 && o.emitter!=address(0) && o.nonce!=0);
        require(o.sourceToken!=address(0) && o.sourceSender!=address(0));
        if(o.routeVersion==0){
            // Independent funded settlement is never an alternative ingress to a Circle lane.
            require(o.asset!=USD && o.finality==0 && o.payloadHash==0 && o.circleNonce==0 && o.maxFee==0 && o.burnAmount==0);
            require(o.emitter==ISignedOrigin(msg.sender).emitter(o.sourceChain));
            uint32 known=domainOf[o.sourceChain];
            require(networks[known].chain!=o.sourceChain || (o.source==known && lanes[msg.sender][known][o.asset].version==0));
            return;
        }
        require(l.state==1 && l.version==o.routeVersion && o.sourceChain==n.chain);
        Revision storage v=l.revisions[l.version];
        require((l.gross+=o.gross)<=v.cap);
        require(o.finality==2000 || (o.finality==1000 && v.fast));
        if(o.asset==USD){
            require(o.emitter==n.messenger && o.sourceToken==n.token && o.payloadHash==0);
            require(o.burnAmount>=o.gross && o.maxFee<o.burnAmount && o.maxFee<=o.gross/10 && o.burnAmount-o.gross<=o.maxFee);
        }else{
            Pair storage p=assets[o.source][o.asset];
            _resolve(o.asset,p);
            require(o.emitter==SERVICE && o.sourceToken==p.token && o.payloadHash!=0);
            require(o.burnAmount==o.gross && o.maxFee==0);
        }
    }
    function release(bytes32 id) external {
        Order memory o=ISignedOrigin(msg.sender).order(id);
        lanes[msg.sender][o.source][o.asset].gross-=o.gross;
    }
    function _word(address a) private pure returns(bytes32){return bytes32(uint256(uint160(a)));}
    function validate(bytes32 id,bytes calldata m,address vault) external view returns(uint256,bytes32){
        Order memory o=ISignedOrigin(msg.sender).order(id);
        Lane storage l=lanes[msg.sender][o.source][o.asset];
        require(block.chainid==destinationChain && !l.isolated && l.revisions[o.routeVersion].identity!=0);
        require(uint32(bytes4(m[:4]))==1 && uint32(bytes4(m[4:8]))==o.source && uint32(bytes4(m[8:12]))==26);
        require(bytes32(m[44:76])==_word(o.emitter) && uint32(bytes4(m[140:144]))==o.finality);
        uint32 executed=uint32(bytes4(m[144:148]));
        require(executed==2000 || (o.finality==1000 && executed==1000));
        bytes32 caller=bytes32(m[108:140]);
        if(o.asset!=USD){
            _resolve(o.asset,assets[o.source][o.asset]);
            require(bytes32(m[76:108])==_word(SERVICE) && (caller==0 || caller==_word(vault)));
            require(m.length>148 && keccak256(m[148:])==o.payloadHash);
            return (o.gross,_callback(o));
        }
        require(m.length==408 && bytes32(m[76:108])==_word(TM) && caller==_word(vault));
        require(uint32(bytes4(m[148:152]))==1 && bytes32(m[152:184])==_word(o.sourceToken));
        require(bytes32(m[184:216])==_word(vault) && bytes32(m[376:408])==id);
        require(bytes32(m[248:280])==_word(o.sourceSender));
        uint256 charged=uint256(bytes32(m[312:344]));
        require(charged<=o.maxFee && uint256(bytes32(m[280:312]))==o.maxFee && uint256(bytes32(m[216:248]))==o.burnAmount);
        uint256 expiry=uint256(bytes32(m[344:376]));
        require(expiry==0 || expiry>block.number);
        return (o.burnAmount-charged,0);
    }
    function verifyQuorum(bytes32 d,bytes calldata sig) external view returns(address admin){
        require(sig.length==65*(ISignedOrigin(msg.sender).threshold()+1));
        admin=ECDSA.recover(d,sig[:65]);
        address previous=address(0);
        for(uint256 j=65;j<sig.length;j+=65){
            address current=ECDSA.recover(d,sig[j:j+65]);
            require(current>previous && current!=admin && ISignedOrigin(msg.sender).verifier(current));
            previous=current;
        }
    }
    function _callback(Order memory o) private view returns(bytes32){
        return keccak256(abi.encodeWithSignature("executeWithCrossChainToken(uint32,bytes,bytes32,address,uint256,uint32,bytes)",
            o.source,abi.encodePacked(o.sourceSender),assets[o.source][o.asset].tokenId,o.asset,o.gross,uint32(2000),abi.encode(o.id)));
    }
}`;
}

return {schema,orderType,registryInterface,registry};
})();
const m24=(()=>{
// limits.js
// All UI amounts are strings. Legacy three-column rows are already in base units.
function governanceLimits(c){
 return `
    mapping(address=>uint256) public recognized;
    mapping(address=>bool) public enabled;
    mapping(address=>uint8) public precision;
${c.unlimited?`    mapping(bytes32=>bool) public recognizedReference;
`:`    mapping(address=>uint256) public absoluteSingle;
    mapping(address=>uint256) public absoluteDay;
    mapping(bytes32=>bool) public recognizedReference;
    mapping(address=>uint256) public hardSingle;
    mapping(address=>uint256) public hardDay;
`}    mapping(address=>bytes32) public fundingVault;
    struct Brake {${c.amountType} one;${c.amountType} day;uint256 until;}
    mapping(address=>Brake) public brake;
    ${c.unlimited?'event OperatingLimits(address indexed asset,uint256 one,uint256 day,bool enabled);':'event Limits(address indexed asset,uint256 one,uint256 day,uint256 hardOne,uint256 hardDaily,bool enabled);'}
    event Restricted(address indexed asset,uint256 one,uint256 day,uint256 until,bytes32 reason);
    event Recognized(address indexed asset,uint256 amount,bytes32 indexed referenceId);
    event Recovered(address indexed asset,address indexed to,uint256 amount);
    event Funding(address indexed vault,address indexed asset,uint256 debited,uint256 credited);
    event Destination(address indexed vault,bytes32 fingerprint);
    function _read(address a) private view returns(uint256){
        if(a==address(0))return address(this).balance;
        require(a.codehash==tokenCode[a] && ITokenDecimals(a).decimals()==precision[a]);
        return IERC20(a).balanceOf(address(this));
    }
    function unreconciled(address a) external view returns(uint256){
        uint256 balance=_read(a);
        return balance>recognized[a]?balance-recognized[a]:0;
    }
    function _set(address a,uint256 one,uint256 day,bool active) private {
        require(accepted[a] && one>0 && one<=day${c.unlimited?'':' && one<=hardSingle[a] && day<=hardDay[a]'});
        maximum[a]=one;daily[a]=day;enabled[a]=active;
        ${c.unlimited?'emit OperatingLimits(a,one,day,active);':'emit Limits(a,one,day,hardSingle[a],hardDay[a],active);'}
    }
    function _asset(address a,uint256 one,uint256 day,uint8 decimals${c.unlimited?'':',uint256 ceiling,uint256 period'}) private {
        require(!accepted[a] && a!=address(this) && fundingVault[a]==0 && scanned[a]==0);
        ${c.arc?'require(a!=ARC_USDC);':''}
        if(a!=address(0)){
            require(a.code.length!=0);
            uint8 actual=ITokenDecimals(a).decimals();
            require(actual<=36 && (decimals==255 || actual==decimals));
            precision[a]=actual;
            tokenCode[a]=a.codehash;
            _read(a);
        }else precision[a]=18;
${c.unlimited?'':`        require(ceiling<=period && period<=type(uint128).max);
        absoluteSingle[a]=ceiling; absoluteDay[a]=period;
        hardSingle[a]=ceiling; hardDay[a]=period;
`}        accepted[a]=true;
        _set(a,one,day,true);
    }
    function effective(address a) public view returns(uint256 one,uint256 day){
        if(!enabled[a])return(0,0);
        one=maximum[a];day=daily[a];
        Brake storage b=brake[a];
        if(block.timestamp<b.until){
            if(one>b.one)one=b.one;
            if(day>b.day)day=b.day;
        }
    }
    function restrict(address a,${c.amountType} one,${c.amountType} day,uint256 until,bytes32 reason) external nonReentrant {
        require(msg.sender==guardian && enabled[a] && reason!=0 && one<=day);
        (uint256 m,uint256 d)=effective(a);
        require(one<=m && day<=d && until>block.timestamp && until<=block.timestamp+3 days && until>=brake[a].until);
        brake[a]=Brake(one,day,until);
        emit Restricted(a,one,day,until,reason);
    }
    ${c.rolling?`// Include every overlapping hour. The oldest bucket is conservative by < 1 hour.
    function rollingSpent(address a) public view returns(uint256 total){
        uint256 h=block.timestamp/1 hours;
        for(uint256 j=0;j<=24 && j<=h;j++)total+=spent[a][h-j];
    }`:''}
    function _charge(address a,uint256 n) private {
        (uint256 one,uint256 day)=effective(a);
        require(n>0 && n<=one && _read(a)>=recognized[a]);
        recognized[a]-=n;
        ${c.rolling?'require(rollingSpent(a)+n<=day);spent[a][block.timestamp/1 hours]+=n;':'require((spent[a][block.timestamp/1 days]+=n)<=day);'}
    }
    mapping(address=>bool) public depositSource;
    event SourcePermission(address indexed source,bool enabled);
    event DepositCredit(address indexed source,address indexed token,bytes32 indexed ref,uint256 amount);
    // Only new, exact inflows from the caller. No data path to recognize donations.
    function creditDeposits(address a,uint256[] calldata amounts,bytes32[] calldata refs) external payable nonReentrant {
        require(!paused && depositSource[msg.sender] && enabled[a]);
        require(refs.length>0 && refs.length<=64 && refs.length==amounts.length);
        uint256 total;
        for(uint256 i=0;i<refs.length;++i){
            bytes32 ref=refs[i];
            require(ref!=0 && amounts[i]>0 && !recognizedReference[ref]);
            recognizedReference[ref]=true;
            total+=amounts[i];
            emit DepositCredit(msg.sender,a,ref,amounts[i]);
            emit Recognized(a,amounts[i],ref);
        }
        if(a==address(0))require(msg.value==total);
        else{
            require(msg.value==0);
            uint256 beforeVault=_read(a);
            uint256 beforeSender=IERC20(a).balanceOf(msg.sender);
            IERC20(a).safeTransferFrom(msg.sender,address(this),total);
            require(_read(a)==beforeVault+total && IERC20(a).balanceOf(msg.sender)+total==beforeSender);
        }
        require((recognized[a]+=total)<=_read(a));
    }
    function _policy(Proposal memory p) private {
        address a=p.target;Action k=p.action;
        if(k==Action.DepositSource){
            require(a!=address(0) && a!=address(this) && p.value<=1 && (!paused || p.value==0));
            depositSource[a]=p.value==1;
            emit SourcePermission(a,p.value==1);
        }else if(k==Action.Register){
${c.unlimited?`            require(p.data.length==64);
            (uint8 decimals,uint256 day)=abi.decode(p.data,(uint8,uint256));
            require(decimals<=36);
            _asset(a,p.value,day,decimals);
`:`            (uint8 decimals,uint256 day,uint256 ceiling,uint256 period)=abi.decode(p.data,(uint8,uint256,uint256,uint256));
            require(decimals<=36 && period<=${c.newCap} * uint256(10)**decimals);
            _asset(a,p.value,day,decimals,ceiling,period);
        }else if(k==Action.Ceilings){
            uint256 day=abi.decode(p.data,(uint256));
            require(p.value<=day && p.value<=absoluteSingle[a] && day<=absoluteDay[a]);
            hardSingle[a]=p.value;
            hardDay[a]=day;
            _set(a,maximum[a],daily[a],enabled[a]);
`}        }else if(k==Action.Configure){
            ${c.unlimited?'require(p.data.length==32);\n            ':''}_set(a,p.value,abi.decode(p.data,(uint256)),enabled[a]);
        }else if(k==Action.Activate){
            require(p.value<=1 && enabled[a]!=(p.value==1));
            // No debts accrue here. Unexecuted payments expire with this epoch.
            _read(a);
            _set(a,maximum[a],daily[a],p.value==1);
        }else if(k==Action.Recognize){
            require(accepted[a] && p.value>0 && (recognized[a]+=p.value)<=_read(a) && p.data.length==32 && bytes32(p.data)!=0);
            require(!recognizedReference[bytes32(p.data)]);
            recognizedReference[bytes32(p.data)]=true;
            emit Recognized(a,p.value,bytes32(p.data));
        }else if(k==Action.FundingRoute){
            require(p.value<=1 && !accepted[a] && a!=address(this));
            if(p.value==1){
                _direct(a);
                require(ITreasuryTarget(a).owner()==address(this));
                fundingVault[a]=a.codehash;
            }else delete fundingVault[a];
            emit Destination(a,fundingVault[a]);
        }else revert();
    }
    function _recover(Proposal memory p) private {
        address a=p.target;
        require(!accepted[a] && a!=address(this) && a.code.length>0 && p.value!=0);
        ${c.arc?'require(a!=ARC_USDC);':''}
        require(ITokenDecimals(a).decimals()<=36);
        _transfer(a,p.replacement,p.value);
        emit Recovered(a,p.replacement,p.value);
    }
    function _fund(Proposal memory p) private {
        address a=p.target;address dest=p.replacement;
        require(fundingVault[dest]!=0 && dest.codehash==fundingVault[dest]);
        ITreasuryTarget vault=ITreasuryTarget(dest);
        require(vault.owner()==address(this));
        uint256 n=p.value;
        _charge(a,n);
        address token=a;
        uint256 credit=n;
        ${c.arc?'if(a==address(0)){require(n%1e12==0);token=ARC_USDC;credit=n/1e12;}':''}
        uint256 beforeVault=vault.accounted(token);
        uint256 beforeBalance=vault.getVaultBalance(token);
        uint256 beforeFrom=_read(a);
        if(a==address(0))vault.fundCapital{value:n}(token,credit);
        else{
            IERC20 t=IERC20(a);
            require(t.allowance(address(this),dest)==0);
            t.forceApprove(dest,n);
            vault.fundCapital(token,n);
            t.forceApprove(dest,0);
            require(t.allowance(address(this),dest)==0);
        }
        require(_read(a)+n==beforeFrom && vault.getVaultBalance(token)==beforeBalance+credit);
        require(vault.accounted(token)==beforeVault+credit && dest.codehash==fundingVault[dest]);
        emit Funding(dest,a,n,credit);
    }`;
}

return {governanceLimits};
})();
const m25=(()=>{
// governance.js
const {registry}=m23;
const {governanceLimits}=m24;
const {controlMethods}=m22;
// No arbitrary self-execution. Only named governance actions can mutate the policy.
function governance(c) {
  return `
${c.arc?registry(c):''}
interface ITokenDecimals {function decimals() external view returns(uint8);}
interface ITreasuryTarget {
    function getVaultBalance(address a) external view returns(uint256);
    function accounted(address a) external view returns(uint256);
    function fundCapital(address a,uint256 n) external payable;
    function controlReceipt() external view returns(bytes32);
    function owner() external view returns(address);
    function pendingOwner() external view returns(address);
    function isOperator(address) external view returns(bool);
    function authorizedDepositors(address) external view returns(bool);
    function turboFeeBps() external view returns(uint256);
    function broadPause() external view returns(bool);
    function stops() external view returns(uint256);
}
contract ${c.name} is ReentrancyGuard {
    using SafeERC20 for IERC20;
    enum Action { Transfer, Call, AddSigner, RemoveSigner, ReplaceSigner, Threshold, Route, Guardian, Resume, Register, Configure, Activate, Recognize, Recover, FundingRoute, Fund, Ceilings, DepositSource }
    struct Proposal {
        Action action;
        address target;
        address replacement;
        uint256 value;
        bytes data;
        uint256 epoch;
        uint256 votes;
        uint256 ready;
        uint256 expires;
        address proposer;
        bool closed;
    }
    mapping(uint256 => Proposal) private proposals;
    mapping(uint256 => mapping(address => bool)) public approved;
    mapping(address => bool) public signer;
    mapping(address => mapping(bytes4 => bool)) public route;
    mapping(address=>mapping(bytes4=>bytes32)) public pinned;
    mapping(uint256=>bytes32) public proposedCode;
    mapping(uint256=>bytes32) public proposedReceipt;
    mapping(address=>bytes32) private scanned;
    mapping(address=>bytes32) public tokenCode;
    function treasuryAuthority() external pure returns(bytes32){return keccak256("${c.authority}");}
    mapping(address => bool) public accepted;
    mapping(address => mapping(uint256 => uint256)) public spent;
    mapping(address => uint256) public maximum;
    mapping(address => uint256) public daily;
    uint256 public epoch = 1;
    uint256 public threshold = ${c.threshold};
    uint256 public count;
    uint256 public sequence;
    address public guardian = ${c.guardian};
    bool public paused;
${c.unlimited?'    bool public constant UNLIMITED_STRUCTURAL_CAPACITY=true;\n':''}    bool public constant ROLLING=${c.rolling};
    uint256 public constant DELAY = ${c.delay};
    uint256 public constant TTL = ${c.ttl};
    event Proposed(uint256 indexed id, address indexed proposer, Action action, address target, address replacement, uint256 value, bytes data, uint256 epoch, uint256 expires);
    event Vote(uint256 indexed id, address indexed signer, bool approved, uint256 ready);
    event Cancelled(uint256 indexed id, address indexed by);
    event Executed(uint256 indexed id, address indexed by);
    event Policy(uint256 indexed epoch, uint256 threshold, uint256 count);
    event Membership(address indexed account, bool active);
    event Route(address indexed target, bytes4 selector, bool enabled);
    event Emergency(address indexed guardian, bool paused);
    event Payment(address indexed token, address indexed recipient, uint256 amount);
    event Received(address indexed from, uint256 amount);

    ${c.arc?'address constant ARC_USDC=0x3600000000000000000000000000000000000000;':''}
    ${c.arc?'TreasuryRouteRegistry public directory;':''}
    constructor() {
        ${c.arc?'directory=new TreasuryRouteRegistry();':''}
        require(block.chainid == ${c.chain});
${c.signers.map(a=>'        _member('+a+', true);').join('\n')}
        require(threshold >= 2 && threshold <= count);
        _asset(address(0), ${c.max}, ${c.daily},18${c.unlimited?'':','+c.hardMax+','+c.hardDaily});
${c.tokens.map(t=>'        _asset('+(c.unlimited?t.slice(0,4):t).join(', ')+');').join('\n')}
${c.routes.map(t=>'        _route('+(c.unlimited?t.slice(0,4):t).join(', ')+', true);').join('\n')}
        emit Policy(epoch, threshold, count);
    }
    receive() external payable { emit Received(msg.sender, msg.value); }
    modifier member() { require(signer[msg.sender]); _; }
    function _member(address a,bool yes) private {
        require(a != address(0) && a != address(this) && signer[a] != yes && (!yes || a!=guardian));
        signer[a] = yes;
        if (yes) count++; else count--;
        emit Membership(a,yes);
    }
    ${governanceLimits(c)}
    // Reject delegation opcodes on enrollment. PUSH operands are data, not instructions.
    // solc can place a referenced constant between INVALID and the IPFS
    // trailer. Never interpret the digest bytes as executable instructions.
    function _trailer(bytes memory code,uint256 start) private pure returns(bool){
        uint256 tail=code.length-start;
        if(tail!=53 && tail!=85)return false;
        bytes32 first;
        assembly ("memory-safe") { first := mload(add(add(code,32),start)) }
        if(tail==85){
            if(first!=keccak256("Turbo Bridge"))return false;
            start+=32;
        }
        bytes10 prefix;
        bytes7 suffix;
        assembly ("memory-safe") {
            prefix := mload(add(add(code,32),start))
            suffix := mload(add(add(code,74),start))
        }
        return prefix==hex"a2646970667358221220" && suffix==hex"64736f6c634300"
            && code[start+51]==0 && code[start+52]==0x33;
    }
    function _direct(address a) private view {
        bytes memory code=a.code;
        for(uint256 j=0;j<code.length;++j){
            uint8 op=uint8(code[j]);
            if(op==0xfe && _trailer(code,j+1))break;
            require(op!=0xf4 && op!=0xf2);
            if(op>=0x60 && op<=0x7f)j+=op-0x5f;
        }
    }
    function _length(bytes4 k) private pure returns(uint256) {
${Object.entries(controlMethods(c.unlimited)).map(([sig,n])=>'        if(k==bytes4(keccak256("'+sig+'")))return '+(4+32*n)+';').join('\n')}
        return 0;
    }
    function _route(address a,bytes4 selector,bool yes) private {
        require(a != address(this) && !accepted[a] && selector != bytes4(0));
        ${c.arc?'require(a != 0x3600000000000000000000000000000000000000);':''}
        if(yes){
            require(a.code.length>0 && _length(selector)!=0);
            if(scanned[a]!=a.codehash){_direct(a);scanned[a]=a.codehash;}
            ITreasuryTarget(a).controlReceipt();
            pinned[a][selector]=a.codehash;
        } else delete pinned[a][selector];
        require(selector != IERC20.transfer.selector && selector != IERC20.approve.selector && selector != IERC20.transferFrom.selector);
        route[a][selector]=yes;
        emit Route(a,selector,yes);
    }
    function proposal(uint256 id) external view returns(Proposal memory) { return proposals[id]; }
    function pending(uint256 id) public view returns(bool) {
        Proposal storage p=proposals[id];
        return !p.closed && p.epoch==epoch && block.timestamp < p.expires;
    }
    function propose(Action action,address target,address replacement,uint256 value,bytes calldata data) external member nonReentrant returns(uint256 id) {
        if(action==Action.Call){
            require(value==0 && replacement==address(0) && data.length>=4);
            bytes4 k=bytes4(data[:4]);
            require(route[target][k] && pinned[target][k]==target.codehash && data.length==_length(k));
        }
        if(action==Action.Route)require(data.length==4 && value<=1 && (value==0 || target.code.length>0));
        id=++sequence;
        if(action==Action.Call)proposedReceipt[id]=ITreasuryTarget(target).controlReceipt();
        if(action==Action.Fund)proposedCode[id]=replacement.codehash;
        if(action==Action.Route || action==Action.Call || action==Action.Register || action==Action.FundingRoute || action==Action.Recover)proposedCode[id]=target.codehash;
        uint256 expiry=block.timestamp+TTL;
        proposals[id]=Proposal(action,target,replacement,value,data,epoch,0,0,expiry,msg.sender,false);
        emit Proposed(id,msg.sender,action,target,replacement,value,data,epoch,expiry);
    }
    function approve(uint256 id) external member nonReentrant {
        require(pending(id) && !approved[id][msg.sender]);
        Proposal storage p=proposals[id];
        approved[id][msg.sender]=true;
        if (++p.votes == threshold) p.ready=block.timestamp+DELAY;
        emit Vote(id,msg.sender,true,p.ready);
    }
    function revoke(uint256 id) external member nonReentrant {
        require(pending(id) && approved[id][msg.sender]);
        Proposal storage p=proposals[id];
        approved[id][msg.sender]=false;
        if (--p.votes < threshold) p.ready=0;
        emit Vote(id,msg.sender,false,p.ready);
    }
    function cancel(uint256 id) external nonReentrant {
        require(pending(id) && ((msg.sender==guardian && proposals[id].action==Action.Transfer) || msg.sender==proposals[id].proposer));
        proposals[id].closed=true;
        emit Cancelled(id,msg.sender);
    }
    function pause() external nonReentrant {
        require(msg.sender==guardian && !paused);
        paused=true;
        ++epoch;
        emit Emergency(guardian,true);
    }
    function _send(address a,address to,uint256 n) private {
        _charge(a,n);
        _transfer(a,to,n);
        emit Payment(a,to,n);
    }
    function _transfer(address a,address to,uint256 n) private {
        require(to!=address(0) && to!=address(this));
        if (a==address(0)) {
            (bool ok,)=to.call{value:n}("");
            require(ok);
        } else {

            IERC20 token=IERC20(a);
            uint256 beforeFrom=token.balanceOf(address(this));
            uint256 beforeTo=token.balanceOf(to);
            token.safeTransfer(to,n);
            require(token.balanceOf(to)==beforeTo+n && token.balanceOf(address(this))+n==beforeFrom);
        }
    }
    function _checkedCall(Proposal memory p) private {
        address a=p.target;
        ITreasuryTarget target=ITreasuryTarget(a);
        bytes4 k=bytes4(p.data);
        require(route[a][k] && a.codehash==pinned[a][k] && a.code.length!=0 && p.data.length==_length(k));
        bytes32 expected=keccak256(abi.encode(target.controlReceipt(),address(this),keccak256(p.data)));
        (bool ok,bytes memory result)=a.call(p.data);
        require(ok && result.length==0 && target.controlReceipt()==expected && a.codehash==pinned[a][k]);
        uint256 value;
        if(p.data.length>=36){
            bytes memory data=p.data;
            assembly ("memory-safe") { value := mload(add(data,36)) }
        }
        address user=address(uint160(value));
        if(k==bytes4(keccak256("pause()")))require(target.stops()&63==63);
        if(k==bytes4(keccak256("unpause()")))require(!ITreasuryTarget(a).broadPause());
        if(k==bytes4(keccak256("transferOwnership(address)")))require(target.pendingOwner()==user);
        if(k==bytes4(keccak256("acceptOwnership()")))require(target.owner()==address(this));
        if(k==bytes4(keccak256("setTurboFeeBps(uint256)")))require(target.turboFeeBps()==value);
        if(k==bytes4(keccak256("addOperator(address)")))require(target.isOperator(user));
        if(k==bytes4(keccak256("removeOperator(address)")))require(!target.isOperator(user));
        if(k==bytes4(keccak256("addAuthorizedDepositor(address)")))require(target.authorizedDepositors(user));
        if(k==bytes4(keccak256("removeAuthorizedDepositor(address)")))require(!target.authorizedDepositors(user));
    }
    function execute(uint256 id) external nonReentrant {
        Proposal memory p=proposals[id];
        require(pending(id) && p.votes>=threshold && block.timestamp>=p.ready);
        proposals[id].closed=true;
        Action k=p.action;
        address a=p.target;
        if (k==Action.Transfer) {
            require(!paused);
            _send(a,p.replacement,p.value);
        } else if (k==Action.Call) {
            // Revocation alone may cross a changed control receipt. A compromised
            // guardian must not be able to veto removal by repeatedly pausing.
            bool revokeRole;
            if(bytes4(p.data)==bytes4(keccak256("setRole(uint8,address,bool)")) && p.data.length==100){
                bytes memory payload=p.data;
                assembly ("memory-safe") { revokeRole := iszero(mload(add(payload,100))) }
            }
            if(paused && !revokeRole){
                bytes4 selector=bytes4(p.data);
                require(selector==bytes4(keccak256("pause()")) ||
                    selector==bytes4(keccak256("removeOperator(address)")) ||
                    selector==bytes4(keccak256("removeAuthorizedDepositor(address)")) ||
                    selector==bytes4(keccak256("unlockLiquidity(address,uint256,bytes32)")) ||
                    selector==bytes4(keccak256("schedule(bytes32)")) ||
                    selector==bytes4(keccak256("approveRecovery(bytes32,address,uint256,bytes32)")) ||
                    selector==bytes4(keccak256("correctBinding(bytes32,bytes32,bytes32)")));
            }
            require(a.codehash==proposedCode[id]);
            require(revokeRole || ITreasuryTarget(a).controlReceipt()==proposedReceipt[id]);
            _checkedCall(p);
            emit Policy(++epoch,threshold,count);
        } else if(k==Action.Fund){
            require(!paused && proposedCode[id]==p.replacement.codehash);
            _fund(p);
        } else if(k==Action.Recover){
            require(!paused && proposedCode[id]==a.codehash);
            _recover(p);
        } else {
            if(k>=Action.Register){
                if(k==Action.Register || (k==Action.FundingRoute && p.value==1))require(proposedCode[id]==a.codehash);
                _policy(p);
            }
            if (k==Action.AddSigner) _member(a,true);
            if (k==Action.RemoveSigner) _member(a,false);
            if (k==Action.ReplaceSigner) { _member(a,false); _member(p.replacement,true); }
            if (k==Action.Threshold) threshold=p.value;
            if (k==Action.Route) {
                require(p.value==0 || a.codehash==proposedCode[id]);
                _route(a,bytes4(p.data),p.value==1);
            }
            if (k==Action.Guardian) { require(a!=address(0) && a!=address(this) && !signer[a]); guardian=a; emit Emergency(a,paused); }
            if (k==Action.Resume) { require(paused); paused=false; emit Emergency(guardian,false); }
            require(threshold>=2 && threshold<=count && count<=32);
            emit Policy(++epoch,threshold,count);
        }
        emit Executed(id,msg.sender);
    }
}`;
}

return {governance};
})();
const m26=(()=>{
// control.js
// All time-locked changes are bound to their complete ABI calldata and the current policy epoch.
function controls(c){
 return `
    enum Domain { Intents, Reservations, Fulfillments, Deposits, Withdrawals, Rebalancing, Settlement, Reimbursement, Recovery }
    uint256 public stops=63;
    uint256 private incident;
    bool public broadPause=true;
    uint256 private generation;
    event Incident(uint8 indexed domain,bool blocked,bytes32 reason,address indexed actor);
    uint256 public policyVersion=1;
    uint256 public permissionEpoch=1;
    uint256 public feeVersion=1;
    uint256 public feeLimit=${c.cap};
    uint256 public lifetime=MAX_LIFETIME;
    uint256 public constant POLICY_DELAY=${c.policyDelay};
    mapping(bytes32=>uint256) public eta;
    mapping(address=>uint256) public outstanding;
    function depositLimit(address a) external view returns(uint256){return policies[a].deposit?policies[a].limits[7]:0;}
    mapping(address=>bool) public closed;
    bytes32 public controlReceipt;
    event Breaker(uint256 previous,uint256 current,address indexed caller);
    event Scheduled(bytes32 indexed key,uint256 ready);
    event Risk(address indexed asset,uint256 indexed version,uint256[10] beforePolicy,uint256[10] afterPolicy);
    event Closed(address indexed asset);
    event GlobalPolicy(uint256 version,uint256 oldFee,uint256 newFee,uint256 oldLife,uint256 newLife);
    function _active(uint256 mask) private view {require(stops & mask==0);}
    modifier open(uint256 mask){_active(mask);_;}
    function _stable() private view {require(!_reentrancyGuardEntered());}
    modifier stable(){_stable();_;}
    function _receipt() private {controlReceipt=keccak256(abi.encode(controlReceipt,msg.sender,keccak256(msg.data)));}
    function paused() external view returns(bool){return stops!=0;}
    function _stop(uint256 next) private {
        emit Breaker(stops,next,msg.sender);
        if((next & ~stops)!=0)++permissionEpoch;
        stops=next;
        emit Halt(msg.sender,next!=0);
        _receipt();
    }
    function pause() external stable {
        require(roles[Role.Guardian][msg.sender]||msg.sender==owner);
        broadPause=true;
        emit Incident(9,true,keccak256("exposure freeze"),msg.sender);
        _stop(stops|63);
    }
    function unpause() external {
        _checkOwner();
        broadPause=false;
        emit Incident(9,false,keccak256("resume exposure"),msg.sender);
        _stop(incident);
    }
    function setStop(uint8 domain,bool stop) external {respond(domain,stop,keccak256("manual control"));}
    function respond(uint8 domain,bool stop,bytes32 reason) public stable {
        require(reason!=0 && domain<9 && (msg.sender==owner || (stop && roles[Role.Guardian][msg.sender])));
        uint256 bit=1<<domain;
        incident=stop?incident|bit:incident & ~bit;
        emit Incident(domain,stop,reason,msg.sender);
        _stop(stop?stops|bit:stops & ~bit);
    }
    function consumeChange(address principal,bytes32 hash,bool rotation) external stable {
        require(msg.sender==address(evidence) && principal==owner);
        if(hash==0)++policyVersion;else _wait(hash);
        ++permissionEpoch;
        if(rotation)++generation;
    }

    function independent(address a) external view returns(bool){
        return a!=owner && a!=pendingOwner && occupied[a]==0 && a!=address(this);
    }
    function schedule(bytes32 callHash) external governance {
        bytes32 key=keccak256(abi.encode(callHash,policyVersion,owner));
        eta[key]=block.timestamp+POLICY_DELAY;
        emit Scheduled(key,eta[key]);
    }
    function _delay() private {_wait(keccak256(msg.data));}
    function _wait(bytes32 hash) private {
        bytes32 key=keccak256(abi.encode(hash,policyVersion,owner));
        require(eta[key]>0 && block.timestamp>=eta[key] && block.timestamp<eta[key]+7 days);
        delete eta[key];
        ++policyVersion;
    }
    function updateGlobal(uint256 cap,uint256 life) external governance {
        _delay();
        require(cap<=MAX_FEE && life>0 && life<=30 days);
        emit GlobalPolicy(policyVersion,feeLimit,cap,lifetime,life);
        feeLimit=cap;lifetime=life;
        ++feeVersion;
    }
    event AssetControl(address indexed token,${c.unlimited?'':'uint256 ceiling,'}bool fulfillment);
    function addAsset(address a,uint8 decimals,${c.unlimited?'':'uint128 ceiling,'}bytes32 fingerprint) external governance {
        _delay();
        Policy storage p=policies[a];
        require(a.code.length>0 && a!=address(this) && ${c.unlimited?'!p.enrolled':'p.single==0 && ceiling>0'} && a.codehash==fingerprint && decimals<=36);
        require(IMetadata(a).decimals()==decimals);
        tokenHash[a]=fingerprint;
        _balance(a,address(this));
        p.decimals=decimals;
        p.deposit=true;
        p.withdraw=true;
        ${c.unlimited?'p.enrolled=true;':'p.single=ceiling;'}
        // Zero operating limits until the governance risk policy is executed.
        emit AssetControl(a,${c.unlimited?'':'ceiling,'}false);
    }
    function setFulfillment(address a,bool enabled) external governance {
        _delay();
        Policy storage p=policies[a];
        require(!closed[a] && ${c.unlimited?'p.enrolled':'p.single!=0'} && (!enabled || p.limits[5]>0));
        p.fulfill=enabled;
        ++permissionEpoch;
        emit AssetControl(a,${c.unlimited?'':'p.single,'}enabled);
    }
    function applyRisk(address a,uint256[10] calldata x) external {
        require(msg.sender==address(evidence));
        Policy storage p=policies[a];
        Book storage b=_books[a];
        require(!closed[a] && ${c.unlimited?'p.enrolled':'x[7]<=p.single && x[8]<=p.single && x[5]<=p.single'});
        require(b.locked+b.pending<=x[3] && b.pending<=x[4]);
        if(outstanding[a]!=0){
            require(x[0]==p.limits[0] && x[4]>=p.limits[4] && x[5]>=p.limits[5] && x[6]>=p.limits[6] && x[9]>=p.limits[9]);
        }
        emit Risk(a,policyVersion,p.limits,x);
        p.limits=x;
    }
    function reduceExposure(address a,uint256 cap) external only(Role.Guardian) stable {
        Policy storage p=policies[a];
        require(cap<p.limits[3] && cap>=_books[a].locked+_books[a].pending);
        uint256[10] memory old=p.limits;
        _receipt();
        p.limits[3]=cap;
        emit Risk(a,++policyVersion,old,p.limits);
    }
    function closeAsset(address a) external governance {
        _delay();
        require(!closed[a] && ${c.unlimited?'policies[a].enrolled':'policies[a].single>0'} && outstanding[a]==0 && _books[a].locked==0 && _books[a].pending==0);
        closed[a]=true;
        policies[a].limits[0]=0;
        policies[a].deposit=false;
        policies[a].fulfill=false;
        policies[a].withdraw=true;
        emit Closed(a);
    }
`;
}

return {controls};
})();
const m27=(()=>{
// fees.js
function ledger(c){
 return `
    bytes32 private constant TURBO=keccak256("Turbo Bridge");
    mapping(address=>mapping(bytes32=>uint256)) public earnedByModule;
    struct Receipt {
        address asset;
        bytes32 module;
        bytes32 application;
        bytes32 operation;
        address payer;
        uint256 version;
        uint256 due;
        uint256 received;
        uint256 refunded;
        uint256 withdrawn;
    }
    mapping(bytes32=>Receipt) private receipts;
    // One economic operation per application, across all assets and modules.
    mapping(bytes32=>bool) private committed;
    function _claim(bytes32 application,bytes32 operation) private returns(bytes32 key){
        key=keccak256(abi.encode(application,operation));
        require(!committed[key]);
        committed[key]=true;
    }
    mapping(address=>uint256) public withdrawnRevenue;
    mapping(address=>uint256) public refundedRevenue;
    event Billed(bytes32 indexed key,bytes32 indexed app,bytes32 indexed operation,address asset,bytes32 module,address payer,uint256 due,uint256 version);
    event Disbursed(bytes32 indexed key,uint256 amount,bool refund);
    function receipt(bytes32 key) external view returns(Receipt memory){IReview(vault).accounted(address(0));return receipts[key];}
    function _bill(bytes32 key,Receipt memory r) private {
        require(r.payer!=address(0) && r.operation!=0 && receipts[key].payer==address(0));
        receipts[key]=r;
        emit Billed(key,r.application,r.operation,r.asset,r.module,r.payer,r.due,r.version);
    }
    function bill(address a,bytes32 module,bytes32 application,bytes32 operation,address payer,uint256 gross)
      external returns(bytes32 key) {
        IReview v=IReview(vault);
        v.accounted(a);
        require(v.roles(0,msg.sender) && v.stops()&8==0);
        require(module!=TURBO && application!=0${c.unlimited?'':' && gross<=type(uint128).max'});
        key=_claim(application,operation);
        uint256 rate=v.feeBps(a,module);
        uint256 due=${c.unlimited?'gross/10000*rate+(gross%10000)*rate/10000':'gross*rate/10000'};
        require(rate<=v.feeLimit() && due>0 && due<=v.depositLimit(a));
        _bill(key,Receipt(a,module,application,operation,payer,v.feeVersion(),due,0,0,0));
    }
    function charge(bytes32 id) external onlyVault {
        Order storage o=orders[id];
        ${c.cctp?`if(o.routeVersion!=0){
            (,uint8 state)=registry.status(o.source,o.asset);
            require(state!=3 && address(registry).codehash==registryCode);
        }`:''}
        _bill(keccak256(abi.encode(TURBO,id,vault)),Receipt(o.asset,TURBO,o.application,id,o.sourceSender,orderFeeVersion[id],o.fee,0,0,0));
    }
    function collect(address a,bytes32 m,bytes32 key,uint256 n,address payer) external onlyVault {
        Receipt storage r=receipts[key];
        require(m!=TURBO && r.module==m && r.asset==a && r.payer==payer);
        require((r.received+=n)<=r.due);
        earnedByModule[a][m]+=n;
    }
    function debit(bytes32 key,uint256 n,bool refund) external onlyVault returns(address a,address payer){
        Receipt storage r=receipts[key];
        a=r.asset;
        require(r.refunded+r.withdrawn+n<=r.received);
        if(refund){
            require(r.module!=TURBO);
            r.refunded+=n;refundedRevenue[a]+=n;
            payer=r.payer;
        }else{
            r.withdrawn+=n;withdrawnRevenue[a]+=n;
        }
        emit Disbursed(key,n,refund);
    }`;
}
function fees(native){
 return `
    function collectFee(address a,bytes32 module,bytes32 key,uint256 amount) external ${native?'payable ':''}open(8) nonReentrant {
        require(policies[a].deposit && amount<=policies[a].limits[7]);
        evidence.collect(a,module,key,amount,msg.sender);
        _pull(a,amount);
        _earn(a,module,key,amount);
    }
    function disburse(bytes32 key,uint256 n,bool refund) external governance open(16) nonReentrant {
        (address a,address payer)=evidence.debit(key,n,refund);
        require(policies[a].withdraw && n<=policies[a].limits[8]);
        if(!refund)emit RevenuePaid(a,n);
        _books[a].revenue-=n;
        _push(a,refund?payer:owner,n);
    }`;
}

return {ledger,fees};
})();
const m28=(()=>{
// quorum.js
// A non-custodial verifier. There is no path from this component to an asset transfer.
function quorum(c){
 return `
    mapping(address=>bool) public verifier;
    mapping(uint256=>address) public emitter;
    uint256 public threshold=${c.quorum};
    uint256 public count=${c.verifiers.length};
    mapping(bytes32=>uint256) public limit;${c.unlimited?'\n    mapping(bytes32=>bool) public hasLimit;':''}
    mapping(bytes32=>uint256) public exposure;
    mapping(bytes32=>uint256) private orderFeeVersion;
    mapping(bytes32=>bytes32) public reservedNonce;
    mapping(bytes32=>bytes32) public approval;
    bytes32 public controlReceipt;
    event Verifiers(address indexed oldKey,address indexed newKey,uint256 quorum);
    event ScopeLimit(bytes32 indexed scope,uint256 previous,uint256 current);
    event RecoveryApproved(bytes32 indexed id,address indexed from,uint256 amount,bytes32 provenance);
    modifier policy(){
        IReview(vault).consumeChange(msg.sender,keccak256(msg.data),msg.sig==this.rotate.selector);
        _;
        controlReceipt=keccak256(abi.encode(controlReceipt,msg.sender,keccak256(msg.data)));
    }
    function updateRisk(address a,uint256[10] calldata x) external policy {
        require(x[2]<=x[0] && x[0]<=x[1]);
${c.unlimited?'':'        for(uint256 j=0;j<10;j++)require(x[j]<=type(uint128).max);'}
        require(x[3]>=x[4] && x[4]>=x[5] && x[6]>=x[5]);
        require(x[7]>0 && x[8]>0 && x[9]>=x[8] && x[9]>=x[5]);
        IReview(vault).applyRisk(a,x);
    }
    function rotate(address previous,address next,uint256 quorum) external policy {
        if(previous!=address(0)){require(verifier[previous]);verifier[previous]=false;--count;}
        if(next!=address(0)){
            require(!verifier[next] && next!=previous && IReview(vault).independent(next));
            verifier[next]=true;++count;
        }

        require(quorum>=2 && quorum<=count && count<=8);
        threshold=quorum;
        emit Verifiers(previous,next,quorum);
    }
    function setScope(address asset,uint8 kind,bytes32 key,uint256 cap) external policy {
${c.unlimited?`        require(kind<3 && key!=0);
        bytes32 scope=keccak256(abi.encode(asset,kind,key));
        emit ScopeLimit(scope,limit[scope],cap);
        hasLimit[scope]=true;
        limit[scope]=cap;
`:`        require(kind<3 && cap<=type(uint128).max);
        bytes32 scope=keccak256(abi.encode(asset,kind,key));
        emit ScopeLimit(scope,limit[scope]==0?type(uint256).max:limit[scope]-1,cap);
        limit[scope]=cap+1;
`}    }
    function approveRecovery(bytes32 id,address from,uint256 amount,bytes32 provenance) external policy {
        require(from!=address(0) && amount!=0 && provenance!=0 && orders[id].id!=0);
        approval[id]=keccak256(abi.encode(from,amount,provenance));
        emit RecoveryApproved(id,from,amount,provenance);
    }
    function recover(bytes32 id,address from,uint256 n,bytes32 provenance) external onlyVault {
        require(approval[id]==keccak256(abi.encode(from,n,provenance)));
        delete approval[id];
    }
    function _reserve(Order memory o,uint256 cap,bool add) private {
        bytes32[3] memory keys=[o.application,bytes32(o.sourceChain),bytes32(uint256(uint160(o.operator)))];
        for(uint8 i=0;i<3;i++){
            bytes32 scope=keccak256(abi.encode(o.asset,i,keys[i]));
            if(add){
                uint256 ceiling=limit[scope];
                require((exposure[scope]+=o.gross)<=(${c.unlimited?'hasLimit[scope]?ceiling:cap':'ceiling==0?cap:ceiling-1'}));
            }else exposure[scope]-=o.gross;
        }
    }
    function release(bytes32 id,bool paid) external onlyVault {
        Order memory o=orders[id];
        _reserve(o,0,false);
        ${c.cctp?'if(o.routeVersion!=0)registry.release(id);':''}
        if(paid){
            receipts[keccak256(abi.encode(TURBO,id,vault))].received=o.fee;
            earnedByModule[o.asset][TURBO]+=o.fee;
        }
    }
${c.cctp?'':`    function _verifyQuorum(bytes32 d,bytes calldata sig) private view returns(address admin){
        require(sig.length==65*(threshold+1));
        admin=ECDSA.recover(d,sig[:65]);
        address previous;
        for(uint256 j=65;j<sig.length;j+=65){
            address current=ECDSA.recover(d,sig[j:j+65]);
            require(current>previous && current!=admin && verifier[current]);
            previous=current;
        }
    }`}`;
}

return {quorum};
})();
const m29=(()=>{
// evidence.js
const {ledger}=m27;
const {quorum}=m28;
// The evidence contract has no spending authority. Only the deploying vault can consume orders.
const {schema,orderType,registryInterface}=m23;

function evidence(c){
 return `
${orderType}
${c.cctp?registryInterface(c):''}
interface IReview {
    function applyRisk(address a,uint256[10] calldata x) external;
    function owner() external view returns(address);
    function intentState(bytes32 id) external view returns(uint8);

    function register(bytes32,address,address,address,uint256,uint256,uint256) external returns(uint256,uint256);
    function roles(uint8,address) external view returns(bool);
    function permissionEpoch() external view returns(uint256);
    function feeBps(address,bytes32) external view returns(uint256);
    function feeLimit() external view returns(uint256);
    function feeVersion() external view returns(uint256);
    function depositLimit(address) external view returns(uint256);
    function stops() external view returns(uint256);
    function accounted(address a) external view returns(uint256);

    function consumeChange(address principal,bytes32 hash,bool rotation) external;
    function independent(address a) external view returns(bool);
}
contract TreasuryEvidence {
    ${quorum(c)}
    ${ledger(c)}
    address public immutable vault;
    bytes32 public immutable separator;
    bytes32 public constant TYPEHASH=keccak256("${schema}");
    mapping(bytes32=>bool) public consumed;
    mapping(bytes32=>bool) public nonces;
    mapping(bytes32=>Order) private orders;
    ${c.cctp?'IRouteBook public registry; bytes32 private registryCode;':''}
    mapping(bytes32=>bytes32) public expected;
    mapping(bytes32=>bytes32) public assigned;
    event Bound(bytes32 indexed id,bytes32 indexed operation,bytes32 indexed digest,address signer);
    event Replaced(bytes32 indexed id,bytes32 indexed previous,bytes32 indexed next);
    event MessageBound(bytes32 indexed id,bytes32 indexed nonce);
    event RouteStatus(uint32 indexed domain,bool enabled);
    modifier onlyVault(){require(msg.sender==vault);_;}
    constructor(${c.cctp?'address initialOwner':''}){
        vault=msg.sender;
${c.verifiers.map(v=>'        verifier['+v+']=true;').join('\n')}
${c.emitters.map(([id,v])=>'        emitter['+id+']='+v+';').join('\n')}
        separator=keccak256(abi.encode(
            keccak256("EIP712Domain(string name,string version,uint256 chainId,address verifyingContract)"),
            keccak256("ContractForge Treasury"),keccak256("4"),block.chainid,msg.sender));
${c.cctp?`        address directory=IRouteAuthority(initialOwner).directory();
        registry=IRouteBook(directory);
        require(registry.governor()==initialOwner);
        require(registry.destinationChain()==block.chainid);
        registryCode=directory.codehash;
        registry.seed(${c.mask},${c.fastMask},${c.routeCap});`:''}
    }
    ${c.cctp?`
    function circleOrder(bytes32 id) external view returns(bool){return orders[id].routeVersion!=0;}
    function checkSuccessor(address next) external view onlyVault {
        require(address(registry).codehash==registryCode);
        registry.checkSuccessor(vault,next);
    }
    function routes(uint32 d) external view returns(uint256,address,address,bool){return registry.legacy(d);}
    function setRoute(uint32 d,bool enabled) external {
        (uint32 version,)=registry.status(d,0x3600000000000000000000000000000000000000);
        configureRoute(d,0x3600000000000000000000000000000000000000,version,0,enabled?1:2,false);
        emit RouteStatus(d,enabled);
    }
    function configureRoute(uint32 d,address asset,uint32 version,${c.amountType} cap,uint8 action,bool fast) public {
        IReview v=IReview(vault);
        require(address(registry).codehash==registryCode);
        v.accounted(asset);
        if(msg.sender==v.owner()){
            v.consumeChange(msg.sender,(action==2||action==3)?bytes32(0):keccak256(msg.data),false);
        }else{
            require((action==2||action==3) && v.roles(1,msg.sender));
            // Invalidate delayed reactivation queued before the incident.
            v.consumeChange(v.owner(),bytes32(0),false);
        }
        controlReceipt=keccak256(abi.encode(controlReceipt,msg.sender,keccak256(msg.data)));
        registry.change(d,asset,version,cap,action,fast);
    }
`:''}
    function order(bytes32 id) external view returns(Order memory){return orders[id];}
    function digest(Order calldata o) public view returns(bytes32){
        return keccak256(abi.encodePacked(hex"1901",separator,keccak256(abi.encode(TYPEHASH,o))));
    }
    function authorize(Order calldata o,bytes calldata signature) external {
        IReview v=IReview(vault);
        require(o.id!=0 && o.beneficiary!=address(0) && o.beneficiary!=vault && o.deadline>block.timestamp);
        require(o.epoch==v.permissionEpoch() && v.roles(3,o.operator));
        require(block.chainid==${c.chain});
        ${c.cctp?'':`require(o.sourceChain!=0 && o.sourceChain!=block.chainid && o.sourceTx!=0);
        require(o.application!=0 && o.emitter!=address(0));
        require(o.sourceSender!=address(0) && o.sourceToken!=address(0) && o.nonce!=0);`}
        require(o.net+o.fee==o.gross && o.net>0 && orders[o.id].id==0);
        bytes32 op=keccak256(abi.encode(o.sourceChain,o.sourceTx,o.logIndex));
        require(!consumed[op] && !nonces[o.nonce]);
        bytes32 d=digest(o);
        address signer=${c.cctp?'registry.verifyQuorum':'_verifyQuorum'}(d,signature);
        require(v.roles(0,signer));
        consumed[op]=true;
        nonces[o.nonce]=true;
        orders[o.id]=o;
        ${c.cctp?`require(address(registry).codehash==registryCode);
        if(o.routeVersion!=0){
            require(o.circleNonce!=0 && reservedNonce[o.circleNonce]==0);
            reservedNonce[o.circleNonce]=o.id;
        }
        registry.reserve(o.id);`:`
        require(o.routeVersion==0 && o.finality==0 && o.payloadHash==0 && o.emitter==emitter[o.sourceChain] && o.circleNonce==0 && o.maxFee==0 && o.burnAmount==0);`}
        _claim(o.application,o.id);
        _register(o);
        emit Bound(o.id,op,d,signer);
    }
    function _register(Order calldata o) private {
        (uint256 cap,uint256 version)=IReview(vault).register(o.id,o.asset,o.beneficiary,o.operator,o.gross,o.fee,o.deadline);
        orderFeeVersion[o.id]=version;
        _reserve(o,cap,true);
    }
    ${c.cctp?`
    mapping(bytes32=>bool) public usedNonce;
    function bindMessage(bytes32 id,bytes32 nonce) external {
        IReview v=IReview(vault);
        require(v.roles(0,msg.sender) && (v.stops()&256)==0 && (v.intentState(id)==2 || v.intentState(id)==3));
        require(reservedNonce[nonce]==id && nonce!=0 && assigned[nonce]==0 && expected[id]==0 && orders[id].burnAmount!=0);
        assigned[nonce]=id;
        expected[id]=nonce;
        emit MessageBound(id,nonce);
    }
    // Keep the prior nonce assigned forever, even after correction.
    function correctBinding(bytes32 id,bytes32 oldNonce,bytes32 next) external policy {
        require(IReview(vault).stops()&256==0 && !usedNonce[oldNonce]);
        require(oldNonce!=0 && expected[id]==oldNonce && next!=0 && assigned[next]==0 && reservedNonce[next]==0);
        reservedNonce[next]=id;
        expected[id]=next;
        assigned[next]=id;
        emit Replaced(id,oldNonce,next);
    }
    function verify(bytes32 id,bytes calldata m) external onlyVault returns(uint256 received,bytes32 nonce,bytes32 hook) {
        nonce=bytes32(m[12:44]);
        require(nonce!=0 && nonce==expected[id] && assigned[nonce]==id && address(registry).codehash==registryCode);
        require(!usedNonce[nonce] && ITransmitter(${c.transmitter}).usedNonces(nonce)==0);
        usedNonce[nonce]=true;
        (received,hook)=registry.validate(id,m,vault);
    }`:''}
}
`;
}

return {evidence};
})();
const m30=(()=>{
// vault.js
const {controls}=m26;
const {fees}=m27;
const {evidence}=m29;
const {settlement}=m19;

function vault(c) {
  // Emit each distinct rate table once. Calls are constructor-only, so the
  // optimizer can omit all initialization helpers from deployed bytecode.
  const rates=new Map();
  const init=c.assets.map(a=>{
    const key=a.fees.map(([module,bps])=>module+'='+bps).join('|');
    if(!rates.has(key))rates.set(key,{index:rates.size,entries:a.fees});
    const limits=[5,6,7,10,11,12,8,8,9].map(i=>a.values[i]);
    if(c.unlimited)limits[7]=a.withdrawal;
    return `        _register(${a.token},"${a.symbol}",Policy(${a.values.slice(0,4).join(',')},${c.unlimited?'true':a.structural},[uint256(${a.values[4]}),${limits.join(',')}]));
        _fees${rates.get(key).index}(${a.token});`;
  });
  const native=c.assets.some(a=>a.native);
  const legacy=c.assets.filter(a=>['USDC','EURC','cirBTC'].includes(a.symbol)&&!a.native);
  const turbo=legacy.find(a=>a.symbol==='USDC')?.token||c.assets[0].token;
  return `
${evidence(c)}
interface IMetadata { function decimals() external view returns(uint8); }
interface IAuthority {function treasuryAuthority() external view returns(bytes32);}
interface ITransmitter { function usedNonces(bytes32 nonce) external view returns(uint256); function receiveMessage(bytes calldata message, bytes calldata attestation) external returns(bool); }

contract ${c.name} is ReentrancyGuard {
    using SafeERC20 for IERC20;
    struct Policy {
        uint8 decimals;
        bool deposit;
        bool withdraw;
        bool fulfill;
        ${c.unlimited?'bool enrolled;':'uint256 single;'}
        uint256[10] limits;
    }
    struct Book {
        uint256 deposits;
        uint256 withdrawn;
        uint256 locked;
        uint256 pending;
        uint256 retained;
        uint256 payments;
        uint256 reimbursed;
        uint256 earned;
        uint256 revenue;
    }
    struct Intent {
        address asset;
        address beneficiary;
        uint256 gross;
        uint256 fee;
        uint256 net;
        uint256 deadline;

        bytes32 proof;
        bool locked;
        address operator;
        uint256 epoch;
    }
    enum State { None, Created, Fulfilled, Settled, Failed }
    enum Role { Admin, Guardian, Depositor, Operator, Settlement, Rebalancer }
    address public owner;
    address public pendingOwner;
    bytes32 private successorHash;
    TreasuryEvidence public evidence;
    mapping(address=>uint256) private _capital;
    function accounted(address a) external view stable returns(uint256){return _capital[a];}
    mapping(address=>bytes32) private tokenHash;

    ${controls(c)}
    ${fees(native)}
    uint256 public constant MAX_FEE = ${c.absoluteFee};
    uint256 private constant MAX_LIFETIME = ${c.life};
    bytes32 public constant TURBO = keccak256("Turbo Bridge");
    address private constant PRIMARY = ${turbo};
${legacy.map(a=>'    address public constant '+a.symbol.toUpperCase()+' = '+a.token+';').join('\n')}
    mapping(Role=>mapping(address=>bool)) public roles;
    mapping(address=>uint8) private occupied;
    mapping(address=>bool) public destinations;
    mapping(address=>Policy) private policies;
    mapping(address=>Book) private _books;
    mapping(address=>mapping(uint256=>uint256)) public dailyOut;
    mapping(address=>mapping(uint256=>uint256)) public dailyPaid;
${c.unlimited?'    bool public constant UNLIMITED_STRUCTURAL_CAPACITY=true;\n':''}    bool public constant ROLLING=${c.rolling};
    // Both ledgers use the same immutable clock. A policy change never erases buckets.
    function _consume(mapping(uint256=>uint256) storage ledger,uint256 n,uint256 cap) private {
        ${c.rolling?`uint256 h=block.timestamp/1 hours;
        uint256 total=n;
        for(uint256 j=0;j<=24 && j<=h;++j)total+=ledger[h-j];
        require(total<=cap);
        ledger[h]+=n;`:`require((ledger[block.timestamp/1 days]+=n)<=cap);`}
    }
    mapping(bytes32=>Intent) private intents;
    mapping(bytes32=>State) private _state;

    mapping(bytes32=>bool) public usedProof;
    mapping(address=>mapping(bytes32=>uint256)) public feeBps;

    event Deposited(address indexed asset,address indexed from,uint256 amount);
    event Withdrawn(address indexed asset,address indexed to,uint256 amount);
    event LiquidityLocked(address indexed asset,uint256 amount,bytes32 indexed intentId);
    event LiquidityUnlocked(address indexed asset,uint256 amount,bytes32 indexed intentId);
    event IntentCreated(bytes32 indexed intentId,address indexed user,address asset,uint256 amount);
    event IntentFulfilled(bytes32 indexed intentId,address indexed recipient,address asset,uint256 amount);
    event IntentSettled(bytes32 indexed intentId);
    event IntentFailed(bytes32 indexed intentId,string reason);
    event FeesCollected(address indexed asset,uint256 amount);
    event TurboFeeCollected(bytes32 indexed intentId,address indexed asset,uint256 feeAmount);
    event OperatorAdded(address indexed operator);
    event OperatorRemoved(address indexed operator);
    event TurboFeeUpdated(uint256 oldBps,uint256 newBps);
    event Ownership(address indexed current,address indexed proposed);
    event Permission(Role indexed role,address indexed account,bool enabled);
    event Destination(address indexed account,bool enabled);
    event Halt(address indexed actor,bool paused);
    event Rebalanced(address indexed asset,address indexed destination,uint256 amount);
    event Reimbursed(bytes32 indexed id,address indexed asset,bytes32 indexed proof,uint256 amount);
    event FeeRate(address indexed asset,bytes32 indexed module,uint256 bps);
    event Revenue(address indexed asset,bytes32 indexed module,bytes32 indexed referenceId,uint256 fee);
    event RevenuePaid(address indexed asset,uint256 amount);
    event Asset(address indexed asset,string symbol,uint8 decimals);

    function _checkOwner() private view {require(msg.sender==owner && !_reentrancyGuardEntered());}
    modifier governance(){ _checkOwner(); _; _receipt(); }
    function _checkRole(Role role) private view {require(roles[role][msg.sender]);}
    modifier only(Role role){ _checkRole(role); _; }
    // These fixed-size tuples have no dynamic offsets. Read only the documented
    // slots, writing the ABI result directly to fresh memory. No storage writes.
    function books(address a) external view stable returns(Book memory){
        Book storage b=_books[a];
        assembly ("memory-safe") {
            let out:=mload(0x40)
            for {let j:=0} lt(j,9) {j:=add(j,1)} {mstore(add(out,mul(j,32)),sload(add(b.slot,j)))}
            return(out,288)
        }
    }
    function intentState(bytes32 id) external view stable returns(State){return _state[id];}
    constructor(${c.linked?"address initialGovernance":""}) {
        require(block.chainid==${c.chain});
        ${c.linked?'require(initialGovernance!=address(0));':''}
        evidence=new TreasuryEvidence(${c.cctp?c.owner:''});
        owner=${c.owner};
        ${c.linked||c.cctp||c.unlimited?'require(IAuthority(owner).treasuryAuthority()==keccak256("'+c.authority+'"));':''}
        require(!evidence.verifier(owner) && owner!=address(this) ${c.contractOwner?'&& owner.code.length>0':''});
        emit Ownership(owner,address(0));
${c.roles.map(([k,v])=>'        _role(Role.'+k+','+v+',true);').join('\n')}
${c.destinations.map(v=>'        _destination('+v+',true);').join('\n')}
${init.join('\n')}
${c.cctp?'        require(TRANSMITTER.code.length>0 && MESSENGER.code.length>0);dependencies=_dependencies();':''}
    }
${Array.from(rates.values(),({index,entries})=>`    function _fees${index}(address asset) private {
${entries.map(([k,v])=>'        _rate(asset,keccak256("'+k+'"),'+v+');').join('\n')}
    }`).join('\n')}
    function _register(address a,string memory symbol,Policy memory p) private {
        require(${c.unlimited?'!policies[a].enrolled && p.enrolled':'policies[a].single==0 && p.single>0'});
        if(a!=address(0)) {
            require(a.code.length>0 && IMetadata(a).decimals()==p.decimals);
            IERC20(a).balanceOf(address(this));
        }
        policies[a]=p;
        tokenHash[a]=a.codehash;

        emit Asset(a,symbol,p.decimals);
    }
    function policy(address a) external view stable returns(Policy memory){
        Policy storage p=policies[a];
        assembly ("memory-safe") {
            let out:=mload(0x40)
            let flags:=sload(p.slot)
${c.unlimited?`            // Five packed bytes including enrollment, followed by ten full limit slots.
            for {let j:=0} lt(j,5) {j:=add(j,1)} {mstore(add(out,mul(j,32)),byte(sub(31,j),flags))}
            for {let j:=1} lt(j,11) {j:=add(j,1)} {mstore(add(out,mul(add(j,4),32)),sload(add(p.slot,j)))}
`:`            // decimals, deposit, withdraw and fulfill occupy one byte each.
            for {let j:=0} lt(j,4) {j:=add(j,1)} {mstore(add(out,mul(j,32)),byte(sub(31,j),flags))}
            // structural single and ten uint256 limits
            for {let j:=1} lt(j,12) {j:=add(j,1)} {mstore(add(out,mul(add(j,3),32)),sload(add(p.slot,j)))}
`}            return(out,480)
        }
    }
    function _eligible(address a) private view {
        require(a!=address(0) && a!=address(this) && a!=owner && occupied[a]==0 && !evidence.verifier(a));
    }
    function transferOwnership(address next) external governance {
        _eligible(next);
        ${c.contractOwner?"require(next.code.length>0);":""}
        ${c.cctp?'evidence.checkSuccessor(next);':c.linked||c.unlimited?'require(next.codehash==owner.codehash);':'if(next.code.length>0)require(IAuthority(next).treasuryAuthority()==keccak256("'+c.authority+'"));'}
        successorHash=next.codehash;
        pendingOwner=next;
        emit Ownership(owner,next);
    }
    function acceptOwnership() external stable {
        require(msg.sender==pendingOwner && msg.sender.codehash==successorHash && !evidence.verifier(msg.sender));
        ${c.cctp?'evidence.checkSuccessor(msg.sender);':''}
        owner=msg.sender;
        ++permissionEpoch;++policyVersion;_receipt();
        pendingOwner=address(0);
        emit Ownership(owner,address(0));
    }
    function cancelOwnershipTransfer() external governance {
        pendingOwner=address(0);
        emit Ownership(owner,address(0));
    }
    function _role(Role r,address a,bool yes) private {
        require(roles[r][a]!=yes);
        if(yes){
            require(a!=pendingOwner);
            _eligible(a);
        }
        occupied[a]=yes?1:0;
        if(!yes && (r==Role.Admin || r==Role.Operator))++generation;
        roles[r][a]=yes;
        ++permissionEpoch;
        emit Permission(r,a,yes);
        if(r==Role.Operator){
            if(yes) emit OperatorAdded(a); else emit OperatorRemoved(a);
        }
    }
    function setRole(Role r,address a,bool yes) external governance { _role(r,a,yes); }
    function addOperator(address a) external governance { _role(Role.Operator,a,true); }
    function removeOperator(address a) external governance { _role(Role.Operator,a,false); }
    function operators(address a) external view returns(bool){return roles[Role.Operator][a];}
    function isOperator(address a) external view returns(bool){return roles[Role.Operator][a];}
    function addAuthorizedDepositor(address a) external governance { _role(Role.Depositor,a,true); }
    function removeAuthorizedDepositor(address a) external governance { _role(Role.Depositor,a,false); }
    function authorizedDepositors(address a) external view returns(bool){return roles[Role.Depositor][a];}
    function _destination(address to,bool yes) private {
        require(to!=address(0) && to!=address(this));
        destinations[to]=yes;
        emit Destination(to,yes);
    }
    function setDestination(address to,bool yes) external governance {_destination(to,yes);}
    function _rate(address a,bytes32 module,uint256 bps) private {
        require(${c.unlimited?'policies[a].enrolled':'policies[a].single!=0'} && bps<=feeLimit && module!=0);
        if(a==PRIMARY && module==TURBO) emit TurboFeeUpdated(feeBps[a][module],bps);
        ++feeVersion;
        feeBps[a][module]=bps;
        emit FeeRate(a,module,bps);
    }
    function setFee(address a,bytes32 module,uint256 bps) external governance {_rate(a,module,bps);}
    function setTurboFeeBps(uint256 bps) external governance {_rate(PRIMARY,TURBO,bps);}
    function turboFeeBps() external view returns(uint256){return feeBps[PRIMARY][TURBO];}
    function _earn(address a,bytes32 module,bytes32 id,uint256 fee) private {
        if(fee==0) return;
        _books[a].earned+=fee;${c.unlimited?'\n        require(_books[a].retained<=type(uint256).max-_books[a].earned);':''}
        _books[a].revenue+=fee;

        emit Revenue(a,module,id,fee);
        emit FeesCollected(a,fee);
        if(module==TURBO) emit TurboFeeCollected(id,a,fee);
    }
    function _balance(address a,address who) private view returns(uint256) {
        if(a!=address(0))require(a.codehash==tokenHash[a]);
        return ${native?"a==address(0)?who.balance:":""}IERC20(a).balanceOf(who);
    }
    function getVaultBalance(address a) public view stable returns(uint256){
        require(${c.unlimited?'policies[a].enrolled':'policies[a].single>0'});
        return _balance(a,address(this));
    }
    function _coverage(address a,uint256 floor) private view returns(bool,uint256){
        Book storage b=_books[a];
        uint256 held=_capital[a];
${c.unlimited?`        uint256 committed=b.locked+b.retained+b.revenue+escrowed[a]+surplus[a];
        if(_balance(a,address(this))<held || held<committed || held-committed<floor)return(false,0);
        return(true,held-committed-floor);
`:`        uint256 committed=b.locked+b.retained+b.revenue+floor+escrowed[a]+surplus[a];
        if(_balance(a,address(this))<held || held<committed)return(false,0);
        return(true,held-committed);
`}    }
    function _free(address a,uint256 floor) private view returns(uint256 free){
        (,free)=_coverage(a,floor);
    }
    function getAvailableLiquidity(address a) public view stable returns(uint256){return _free(a,policies[a].limits[0]);}
    function getAssetData(address a) external view returns(uint256 totalDeposited,uint256 available,uint256 locked,uint256 pendingSettlement,uint256 feesEarned){
        Book storage b=_books[a];
        return (b.deposits,getAvailableLiquidity(a),b.locked,b.pending,b.earned);
    }
    function emergency(address a) external view stable returns(bool){return _free(a,0)<=policies[a].limits[2];}
    function _pull(address a,uint256 n) private {
        require(n!=0${c.unlimited?'':' && n<=policies[a].single'});
        _capital[a]+=n;
        ${native?`if(a==address(0)){require(msg.value==n);return;}
        require(msg.value==0);`:''}
        uint256 beforeBalance=_balance(a,address(this));
        uint256 beforeUser=_balance(a,msg.sender);
        IERC20(a).safeTransferFrom(msg.sender,address(this),n);
        require(_balance(a,address(this))==beforeBalance+n && _balance(a,msg.sender)+n==beforeUser);
    }
    function _push(address a,address to,uint256 n) private {
        Policy storage p=policies[a];
        require(to!=address(this) && to!=address(0) && n>0${c.unlimited?'':' && n<=p.single'});
        _consume(dailyOut[a],n,p.limits[9]);
        uint256 beforeBalance=_balance(a,address(this));
        require(beforeBalance>=_capital[a]);
        _capital[a]-=n;
        ${native?`if(a==address(0)){
            (bool ok,)=to.call{value:n}("");
            require(ok);
        }else`:''}{
            _tokenOut(a,to,n);
        }
        require(_balance(a,address(this))+n==beforeBalance);
    }
    function _tokenOut(address a,address to,uint256 n) private {
        IERC20 t=IERC20(a);
        uint256 beforeTo=t.balanceOf(to);
        uint256 beforeFrom=t.balanceOf(address(this));
        t.safeTransfer(to,n);
        require(t.balanceOf(to)==beforeTo+n && t.balanceOf(address(this))+n==beforeFrom);
    }
    function _deposit(address a,uint256 n) private open(8) nonReentrant {
        if(msg.sender!=owner)_checkRole(Role.Depositor);
        require(policies[a].deposit && n<=policies[a].limits[7]);
        ${c.arc?`if(msg.sender==owner && a==0x3600000000000000000000000000000000000000){
            require(n!=0 && msg.value==n*1e12);
            _capital[a]+=n;
        }else {require(msg.value==0);_pull(a,n);}`:native?'_pull(a,n);':'require(msg.value==0);_pull(a,n);'}
        _books[a].deposits+=n;
        emit Deposited(a,msg.sender,n);
    }
    function deposit(address a,uint256 n) external ${native?"payable ":""}{_deposit(a,n);}
    event Reconciled(address indexed asset,uint256 amount,bool fromSurplus);
    function reconcile(address a,uint256 n,bool excess) external governance open(264) {
        _delay();
        require(policies[a].deposit && n>0 && n<=policies[a].limits[7]);
        if(excess)surplus[a]-=n;else _capital[a]+=n;
        require(_balance(a,address(this))>=_capital[a]);
        emit Reconciled(a,n,excess);
    }
    function recoverToken(address a,uint256 n) external governance open(272) nonReentrant {
        _delay();
        require(a.code.length>0 && ${c.unlimited?'!policies[a].enrolled':'policies[a].single==0'} && n>0${c.arc?' && a!=0x3600000000000000000000000000000000000000':''});
        _tokenOut(a,owner,n);
        emit Withdrawn(a,owner,n);
    }
    function fundCapital(address a,uint256 n) external payable {require(msg.sender==owner);_deposit(a,n);}
    function _withdraw(address a,uint256 n) private governance open(16) nonReentrant {
        require(policies[a].withdraw && n<=policies[a].limits[8] && n<=_free(a,policies[a].limits[0]));
        _returnCapital(a,owner,n);
        emit Withdrawn(a,owner,n);
    }
    function withdraw(address a,uint256 n) external {_withdraw(a,n);}
${legacy.map(a=>['deposit','withdraw'].map(k=>'    function '+k+(a.symbol==='cirBTC'?'CirBTC':a.symbol)+'(uint256 amount) external { _'+k+'('+a.symbol.toUpperCase()+',amount); }').join('\n')).join('\n')}
    function rebalance(address a,address to,uint256 n) external only(Role.Rebalancer) open(32) nonReentrant {
        require(policies[a].withdraw && !closed[a] && n<=policies[a].limits[8] && destinations[to] && n<=_free(a,policies[a].limits[1]));
        _returnCapital(a,to,n);
        emit Rebalanced(a,to,n);
    }
    function _returnCapital(address a,address to,uint256 n) private {
        _books[a].withdrawn+=n;
        _push(a,to,n);
    }
    function intent(bytes32 id) external view stable returns(Intent memory){
        Intent storage i=intents[id];
        assembly ("memory-safe") {
            let out:=mload(0x40)
            // Two full address slots, four uints, proof, packed locked/operator, epoch.
            for {let j:=0} lt(j,7) {j:=add(j,1)} {mstore(add(out,mul(j,32)),sload(add(i.slot,j)))}
            let pair:=sload(add(i.slot,7))
            mstore(add(out,224),and(pair,1))
            mstore(add(out,256),and(shr(8,pair),sub(shl(160,1),1)))
            mstore(add(out,288),sload(add(i.slot,8)))
            return(out,320)
        }
    }
    function register(bytes32 id,address asset,address to,address operator,uint256 gross,uint256 fee,uint256 deadline)
        external open(1) stable returns(uint256 cap,uint256 version){
        require(msg.sender==address(evidence) && _state[id]==State.None);
        Policy storage p=policies[asset];
        require(p.fulfill && gross<=p.limits[5] && deadline<=block.timestamp+lifetime);
        uint256 rate=feeBps[asset][TURBO];
        require(rate<=feeLimit && fee==${c.unlimited?'gross/10000*rate+(gross%10000)*rate/10000':'gross*rate/10000'});
        outstanding[asset]++;
        Intent storage i=intents[id];
        i.asset=asset;i.beneficiary=to;i.gross=gross;i.fee=fee;
        i.net=gross-fee;i.deadline=deadline;i.operator=operator;i.epoch=generation;
        _state[id]=State.Created;
        emit IntentCreated(id,to,asset,gross);
        return(p.limits[3],feeVersion);
    }
    function lockLiquidity(address asset,uint256 amount,bytes32 intentId) external only(Role.Operator) open(2) nonReentrant {
        Intent storage i=intents[intentId];
        require(_state[intentId]==State.Created && !i.locked && block.timestamp<=i.deadline);
        require(i.asset==asset && i.gross==amount && amount<=_free(asset,policies[asset].limits[0]));
        Book storage b=_books[asset];
        require(b.locked+b.pending+amount<=policies[asset].limits[3]);
        require(i.operator==msg.sender && i.epoch==generation);
        i.locked=true;
        b.locked+=amount;
        emit LiquidityLocked(asset,amount,intentId);
    }
    function unlockLiquidity(address asset,uint256 amount,bytes32 intentId) external open(256) nonReentrant {
        Intent storage i=intents[intentId];
        require(_state[intentId]==State.Created && i.asset==asset && i.gross==amount);
        require(msg.sender==owner || roles[Role.Admin][msg.sender] || block.timestamp>i.deadline || i.epoch!=generation);
        if(i.locked){
            _books[asset].locked-=amount;
            i.locked=false;
            emit LiquidityUnlocked(asset,amount,intentId);
        }
        if(msg.sender==owner)_receipt();
        evidence.release(intentId,false);
        outstanding[asset]--;
        _state[intentId]=State.Failed;
        emit IntentFailed(intentId,block.timestamp>i.deadline?"expired":"cancelled");
    }
    function fulfillAndPay(address asset,uint256 amount,bytes32 intentId,address recipient) external {
        _pay(asset,amount,0,intentId,recipient);
    }
    function fulfillAndPayWithFee(address asset,uint256 grossAmount,uint256 feeAmount,bytes32 intentId,address recipient) external {
        _pay(asset,grossAmount,feeAmount,intentId,recipient);
    }
    function _pay(address a,uint256 gross,uint256 fee,bytes32 id,address to) private only(Role.Operator) open(4) nonReentrant {
        Intent storage i=intents[id];
        require(_state[id]==State.Created && i.locked && block.timestamp<=i.deadline);
        require(i.asset==a && i.gross==gross && i.fee==fee && i.beneficiary==to);
        require(i.operator==msg.sender && i.epoch==generation);
        Policy storage p=policies[a];
        Book storage b=_books[a];
        (bool covered,)=_coverage(a,p.limits[0]);
        require(covered);
        _consume(dailyPaid[a],gross,p.limits[6]);
        require((b.pending+=gross)<=p.limits[4]);
        b.locked-=gross;
        b.payments+=i.net;
        b.retained+=fee;${c.unlimited?`
        // Reserve counter headroom for every pending reimbursement and fee.
        require(b.pending<=type(uint256).max-b.reimbursed && b.retained<=type(uint256).max-b.earned);`:''}
        _progress[id].paidAt=block.timestamp;
        _progress[id].status=Resolution.Due;
        evidence.charge(id);
        _state[id]=State.Fulfilled;
        i.locked=false;
        _push(a,to,i.net);
        emit IntentFulfilled(id,to,a,i.net);
    }
${settlement(c)}
}`;
}

return {vault};
})();
const m31=(()=>{
// generator.js
const {allowed}=m22;
const {routes,destination,pairs}=m1;
const {governance}=m25;
const {vault}=m30;

// Arc contract directory. Addresses are chain-scoped, including testnet.
const arc={
  5042:['0xbEf5f6d51CB62b58e6A8f77868681825C6fe21c1','0x171A4217b86A807A64eB94757Db6849fb4bDbAA0',
    '0x81D40F21F12A8F0E3252Bccb954D722d4c464B64','0x28b5a0e9C621a5BadaA536219b3a228C8168cf5d','0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48'],
  5042002:['0x89B50855Aa3bE2F677cD6303Cec089B5F319D72a','0xf0C4a4CE82A5746AbAAd9425360Ab04fbBA432BF',
    '0xE737e5cEBEEBa77EFE34D4aa090756590b1CE275','0x8FE6B999Dc680CcFDD5Bf7EB0974218be2542DAA','0x1c7d4b196cb0c7b01d743fbc6116a902379c7238']
};
const usdc='0x3600000000000000000000000000000000000000';
const modules=['Turbo Bridge','Settlement','Payment Links','Invoices','Send Assets','MultiSend','Crosschain'];
const risk=['minimum','target','emergency','exposure','single','daily','maxPending','maxPayment','dailyPayments'];
const permissions=['Admin','Guardian','Depositor','Operator','Settlement','Rebalancer'];
function profile(chain){
  if(!arc[chain])return [];
  return [usdc,...arc[chain].slice(0,2)].map((token,i)=>({
    symbol:['USDC','EURC','cirBTC'][i],token,decimals:[6,6,8][i],deposit:true,withdraw:true,fulfill:i===0,
    fees:Object.fromEntries(modules.map((k,j)=>[k,[100,5,200,200,20,20,10][j]]))
  }));
}
function check(ok,message){if(!ok)throw Error(message);}
function number(n,label,max=2n**128n-1n,min=0){
  check(/^(0|[1-9][0-9]{0,77})$/.test(String(n)) && (!Number.isInteger(n)||Number.isSafeInteger(n)) &&
    BigInt(n)>=min && BigInt(n)<=max,label+' must be an integer between '+min+' and '+max);
  return BigInt(n);
}
const UINT256=(1n<<256n)-1n;
function units(value,decimals,wide=false){
  const [whole,frac='']=String(value).split('.');
  check(typeof value==='string' && /^(0|[1-9][0-9]*)(\.[0-9]+)?$/.test(value) && frac.length<=decimals,'Enter a positive decimal amount with at most '+decimals+' decimal places, or 0');
  return number(BigInt(whole+frac.padEnd(decimals,'0')),'Token amount',wide?UINT256:undefined);
}
function arcUnits(native){
  const wei=number(native,'Native units',2n**256n-1n);
  return {units:wei/1000000000000n,dust:wei%1000000000000n};
}
function address(x){
  const v=String(x||'').trim();
  check(/^0x[0-9a-fA-F]{40}$/.test(v) && BigInt(v)>65535n && !/^0x(.)\1{39}$/i.test(v),'Enter a nonzero public address, without placeholders: '+v);
  return ethers.utils.getAddress(v);
}
function unique(items,label){check(items.length===new Set(items).size,'Duplicate '+label);return items;}
function lines(input){return String(input||'').trim().split(/\n/).map(s=>s.trim()).filter(Boolean);}
function dependencies(oz){
  const paths=['token/ERC20/IERC20','utils/introspection/IERC165','interfaces/IERC1363','token/ERC20/utils/SafeERC20','utils/ReentrancyGuard','utils/cryptography/ECDSA'];
  return paths.map(p=>oz['@openzeppelin/contracts/'+p+'.sol'].replace(/^(\/\/ SPDX-License-Identifier:|pragma solidity |import ).*$/gm,'').trim()).join('\n\n');
}
function policy(a,c){
  const s=a.symbol;
  check(/^[A-Za-z][A-Za-z0-9_]{0,15}$/.test(s),'Invalid asset symbol');
  const native=a.native===true;
  check(!native||!c.arc,'Arc uses only ERC-20 USDC for vault accounting');
  const token=native?'address(0)':address(a.token);
  const decimals=Number(number(a.decimals,s+' decimals',36));
  check(!native||decimals===18,'Native assets use 18 decimals');
  const weth=destination(c.chain)?.extra.WETH;
  for(const t of profile(c.chain).concat(weth?[{...weth,symbol:"WETH"}]:[])){
    if(s.toLowerCase()===t.symbol.toLowerCase()||t.token.toLowerCase()===token.toLowerCase())
      check(s===t.symbol && token===t.token && decimals===t.decimals,'Use the verified '+t.symbol+' on this network');
  }
  const flags=[a.deposit,a.withdraw,a.fulfill];
  check(flags.every(v=>typeof v==='boolean') && (a.withdraw||a.fulfill),'Enable an exit for '+s);
  const limits=risk.map(k=>limitAmount(a[k],decimals,s+' '+k,c.unlimited));
  const withdrawal=c.unlimited?limitAmount(a.withdrawal||a.single,decimals,s+' withdrawal',true):limits[4];
  const structural=c.unlimited?undefined:limitAmount(a.structural||a.single,decimals,s+' structural transaction ceiling');
  check(c.unlimited||structural>=limits[4],s+': structural ceiling must cover the operating single limit');
  const [min,target,emergency,exposure,single,daily,pending,payment,cap]=limits;
  check(emergency<=min && min<=target && single>0n && withdrawal>0n && daily>=withdrawal && (!c.unlimited||daily>=payment) && pending<=exposure &&
    payment<=pending && (c.unlimited||payment<=single) && cap>=payment && (!a.fulfill||payment>0n),s+': check reserve order, exposure, per-operation and daily caps');
  const fees=Object.entries(a.fees).sort(([a],[b])=>a<b?-1:a>b?1:0).map(([k,v])=>{
    check(/^[A-Za-z][A-Za-z0-9 _-]{0,31}$/.test(k),'Invalid fee module');
    return [k,number(v,k,c.cap)];
  });
  check(fees.length<=16,'At most 16 fee modules per asset');
  return {symbol:s,token,native,withdrawal,structural,values:[decimals,...flags,...limits],fees};
}
function limitAmount(value,decimals,label,wide=false){
  try{return units(value,decimals,wide);}
  catch{throw Error(label+': enter a non-negative token amount with at most '+decimals+' decimal places. Do not enter scaled units.');}
}
function tokenRows(input){
  const known=profile(Number(input.chain)),wide=input.capacity==='unlimited';
  return lines(input.tokens).map((line,i)=>{
    const label='Accepted Tokens row '+(i+1);
    const [a,...cols]=line.split(/\s+/);
    let v;
    try{v=address(a);}catch{throw Error(label+': invalid token address');}
    const token=known.find(t=>t.token===v);
    check(!known.length||v!==usdc,label+': Arc USDC uses the native limits only');
    const legacy=cols.length===2;
    check(!wide||cols.length!==5,label+': remove both fixed ceilings in Unlimited mode');
    check(legacy||cols.length===3||cols.length===5,label+': use address decimals single daily [hardSingle hardDaily]');
    const dec=legacy?(token?.decimals??255):Number(number(cols.shift(),label+' decimals',36));
    check(!token||dec===token.decimals,label+': '+token?.symbol+' requires '+token?.decimals+' decimals');
    const [one,day,upper=one,total=day]=cols.map((x,j)=>legacy?number(x,label+' legacy base units',wide?UINT256:undefined):limitAmount(x,dec,label+' '+['transaction','daily','hard transaction','hard daily'][j],wide));
    check(one>0n&&day>=one&&upper>=one&&total>=day&&total>=upper,label+': check transaction, daily and safety ceilings');
    return [v,one,day,dec,upper,total];
  });
}
function generate(input,oz){
  check(input.capacity===undefined || ['fixed','unlimited'].includes(input.capacity),'Choose a valid financial capacity mode');
  const c={unlimited:input.capacity==='unlimited',name:input.name,chain:Number(number(input.chain,'Chain ID',Number.MAX_SAFE_INTEGER,1))};
  c.arc=!!arc[c.chain];
  c.authority=c.unlimited?'ContractForge Governance V4.2 Unlimited':'ContractForge Governance V4.1';
  c.amountType=c.unlimited?'uint256':'uint128';
  check(input.confirmed===true,'Review and confirm all public addresses');
  check(/^[A-Z][A-Za-z0-9_]{0,62}$/.test(c.name)&&!['IGovernanceProfile','IVaultLink','IEvidenceLink','ICircleTokens','IRouteBook','IRouteAuthority','TreasuryRouteRegistry','ISignedOrigin','Brake','IReview','ITokenDecimals','IAuthority','ITreasuryTarget','Order','TreasuryEvidence','ECDSA','Receipt','Domain','Resolution','Reconciliation','IERC20','IERC165','IERC1363','SafeERC20','ReentrancyGuard','IMetadata','ITransmitter','Policy','Intent','Book','State','Role','Action','Proposal'].includes(c.name),'Use a unique Solidity name starting with a capital letter');
  let body;
  if(input.kind==='governance'){
    c.signers=unique(lines(input.signers).map(address),'signer');
    check(c.signers.length<=32,'At most 32 signers');
    c.threshold=number(input.threshold,'Threshold',c.signers.length,2);
    c.guardian=address(input.guardian);
    check(!c.signers.includes(c.guardian),'Use a separate guardian');
    c.delay=number(input.delay,'Timelock',2592000,60);
    c.ttl=number(input.ttl,'Lifetime',31536000,c.delay+1n);
    c.max=limitAmount(input.max,18,'Native transaction cap',c.unlimited);
    c.daily=limitAmount(input.daily,18,'Native daily cap',c.unlimited);
    if(!c.unlimited){
      c.hardMax=limitAmount(input.hardMax||input.max,18,'Native transaction ceiling');
      c.hardDaily=limitAmount(input.hardDaily||input.daily,18,'Native daily ceiling');
      c.newCap=number(input.newCap||'1000000','Future token daily ceiling in whole tokens',10n**30n,1);
    }
    c.rolling=input.rolling===true;
    check(c.max>0n && c.daily>=c.max,'Native daily cap must cover the positive transaction cap');
    check(c.unlimited||(c.hardMax>=c.max && c.hardDaily>=c.daily && c.hardDaily>=c.hardMax),'Native safety ceilings must cover both limits');
    c.tokens=tokenRows(input);
    unique(c.tokens.map(t=>t[0]),'token');
    c.routes=lines(input.routes).map(line=>{
      const [t,k,...extra]=line.split(/\s+/), v=address(t);
      check(!extra.length && /^0x[a-fA-F0-9]{8}$/.test(k) && allowed(k,c.unlimited) &&
        !c.tokens.some(([a])=>v===a) && !(c.arc&&v===usdc),'Invalid route or reserved selector');
      return [v,k.toLowerCase()];
    });
    unique(c.routes.map(t=>t.join()),'route');
    check(c.tokens.length<=16 && c.routes.length<=64,'Too many tokens or routes');
    body=governance(c);
  }else{
    check(input.kind==='vault','Unknown treasury mode');
    c.linked=input.linked===true;
    c.contractOwner=c.unlimited||c.linked||input.contractOwner===true;
    c.owner=c.linked?'initialGovernance':address(input.owner);
    c.roles=permissions.flatMap(k=>lines(input[k]).map(v=>[k,address(v)]));
    for(const key of permissions.slice(0,5))check(c.roles.some(([k])=>k===key),'Enter '+key+' address');
    unique(c.roles.map(t=>t[1]),'role address');
    check(!c.roles.some(t=>t[1]===c.owner),'Owner must be separate from operational roles');
    c.verifiers=unique(lines(input.verifiers).map(address),'verifier');
    check(c.verifiers.length>=2 && c.verifiers.length<=8 && c.verifiers.every(a=>a!==c.owner && !c.roles.some(t=>t[1]===a)),'Use 2–8 independent financial verifiers, separate from operational roles');
    c.quorum=number(input.quorum,'Verifier quorum',c.verifiers.length,2);
    c.emitters=lines(input.emitters).map(line=>{
      const [id,emitter,...extra]=line.split(/\s+/);
      check(!extra.length,'Use source chain and event emitter per line');
      return [number(id,'Origin chain',Number.MAX_SAFE_INTEGER,1),address(emitter)];
    });
    check(c.emitters.length<=16,'At most 16 source emitters');
    unique(c.emitters.map(t=>t[0]),'source chain');
    c.destinations=unique(lines(input.destinations).map(address),'destination');
    check(c.roles.length<=32 && c.destinations.length<=32 && (!!c.destinations.length===c.roles.some(([k])=>k==='Rebalancer')),'Pair rebalancers with approved destinations (up to 32 entries)');
    c.cap=number(input.cap,'Initial operational fee limit',2000);
    c.absoluteFee=number(input.absoluteFee===''||input.absoluteFee==null?input.cap:input.absoluteFee,'Absolute structural fee ceiling',2000,c.cap);
    c.rolling=input.rolling===true;
    c.life=number(input.life,'Intent lifetime',2592000,1);
    check(input.assets.length>0 && input.assets.length<=8,'Choose 1–8 assets');
    c.assets=input.assets.map(a=>policy(a,c));
    unique(c.assets.map(a=>a.token),'asset');
    unique(c.assets.map(a=>a.symbol.toUpperCase()),'symbol');
    c.policyDelay=number(input.policyDelay??86400,'Policy delay',2592000,3600);
    c.cctp=input.cctp===true;
    if(c.cctp){
      c.contractOwner=true;
      check(c.arc && c.assets.some(a=>a.token===usdc),'CCTP requires the Arc USDC asset');
      [c.transmitter,c.messenger]=arc[c.chain].slice(2,4).map(address);
      const selected=unique(input.domains??[0],'CCTP domain');
      c.sources=routes(c.chain).filter(r=>selected.includes(r.domain));
      c.fast=unique(input.fastDomains??[],'Fast domain');
      check(c.fast.every(d=>c.sources.some(r=>r.domain===d&&r.fast)),'Fast requires an eligible selected source');
      c.routeCap=limitAmount(input.routeCap||input.assets.find(a=>a.symbol==='USDC').exposure,6,'USDC route exposure',c.unlimited);
      check(c.routeCap>0n,'USDC route exposure must be positive');
      c.mask=c.sources.reduce((mask,r)=>mask|(1n<<BigInt(r.domain)),0n);
      c.fastMask=c.fast.reduce((mask,d)=>mask|(1n<<BigInt(d)),0n);
      check(c.sources.length>0 && c.sources.length===selected.length,'Choose at least one listed EVM origin');
    }
    check(!c.assets.some(a=>a.values[3]&&(!c.cctp||(a.token!==usdc&&!pairs(c.chain).some(p=>p.token===a.token))))||c.emitters.length,'Enter an approved event emitter for non-CCTP fulfillment');
    body=vault(c);
  }
  const code='// SPDX-License-Identifier: MIT\n// ContractForge '+(c.unlimited?'T4.2':'T4.1')+' | maturity: experimental | NOT AUDITED\npragma solidity ^0.8.24;\n\n// OpenZeppelin Contracts 5.4.0 (MIT)\n'+dependencies(oz)+'\n'+body+'\n';
  const labTokens=c.tokens?.map(([a,,,d])=>[a,d])||c.assets?.filter(a=>!a.native).map(a=>[a.token,a.values[0]])||[];
  const labEndpoints=c.cctp?[c.messenger,c.transmitter]:[];
  return {name:c.name,capacity:c.unlimited?'unlimited':'fixed',code,labTokens,labEndpoints,template:'treasury-'+input.kind,problems:[],chain:c.chain};
}

return {arc,modules,risk,permissions,profile,units,arcUnits,limitAmount,tokenRows,generate};
})();
const m32=(()=>{
// methods.js
const methods={
 'bindVault(address)':1,
 'configureSource(uint256,address,bytes32,bytes32,address,address,uint256,bytes32,uint32)':9,
 'admitPair(uint32,address,address,bytes32,uint8,bytes32)':6,
 'admitDomain(uint32,uint256,address,address,address,bytes32)':6,
 'configureRoute(uint32,address,uint32,uint128,uint8,bool)':6,'setFulfillment(address,bool)':2,'addAsset(address,uint8,uint128,bytes32)':4,
 'respond(uint8,bool,bytes32)':3,'rotate(address,address,uint256)':3,'setScope(address,uint8,bytes32,uint256)':4,
 'approveRecovery(bytes32,address,uint256,bytes32)':4,'recoverToken(address,uint256)':2,'reconcile(address,uint256,bool)':3,
 'addOperator(address)':1,'removeOperator(address)':1,'addAuthorizedDepositor(address)':1,'removeAuthorizedDepositor(address)':1,
 'setTurboFeeBps(uint256)':1,'setFee(address,bytes32,uint256)':3,'pause()':0,'unpause()':0,'setStop(uint8,bool)':2,
 'transferOwnership(address)':1,'acceptOwnership()':0,'cancelOwnershipTransfer()':0,'setRole(uint8,address,bool)':3,
 'setDestination(address,bool)':2,'withdraw(address,uint256)':2,'withdrawUSDC(uint256)':1,'withdrawEURC(uint256)':1,
 'withdrawCirBTC(uint256)':1,'disburse(bytes32,uint256,bool)':3,'setRoute(uint32,bool)':2,'schedule(bytes32)':1,
 'updateRisk(address,uint256[10])':11,'updateGlobal(uint256,uint256)':2,'correctBinding(bytes32,bytes32,bytes32)':3,'closeAsset(address)':1,'unlockLiquidity(address,uint256,bytes32)':3
};
// Only the administrative selectors that differ with the amount representation change.
const wideMethods={...methods};
delete wideMethods['configureRoute(uint32,address,uint32,uint128,uint8,bool)'];
delete wideMethods['addAsset(address,uint8,uint128,bytes32)'];
wideMethods['configureRoute(uint32,address,uint32,uint256,uint8,bool)']=6;
wideMethods['addAsset(address,uint8,bytes32)']=3;
const controlMethods=wide=>wide?wideMethods:methods;
const allowed=(k,wide=false)=>Object.keys(controlMethods(wide)).some(sig=>ethers.utils.id(sig).slice(0,10)===k.toLowerCase());

return {methods,controlMethods,allowed};
})();
const m33=(()=>{
// sources.js
// Only an independently signed Order can reserve a non-Circle source.
// Arc stores policy on the existing directory to avoid duplicating code in Vault initcode.
function sources(directory,arc){
 return `
    struct Source {
        address emitter;
        address token;
        bytes32 service;
        bytes32 review;
        uint256 cap;
        bytes32 commitment;
    }
    mapping(uint256=>bool) public scopedChain;
    mapping(bytes32=>uint32) public sourceVersion;
    mapping(bytes32=>mapping(uint32=>Source)) public sources;
    mapping(bytes32=>uint256) public sourceExposure;
    mapping(bytes32=>bool) public suspended;
    event SourcePolicy(bytes32 indexed key,uint32 indexed version,uint256 chain,address asset,bytes32 application,bytes32 commitment);
    event SourceStopped(bytes32 indexed key,uint32 indexed version,bytes32 reason);

    function _key(uint256 chain,address asset,bytes32 app) private pure returns(bytes32){
        return keccak256(abi.encode(chain,asset,app));
    }
    // Zero cap closes ingress. Existing signed reservations keep the original commitment.
    function configureSource(uint256 chain,address asset,bytes32 app,bytes32 service,address remote,address token,
        uint256 cap,bytes32 review,uint32 previous) external ${directory?'':'policy'} {
        ${directory?`require(msg.sender==governor() && authorityVault!=address(0));
        controlReceipt=keccak256(abi.encode(controlReceipt,msg.sender,keccak256(msg.data)));`:
        'require(msg.sender.code.length!=0);'}
        require(chain!=0 && chain!=block.chainid && app!=0 && service!=0 && review!=0);
        require(remote!=address(0) && token!=address(0));
        ${arc?'require(asset!=0x3600000000000000000000000000000000000000);':''}
        bytes32 k=_key(chain,asset,app);
        require(previous==sourceVersion[k]);
        scopedChain[chain]=true;
        uint32 version=++sourceVersion[k];
        Source storage p=sources[k][version];
        p.emitter=remote;p.token=token;p.service=service;p.review=review;p.cap=cap;
        p.commitment=keccak256(abi.encode(block.chainid,address(this),k,version,keccak256(msg.data)));
        suspended[k]=false;
        emit SourcePolicy(k,version,chain,asset,app,p.commitment);
    }
    function suspendSource(bytes32 k,bytes32 reason) external {
        ${directory?`require(authorityVault!=address(0) && IVaultLink(authorityVault).roles(1,msg.sender));`:
        'require(IReview(vault).roles(1,msg.sender));'}
        require(sourceVersion[k]!=0 && reason!=0 && !suspended[k]);
        suspended[k]=true;
        ++sourceVersion[k]; // invalidate any expansion proposed before the incident
        emit SourceStopped(k,sourceVersion[k],reason);
    }
    function _source(Order memory o,bool add) private {
        bytes32 k=_key(o.sourceChain,o.asset,o.application);
        if(!add){
            ${directory?'if(o.payloadHash!=0)require(IVaultLink(authorityVault).evidence()==msg.sender);':''}
            if(o.payloadHash!=0)sourceExposure[k]-=o.gross;
            return;
        }
        uint32 version=sourceVersion[k];
        if(version==0){
            require(!scopedChain[o.sourceChain] && o.payloadHash==0 && o.emitter!=address(0) && o.emitter==${directory?'ISignedOrigin(msg.sender).emitter(o.sourceChain)':'emitter[o.sourceChain]'});
            return;
        }
        ${directory?'require(IVaultLink(authorityVault).evidence()==msg.sender);':''}
        Source storage p=sources[k][version];
        require(!suspended[k] && p.commitment==o.payloadHash && p.emitter==o.emitter && p.token==o.sourceToken);
        require((sourceExposure[k]+=o.gross)<=p.cap);
    }`;
}

return {sources};
})();
const m34=(()=>{
// registry.js
const {sources}=m33;
const {routes,service,pairs,destination}=m1;

const schema='Order(bytes32 id,uint256 sourceChain,uint32 source,address sourceToken,address sourceSender,bytes32 sourceTx,uint256 logIndex,address asset,address beneficiary,uint256 gross,uint256 fee,uint256 net,uint256 deadline,bytes32 nonce,bytes32 application,uint256 burnAmount,uint256 maxFee,uint256 epoch,address emitter,address operator,bytes32 circleNonce,uint32 routeVersion,uint32 finality,bytes32 payloadHash)';
const orderType='struct Order {\n    '+schema.slice(6,-1).split(',').join(';\n    ')+';\n}';
const registryInterface=c=>`
interface IRouteAuthority { function directory() external view returns(address); }
interface IRouteBook {
    function governor() external view returns(address);
    function checkSuccessor(address vault,address next) external view;
    function destinationChain() external view returns(uint256);
    function verifyQuorum(bytes32 d,bytes calldata sig) external view returns(address);
    function seed(uint256 selected,uint256 fast,uint256 cap) external;
    function change(uint32 d,address a,uint32 version,${c.amountType} cap,uint8 action,bool fast) external;
    function legacy(uint32 d) external view returns(uint256,address,address,bool);
    function status(uint32 d,address a) external view returns(uint32,uint8);
    function reserve(bytes32 id) external;
    function release(bytes32 id) external;
    function validate(bytes32 id,bytes calldata m,address vault) external view returns(uint256,bytes32);
}`;

// Created by Governance on Arc. Each Evidence instance has a private namespace keyed by
// msg.sender. The directory has no call, approval, callback receiver or asset withdrawal API.
function registry(c){
 const check=ethers.utils.getAddress;
 const usdc=destination(c.chain);
 return `
${orderType}
interface IGovernanceProfile {
    function threshold() external view returns(uint256);
    function count() external view returns(uint256);
    function paused() external view returns(bool);
}
interface IVaultLink {
    function roles(uint8,address) external view returns(bool);
    function owner() external view returns(address);
    function evidence() external view returns(address);
}
interface IEvidenceLink {
    function registry() external view returns(address);
    function vault() external view returns(address);
}
interface ICircleTokens {
    function resolveTokenAddress(bytes32 tokenId) external view returns(address);
    function resolveTokenManager(bytes32 tokenId) external view returns(address);
}
interface ISignedOrigin {function emitter(uint256 chain) external view returns(address);function threshold() external view returns(uint256);function verifier(address who) external view returns(bool);function order(bytes32 id) external view returns(Order memory);}
contract TreasuryRouteRegistry {
    ${sources(true,true)}
    uint256 public constant destinationChain=${c.chain};
    address private constant USD=0x3600000000000000000000000000000000000000;
    address private constant TM=${check(usdc.messenger)};
    address private constant SERVICE=${check(service(c.chain))};
    struct Network {uint256 chain;address token;address messenger;address transmitter;bool fast;}
    struct Pair {address token;bytes32 tokenId;uint8 decimals;}
    struct Revision {${c.amountType} cap;uint64 activated;bool fast;bytes32 identity;}
    struct Lane {uint32 version;uint8 state;bool isolated;uint256 gross;mapping(uint32=>Revision) revisions;}
    mapping(uint32=>Network) public networks;
    mapping(uint256=>bool) private chainUsed;
    mapping(uint256=>uint32) private domainOf;
    address private founder;
    address public authorityVault;
    bytes32 private authorityCode;
    bytes32 private vaultCode;
    event AuthorityBound(address indexed vault, address indexed governance, bytes32 fingerprint);
    // Only a governed, one-time opt-in can anchor registry admission to a Vault.
    // Resolve the current owner on every admission, including after migration.
    function governor() public view returns(address current){
        if(authorityVault==address(0))return founder;
        require(authorityVault.codehash==vaultCode);
        current=IVaultLink(authorityVault).owner();
        require(current.codehash==authorityCode);
    }
    function bindVault(address vault) external {
        require(authorityVault==address(0) && msg.sender==founder && IVaultLink(vault).owner()==founder);
        address e=IVaultLink(vault).evidence();
        require(seeded[e] && IEvidenceLink(e).vault()==vault && IEvidenceLink(e).registry()==address(this));
        authorityVault=vault;
        vaultCode=vault.codehash;
        authorityCode=msg.sender.codehash;
        controlReceipt=keccak256(abi.encode(controlReceipt,msg.sender,keccak256(msg.data)));
        emit AuthorityBound(vault,msg.sender,authorityCode);
        delete founder;
    }
    function checkSuccessor(address vault,address next) external view {
        require(vault==authorityVault && vault!=address(0) && next.codehash==authorityCode);
        require(next!=governor() && IVaultLink(vault).evidence()==msg.sender);
        require(IGovernanceProfile(next).threshold()>=2 && IGovernanceProfile(next).count()>=IGovernanceProfile(next).threshold());
        require(!IGovernanceProfile(next).paused());
    }
    bytes32 public controlReceipt;
    event NetworkAdded(uint32 indexed domain,uint256 indexed chain,bytes32 indexed review,address token,address messenger,address transmitter);
    // The remote deployments cannot be introspected from Arc. Require an explicit
    // review record, a separate Lane approval, and quorum on every signed order.
    function admitDomain(uint32 domain,uint256 chain,address token,address messenger,address transmitter,bytes32 review) external {
        require(msg.sender==governor() && block.chainid==destinationChain && review!=0);
        // Explicit unsupported families, USYC-only BNB, Arc destination and CCTP broadcast domain.
        require(domain!=4 && domain!=5 && domain!=8 && domain!=9 && domain!=17 && domain!=25 && domain!=26 && domain!=27 && domain!=type(uint32).max);
        require(networks[domain].chain==0 && !chainUsed[chain] && chain!=0 && chain!=56 && chain!=97);
        require(messenger==TM && transmitter==${check(usdc.transmitter)});
        require(uint160(token)>65535 && uint160(messenger)>65535 && uint160(transmitter)>65535);
        require(token!=messenger && messenger!=transmitter && transmitter!=token);
        networks[domain]=Network(chain,token,messenger,transmitter,false);
        chainUsed[chain]=true;domainOf[chain]=domain;
        controlReceipt=keccak256(abi.encode(controlReceipt,msg.sender,keccak256(msg.data)));
        emit NetworkAdded(domain,chain,review,token,messenger,transmitter);
    }
    mapping(uint32=>mapping(address=>Pair)) public assets;
    event PairAdded(uint32 indexed domain,address indexed asset,bytes32 indexed tokenId,address source,bytes32 review);
    // Token IDs are permissionless. Governance must independently establish issuer,
    // remote token, manager policy, precision, liquidity and service availability.
    function admitPair(uint32 d,address asset,address source,bytes32 tokenId,uint8 decimals,bytes32 review) external {
        require(msg.sender==governor() && block.chainid==destinationChain && review!=0);
        require(networks[d].chain!=0 && assets[d][asset].token==address(0));
        require(asset!=USD && source!=networks[d].token && uint160(source)>65535 && tokenId!=0 && decimals<=36);
        Pair memory p=Pair(source,tokenId,decimals);
        _resolve(asset,p);
        assets[d][asset]=p;
        controlReceipt=keccak256(abi.encode(controlReceipt,msg.sender,keccak256(msg.data)));
        emit PairAdded(d,asset,tokenId,source,review);
    }
    function _resolve(address asset,Pair memory p) private view {
        require(ICircleTokens(SERVICE).resolveTokenAddress(p.tokenId)==asset);
        require(ICircleTokens(SERVICE).resolveTokenManager(p.tokenId).code.length>0);
        require(ITokenDecimals(asset).decimals()==p.decimals);
    }
    mapping(address=>mapping(uint32=>mapping(address=>Lane))) private lanes;
    mapping(address=>bool) private seeded;
    event LateReceiptPolicy(address indexed evidence,uint32 indexed domain,address indexed asset,bool isolated);
    event RouteChange(address indexed evidence,uint32 indexed domain,address indexed asset,uint32 version,uint8 state,uint256 cap,bool fast,bytes32 identity);
    function _standard(uint32 d,uint256 chain,address token,bool fast) private {
        _network(d,chain,token,TM,${check(usdc.transmitter)},fast);
    }
    function _network(uint32 d,uint256 chain,address token,address messenger,address transmitter,bool fast) private {
        domainOf[chain]=d;
        networks[d]=Network(chain,token,messenger,transmitter,fast);
    }
    function _pair(uint32 d,address a,address source,bytes32 id,uint8 precision) private {
        assets[d][a]=Pair(source,id,precision);
    }
    constructor(){
        require(block.chainid==destinationChain);
        founder=msg.sender;
        uint256[50] memory known=[uint256(5042),5042002,${[...routes(5042),...routes(5042002)].map(x=>x.chain).join(',')}];
        for(uint256 i=0;i<known.length;++i)chainUsed[known[i]]=true;
${routes(c.chain).map(r=>check(r.messenger)===check(usdc.messenger)&&check(r.transmitter)===check(usdc.transmitter)?'        _standard('+[r.domain,r.chain,check(r.token),r.fast].join(',')+');':'        _network('+[r.domain,r.chain,check(r.token),check(r.messenger),check(r.transmitter),r.fast].join(',')+');').join('\n')}
${pairs(c.chain).map(p=>'        _pair('+[p.domain,check(p.token),check(p.source),p.tokenId,p.decimals].join(',')+');').join('\n')}
    }
    function isolated(address evidence,uint32 d,address asset) external view returns(bool){return lanes[evidence][d][asset].isolated;}
    function route(address evidence,uint32 domain,address asset,uint32 version) external view returns(Revision memory,uint32,uint8,uint256){
        Lane storage l=lanes[evidence][domain][asset];
        return(l.revisions[version],l.version,l.state,l.gross);
    }
    function status(uint32 d,address a) external view returns(uint32,uint8){
        Lane storage l=lanes[msg.sender][d][a];return(l.version,l.state);
    }
    function legacy(uint32 d) external view returns(uint256,address,address,bool){
        Network storage r=networks[d];
        return(r.chain,r.token,r.messenger,lanes[msg.sender][d][USD].state==1);
    }
    function seed(uint256 selected,uint256 fast,uint256 cap) external {
        require(!seeded[msg.sender]${c.unlimited?'':' && cap<=type(uint128).max'} && (fast & ~selected)==0);
        seeded[msg.sender]=true;
        for(uint32 d=0;selected!=0;++d){
            if((selected&1)!=0){
                _change(d,USD,0,${c.unlimited?'cap':'uint128(cap)'},0,(fast&1)!=0);
                _change(d,USD,1,0,1,false);
            }
            selected>>=1; fast>>=1;
        }
    }
    // 0 stage new revision, 1 activate, 2 suspend starts, 3 isolate mints, 4 retire.
    function change(uint32 d,address a,uint32 version,${c.amountType} cap,uint8 action,bool fast) external {
        require(seeded[msg.sender]);
        _change(d,a,version,cap,action,fast);
    }
    function _change(uint32 d,address a,uint32 version,${c.amountType} cap,uint8 action,bool fast) private {
        Network storage n=networks[d];
        Lane storage l=lanes[msg.sender][d][a];
        require(n.chain!=0 && version==l.version && action<=5);
        // Retirement is terminal for starts. A separate delayed vote can restore
        // late receipt handling without ever reopening authorizations.
        if(l.state==4){
            require(cap==0 && !fast && (action==3 || (action==5 && l.isolated)));
            l.isolated=action==3;
            emit LateReceiptPolicy(msg.sender,d,a,l.isolated);
            return;
        }
        require(action!=5);
        if(action==0){
            require(cap>0 && (!fast || (a==USD && n.fast)));
            Pair storage p=assets[d][a];
            if(a!=USD){require(p.token!=address(0));_resolve(a,p);}
            bytes32 lane=keccak256(abi.encode(block.chainid,address(this),msg.sender,d,a));
            bytes32 identity=keccak256(abi.encode(lane,n,p,cap,fast,version+1));
            l.revisions[++l.version]=Revision(cap,0,fast,identity);
            if(l.state!=3)l.state=2;
        }else{
            require(version!=0 && cap==0 && !fast);
            if(action==1){
                if(l.revisions[version].activated==0)l.revisions[version].activated=uint64(block.timestamp);
            }else if(action==4)require(l.gross==0);
            else require(l.state!=3 || action==3);
            if(action==3 || action==1)l.isolated=action==3;
            l.state=action;
        }
        Revision storage v=l.revisions[l.version];
        emit RouteChange(msg.sender,d,a,l.version,l.state,v.cap,v.fast,v.identity);
    }
    function reserve(bytes32 id) external {
        Order memory o=ISignedOrigin(msg.sender).order(id);
        Lane storage l=lanes[msg.sender][o.source][o.asset];
        Network storage n=networks[o.source];
        require(o.sourceChain!=destinationChain && o.sourceChain!=0 && o.sourceTx!=0);
        require(o.application!=0 && o.emitter!=address(0) && o.nonce!=0);
        require(o.sourceToken!=address(0) && o.sourceSender!=address(0));
        if(o.routeVersion==0){
            // Independent funded settlement is never an alternative ingress to a Circle lane.
            require(o.asset!=USD && o.finality==0 && o.circleNonce==0 && o.maxFee==0 && o.burnAmount==0);
            _source(o,true);
            uint32 known=domainOf[o.sourceChain];
            require(networks[known].chain!=o.sourceChain || (o.source==known && lanes[msg.sender][known][o.asset].version==0));
            return;
        }
        require(l.state==1 && l.version==o.routeVersion && o.sourceChain==n.chain);
        Revision storage v=l.revisions[l.version];
        require((l.gross+=o.gross)<=v.cap);
        require(o.finality==2000 || (o.finality==1000 && v.fast));
        if(o.asset==USD){
            require(o.emitter==n.messenger && o.sourceToken==n.token && o.payloadHash==0);
            require(o.burnAmount>=o.gross && o.maxFee<o.burnAmount && o.maxFee<=o.gross/10 && o.burnAmount-o.gross<=o.maxFee);
        }else{
            Pair storage p=assets[o.source][o.asset];
            _resolve(o.asset,p);
            require(o.emitter==SERVICE && o.sourceToken==p.token && o.payloadHash!=0);
            require(o.burnAmount==o.gross && o.maxFee==0);
        }
    }
    function release(bytes32 id) external {
        Order memory o=ISignedOrigin(msg.sender).order(id);
        if(o.routeVersion==0)_source(o,false);
        else lanes[msg.sender][o.source][o.asset].gross-=o.gross;
    }
    function _word(address a) private pure returns(bytes32){return bytes32(uint256(uint160(a)));}
    function validate(bytes32 id,bytes calldata m,address vault) external view returns(uint256,bytes32){
        Order memory o=ISignedOrigin(msg.sender).order(id);
        Lane storage l=lanes[msg.sender][o.source][o.asset];
        require(block.chainid==destinationChain && !l.isolated && l.revisions[o.routeVersion].identity!=0);
        require(uint32(bytes4(m[:4]))==1 && uint32(bytes4(m[4:8]))==o.source && uint32(bytes4(m[8:12]))==26);
        require(bytes32(m[44:76])==_word(o.emitter) && uint32(bytes4(m[140:144]))==o.finality);
        uint32 executed=uint32(bytes4(m[144:148]));
        require(executed==2000 || (o.finality==1000 && executed==1000));
        bytes32 caller=bytes32(m[108:140]);
        if(o.asset!=USD){
            _resolve(o.asset,assets[o.source][o.asset]);
            require(bytes32(m[76:108])==_word(SERVICE) && (caller==0 || caller==_word(vault)));
            require(m.length>148 && keccak256(m[148:])==o.payloadHash);
            return (o.gross,_callback(o));
        }
        require(m.length==408 && bytes32(m[76:108])==_word(TM) && caller==_word(vault));
        require(uint32(bytes4(m[148:152]))==1 && bytes32(m[152:184])==_word(o.sourceToken));
        require(bytes32(m[184:216])==_word(vault) && bytes32(m[376:408])==id);
        require(bytes32(m[248:280])==_word(o.sourceSender));
        uint256 charged=uint256(bytes32(m[312:344]));
        require(charged<=o.maxFee && uint256(bytes32(m[280:312]))==o.maxFee && uint256(bytes32(m[216:248]))==o.burnAmount);
        uint256 expiry=uint256(bytes32(m[344:376]));
        require(expiry==0 || expiry>block.number);
        return (o.burnAmount-charged,0);
    }
    function verifyQuorum(bytes32 d,bytes calldata sig) external view returns(address admin){
        require(sig.length==65*(ISignedOrigin(msg.sender).threshold()+1));
        admin=ECDSA.recover(d,sig[:65]);
        address previous=address(0);
        for(uint256 j=65;j<sig.length;j+=65){
            address current=ECDSA.recover(d,sig[j:j+65]);
            require(current>previous && current!=admin && ISignedOrigin(msg.sender).verifier(current));
            previous=current;
        }
    }
    function _callback(Order memory o) private view returns(bytes32){
        return keccak256(abi.encodeWithSignature("executeWithCrossChainToken(uint32,bytes,bytes32,address,uint256,uint32,bytes)",
            o.source,abi.encodePacked(o.sourceSender),assets[o.source][o.asset].tokenId,o.asset,o.gross,uint32(2000),abi.encode(o.id)));
    }
}`;
}

return {schema,orderType,registryInterface,registry};
})();
const m35=(()=>{
// governance.js
const {registry}=m34;
const {governanceLimits}=m24;
const {controlMethods}=m32;
// No arbitrary self-execution. Only named governance actions can mutate the policy.
function governance(c) {
  return `
${c.arc?registry(c):''}
interface ITokenDecimals {function decimals() external view returns(uint8);}
interface ITreasuryTarget {
    function independent(address account) external view returns(bool);
    function verifier(address account) external view returns(bool);
    function getVaultBalance(address a) external view returns(uint256);
    function accounted(address a) external view returns(uint256);
    function fundCapital(address a,uint256 n) external payable;
    function controlReceipt() external view returns(bytes32);
    function owner() external view returns(address);
    function pendingOwner() external view returns(address);
    function isOperator(address) external view returns(bool);
    function authorizedDepositors(address) external view returns(bool);
    function turboFeeBps() external view returns(uint256);
    function broadPause() external view returns(bool);
    function stops() external view returns(uint256);
}
contract ${c.name} is ReentrancyGuard {
    using SafeERC20 for IERC20;
    enum Action { Transfer, Call, AddSigner, RemoveSigner, ReplaceSigner, Threshold, Route, Guardian, Resume, Register, Configure, Activate, Recognize, Recover, FundingRoute, Fund, Ceilings, DepositSource }
    struct Proposal {
        Action action;
        address target;
        address replacement;
        uint256 value;
        bytes data;
        uint256 epoch;
        uint256 votes;
        uint256 ready;
        uint256 expires;
        address proposer;
        bool closed;
    }
    mapping(uint256 => Proposal) private proposals;
    mapping(uint256 => mapping(address => bool)) public approved;
    mapping(address => bool) public signer;
    mapping(address => mapping(bytes4 => bool)) public route;
    mapping(address=>mapping(bytes4=>bytes32)) public pinned;
    mapping(uint256=>bytes32) public proposedCode;
    mapping(uint256=>bytes32) public proposedReceipt;
    mapping(address=>bytes32) private scanned;
    mapping(address=>bytes32) public tokenCode;
    function treasuryAuthority() external pure returns(bytes32){return keccak256("${c.authority}");}
    mapping(address => bool) public accepted;
    mapping(address => mapping(uint256 => uint256)) public spent;
    mapping(address => uint256) public maximum;
    mapping(address => uint256) public daily;
    uint256 public epoch = 1;
    uint256 public threshold = ${c.threshold};
    uint256 public count;
    uint256 public sequence;
    address public guardian = ${c.guardian};
    bool public paused;
${c.unlimited?'    bool public constant UNLIMITED_STRUCTURAL_CAPACITY=true;\n':''}    bool public constant ROLLING=${c.rolling};
    uint256 public constant DELAY = ${c.delay};
    uint256 public constant TTL = ${c.ttl};
    event Proposed(uint256 indexed id, address indexed proposer, Action action, address target, address replacement, uint256 value, bytes data, uint256 epoch, uint256 expires);
    event Vote(uint256 indexed id, address indexed signer, bool approved, uint256 ready);
    event Cancelled(uint256 indexed id, address indexed by);
    event Executed(uint256 indexed id, address indexed by);
    event Policy(uint256 indexed epoch, uint256 threshold, uint256 count);
    event Membership(address indexed account, bool active);
    event Route(address indexed target, bytes4 selector, bool enabled);
    event Emergency(address indexed guardian, bool paused);
    event Payment(address indexed token, address indexed recipient, uint256 amount);
    event Received(address indexed from, uint256 amount);

    ${c.arc?'address constant ARC_USDC=0x3600000000000000000000000000000000000000;':''}
    ${c.arc?'TreasuryRouteRegistry public directory;':''}
    constructor() {
        ${c.arc?'directory=new TreasuryRouteRegistry();':''}
        require(block.chainid == ${c.chain});
${c.signers.map(a=>'        _member('+a+', true);').join('\n')}
        require(threshold >= 2 && threshold <= count);
        _asset(address(0), ${c.max}, ${c.daily},18${c.unlimited?'':','+c.hardMax+','+c.hardDaily});
${c.tokens.map(t=>'        _asset('+(c.unlimited?t.slice(0,4):t).join(', ')+');').join('\n')}
${c.routes.map(t=>'        _route('+(c.unlimited?t.slice(0,4):t).join(', ')+', true);').join('\n')}
        emit Policy(epoch, threshold, count);
    }
    receive() external payable { emit Received(msg.sender, msg.value); }
    modifier member() { require(signer[msg.sender]); _; }
    ${c.arc?`// Bounded by the 32 signer limit. Check both directions at binding,
    // migration, and every privileged change to either roster.
    address[] private members;
    address public pairedVault;
    function _separate(address who) private view {
        address b=pairedVault;
        if(b==address(0) || IVaultLink(b).owner()!=address(this))return;
        require(ITreasuryTarget(b).independent(who));
        require(!ITreasuryTarget(IVaultLink(b).evidence()).verifier(who));
    }
    function _checkRoster() private view {
        _separate(guardian);
        for(uint256 j=0;j<members.length;++j)_separate(members[j]);
    }
    function _track(address a,bool yes) private {
        if(yes){
            _separate(a);
            members.push(a);
        }else{
            for(uint256 i=0;i<members.length;++i)if(members[i]==a){
                members[i]=members[members.length-1];members.pop();return;
            }
            revert();
        }
    }`:''}
    function _member(address a,bool yes) private {
        require(a != address(0) && a != address(this) && signer[a] != yes && (!yes || a!=guardian));
        ${c.arc?'_track(a,yes);':''}
        signer[a] = yes;
        if (yes) count++; else count--;
        emit Membership(a,yes);
    }
    ${governanceLimits(c)}
    // Reject delegation opcodes on enrollment. PUSH operands are data, not instructions.
    // solc can place a referenced constant between INVALID and the IPFS
    // trailer. Never interpret the digest bytes as executable instructions.
    function _trailer(bytes memory code,uint256 start) private pure returns(bool){
        uint256 tail=code.length-start;
        if(tail!=53 && tail!=85)return false;
        bytes32 first;
        assembly ("memory-safe") { first := mload(add(add(code,32),start)) }
        if(tail==85){
            if(first!=keccak256("Turbo Bridge"))return false;
            start+=32;
        }
        bytes10 prefix;
        bytes7 suffix;
        assembly ("memory-safe") {
            prefix := mload(add(add(code,32),start))
            suffix := mload(add(add(code,74),start))
        }
        return prefix==hex"a2646970667358221220" && suffix==hex"64736f6c634300"
            && code[start+51]==0 && code[start+52]==0x33;
    }
    function _direct(address a) private view {
        bytes memory code=a.code;
        for(uint256 j=0;j<code.length;++j){
            uint8 op=uint8(code[j]);
            if(op==0xfe && _trailer(code,j+1))break;
            require(op!=0xf4 && op!=0xf2);
            if(op>=0x60 && op<=0x7f)j+=op-0x5f;
        }
    }
    function _length(bytes4 k) private pure returns(uint256) {
${Object.entries(controlMethods(c.unlimited)).map(([sig,n])=>'        if(k==bytes4(keccak256("'+sig+'")))return '+(4+32*n)+';').join('\n')}
        return 0;
    }
    function _route(address a,bytes4 selector,bool yes) private {
        require(a != address(this) && !accepted[a] && selector != bytes4(0));
        ${c.arc?'require(a != 0x3600000000000000000000000000000000000000);':''}
        if(yes){
            require(a.code.length>0 && _length(selector)!=0);
            if(scanned[a]!=a.codehash){_direct(a);scanned[a]=a.codehash;}
            ITreasuryTarget(a).controlReceipt();
            pinned[a][selector]=a.codehash;
        } else delete pinned[a][selector];
        require(selector != IERC20.transfer.selector && selector != IERC20.approve.selector && selector != IERC20.transferFrom.selector);
        route[a][selector]=yes;
        emit Route(a,selector,yes);
    }
    function proposal(uint256 id) external view returns(Proposal memory) { return proposals[id]; }
    function pending(uint256 id) public view returns(bool) {
        Proposal storage p=proposals[id];
        return !p.closed && p.epoch==epoch && block.timestamp < p.expires;
    }
    function propose(Action action,address target,address replacement,uint256 value,bytes calldata data) external member nonReentrant returns(uint256 id) {
        if(action==Action.Call){
            require(value==0 && replacement==address(0) && data.length>=4);
            bytes4 k=bytes4(data[:4]);
            require(route[target][k] && pinned[target][k]==target.codehash && data.length==_length(k));
        }
        if(action==Action.Route)require(data.length==4 && value<=1 && (value==0 || target.code.length>0));
        id=++sequence;
        if(action==Action.Call)proposedReceipt[id]=ITreasuryTarget(target).controlReceipt();
        if(action==Action.Fund)proposedCode[id]=replacement.codehash;
        if(action==Action.Route || action==Action.Call || action==Action.Register || action==Action.FundingRoute || action==Action.Recover)proposedCode[id]=target.codehash;
        uint256 expiry=block.timestamp+TTL;
        proposals[id]=Proposal(action,target,replacement,value,data,epoch,0,0,expiry,msg.sender,false);
        emit Proposed(id,msg.sender,action,target,replacement,value,data,epoch,expiry);
    }
    function approve(uint256 id) external member nonReentrant {
        require(pending(id) && !approved[id][msg.sender]);
        Proposal storage p=proposals[id];
        approved[id][msg.sender]=true;
        if (++p.votes == threshold) p.ready=block.timestamp+DELAY;
        emit Vote(id,msg.sender,true,p.ready);
    }
    function revoke(uint256 id) external member nonReentrant {
        require(pending(id) && approved[id][msg.sender]);
        Proposal storage p=proposals[id];
        approved[id][msg.sender]=false;
        if (--p.votes < threshold) p.ready=0;
        emit Vote(id,msg.sender,false,p.ready);
    }
    function cancel(uint256 id) external nonReentrant {
        require(pending(id) && ((msg.sender==guardian && proposals[id].action==Action.Transfer) || msg.sender==proposals[id].proposer));
        proposals[id].closed=true;
        emit Cancelled(id,msg.sender);
    }
    function pause() external nonReentrant {
        require(msg.sender==guardian && !paused);
        paused=true;
        ++epoch;
        emit Emergency(guardian,true);
    }
    function _send(address a,address to,uint256 n) private {
        _charge(a,n);
        _transfer(a,to,n);
        emit Payment(a,to,n);
    }
    function _transfer(address a,address to,uint256 n) private {
        require(to!=address(0) && to!=address(this));
        if (a==address(0)) {
            (bool ok,)=to.call{value:n}("");
            require(ok);
        } else {

            IERC20 token=IERC20(a);
            uint256 beforeFrom=token.balanceOf(address(this));
            uint256 beforeTo=token.balanceOf(to);
            token.safeTransfer(to,n);
            require(token.balanceOf(to)==beforeTo+n && token.balanceOf(address(this))+n==beforeFrom);
        }
    }
    function _checkedCall(Proposal memory p) private {
        address a=p.target;
        ITreasuryTarget target=ITreasuryTarget(a);
        bytes4 k=bytes4(p.data);
        require(route[a][k] && a.codehash==pinned[a][k] && a.code.length!=0 && p.data.length==_length(k));
        bytes32 expected=keccak256(abi.encode(target.controlReceipt(),address(this),keccak256(p.data)));
        (bool ok,bytes memory result)=a.call(p.data);
        require(ok && result.length==0 && target.controlReceipt()==expected && a.codehash==pinned[a][k]);
        uint256 value;
        if(p.data.length>=36){
            bytes memory data=p.data;
            assembly ("memory-safe") { value := mload(add(data,36)) }
        }
        address user=address(uint160(value));
        ${c.arc?`if(k==bytes4(keccak256("bindVault(address)"))){
            require(a==address(directory) && pairedVault==address(0));
            pairedVault=user;
            _checkRoster();
        }else if(k==bytes4(keccak256("acceptOwnership()")) && pairedVault==address(0)){
            pairedVault=a;
            _checkRoster();
        }else if(k==bytes4(keccak256("acceptOwnership()"))){require(a==pairedVault);_checkRoster();}
        if(pairedVault!=address(0) && (k==bytes4(keccak256("setRole(uint8,address,bool)")) ||
            k==bytes4(keccak256("addOperator(address)")) || k==bytes4(keccak256("addAuthorizedDepositor(address)")) ||
            k==bytes4(keccak256("rotate(address,address,uint256)"))))_checkRoster();`:''}
        if(k==bytes4(keccak256("pause()")))require(target.stops()&63==63);
        if(k==bytes4(keccak256("unpause()")))require(!ITreasuryTarget(a).broadPause());
        if(k==bytes4(keccak256("transferOwnership(address)")))require(target.pendingOwner()==user);
        if(k==bytes4(keccak256("acceptOwnership()")))require(target.owner()==address(this));
        if(k==bytes4(keccak256("setTurboFeeBps(uint256)")))require(target.turboFeeBps()==value);
        if(k==bytes4(keccak256("addOperator(address)")))require(target.isOperator(user));
        if(k==bytes4(keccak256("removeOperator(address)")))require(!target.isOperator(user));
        if(k==bytes4(keccak256("addAuthorizedDepositor(address)")))require(target.authorizedDepositors(user));
        if(k==bytes4(keccak256("removeAuthorizedDepositor(address)")))require(!target.authorizedDepositors(user));
    }
    function execute(uint256 id) external nonReentrant {
        Proposal memory p=proposals[id];
        require(pending(id) && p.votes>=threshold && block.timestamp>=p.ready);
        proposals[id].closed=true;
        Action k=p.action;
        address a=p.target;
        if (k==Action.Transfer) {
            require(!paused);
            _send(a,p.replacement,p.value);
        } else if (k==Action.Call) {
            // Revocation alone may cross a changed control receipt. A compromised
            // guardian must not be able to veto removal by repeatedly pausing.
            bool revokeRole;
            if(bytes4(p.data)==bytes4(keccak256("setRole(uint8,address,bool)")) && p.data.length==100){
                bytes memory payload=p.data;
                assembly ("memory-safe") { revokeRole := iszero(mload(add(payload,100))) }
            }
            if(paused && !revokeRole){
                bytes4 selector=bytes4(p.data);
                require(selector==bytes4(keccak256("pause()")) ||
                    selector==bytes4(keccak256("removeOperator(address)")) ||
                    selector==bytes4(keccak256("removeAuthorizedDepositor(address)")) ||
                    selector==bytes4(keccak256("unlockLiquidity(address,uint256,bytes32)")) ||
                    selector==bytes4(keccak256("schedule(bytes32)")) ||
                    selector==bytes4(keccak256("approveRecovery(bytes32,address,uint256,bytes32)")) ||
                    selector==bytes4(keccak256("correctBinding(bytes32,bytes32,bytes32)")));
            }
            require(a.codehash==proposedCode[id]);
            require(revokeRole || ITreasuryTarget(a).controlReceipt()==proposedReceipt[id]);
            _checkedCall(p);
            emit Policy(++epoch,threshold,count);
        } else if(k==Action.Fund){
            require(!paused && proposedCode[id]==p.replacement.codehash);
            _fund(p);
        } else if(k==Action.Recover){
            require(!paused && proposedCode[id]==a.codehash);
            _recover(p);
        } else {
            if(k>=Action.Register){
                if(k==Action.Register || (k==Action.FundingRoute && p.value==1))require(proposedCode[id]==a.codehash);
                _policy(p);
            }
            if (k==Action.AddSigner) _member(a,true);
            if (k==Action.RemoveSigner) _member(a,false);
            if (k==Action.ReplaceSigner) { _member(a,false); _member(p.replacement,true); }
            if (k==Action.Threshold) threshold=p.value;
            if (k==Action.Route) {
                require(p.value==0 || a.codehash==proposedCode[id]);
                _route(a,bytes4(p.data),p.value==1);
            }
            if (k==Action.Guardian) { require(a!=address(0) && a!=address(this) && !signer[a]); ${c.arc?'_separate(a);':''} guardian=a; emit Emergency(a,paused); }
            if (k==Action.Resume) { require(paused); paused=false; emit Emergency(guardian,false); }
            require(threshold>=2 && threshold<=count && count<=32);
            emit Policy(++epoch,threshold,count);
        }
        emit Executed(id,msg.sender);
    }
}`;
}

return {governance};
})();
const m36=(()=>{
// control.js
// All time-locked changes are bound to their complete ABI calldata and the current policy epoch.
function controls(c){
 return `
    enum Domain { Intents, Reservations, Fulfillments, Deposits, Withdrawals, Rebalancing, Settlement, Reimbursement, Recovery }
    uint256 public stops=63;
    uint256 private incident;
    bool public broadPause=true;
    uint256 private generation;
    event Incident(uint8 indexed domain,bool blocked,bytes32 reason,address indexed actor);
    uint256 public policyVersion=1;
    uint256 public permissionEpoch=1;
    uint256 public feeVersion=1;
    uint256 public feeLimit=${c.cap};
    uint256 public lifetime=MAX_LIFETIME;
    uint256 public constant POLICY_DELAY=${c.policyDelay};
    mapping(bytes32=>uint256) public eta;
    mapping(address=>uint256) public outstanding;
    function depositLimit(address a) external view returns(uint256){return policies[a].deposit?policies[a].limits[7]:0;}
    mapping(address=>bool) public closed;
    bytes32 public controlReceipt;
    event Breaker(uint256 previous,uint256 current,address indexed caller);
    event Scheduled(bytes32 indexed key,uint256 ready);
    event Risk(address indexed asset,uint256 indexed version,uint256[10] beforePolicy,uint256[10] afterPolicy);
    event Closed(address indexed asset);
    event GlobalPolicy(uint256 version,uint256 oldFee,uint256 newFee,uint256 oldLife,uint256 newLife);
    function _active(uint256 mask) private view {require(stops & mask==0);}
    modifier open(uint256 mask){_active(mask);_;}
    function _stable() private view {require(!_reentrancyGuardEntered());}
    modifier stable(){_stable();_;}
    function _receipt() private {controlReceipt=keccak256(abi.encode(controlReceipt,msg.sender,keccak256(msg.data)));}
    function paused() external view returns(bool){return stops!=0;}
    function _stop(uint256 next) private {
        emit Breaker(stops,next,msg.sender);
        if((next & ~stops)!=0)++permissionEpoch;
        stops=next;
        emit Halt(msg.sender,next!=0);
        _receipt();
    }
    function pause() external stable {
        require(roles[Role.Guardian][msg.sender]||msg.sender==owner);
        broadPause=true;
        emit Incident(9,true,keccak256("exposure freeze"),msg.sender);
        _stop(stops|63);
    }
    function unpause() external {
        _checkOwner();
        broadPause=false;
        emit Incident(9,false,keccak256("resume exposure"),msg.sender);
        _stop(incident);
    }
    function setStop(uint8 domain,bool stop) external {respond(domain,stop,keccak256("manual control"));}
    function respond(uint8 domain,bool stop,bytes32 reason) public stable {
        require(reason!=0 && domain<9 && (msg.sender==owner || (stop && roles[Role.Guardian][msg.sender])));
        uint256 bit=1<<domain;
        incident=stop?incident|bit:incident & ~bit;
        emit Incident(domain,stop,reason,msg.sender);
        _stop(stop?stops|bit:stops & ~bit);
    }
    function consumeChange(address principal,bytes32 hash,bool rotation) external stable {
        require(msg.sender==address(evidence) && principal==owner);
        if(hash==0)++policyVersion;else _wait(hash);
        ++permissionEpoch;
        if(rotation)++generation;
    }

    function independent(address a) external view returns(bool){
        return a!=owner && a!=pendingOwner && occupied[a]==0 && a!=address(this);
    }
    function schedule(bytes32 callHash) external governance {
        bytes32 key=keccak256(abi.encode(callHash,policyVersion,owner));
        eta[key]=block.timestamp+POLICY_DELAY;
        emit Scheduled(key,eta[key]);
    }
    function _delay() private {_wait(keccak256(msg.data));}
    function _wait(bytes32 hash) private {
        bytes32 key=keccak256(abi.encode(hash,policyVersion,owner));
        require(eta[key]>0 && block.timestamp>=eta[key] && block.timestamp<eta[key]+7 days);
        delete eta[key];
        ++policyVersion;
    }
    function updateGlobal(uint256 cap,uint256 life) external governance {
        _delay();
        require(cap<=MAX_FEE && life>0 && life<=30 days);
        emit GlobalPolicy(policyVersion,feeLimit,cap,lifetime,life);
        feeLimit=cap;lifetime=life;
        ++feeVersion;
    }
    event AssetControl(address indexed token,${c.unlimited?'':'uint256 ceiling,'}bool fulfillment);
    function addAsset(address a,uint8 decimals,${c.unlimited?'':'uint128 ceiling,'}bytes32 fingerprint) external governance {
        _delay();
        Policy storage p=policies[a];
        require(a.code.length>0 && a!=address(this) && ${c.unlimited?'!p.enrolled':'p.single==0 && ceiling>0'} && a.codehash==fingerprint && decimals<=36);
        require(IMetadata(a).decimals()==decimals);
        tokenHash[a]=fingerprint;
        _balance(a,address(this));
        p.decimals=decimals;
        p.deposit=true;
        p.withdraw=true;
        ${c.unlimited?'p.enrolled=true;':'p.single=ceiling;'}
        // Zero operating limits until the governance risk policy is executed.
        emit AssetControl(a,${c.unlimited?'':'ceiling,'}false);
    }
    function setFulfillment(address a,bool enabled) external governance {
        _delay();
        Policy storage p=policies[a];
        require(!closed[a] && ${c.unlimited?'p.enrolled':'p.single!=0'} && (!enabled || p.limits[5]>0));
        p.fulfill=enabled;
        ++permissionEpoch;
        emit AssetControl(a,${c.unlimited?'':'p.single,'}enabled);
    }
    function applyRisk(address a,uint256[10] calldata x) external {
        require(msg.sender==address(evidence));
        Policy storage p=policies[a];
        Book storage b=_books[a];
        require(!closed[a] && ${c.unlimited?'p.enrolled':'x[7]<=p.single && x[8]<=p.single && x[5]<=p.single'});
        require(b.locked+b.pending<=x[3] && b.pending<=x[4]);
        if(outstanding[a]!=0){
            require(x[0]==p.limits[0] && x[4]>=p.limits[4] && x[5]>=p.limits[5] && x[6]>=p.limits[6] && x[9]>=p.limits[9]);
        }
        emit Risk(a,policyVersion,p.limits,x);
        p.limits=x;
    }
    function reduceExposure(address a,uint256 cap) external only(Role.Guardian) stable {
        Policy storage p=policies[a];
        require(cap<p.limits[3] && cap>=_books[a].locked+_books[a].pending);
        uint256[10] memory old=p.limits;
        _receipt();
        p.limits[3]=cap;
        emit Risk(a,++policyVersion,old,p.limits);
    }
    function closeAsset(address a) external governance {
        _delay();
        require(!closed[a] && ${c.unlimited?'policies[a].enrolled':'policies[a].single>0'} && outstanding[a]==0 && _books[a].locked==0 && _books[a].pending==0);
        require(policies[a].limits[7]>0 && policies[a].limits[8]>0);
        closed[a]=true;
        policies[a].limits[0]=0;
        policies[a].deposit=false;
        policies[a].fulfill=false;
        policies[a].withdraw=true;
        emit Closed(a);
    }
`;
}

return {controls};
})();
const m37=(()=>{
// fees.js
function ledger(c){
 return `
    bytes32 private constant TURBO=keccak256("Turbo Bridge");
    mapping(address=>mapping(bytes32=>uint256)) public earnedByModule;
    struct Receipt {
        address asset;
        bytes32 module;
        bytes32 application;
        bytes32 operation;
        address payer;
        uint256 version;
        uint256 due;
        uint256 received;
        uint256 refunded;
        uint256 withdrawn;
    }
    mapping(bytes32=>Receipt) private receipts;
    // One economic operation per application, across all assets and modules.
    mapping(bytes32=>bool) private committed;
    function _claim(bytes32 application,bytes32 operation) private returns(bytes32 key){
        key=keccak256(abi.encode(application,operation));
        require(!committed[key]);
        committed[key]=true;
    }
    mapping(address=>uint256) public withdrawnRevenue;
    mapping(address=>uint256) public refundedRevenue;
    event Billed(bytes32 indexed key,bytes32 indexed app,bytes32 indexed operation,address asset,bytes32 module,address payer,uint256 due,uint256 version);
    event Disbursed(bytes32 indexed key,uint256 amount,bool refund);
    function receipt(bytes32 key) external view returns(Receipt memory){_sync(address(0));
        Receipt memory r=receipts[key];
        // Ten static words. No dynamic offsets.
        assembly ("memory-safe") {return(r,320)}
    }
    function _bill(bytes32 key,Receipt memory r) private {
        require(r.payer!=address(0) && r.operation!=0 && receipts[key].payer==address(0));
        receipts[key]=r;
        emit Billed(key,r.application,r.operation,r.asset,r.module,r.payer,r.due,r.version);
    }
    function bill(address a,bytes32 module,bytes32 application,bytes32 operation,address payer,uint256 gross)
      external returns(bytes32 key) {
        IReview v=IReview(vault);
        _sync(a);
        require(_role(0,msg.sender) && _stops()&8==0);
        require(module!=TURBO && application!=0${c.unlimited?'':' && gross<=type(uint128).max'});
        key=_claim(application,operation);
        uint256 rate=v.feeBps(a,module);
        uint256 due=${c.unlimited?'gross/10000*rate+(gross%10000)*rate/10000':'gross*rate/10000'};
        require(rate<=v.feeLimit() && due>0 && due<=v.depositLimit(a));
        _bill(key,Receipt(a,module,application,operation,payer,v.feeVersion(),due,0,0,0));
    }
    function charge(bytes32 id) external onlyVault {
        Order storage o=orders[id];
        ${c.cctp?`if(o.routeVersion!=0){
            (,uint8 state)=registry.status(o.source,o.asset);
            require(state!=3 && address(registry).codehash==registryCode);
        }`:''}
        _bill(keccak256(abi.encode(TURBO,id,vault)),Receipt(o.asset,TURBO,o.application,id,o.sourceSender,orderFeeVersion[id],o.fee,0,0,0));
    }
    function collect(address a,bytes32 m,bytes32 key,uint256 n,address payer) external onlyVault {
        Receipt storage r=receipts[key];
        require(m!=TURBO && r.module==m && r.asset==a && r.payer==payer);
        require((r.received+=n)<=r.due);
        earnedByModule[a][m]+=n;
    }
    function debit(bytes32 key,uint256 n,bool refund) external onlyVault returns(address a,address payer){
        Receipt storage r=receipts[key];
        a=r.asset;
        require(r.refunded+r.withdrawn+n<=r.received);
        if(refund){
            require(r.module!=TURBO);
            r.refunded+=n;refundedRevenue[a]+=n;
            payer=r.payer;
        }else{
            r.withdrawn+=n;withdrawnRevenue[a]+=n;
        }
        emit Disbursed(key,n,refund);
    }`;
}
function fees(native){
 return `
    function collectFee(address a,bytes32 module,bytes32 key,uint256 amount) external ${native?'payable ':''}open(8) nonReentrant {
        require(policies[a].deposit && amount<=policies[a].limits[7]);
        evidence.collect(a,module,key,amount,msg.sender);
        _pull(a,amount);
        _earn(a,module,key,amount);
    }
    function disburse(bytes32 key,uint256 n,bool refund) external governance open(16) nonReentrant {
        (address a,address payer)=evidence.debit(key,n,refund);
        _withdrawal(a,n);
        if(!refund)emit RevenuePaid(a,n);
        _books[a].revenue-=n;
        _push(a,refund?payer:owner,n);
    }`;
}

return {ledger,fees};
})();
const m38=(()=>{
// quorum.js
// A non-custodial verifier. There is no path from this component to an asset transfer.
function quorum(c){
 return `
    mapping(address=>bool) public verifier;
    mapping(uint256=>address) public emitter;
    uint256 public threshold=${c.quorum};
    uint256 public count=${c.verifiers.length};
    mapping(bytes32=>uint256) public limit;${c.unlimited?'\n    mapping(bytes32=>bool) public hasLimit;':''}
    mapping(bytes32=>uint256) public exposure;
    mapping(bytes32=>uint256) private orderFeeVersion;
    mapping(bytes32=>bytes32) public reservedNonce;
    mapping(bytes32=>bytes32) public approval;
    bytes32 public controlReceipt;
    event Verifiers(address indexed oldKey,address indexed newKey,uint256 quorum);
    event ScopeLimit(bytes32 indexed scope,uint256 previous,uint256 current);
    event RecoveryApproved(bytes32 indexed id,address indexed from,uint256 amount,bytes32 provenance);
    function _policy() private {
        IReview(vault).consumeChange(msg.sender,keccak256(msg.data),msg.sig==this.rotate.selector);
    }
    function _record() private {
        controlReceipt=keccak256(abi.encode(controlReceipt,msg.sender,keccak256(msg.data)));
    }
    modifier policy(){_policy();_;_record();}
    function updateRisk(address a,uint256[10] calldata x) external policy {
        require(x[2]<=x[0] && x[0]<=x[1]);
${c.unlimited?'':'        for(uint256 j=0;j<10;j++)require(x[j]<=type(uint128).max);'}
        require(x[3]>=x[4] && x[4]>=x[5] && x[6]>=x[5]);
        require(x[7]>0 && x[8]>0 && x[9]>=x[8] && x[9]>=x[5]);
        IReview(vault).applyRisk(a,x);
    }
    function rotate(address previous,address next,uint256 quorum) external policy {
        if(previous!=address(0)){require(verifier[previous]);verifier[previous]=false;--count;}
        if(next!=address(0)){
            require(!verifier[next] && next!=previous && IReview(vault).independent(next));
            verifier[next]=true;++count;
        }

        require(quorum>=2 && quorum<=count && count<=8);
        threshold=quorum;
        emit Verifiers(previous,next,quorum);
    }
    function setScope(address asset,uint8 kind,bytes32 key,uint256 cap) external policy {
${c.unlimited?`        require(kind<3 && key!=0);
        bytes32 scope=keccak256(abi.encode(asset,kind,key));
        emit ScopeLimit(scope,limit[scope],cap);
        hasLimit[scope]=true;
        limit[scope]=cap;
`:`        require(kind<3 && cap<=type(uint128).max);
        bytes32 scope=keccak256(abi.encode(asset,kind,key));
        emit ScopeLimit(scope,limit[scope]==0?type(uint256).max:limit[scope]-1,cap);
        limit[scope]=cap+1;
`}    }
    function approveRecovery(bytes32 id,address from,uint256 amount,bytes32 provenance) external policy {
        require(from!=address(0) && amount!=0 && provenance!=0 && orders[id].id!=0);
        approval[id]=keccak256(abi.encode(from,amount,provenance));
        emit RecoveryApproved(id,from,amount,provenance);
    }
    function recover(bytes32 id,address from,uint256 n,bytes32 provenance) external onlyVault {
        require(approval[id]==keccak256(abi.encode(from,n,provenance)));
        delete approval[id];
    }
    function _reserve(Order memory o,uint256 cap,bool add) private {
        bytes32[3] memory keys=[o.application,bytes32(o.sourceChain),bytes32(uint256(uint160(o.operator)))];
        for(uint8 i=0;i<3;i++){
            bytes32 scope=keccak256(abi.encode(o.asset,i,keys[i]));
            if(add){
                uint256 ceiling=limit[scope];
                require((exposure[scope]+=o.gross)<=(${c.unlimited?'hasLimit[scope]?ceiling:cap':'ceiling==0?cap:ceiling-1'}));
            }else exposure[scope]-=o.gross;
        }
    }
    function release(bytes32 id,bool paid) external onlyVault {
        Order memory o=orders[id];
        _reserve(o,0,false);
        ${c.cctp?'registry.release(id);':'_source(o,false);'}
        if(paid){
            receipts[keccak256(abi.encode(TURBO,id,vault))].received=o.fee;
            earnedByModule[o.asset][TURBO]+=o.fee;
        }
    }
${c.cctp?'':`    function _verifyQuorum(bytes32 d,bytes calldata sig) private view returns(address admin){
        require(sig.length==65*(threshold+1));
        admin=ECDSA.recover(d,sig[:65]);
        address previous;
        for(uint256 j=65;j<sig.length;j+=65){
            address current=ECDSA.recover(d,sig[j:j+65]);
            require(current>previous && current!=admin && verifier[current]);
            previous=current;
        }
    }`}`;
}

return {quorum};
})();
const m39=(()=>{
// evidence.js
const {sources}=m33;
const {ledger}=m37;
const {quorum}=m38;
// The evidence contract has no spending authority. Only the deploying vault can consume orders.
const {schema,orderType,registryInterface}=m34;

function evidence(c){
 return `
${orderType}
${c.cctp?registryInterface(c):''}
interface IReview {
    function applyRisk(address a,uint256[10] calldata x) external;
    function owner() external view returns(address);
    function intentState(bytes32 id) external view returns(uint8);

    function register(bytes32,address,address,address,uint256,uint256,uint256) external returns(uint256,uint256);
    function roles(uint8,address) external view returns(bool);
    function permissionEpoch() external view returns(uint256);
    function feeBps(address,bytes32) external view returns(uint256);
    function feeLimit() external view returns(uint256);
    function feeVersion() external view returns(uint256);
    function depositLimit(address) external view returns(uint256);
    function stops() external view returns(uint256);
    function accounted(address a) external view returns(uint256);

    function consumeChange(address principal,bytes32 hash,bool rotation) external;
    function independent(address a) external view returns(bool);
}
contract TreasuryEvidence {
    ${c.cctp?'':sources(false,c.arc)}
    ${quorum(c)}
    ${ledger(c)}
    address public immutable vault;
    bytes32 public immutable separator;
    bytes32 public constant TYPEHASH=keccak256("${schema}");
    mapping(bytes32=>bool) public consumed;
    mapping(bytes32=>bool) public nonces;
    mapping(bytes32=>Order) private orders;
    ${c.cctp?'IRouteBook public registry; bytes32 private registryCode;':''}
    mapping(bytes32=>bytes32) public expected;
    mapping(bytes32=>bytes32) public assigned;
    event Bound(bytes32 indexed id,bytes32 indexed operation,bytes32 indexed digest,address signer);
    event Replaced(bytes32 indexed id,bytes32 indexed previous,bytes32 indexed next);
    event MessageBound(bytes32 indexed id,bytes32 indexed nonce);
    event RouteStatus(uint32 indexed domain,bool enabled);
    function _role(uint8 role,address account) private view returns(bool){
        return IReview(vault).roles(role,account);
    }
    function _sync(address a) private view {IReview(vault).accounted(a);}
    function _stops() private view returns(uint256){return IReview(vault).stops();}
    modifier onlyVault(){require(msg.sender==vault);_;}
    constructor(${c.cctp?'address initialOwner':''}){
        vault=msg.sender;
${c.verifiers.map(v=>'        verifier['+v+']=true;').join('\n')}
${c.emitters.map(([id,v])=>'        emitter['+id+']='+v+';').join('\n')}
        separator=keccak256(abi.encode(
            keccak256("EIP712Domain(string name,string version,uint256 chainId,address verifyingContract)"),
            keccak256("ContractForge Treasury"),keccak256("4"),block.chainid,msg.sender));
${c.cctp?`        address directory=IRouteAuthority(initialOwner).directory();
        registry=IRouteBook(directory);
        require(registry.governor()==initialOwner);
        require(registry.destinationChain()==block.chainid);
        registryCode=directory.codehash;
        registry.seed(${c.mask},${c.fastMask},${c.routeCap});`:''}
    }
    ${c.cctp?`
    function circleOrder(bytes32 id) external view returns(bool){return orders[id].routeVersion!=0;}
    function checkSuccessor(address next) external view onlyVault {
        require(address(registry).codehash==registryCode);
        registry.checkSuccessor(vault,next);
    }
    function routes(uint32 d) external view returns(uint256,address,address,bool){return registry.legacy(d);}
    function setRoute(uint32 d,bool enabled) external {
        (uint32 version,)=registry.status(d,0x3600000000000000000000000000000000000000);
        configureRoute(d,0x3600000000000000000000000000000000000000,version,0,enabled?1:2,false);
        emit RouteStatus(d,enabled);
    }
    function configureRoute(uint32 d,address asset,uint32 version,${c.amountType} cap,uint8 action,bool fast) public {
        IReview v=IReview(vault);
        require(address(registry).codehash==registryCode);
        _sync(asset);
        if(msg.sender==v.owner()){
            v.consumeChange(msg.sender,(action==2||action==3)?bytes32(0):keccak256(msg.data),false);
        }else{
            require((action==2||action==3) && _role(1,msg.sender));
            // Invalidate delayed reactivation queued before the incident.
            v.consumeChange(v.owner(),bytes32(0),false);
        }
        controlReceipt=keccak256(abi.encode(controlReceipt,msg.sender,keccak256(msg.data)));
        registry.change(d,asset,version,cap,action,fast);
    }
`:''}
    function order(bytes32 id) external view returns(Order memory){
        // 24 static fields. Copy with Solidity packing rules before returning ABI words.
        Order memory o=orders[id];
        assembly ("memory-safe") {return(o,768)}
    }
    function digest(Order calldata o) public view returns(bytes32){
        return keccak256(abi.encodePacked(hex"1901",separator,keccak256(abi.encode(TYPEHASH,o))));
    }
    function authorize(Order calldata o,bytes calldata signature) external {
        IReview v=IReview(vault);
        require(o.id!=0 && o.beneficiary!=address(0) && o.beneficiary!=vault && o.deadline>block.timestamp);
        require(o.epoch==v.permissionEpoch() && _role(3,o.operator));
        require(block.chainid==${c.chain});
        ${c.cctp?'':`require(o.sourceChain!=0 && o.sourceChain!=block.chainid && o.sourceTx!=0);
        require(o.application!=0 && o.emitter!=address(0));
        require(o.sourceSender!=address(0) && o.sourceToken!=address(0) && o.nonce!=0);`}
        require(o.net+o.fee==o.gross && o.net>0 && orders[o.id].id==0);
        bytes32 op=keccak256(abi.encode(o.sourceChain,o.sourceTx,o.logIndex));
        require(!consumed[op] && !nonces[o.nonce]);
        bytes32 d=digest(o);
        address signer=${c.cctp?'registry.verifyQuorum':'_verifyQuorum'}(d,signature);
        require(_role(0,signer));
        consumed[op]=true;
        nonces[o.nonce]=true;
        orders[o.id]=o;
        ${c.cctp?`require(address(registry).codehash==registryCode);
        if(o.routeVersion!=0){
            require(o.circleNonce!=0 && reservedNonce[o.circleNonce]==0);
            reservedNonce[o.circleNonce]=o.id;
        }
        registry.reserve(o.id);`:`
        require(o.routeVersion==0 && o.finality==0 && o.circleNonce==0 && o.maxFee==0 && o.burnAmount==0);
        _source(o,true);`}
        _claim(o.application,o.id);
        _register(o);
        emit Bound(o.id,op,d,signer);
    }
    function _register(Order calldata o) private {
        (uint256 cap,uint256 version)=IReview(vault).register(o.id,o.asset,o.beneficiary,o.operator,o.gross,o.fee,o.deadline);
        orderFeeVersion[o.id]=version;
        _reserve(o,cap,true);
    }
    ${c.cctp?`
    mapping(bytes32=>bool) public usedNonce;
    function bindMessage(bytes32 id,bytes32 nonce) external {
        IReview v=IReview(vault);
        require(_role(0,msg.sender) && (_stops()&256)==0 && v.intentState(id)>=2);
        require(reservedNonce[nonce]==id && nonce!=0 && assigned[nonce]==0 && expected[id]==0 && orders[id].burnAmount!=0);
        assigned[nonce]=id;
        expected[id]=nonce;
        emit MessageBound(id,nonce);
    }
    // Keep the prior nonce assigned forever, even after correction.
    function correctBinding(bytes32 id,bytes32 oldNonce,bytes32 next) external policy {
        require(_stops()&256==0 && !usedNonce[oldNonce] && IReview(vault).intentState(id)!=4);
        require(oldNonce!=0 && expected[id]==oldNonce && next!=0 && assigned[next]==0 && reservedNonce[next]==0);
        reservedNonce[next]=id;
        expected[id]=next;
        assigned[next]=id;
        emit Replaced(id,oldNonce,next);
    }
    function verify(bytes32 id,bytes calldata m) external onlyVault returns(uint256 received,bytes32 nonce,bytes32 hook) {
        nonce=bytes32(m[12:44]);
        require(nonce!=0 && nonce==expected[id] && assigned[nonce]==id && address(registry).codehash==registryCode);
        require(!usedNonce[nonce] && ITransmitter(${c.transmitter}).usedNonces(nonce)==0);
        usedNonce[nonce]=true;
        (received,hook)=registry.validate(id,m,vault);
    }`:''}
}
`;
}

return {evidence};
})();
const m40=(()=>{
// settlement.js
const {service}=m1;
function settlement(c) {
  return `
    enum Resolution { None, Due, Partial, Funded, Finalized }
    struct Reconciliation {uint256 paidAt; uint256 received; uint256 excess; Resolution status;}
    mapping(bytes32=>Reconciliation) private _progress;
    mapping(address=>uint256) public escrowed;
    mapping(address=>uint256) public surplus;
    event Credit(bytes32 indexed id,bytes32 indexed proof,uint256 amount,uint256 received,uint256 excess);
    function progress(bytes32 id) external view stable returns(Reconciliation memory){
        Reconciliation storage r=_progress[id];
        assembly ("memory-safe") {
            let out:=mload(0x40)
            for {let j:=0} lt(j,4) {j:=add(j,1)} {mstore(add(out,mul(j,32)),sload(add(r.slot,j)))}
            return(out,128)
        }
    }
    function _credit(bytes32 id,bytes32 proof,uint256 n) private {
        Intent storage i=intents[id];
        Reconciliation storage r=_progress[id];
        require(n>0 && proof!=0 && !usedProof[proof]);
        usedProof[proof]=true;
        if(i.proof==0)i.proof=proof;
        uint256 due=i.gross-r.received;
        uint256 credited=n>due?due:n;
        r.received+=credited;
        r.excess+=n-credited;
        surplus[i.asset]+=n-credited;
        escrowed[i.asset]+=credited;
        if(credited>0)r.status=r.received==i.gross?Resolution.Funded:Resolution.Partial;
        emit Credit(id,proof,n,r.received,r.excess);
        if(r.status==Resolution.Funded && (stops&64)==0)_settle(id);
    }
    function finalize(bytes32 id) external open(64) nonReentrant {_settle(id);}
    function _settle(bytes32 id) private {
        Intent storage i=intents[id];
        Reconciliation storage r=_progress[id];
        require(_state[id]==State.Fulfilled && r.status==Resolution.Funded && r.received==i.gross);
        require(_balance(i.asset,address(this))>=_capital[i.asset]);
        r.status=Resolution.Finalized;
        _state[id]=State.Settled;
        escrowed[i.asset]-=i.gross;
        _release(id,i.asset,true);
        Book storage b=_books[i.asset];
        b.pending-=i.gross;
        b.retained-=i.fee;
        b.reimbursed+=i.gross;

        _earn(i.asset,TURBO,id,i.fee);
        emit Reimbursed(id,i.asset,i.proof,i.gross);
        emit IntentSettled(id);
    }
    event Restored(bytes32 indexed id,address indexed asset,address indexed from,uint256 amount,bytes32 provenance);
    function restore(bytes32 id,uint256 n,bytes32 provenance) external ${c.assets.some(a=>a.native)?'payable ':''}open(384) nonReentrant {
        evidence.recover(id,msg.sender,n,provenance);
        address a=intents[id].asset;
        _fund(a,n,id);
        emit Restored(id,a,msg.sender,n,provenance);
    }
    function settleLiquidity(address asset,uint256 amount,bytes32 intentId) external only(Role.Settlement) open(128) nonReentrant {
        require(asset!=address(0));
        ${c.cctp?'if(evidence.circleOrder(intentId))require(_progress[intentId].status==Resolution.Partial);':''}
        _fund(asset,amount,intentId);
    }
${c.assets.some(a=>a.native)?`    function settleNative(bytes32 id) external payable only(Role.Settlement) open(128) nonReentrant {
        _fund(address(0),msg.value,id);
    }`:''}
    function _fund(address a,uint256 n,bytes32 id) private {
        Intent storage i=intents[id];
        require(_state[id]==State.Fulfilled && i.asset==a);
        uint256 prior=_progress[id].received;
        if(prior!=0)require((stops&256)==0);
        require(n<=i.gross-prior);
        _pull(a,n);
        _credit(id,keccak256(abi.encode("funded",address(this),block.chainid,id,a,n,msg.sender,prior)),n);
    }
${c.cctp?`
    address public constant TRANSMITTER=${c.transmitter};
    address public constant MESSENGER=${c.messenger};

    bytes32 private dependencies;
    bytes32 private pendingHook;
    address private constant SERVICE=${ethers.utils.getAddress(service(c.chain))};
    // Only the exact ABI-encoded executeWithCrossChainToken payload committed by
    // the registry is accepted. No forwarding or user-chosen target.
    fallback(bytes calldata input) external returns(bytes memory){
        require(msg.sender==SERVICE && pendingHook!=0 && pendingHook==keccak256(input));
        delete pendingHook;
        return abi.encode(keccak256("circle-cctpx-execute-success"));
    }
    event Mint(bytes32 indexed id,bytes32 indexed nonce,bytes32 indexed messageHash);
    function _dependencies() private view returns(bytes32){
        return keccak256(abi.encode(TRANSMITTER.codehash,MESSENGER.codehash,USDC.codehash,SERVICE.codehash));
    }
    function receiveCctp(bytes32 id,bytes calldata m,bytes calldata attestation) external only(Role.Settlement) open(128) nonReentrant {
        require(_state[id]>=State.Fulfilled && attestation.length>0);
        require(dependencies==_dependencies());
        address asset=intents[id].asset;
        (uint256 n,bytes32 nonce,bytes32 hook)=evidence.verify(id,m);
        pendingHook=hook;
        uint256 held=_balance(asset,address(this));
        require(ITransmitter(TRANSMITTER).receiveMessage(m,attestation));
        require(ITransmitter(TRANSMITTER).usedNonces(nonce)==1);
        require(pendingHook==0 && dependencies==_dependencies() && _balance(asset,address(this))==held+n);
        _capital[asset]+=n;
        bytes32 proof=keccak256(m);
        _classify(id,asset,n,proof);
        emit Mint(id,nonce,proof);
    }
    function _classify(bytes32 id,address asset,uint256 n,bytes32 proof) private {
        if(_state[id]==State.Failed){
            _active(256);
            require(!usedProof[proof] && n!=0);
            usedProof[proof]=true;
            intents[id].proof=proof;
            escrowed[asset]+=n;
            refundable[id]=n;
            emit UserEscrow(id,intents[id].beneficiary,n);
        }else _credit(id,proof,n);
    }
    mapping(bytes32=>uint256) public refundable;
    event UserEscrow(bytes32 indexed id,address indexed beneficiary,uint256 remaining);
    // Anyone may relay. The verified beneficiary is immutable and cannot be redirected.
    function claimCancelled(bytes32 id,uint256 n) external open(272) nonReentrant {
        Intent storage i=intents[id];
        address a=i.asset;
        _withdrawal(a,n);
        refundable[id]-=n;
        escrowed[a]-=n;
        _push(a,i.beneficiary,n);
        emit UserEscrow(id,i.beneficiary,refundable[id]);
    }`:''}`;
}

return {settlement};
})();
const m41=(()=>{
// vault.js
const {controls}=m36;
const {fees}=m37;
const {evidence}=m39;
const {settlement}=m40;

function vault(c) {
  // Emit each distinct rate table once. Calls are constructor-only, so the
  // optimizer can omit all initialization helpers from deployed bytecode.
  const rates=new Map();
  const init=c.assets.map(a=>{
    const key=JSON.stringify(a.fees.map(([module])=>module));
    // The fee ceiling is 2000 bps. Each of at most 16 rates fits in 12 bits.
    const packed=a.fees.reduce((word,[,bps],i)=>word|(BigInt(bps)<<BigInt(i*12)),0n);
    if(!rates.has(key))rates.set(key,{index:rates.size,entries:a.fees});
    const limits=[5,6,7,10,11,12,8,8,9].map(i=>a.values[i]);
    if(c.unlimited)limits[7]=a.withdrawal;
    return `        _register(${a.token},"${a.symbol}",Policy(${a.values.slice(0,4).join(',')},${c.unlimited?'true':a.structural},[uint256(${a.values[4]}),${limits.join(',')}]));
        _fees${rates.get(key).index}(${a.token},${packed});`;
  });
  const native=c.assets.some(a=>a.native);
  const legacy=c.assets.filter(a=>['USDC','EURC','cirBTC'].includes(a.symbol)&&!a.native);
  const turbo=legacy.find(a=>a.symbol==='USDC')?.token||c.assets[0].token;
  return `
${evidence(c)}
interface IMetadata { function decimals() external view returns(uint8); }
interface IAuthority {function treasuryAuthority() external view returns(bytes32);}
interface ITransmitter { function usedNonces(bytes32 nonce) external view returns(uint256); function receiveMessage(bytes calldata message, bytes calldata attestation) external returns(bool); }

contract ${c.name} is ReentrancyGuard {
    using SafeERC20 for IERC20;
    struct Policy {
        uint8 decimals;
        bool deposit;
        bool withdraw;
        bool fulfill;
        ${c.unlimited?'bool enrolled;':'uint256 single;'}
        uint256[10] limits;
    }
    struct Book {
        uint256 deposits;
        uint256 withdrawn;
        uint256 locked;
        uint256 pending;
        uint256 retained;
        uint256 payments;
        uint256 reimbursed;
        uint256 earned;
        uint256 revenue;
    }
    struct Intent {
        address asset;
        address beneficiary;
        uint256 gross;
        uint256 fee;
        uint256 net;
        uint256 deadline;

        bytes32 proof;
        bool locked;
        address operator;
        uint256 epoch;
    }
    enum State { None, Created, Fulfilled, Settled, Failed }
    enum Role { Admin, Guardian, Depositor, Operator, Settlement, Rebalancer }
    address public owner;
    address public pendingOwner;
    bytes32 private successorHash;
    TreasuryEvidence public evidence;
    mapping(address=>uint256) private _capital;
    function accounted(address a) external view stable returns(uint256){return _capital[a];}
    mapping(address=>bytes32) private tokenHash;

    ${controls(c)}
    ${fees(native)}
    uint256 public constant MAX_FEE = ${c.absoluteFee};
    uint256 private constant MAX_LIFETIME = ${c.life};
    bytes32 public constant TURBO = keccak256("Turbo Bridge");
    address private constant PRIMARY = ${turbo};
${legacy.map(a=>'    address public constant '+a.symbol.toUpperCase()+' = '+a.token+';').join('\n')}
    mapping(Role=>mapping(address=>bool)) public roles;
    mapping(address=>uint8) private occupied;
    mapping(address=>bool) public destinations;
    mapping(address=>Policy) private policies;
    mapping(address=>Book) private _books;
    mapping(address=>mapping(uint256=>uint256)) public dailyOut;
    mapping(address=>mapping(uint256=>uint256)) public dailyPaid;
${c.unlimited?'    bool public constant UNLIMITED_STRUCTURAL_CAPACITY=true;\n':''}    bool public constant ROLLING=${c.rolling};
    // Both ledgers use the same immutable clock. A policy change never erases buckets.
    function _consume(mapping(uint256=>uint256) storage ledger,uint256 n,uint256 cap) private {
        ${c.rolling?`uint256 h=block.timestamp/1 hours;
        uint256 total=n;
        for(uint256 j=0;j<=24 && j<=h;++j)total+=ledger[h-j];
        require(total<=cap);
        ledger[h]+=n;`:`require((ledger[block.timestamp/1 days]+=n)<=cap);`}
    }
    mapping(bytes32=>Intent) private intents;
    mapping(bytes32=>State) private _state;

    mapping(bytes32=>bool) public usedProof;
    mapping(address=>mapping(bytes32=>uint256)) public feeBps;

    event Deposited(address indexed asset,address indexed from,uint256 amount);
    event Withdrawn(address indexed asset,address indexed to,uint256 amount);
    event LiquidityLocked(address indexed asset,uint256 amount,bytes32 indexed intentId);
    event LiquidityUnlocked(address indexed asset,uint256 amount,bytes32 indexed intentId);
    event IntentCreated(bytes32 indexed intentId,address indexed user,address asset,uint256 amount);
    event IntentFulfilled(bytes32 indexed intentId,address indexed recipient,address asset,uint256 amount);
    event IntentSettled(bytes32 indexed intentId);
    event IntentFailed(bytes32 indexed intentId,string reason);
    event FeesCollected(address indexed asset,uint256 amount);
    event TurboFeeCollected(bytes32 indexed intentId,address indexed asset,uint256 feeAmount);
    event OperatorAdded(address indexed operator);
    event OperatorRemoved(address indexed operator);
    event TurboFeeUpdated(uint256 oldBps,uint256 newBps);
    event Ownership(address indexed current,address indexed proposed);
    event Permission(Role indexed role,address indexed account,bool enabled);
    event Destination(address indexed account,bool enabled);
    event Halt(address indexed actor,bool paused);
    event Rebalanced(address indexed asset,address indexed destination,uint256 amount);
    event Reimbursed(bytes32 indexed id,address indexed asset,bytes32 indexed proof,uint256 amount);
    event FeeRate(address indexed asset,bytes32 indexed module,uint256 bps);
    event Revenue(address indexed asset,bytes32 indexed module,bytes32 indexed referenceId,uint256 fee);
    event RevenuePaid(address indexed asset,uint256 amount);
    event Asset(address indexed asset,string symbol,uint8 decimals);

    function _checkOwner() private view {require(msg.sender==owner && !_reentrancyGuardEntered());}
    modifier governance(){ _checkOwner(); _; _receipt(); }
    function _checkRole(Role role) private view {require(roles[role][msg.sender]);}
    modifier only(Role role){ _checkRole(role); _; }
    // These fixed-size tuples have no dynamic offsets. Read only the documented
    // slots, writing the ABI result directly to fresh memory. No storage writes.
    function books(address a) external view stable returns(Book memory){
        Book storage b=_books[a];
        assembly ("memory-safe") {
            let out:=mload(0x40)
            for {let j:=0} lt(j,9) {j:=add(j,1)} {mstore(add(out,mul(j,32)),sload(add(b.slot,j)))}
            return(out,288)
        }
    }
    function intentState(bytes32 id) external view stable returns(State){return _state[id];}
    constructor(${c.linked?"address initialGovernance":""}) {
        require(block.chainid==${c.chain});
        ${c.linked?'require(initialGovernance!=address(0));':''}
        evidence=new TreasuryEvidence(${c.cctp?c.owner:''});
        owner=${c.owner};
        ${c.linked||c.cctp||c.unlimited?'require(IAuthority(owner).treasuryAuthority()==keccak256("'+c.authority+'"));':''}
        require(!evidence.verifier(owner) && owner!=address(this) ${c.contractOwner?'&& owner.code.length>0':''});
        emit Ownership(owner,address(0));
${c.roles.map(([k,v])=>'        _role(Role.'+k+','+v+',true);').join('\n')}
${c.destinations.map(v=>'        _destination('+v+',true);').join('\n')}
${init.join('\n')}
${c.cctp?'        require(TRANSMITTER.code.length>0 && MESSENGER.code.length>0);dependencies=_dependencies();':''}
    }
${Array.from(rates.values(),({index,entries})=>`    function _fees${index}(address asset,uint256 table) private {
${entries.map(([k],i)=>'        _rate(asset,keccak256("'+k+'"),(table>>'+(12*i)+')&4095);').join('\n')}
    }`).join('\n')}
    function _register(address a,string memory symbol,Policy memory p) private {
        require(${c.unlimited?'!policies[a].enrolled && p.enrolled':'policies[a].single==0 && p.single>0'});
        if(a!=address(0)) {
            require(a.code.length>0 && IMetadata(a).decimals()==p.decimals);
            _rawBalance(a,address(this));
        }
        policies[a]=p;
        tokenHash[a]=a.codehash;

        emit Asset(a,symbol,p.decimals);
    }
    function policy(address a) external view stable returns(Policy memory){
        Policy storage p=policies[a];
        assembly ("memory-safe") {
            let out:=mload(0x40)
            let flags:=sload(p.slot)
${c.unlimited?`            // Five packed bytes including enrollment, followed by ten full limit slots.
            for {let j:=0} lt(j,5) {j:=add(j,1)} {mstore(add(out,mul(j,32)),byte(sub(31,j),flags))}
            for {let j:=1} lt(j,11) {j:=add(j,1)} {mstore(add(out,mul(add(j,4),32)),sload(add(p.slot,j)))}
`:`            // decimals, deposit, withdraw and fulfill occupy one byte each.
            for {let j:=0} lt(j,4) {j:=add(j,1)} {mstore(add(out,mul(j,32)),byte(sub(31,j),flags))}
            // structural single and ten uint256 limits
            for {let j:=1} lt(j,12) {j:=add(j,1)} {mstore(add(out,mul(add(j,3),32)),sload(add(p.slot,j)))}
`}            return(out,480)
        }
    }
    function _verifier(address a) private view returns(bool){return evidence.verifier(a);}
    function _eligible(address a) private view {
        require(a!=address(0) && a!=address(this) && a!=owner && occupied[a]==0 && !_verifier(a));
    }
    ${c.cctp?'function _successor(address next) private view {evidence.checkSuccessor(next);}':''}
    function transferOwnership(address next) external governance {
        _eligible(next);
        ${c.contractOwner?"require(next.code.length>0);":""}
        ${c.cctp?'_successor(next);':c.linked||c.unlimited?'require(next.codehash==owner.codehash);':'if(next.code.length>0)require(IAuthority(next).treasuryAuthority()==keccak256("'+c.authority+'"));'}
        successorHash=next.codehash;
        pendingOwner=next;
        emit Ownership(owner,next);
    }
    function acceptOwnership() external stable {
        require(msg.sender==pendingOwner && msg.sender.codehash==successorHash && !_verifier(msg.sender));
        ${c.cctp?'_successor(msg.sender);':''}
        owner=msg.sender;
        ++permissionEpoch;++policyVersion;_receipt();
        pendingOwner=address(0);
        emit Ownership(owner,address(0));
    }
    function cancelOwnershipTransfer() external governance {
        pendingOwner=address(0);
        emit Ownership(owner,address(0));
    }
    function _role(Role r,address a,bool yes) private {
        require(roles[r][a]!=yes);
        if(yes){
            require(a!=pendingOwner);
            _eligible(a);
        }
        occupied[a]=yes?1:0;
        if(!yes && (r==Role.Admin || r==Role.Operator))++generation;
        roles[r][a]=yes;
        ++permissionEpoch;
        emit Permission(r,a,yes);
        if(r==Role.Operator){
            if(yes) emit OperatorAdded(a); else emit OperatorRemoved(a);
        }
    }
    function setRole(Role r,address a,bool yes) external governance { _role(r,a,yes); }
    function addOperator(address a) external governance { _role(Role.Operator,a,true); }
    function removeOperator(address a) external governance { _role(Role.Operator,a,false); }
    function operators(address a) external view returns(bool){return roles[Role.Operator][a];}
    function isOperator(address a) external view returns(bool){return roles[Role.Operator][a];}
    function addAuthorizedDepositor(address a) external governance { _role(Role.Depositor,a,true); }
    function removeAuthorizedDepositor(address a) external governance { _role(Role.Depositor,a,false); }
    function authorizedDepositors(address a) external view returns(bool){return roles[Role.Depositor][a];}
    function _destination(address to,bool yes) private {
        require(to!=address(0) && to!=address(this));
        destinations[to]=yes;
        emit Destination(to,yes);
    }
    function setDestination(address to,bool yes) external governance {_destination(to,yes);}
    function _rate(address a,bytes32 module,uint256 bps) private {
        require(${c.unlimited?'policies[a].enrolled':'policies[a].single!=0'} && bps<=feeLimit && module!=0);
        if(a==PRIMARY && module==TURBO) emit TurboFeeUpdated(feeBps[a][module],bps);
        ++feeVersion;
        feeBps[a][module]=bps;
        emit FeeRate(a,module,bps);
    }
    function setFee(address a,bytes32 module,uint256 bps) external governance {_rate(a,module,bps);}
    function setTurboFeeBps(uint256 bps) external governance {_rate(PRIMARY,TURBO,bps);}
    function turboFeeBps() external view returns(uint256){return feeBps[PRIMARY][TURBO];}
    function _earn(address a,bytes32 module,bytes32 id,uint256 fee) private {
        if(fee==0) return;
        _books[a].earned+=fee;${c.unlimited?'\n        require(_books[a].retained<=type(uint256).max-_books[a].earned);':''}
        _books[a].revenue+=fee;

        emit Revenue(a,module,id,fee);
        emit FeesCollected(a,fee);
        if(module==TURBO) emit TurboFeeCollected(id,a,fee);
    }
    function _rawBalance(address a,address who) private view returns(uint256){
        return IERC20(a).balanceOf(who);
    }
    function _balance(address a,address who) private view returns(uint256) {
        if(a!=address(0))require(a.codehash==tokenHash[a]);
        return ${native?"a==address(0)?who.balance:":""}_rawBalance(a,who);
    }
    function getVaultBalance(address a) public view stable returns(uint256){
        require(${c.unlimited?'policies[a].enrolled':'policies[a].single>0'});
        return _balance(a,address(this));
    }
    function _coverage(address a,uint256 floor) private view returns(bool,uint256){
        Book storage b=_books[a];
        uint256 held=_capital[a];
${c.unlimited?`        uint256 committed=b.locked+b.retained+b.revenue+escrowed[a]+surplus[a];
        if(_balance(a,address(this))<held || held<committed || held-committed<floor)return(false,0);
        return(true,held-committed-floor);
`:`        uint256 committed=b.locked+b.retained+b.revenue+floor+escrowed[a]+surplus[a];
        if(_balance(a,address(this))<held || held<committed)return(false,0);
        return(true,held-committed);
`}    }
    function _free(address a,uint256 floor) private view returns(uint256 free){
        (,free)=_coverage(a,floor);
    }
    function getAvailableLiquidity(address a) public view stable returns(uint256){return _free(a,policies[a].limits[0]);}
    function getAssetData(address a) external view returns(uint256 totalDeposited,uint256 available,uint256 locked,uint256 pendingSettlement,uint256 feesEarned){
        Book storage b=_books[a];
        return (b.deposits,getAvailableLiquidity(a),b.locked,b.pending,b.earned);
    }
    function emergency(address a) external view stable returns(bool){return _free(a,0)<=policies[a].limits[2];}
    function _pull(address a,uint256 n) private {
        require(n!=0${c.unlimited?'':' && n<=policies[a].single'});
        _capital[a]+=n;
        ${native?`if(a==address(0)){require(msg.value==n);return;}
        require(msg.value==0);`:''}
        uint256 beforeBalance=_balance(a,address(this));
        uint256 beforeUser=_balance(a,msg.sender);
        IERC20(a).safeTransferFrom(msg.sender,address(this),n);
        require(_balance(a,address(this))==beforeBalance+n && _balance(a,msg.sender)+n==beforeUser);
    }
    function _push(address a,address to,uint256 n) private {
        Policy storage p=policies[a];
        require(to!=address(this) && to!=address(0) && n>0${c.unlimited?'':' && n<=p.single'});
        _consume(dailyOut[a],n,p.limits[9]);
        uint256 beforeBalance=_balance(a,address(this));
        require(beforeBalance>=_capital[a]);
        _capital[a]-=n;
        ${native?`if(a==address(0)){
            (bool ok,)=to.call{value:n}("");
            require(ok);
        }else`:''}{
            _tokenOut(a,to,n);
        }
        require(_balance(a,address(this))+n==beforeBalance);
    }
    function _tokenOut(address a,address to,uint256 n) private {
        IERC20 t=IERC20(a);
        uint256 beforeTo=_rawBalance(a,to);
        uint256 beforeFrom=_rawBalance(a,address(this));
        t.safeTransfer(to,n);
        require(_rawBalance(a,to)==beforeTo+n && _rawBalance(a,address(this))+n==beforeFrom);
    }
    function _deposit(address a,uint256 n) private open(8) nonReentrant {
        if(msg.sender!=owner)_checkRole(Role.Depositor);
        require(policies[a].deposit && n<=policies[a].limits[7]);
        ${c.arc?`if(msg.sender==owner && a==0x3600000000000000000000000000000000000000){
            require(n!=0 && msg.value==n*1e12);
            _capital[a]+=n;
        }else {require(msg.value==0);_pull(a,n);}`:native?'_pull(a,n);':'require(msg.value==0);_pull(a,n);'}
        _books[a].deposits+=n;
        emit Deposited(a,msg.sender,n);
    }
    function deposit(address a,uint256 n) external ${native?"payable ":""}{_deposit(a,n);}
    event Reconciled(address indexed asset,uint256 amount,bool fromSurplus);
    function reconcile(address a,uint256 n,bool excess) external governance open(264) {
        _delay();
        require((policies[a].deposit || closed[a]) && n>0 && n<=policies[a].limits[7]);
        if(excess)surplus[a]-=n;else _capital[a]+=n;
        require(_balance(a,address(this))>=_capital[a]);
        emit Reconciled(a,n,excess);
    }
    function recoverToken(address a,uint256 n) external governance open(272) nonReentrant {
        _delay();
        require(a.code.length>0 && ${c.unlimited?'!policies[a].enrolled':'policies[a].single==0'} && n>0${c.arc?' && a!=0x3600000000000000000000000000000000000000':''});
        _tokenOut(a,owner,n);
        emit Withdrawn(a,owner,n);
    }
    function fundCapital(address a,uint256 n) external payable {require(msg.sender==owner);_deposit(a,n);}
    function _withdrawal(address a,uint256 n) private view {
        require(policies[a].withdraw && n<=policies[a].limits[8]);
    }
    function _withdraw(address a,uint256 n) private governance open(16) nonReentrant {
        _withdrawal(a,n);require(n<=_free(a,policies[a].limits[0]));
        _returnCapital(a,owner,n);
        emit Withdrawn(a,owner,n);
    }
    function withdraw(address a,uint256 n) external {_withdraw(a,n);}
${legacy.map(a=>['deposit','withdraw'].map(k=>'    function '+k+(a.symbol==='cirBTC'?'CirBTC':a.symbol)+'(uint256 amount) external { _'+k+'('+a.symbol.toUpperCase()+',amount); }').join('\n')).join('\n')}
    function rebalance(address a,address to,uint256 n) external only(Role.Rebalancer) open(32) nonReentrant {
        _withdrawal(a,n);require(!closed[a] && destinations[to] && n<=_free(a,policies[a].limits[1]));
        _returnCapital(a,to,n);
        emit Rebalanced(a,to,n);
    }
    function _returnCapital(address a,address to,uint256 n) private {
        _books[a].withdrawn+=n;
        _push(a,to,n);
    }
    function intent(bytes32 id) external view stable returns(Intent memory){
        Intent storage i=intents[id];
        assembly ("memory-safe") {
            let out:=mload(0x40)
            // Two full address slots, four uints, proof, packed locked/operator, epoch.
            for {let j:=0} lt(j,7) {j:=add(j,1)} {mstore(add(out,mul(j,32)),sload(add(i.slot,j)))}
            let pair:=sload(add(i.slot,7))
            mstore(add(out,224),and(pair,1))
            mstore(add(out,256),and(shr(8,pair),sub(shl(160,1),1)))
            mstore(add(out,288),sload(add(i.slot,8)))
            return(out,320)
        }
    }
    function register(bytes32 id,address asset,address to,address operator,uint256 gross,uint256 fee,uint256 deadline)
        external open(1) stable returns(uint256 cap,uint256 version){
        require(msg.sender==address(evidence) && _state[id]==State.None);
        Policy storage p=policies[asset];
        require(p.fulfill && gross<=p.limits[5] && deadline<=block.timestamp+lifetime);
        uint256 rate=feeBps[asset][TURBO];
        require(rate<=feeLimit && fee==${c.unlimited?'gross/10000*rate+(gross%10000)*rate/10000':'gross*rate/10000'});
        outstanding[asset]++;
        Intent storage i=intents[id];
        i.asset=asset;i.beneficiary=to;i.gross=gross;i.fee=fee;
        i.net=gross-fee;i.deadline=deadline;i.operator=operator;i.epoch=generation;
        _state[id]=State.Created;
        emit IntentCreated(id,to,asset,gross);
        return(p.limits[3],feeVersion);
    }
    function _release(bytes32 id,address a,bool paid) private {
        evidence.release(id,paid);
        outstanding[a]--;
    }
    function _created(bytes32 id,address asset,uint256 amount) private view returns(Intent storage i){
        i=intents[id];
        require(_state[id]==State.Created && i.asset==asset && i.gross==amount);
    }
    function _operator(Intent storage i) private view {
        require(i.operator==msg.sender && i.epoch==generation && block.timestamp<=i.deadline);
    }
    function lockLiquidity(address asset,uint256 amount,bytes32 intentId) external only(Role.Operator) open(2) nonReentrant {
        Intent storage i=_created(intentId,asset,amount);
        _operator(i);
        require(!i.locked && amount<=_free(asset,policies[asset].limits[0]));
        Book storage b=_books[asset];
        require(b.locked+b.pending+amount<=policies[asset].limits[3]);
        i.locked=true;
        b.locked+=amount;
        emit LiquidityLocked(asset,amount,intentId);
    }
    function unlockLiquidity(address asset,uint256 amount,bytes32 intentId) external open(256) nonReentrant {
        Intent storage i=_created(intentId,asset,amount);
        require(msg.sender==owner || roles[Role.Admin][msg.sender] || block.timestamp>i.deadline || i.epoch!=generation);
        if(i.locked){
            _books[asset].locked-=amount;
            i.locked=false;
            emit LiquidityUnlocked(asset,amount,intentId);
        }
        if(msg.sender==owner)_receipt();
        _release(intentId,asset,false);
        _state[intentId]=State.Failed;
        emit IntentFailed(intentId,block.timestamp>i.deadline?"expired":"cancelled");
    }
    function fulfillAndPay(address asset,uint256 amount,bytes32 intentId,address recipient) external {
        _pay(asset,amount,0,intentId,recipient);
    }
    function fulfillAndPayWithFee(address asset,uint256 grossAmount,uint256 feeAmount,bytes32 intentId,address recipient) external {
        _pay(asset,grossAmount,feeAmount,intentId,recipient);
    }
    function _pay(address a,uint256 gross,uint256 fee,bytes32 id,address to) private only(Role.Operator) open(4) nonReentrant {
        Intent storage i=_created(id,a,gross);
        _operator(i);
        require(i.locked && i.fee==fee && i.beneficiary==to);
        Policy storage p=policies[a];
        Book storage b=_books[a];
        (bool covered,)=_coverage(a,p.limits[0]);
        require(covered);
        _consume(dailyPaid[a],gross,p.limits[6]);
        require((b.pending+=gross)<=p.limits[4]);
        b.locked-=gross;
        b.payments+=i.net;
        b.retained+=fee;${c.unlimited?`
        // Reserve counter headroom for every pending reimbursement and fee.
        require(b.pending<=type(uint256).max-b.reimbursed && b.retained<=type(uint256).max-b.earned);`:''}
        _progress[id].paidAt=block.timestamp;
        _progress[id].status=Resolution.Due;
        evidence.charge(id);
        _state[id]=State.Fulfilled;
        i.locked=false;
        _push(a,to,i.net);
        emit IntentFulfilled(id,to,a,i.net);
    }
${settlement(c)}
}`;
}

return {vault};
})();
const m42=(()=>{
// generator.js
const {allowed}=m32;
const {routes,destination,pairs}=m1;
const {governance}=m35;
const {vault}=m41;

// Arc contract directory. Addresses are chain-scoped, including testnet.
const arc={
  5042:['0xbEf5f6d51CB62b58e6A8f77868681825C6fe21c1','0x171A4217b86A807A64eB94757Db6849fb4bDbAA0',
    '0x81D40F21F12A8F0E3252Bccb954D722d4c464B64','0x28b5a0e9C621a5BadaA536219b3a228C8168cf5d','0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48'],
  5042002:['0x89B50855Aa3bE2F677cD6303Cec089B5F319D72a','0xf0C4a4CE82A5746AbAAd9425360Ab04fbBA432BF',
    '0xE737e5cEBEEBa77EFE34D4aa090756590b1CE275','0x8FE6B999Dc680CcFDD5Bf7EB0974218be2542DAA','0x1c7d4b196cb0c7b01d743fbc6116a902379c7238']
};
const usdc='0x3600000000000000000000000000000000000000';
const modules=['Turbo Bridge','Settlement','Payment Links','Invoices','Send Assets','MultiSend','Crosschain'];
const risk=['minimum','target','emergency','exposure','single','daily','maxPending','maxPayment','dailyPayments'];
const permissions=['Admin','Guardian','Depositor','Operator','Settlement','Rebalancer'];
function profile(chain){
  if(!arc[chain])return [];
  return [usdc,...arc[chain].slice(0,2)].map((token,i)=>({
    symbol:['USDC','EURC','cirBTC'][i],token,decimals:[6,6,8][i],deposit:true,withdraw:true,fulfill:i===0,
    fees:Object.fromEntries(modules.map((k,j)=>[k,[100,5,200,200,20,20,10][j]]))
  }));
}
function check(ok,message){if(!ok)throw Error(message);}
function number(n,label,max=2n**128n-1n,min=0){
  check(/^(0|[1-9][0-9]{0,77})$/.test(String(n)) && (!Number.isInteger(n)||Number.isSafeInteger(n)) &&
    BigInt(n)>=min && BigInt(n)<=max,label+' must be an integer between '+min+' and '+max);
  return BigInt(n);
}
const UINT256=(1n<<256n)-1n;
function units(value,decimals,wide=false){
  const [whole,frac='']=String(value).split('.');
  check(typeof value==='string' && /^(0|[1-9][0-9]*)(\.[0-9]+)?$/.test(value) && frac.length<=decimals,'Enter a positive decimal amount with at most '+decimals+' decimal places, or 0');
  return number(BigInt(whole+frac.padEnd(decimals,'0')),'Token amount',wide?UINT256:undefined);
}
function arcUnits(native){
  const wei=number(native,'Native units',2n**256n-1n);
  return {units:wei/1000000000000n,dust:wei%1000000000000n};
}
function address(x){
  const v=String(x||'').trim();
  check(/^0x[0-9a-fA-F]{40}$/.test(v) && BigInt(v)>65535n && !/^0x(.)\1{39}$/i.test(v),'Enter a nonzero public address, without placeholders: '+v);
  return ethers.utils.getAddress(v);
}
function unique(items,label){check(items.length===new Set(items).size,'Duplicate '+label);return items;}
function lines(input){return String(input||'').trim().split(/\n/).map(s=>s.trim()).filter(Boolean);}
function dependencies(oz){
  const paths=['token/ERC20/IERC20','utils/introspection/IERC165','interfaces/IERC1363','token/ERC20/utils/SafeERC20','utils/ReentrancyGuard','utils/cryptography/ECDSA'];
  return paths.map(p=>oz['@openzeppelin/contracts/'+p+'.sol'].replace(/^(\/\/ SPDX-License-Identifier:|pragma solidity |import ).*$/gm,'').trim()).join('\n\n');
}
function policy(a,c){
  const s=a.symbol;
  check(/^[A-Za-z][A-Za-z0-9_]{0,15}$/.test(s),'Invalid asset symbol');
  const native=a.native===true;
  check(!native||!c.arc,'Arc uses only ERC-20 USDC for vault accounting');
  const token=native?'address(0)':address(a.token);
  const decimals=Number(number(a.decimals,s+' decimals',36));
  check(!native||decimals===18,'Native assets use 18 decimals');
  const weth=destination(c.chain)?.extra.WETH;
  for(const t of profile(c.chain).concat(weth?[{...weth,symbol:"WETH"}]:[])){
    if(s.toLowerCase()===t.symbol.toLowerCase()||t.token.toLowerCase()===token.toLowerCase())
      check(s===t.symbol && token===t.token && decimals===t.decimals,'Use the verified '+t.symbol+' on this network');
  }
  const flags=[a.deposit,a.withdraw,a.fulfill];
  check(flags.every(v=>typeof v==='boolean') && (a.withdraw||a.fulfill),'Enable an exit for '+s);
  const limits=risk.map(k=>limitAmount(a[k],decimals,s+' '+k,c.unlimited));
  const withdrawal=c.unlimited?limitAmount(a.withdrawal||a.single,decimals,s+' withdrawal',true):limits[4];
  const structural=c.unlimited?undefined:limitAmount(a.structural||a.single,decimals,s+' structural transaction ceiling');
  check(c.unlimited||structural>=limits[4],s+': structural ceiling must cover the operating single limit');
  const [min,target,emergency,exposure,single,daily,pending,payment,cap]=limits;
  check(emergency<=min && min<=target && single>0n && withdrawal>0n && daily>=withdrawal && (!c.unlimited||daily>=payment) && pending<=exposure &&
    payment<=pending && (c.unlimited||payment<=single) && cap>=payment && (!a.fulfill||payment>0n),s+': check reserve order, exposure, per-operation and daily caps');
  const fees=Object.entries(a.fees).sort(([a],[b])=>a<b?-1:a>b?1:0).map(([k,v])=>{
    check(/^[A-Za-z][A-Za-z0-9 _-]{0,31}$/.test(k),'Invalid fee module');
    return [k,number(v,k,c.cap)];
  });
  check(fees.length<=16,'At most 16 fee modules per asset');
  return {symbol:s,token,native,withdrawal,structural,values:[decimals,...flags,...limits],fees};
}
function limitAmount(value,decimals,label,wide=false){
  try{return units(value,decimals,wide);}
  catch{throw Error(label+': enter a non-negative token amount with at most '+decimals+' decimal places. Do not enter scaled units.');}
}
function tokenRows(input){
  const known=profile(Number(input.chain)),wide=input.capacity==='unlimited';
  return lines(input.tokens).map((line,i)=>{
    const label='Accepted Tokens row '+(i+1);
    const [a,...cols]=line.split(/\s+/);
    let v;
    try{v=address(a);}catch{throw Error(label+': invalid token address');}
    const token=known.find(t=>t.token===v);
    check(!known.length||v!==usdc,label+': Arc USDC uses the native limits only');
    const legacy=cols.length===2;
    check(!wide||cols.length!==5,label+': remove both fixed ceilings in Unlimited mode');
    check(legacy||cols.length===3||cols.length===5,label+': use address decimals single daily [hardSingle hardDaily]');
    const dec=legacy?(token?.decimals??255):Number(number(cols.shift(),label+' decimals',36));
    check(!token||dec===token.decimals,label+': '+token?.symbol+' requires '+token?.decimals+' decimals');
    const [one,day,upper=one,total=day]=cols.map((x,j)=>legacy?number(x,label+' legacy base units',wide?UINT256:undefined):limitAmount(x,dec,label+' '+['transaction','daily','hard transaction','hard daily'][j],wide));
    check(one>0n&&day>=one&&upper>=one&&total>=day&&total>=upper,label+': check transaction, daily and safety ceilings');
    return [v,one,day,dec,upper,total];
  });
}
function generate(input,oz){
  check(input.capacity===undefined || ['fixed','unlimited'].includes(input.capacity),'Choose a valid financial capacity mode');
  const c={unlimited:input.capacity==='unlimited',name:input.name,chain:Number(number(input.chain,'Chain ID',Number.MAX_SAFE_INTEGER,1))};
  c.arc=!!arc[c.chain];
  c.authority='ContractForge Governance V4.3 '+(c.unlimited?'Unlimited':'Fixed');
  c.amountType=c.unlimited?'uint256':'uint128';
  check(input.confirmed===true,'Review and confirm all public addresses');
  check(/^[A-Z][A-Za-z0-9_]{0,62}$/.test(c.name)&&!['IGovernanceProfile','IVaultLink','IEvidenceLink','ICircleTokens','IRouteBook','IRouteAuthority','TreasuryRouteRegistry','ISignedOrigin','Brake','IReview','ITokenDecimals','IAuthority','ITreasuryTarget','Order','TreasuryEvidence','ECDSA','Receipt','Domain','Resolution','Reconciliation','IERC20','IERC165','IERC1363','SafeERC20','ReentrancyGuard','IMetadata','ITransmitter','Policy','Intent','Book','State','Role','Action','Proposal'].includes(c.name),'Use a unique Solidity name starting with a capital letter');
  let body;
  if(input.kind==='governance'){
    c.signers=unique(lines(input.signers).map(address),'signer');
    check(c.signers.length<=32,'At most 32 signers');
    c.threshold=number(input.threshold,'Threshold',c.signers.length,2);
    c.guardian=address(input.guardian);
    check(!c.signers.includes(c.guardian),'Use a separate guardian');
    c.delay=number(input.delay,'Timelock',2592000,60);
    c.ttl=number(input.ttl,'Lifetime',31536000,c.delay+1n);
    c.max=limitAmount(input.max,18,'Native transaction cap',c.unlimited);
    c.daily=limitAmount(input.daily,18,'Native daily cap',c.unlimited);
    if(!c.unlimited){
      c.hardMax=limitAmount(input.hardMax||input.max,18,'Native transaction ceiling');
      c.hardDaily=limitAmount(input.hardDaily||input.daily,18,'Native daily ceiling');
      c.newCap=number(input.newCap||'1000000','Future token daily ceiling in whole tokens',10n**30n,1);
    }
    c.rolling=input.rolling===true;
    check(c.max>0n && c.daily>=c.max,'Native daily cap must cover the positive transaction cap');
    check(c.unlimited||(c.hardMax>=c.max && c.hardDaily>=c.daily && c.hardDaily>=c.hardMax),'Native safety ceilings must cover both limits');
    c.tokens=tokenRows(input);
    unique(c.tokens.map(t=>t[0]),'token');
    c.routes=lines(input.routes).map(line=>{
      const [t,k,...extra]=line.split(/\s+/), v=address(t);
      check(!extra.length && /^0x[a-fA-F0-9]{8}$/.test(k) && allowed(k,c.unlimited) &&
        !c.tokens.some(([a])=>v===a) && !(c.arc&&v===usdc),'Invalid route or reserved selector');
      return [v,k.toLowerCase()];
    });
    unique(c.routes.map(t=>t.join()),'route');
    check(c.tokens.length<=16 && c.routes.length<=64,'Too many tokens or routes');
    body=governance(c);
  }else{
    check(input.kind==='vault','Unknown treasury mode');
    c.linked=input.linked===true;
    c.contractOwner=c.unlimited||c.linked||input.contractOwner===true;
    c.owner=c.linked?'initialGovernance':address(input.owner);
    c.roles=permissions.flatMap(k=>lines(input[k]).map(v=>[k,address(v)]));
    for(const key of permissions.slice(0,5))check(c.roles.some(([k])=>k===key),'Enter '+key+' address');
    unique(c.roles.map(t=>t[1]),'role address');
    check(!c.roles.some(t=>t[1]===c.owner),'Owner must be separate from operational roles');
    c.verifiers=unique(lines(input.verifiers).map(address),'verifier');
    check(c.verifiers.length>=2 && c.verifiers.length<=8 && c.verifiers.every(a=>a!==c.owner && !c.roles.some(t=>t[1]===a)),'Use 2–8 independent financial verifiers, separate from operational roles');
    c.quorum=number(input.quorum,'Verifier quorum',c.verifiers.length,2);
    c.emitters=lines(input.emitters).map(line=>{
      const [id,emitter,...extra]=line.split(/\s+/);
      check(!extra.length,'Use source chain and event emitter per line');
      return [number(id,'Origin chain',Number.MAX_SAFE_INTEGER,1),address(emitter)];
    });
    check(c.emitters.length<=16,'At most 16 source emitters');
    unique(c.emitters.map(t=>t[0]),'source chain');
    c.destinations=unique(lines(input.destinations).map(address),'destination');
    check(c.roles.length<=32 && c.destinations.length<=32 && (!!c.destinations.length===c.roles.some(([k])=>k==='Rebalancer')),'Pair rebalancers with approved destinations (up to 32 entries)');
    c.cap=number(input.cap,'Initial operational fee limit',2000);
    c.absoluteFee=number(input.absoluteFee===''||input.absoluteFee==null?input.cap:input.absoluteFee,'Absolute structural fee ceiling',2000,c.cap);
    c.rolling=input.rolling===true;
    c.life=number(input.life,'Intent lifetime',2592000,1);
    check(input.assets.length>0 && input.assets.length<=8,'Choose 1–8 assets');
    c.assets=input.assets.map(a=>policy(a,c));
    unique(c.assets.map(a=>a.token),'asset');
    unique(c.assets.map(a=>a.symbol.toUpperCase()),'symbol');
    c.policyDelay=number(input.policyDelay??86400,'Policy delay',2592000,3600);
    c.cctp=input.cctp===true;
    if(c.cctp){
      c.contractOwner=true;
      check(c.arc && c.assets.some(a=>a.token===usdc),'CCTP requires the Arc USDC asset');
      [c.transmitter,c.messenger]=arc[c.chain].slice(2,4).map(address);
      const selected=unique(input.domains??[0],'CCTP domain');
      c.sources=routes(c.chain).filter(r=>selected.includes(r.domain));
      c.fast=unique(input.fastDomains??[],'Fast domain');
      check(c.fast.every(d=>c.sources.some(r=>r.domain===d&&r.fast)),'Fast requires an eligible selected source');
      c.routeCap=limitAmount(input.routeCap||input.assets.find(a=>a.symbol==='USDC').exposure,6,'USDC route exposure',c.unlimited);
      check(c.routeCap>0n,'USDC route exposure must be positive');
      c.mask=c.sources.reduce((mask,r)=>mask|(1n<<BigInt(r.domain)),0n);
      c.fastMask=c.fast.reduce((mask,d)=>mask|(1n<<BigInt(d)),0n);
      check(c.sources.length>0 && c.sources.length===selected.length,'Choose at least one listed EVM origin');
    }
    // A blank list denies ingress until a scoped policy is approved.
    body=vault(c);
  }
  const code='// SPDX-License-Identifier: MIT\n// ContractForge '+'T4.3'+' | maturity: experimental | NOT AUDITED\npragma solidity ^0.8.24;\n\n// OpenZeppelin Contracts 5.4.0 (MIT)\n'+dependencies(oz)+'\n'+body+'\n';
  const labTokens=c.tokens?.map(([a,,,d])=>[a,d])||c.assets?.filter(a=>!a.native).map(a=>[a.token,a.values[0]])||[];
  const labEndpoints=c.cctp?[c.messenger,c.transmitter]:[];
  return {name:c.name,capacity:c.unlimited?'unlimited':'fixed',code,labTokens,labEndpoints,template:'treasury-'+input.kind,problems:[],chain:c.chain};
}

return {arc,modules,risk,permissions,profile,units,arcUnits,limitAmount,tokenRows,generate};
})();
const m43=(()=>{
// backup.js
// Only public constructor and policy fields belong in a portable Solidity file.
// Keep drafts, workspace state, live route responses and confirmations out.
function backup(input){
  const wide=input.capacity==='unlimited';
  const out={kind:input.kind,name:input.name,chain:Number(input.chain),
    capacity:wide?'unlimited':'fixed',rolling:!!input.rolling};
  const copy=(target,obj,keys)=>{
    for(const k of keys)target[k]=String(obj[k]??'');
  };
  if(input.kind==='governance'){
    copy(out,input,['threshold','delay','ttl','guardian','signers','tokens','routes','max','daily']);
    if(!wide)copy(out,input,['hardMax','hardDaily','newCap']);
  }else{
    copy(out,input,['life','cap','verifiers','quorum','emitters','destinations','Admin','Guardian','Depositor','Operator','Settlement','Rebalancer']);
    out.policyDelay=String(input.policyDelay??86400);
    out.absoluteFee=String(input.absoluteFee||input.cap);
    out.linked=input.linked===true;
    out.contractOwner=wide||input.contractOwner===true;
    if(!out.linked)out.owner=input.owner;
    out.cctp=input.cctp===true;
    if(out.cctp){
      out.domains=[...(input.domains??[0])].sort((a,b)=>a-b);
      out.fastDomains=[...(input.fastDomains??[])].sort((a,b)=>a-b);
      out.routeCap=String(input.routeCap||input.assets.find(a=>a.symbol==='USDC').exposure);
    }
    out.assets=input.assets.map(a=>{
      const b={symbol:a.symbol,token:a.native?'':a.token,native:a.native===true,
        deposit:a.deposit,withdraw:a.withdraw,fulfill:a.fulfill};
      copy(b,a,['decimals','minimum','target','emergency','exposure','single','daily','maxPending','maxPayment','dailyPayments']);
      if(wide)b.withdrawal=String(a.withdrawal||a.single);
      else b.structural=String(a.structural||a.single);
      b.fees=Object.fromEntries(Object.keys(a.fees).sort().map(k=>[k,String(a.fees[k])]));
      return b;
    });
  }
  return out;
}
function capsule(input){
  const text=JSON.stringify(backup(input));
  return '// CF-Treasury-4.4 '+ethers.utils.base64.encode(ethers.utils.toUtf8Bytes(text));
}

return {backup,capsule};
})();
const m44=(()=>{
// sources.js
// Only an independently signed Order can reserve a non-Circle source.
// Arc stores policy on the existing directory to avoid duplicating code in Vault initcode.
function sources(directory,arc){
 return `
    struct Source {
        address emitter;
        address token;
        bytes32 service;
        bytes32 review;
        uint256 cap;
        bytes32 commitment;
    }
    mapping(uint256=>bool) public scopedChain;
    mapping(bytes32=>uint32) public sourceVersion;
    mapping(bytes32=>mapping(uint32=>Source)) public sources;
    mapping(bytes32=>uint256) public sourceExposure;
    mapping(bytes32=>bool) public suspended;
    event SourcePolicy(bytes32 indexed key,uint32 indexed version,uint256 chain,address asset,bytes32 application,bytes32 commitment);
    event SourceStopped(bytes32 indexed key,uint32 indexed version,bytes32 reason);

    function _key(uint256 chain,address asset,bytes32 app) private pure returns(bytes32){
        return keccak256(abi.encode(chain,asset,app));
    }
    // Zero cap closes ingress. Existing signed reservations keep the original commitment.
    function configureSource(uint256 chain,address asset,bytes32 app,bytes32 service,address remote,address token,
        uint256 cap,bytes32 review,uint32 previous) external ${directory?'':'policy'} {
        ${directory?`require(msg.sender==governor() && authorityVault!=address(0));
        controlReceipt=keccak256(abi.encode(controlReceipt,msg.sender,keccak256(msg.data)));`:
        'require(msg.sender.code.length!=0);'}
        require(chain!=0 && chain!=block.chainid && app!=0 && service!=0 && review!=0);
        require(remote!=address(0) && token!=address(0));
        ${arc?'require(asset!=0x3600000000000000000000000000000000000000);':''}
        bytes32 k=_key(chain,asset,app);
        require(previous==sourceVersion[k]);
        scopedChain[chain]=true;
        uint32 version=++sourceVersion[k];
        Source storage p=sources[k][version];
        p.emitter=remote;p.token=token;p.service=service;p.review=review;p.cap=cap;
        p.commitment=keccak256(abi.encode(block.chainid,address(this),k,version,keccak256(msg.data)));
        suspended[k]=false;
        emit SourcePolicy(k,version,chain,asset,app,p.commitment);
    }
    function suspendSource(bytes32 k,bytes32 reason) external {
        ${directory?`require(authorityVault!=address(0) && IVaultLink(authorityVault).roles(1,msg.sender));`:
        'require(IReview(vault).roles(1,msg.sender));'}
        require(sourceVersion[k]!=0 && reason!=0 && !suspended[k]);
        suspended[k]=true;
        ++sourceVersion[k]; // invalidate any expansion proposed before the incident
        emit SourceStopped(k,sourceVersion[k],reason);
    }
    function _source(Order memory o,bool add) private {
        bytes32 k=_key(o.sourceChain,o.asset,o.application);
        if(!add){
            ${directory?'if(o.payloadHash!=0)require(IVaultLink(authorityVault).evidence()==msg.sender);':''}
            if(o.payloadHash!=0)sourceExposure[k]-=o.gross;
            return;
        }
        uint32 version=sourceVersion[k];
        if(version==0){
            require(!scopedChain[o.sourceChain] && o.payloadHash==0 && o.emitter!=address(0) && o.emitter==${directory?'ISignedOrigin(msg.sender).emitter(o.sourceChain)':'emitter[o.sourceChain]'});
            return;
        }
        ${directory?'require(IVaultLink(authorityVault).evidence()==msg.sender);':''}
        Source storage p=sources[k][version];
        require(!suspended[k] && p.commitment==o.payloadHash && p.emitter==o.emitter && p.token==o.sourceToken);
        if(o.operator!=address(0))require((sourceExposure[k]+=o.gross)<=p.cap);
    }`;
}

return {sources};
})();
const m45=(()=>{
// registry.js
const {sources}=m44;
const {routes,service,pairs,destination}=m1;

const schema='Order(bytes32 id,uint256 sourceChain,uint32 source,address sourceToken,address sourceSender,bytes32 sourceTx,uint256 logIndex,address asset,address beneficiary,uint256 gross,uint256 fee,uint256 net,uint256 deadline,bytes32 nonce,bytes32 application,uint256 burnAmount,uint256 maxFee,uint256 epoch,address emitter,address operator,bytes32 circleNonce,uint32 routeVersion,uint32 finality,bytes32 payloadHash)';
const orderType='struct Order {\n    '+schema.slice(6,-1).split(',').join(';\n    ')+';\n}';
const registryInterface=c=>`
interface IRouteAuthority { function directory() external view returns(address); }
interface IRouteBook {
    function governor() external view returns(address);
    function checkSuccessor(address vault,address next) external view;
    function destinationChain() external view returns(uint256);
    function verifyQuorum(bytes32 d,bytes calldata sig) external view returns(address);
    function seed(uint256 selected,uint256 fast,uint256 cap) external;
    function change(uint32 d,address a,uint32 version,${c.amountType} cap,uint8 action,bool fast) external;
    function legacy(uint32 d) external view returns(uint256,address,address,bool);
    function status(uint32 d,address a) external view returns(uint32,uint8);
    function reserve(bytes32 id) external;
    function release(bytes32 id) external;
    function validate(bytes32 id,bytes calldata m,address vault) external view returns(uint256,bytes32);
}`;

// Created by Governance on Arc. Each Evidence instance has a private namespace keyed by
// msg.sender. The directory has no call, approval, callback receiver or asset withdrawal API.
function registry(c){
 const check=ethers.utils.getAddress;
 const usdc=destination(c.chain);
 return `
${orderType}
interface IGovernanceProfile {
    function threshold() external view returns(uint256);
    function count() external view returns(uint256);
    function paused() external view returns(bool);
}
interface IVaultLink {
    function roles(uint8,address) external view returns(bool);
    function owner() external view returns(address);
    function evidence() external view returns(address);
}
interface IEvidenceLink {
    function registry() external view returns(address);
    function vault() external view returns(address);
}
interface ICircleTokens {
    function resolveTokenAddress(bytes32 tokenId) external view returns(address);
    function resolveTokenManager(bytes32 tokenId) external view returns(address);
}
interface ISignedOrigin {function emitter(uint256 chain) external view returns(address);function threshold() external view returns(uint256);function verifier(address who) external view returns(bool);function order(bytes32 id) external view returns(Order memory);}
contract TreasuryRouteRegistry {
    ${sources(true,true)}
    uint256 public constant destinationChain=${c.chain};
    address private constant USD=0x3600000000000000000000000000000000000000;
    address private constant TM=${check(usdc.messenger)};
    address private constant SERVICE=${check(service(c.chain))};
    struct Network {uint256 chain;address token;address messenger;address transmitter;bool fast;}
    struct Pair {address token;bytes32 tokenId;uint8 decimals;}
    struct Revision {${c.amountType} cap;uint64 activated;bool fast;bytes32 identity;}
    struct Lane {uint32 version;uint8 state;bool isolated;uint256 gross;mapping(uint32=>Revision) revisions;}
    mapping(uint32=>Network) public networks;
    mapping(uint256=>bool) private chainUsed;
    mapping(uint256=>uint32) private domainOf;
    address private founder;
    address public authorityVault;
    bytes32 private authorityCode;
    bytes32 private vaultCode;
    event AuthorityBound(address indexed vault, address indexed governance, bytes32 fingerprint);
    // Only a governed, one-time opt-in can anchor registry admission to a Vault.
    // Resolve the current owner on every admission, including after migration.
    function governor() public view returns(address current){
        if(authorityVault==address(0))return founder;
        require(authorityVault.codehash==vaultCode);
        current=IVaultLink(authorityVault).owner();
        require(current.codehash==authorityCode);
    }
    function bindVault(address vault) external {
        require(authorityVault==address(0) && msg.sender==founder && IVaultLink(vault).owner()==founder);
        address e=IVaultLink(vault).evidence();
        require(seeded[e] && IEvidenceLink(e).vault()==vault && IEvidenceLink(e).registry()==address(this));
        authorityVault=vault;
        vaultCode=vault.codehash;
        authorityCode=msg.sender.codehash;
        controlReceipt=keccak256(abi.encode(controlReceipt,msg.sender,keccak256(msg.data)));
        emit AuthorityBound(vault,msg.sender,authorityCode);
        delete founder;
    }
    function checkSuccessor(address vault,address next) external view {
        require(vault==authorityVault && vault!=address(0) && next.codehash==authorityCode);
        require(next!=governor() && IVaultLink(vault).evidence()==msg.sender);
        require(IGovernanceProfile(next).threshold()>=2 && IGovernanceProfile(next).count()>=IGovernanceProfile(next).threshold());
        require(!IGovernanceProfile(next).paused());
    }
    bytes32 public controlReceipt;
    event NetworkAdded(uint32 indexed domain,uint256 indexed chain,bytes32 indexed review,address token,address messenger,address transmitter);
    // The remote deployments cannot be introspected from Arc. Require an explicit
    // review record, a separate Lane approval, and quorum on every signed order.
    function admitDomain(uint32 domain,uint256 chain,address token,address messenger,address transmitter,bytes32 review) external {
        require(msg.sender==governor() && block.chainid==destinationChain && review!=0);
        // Explicit unsupported families, USYC-only BNB, Arc destination and CCTP broadcast domain.
        require(domain!=4 && domain!=5 && domain!=8 && domain!=9 && domain!=17 && domain!=25 && domain!=26 && domain!=27 && domain!=type(uint32).max);
        require(networks[domain].chain==0 && !chainUsed[chain] && chain!=0 && chain!=56 && chain!=97);
        require(messenger==TM && transmitter==${check(usdc.transmitter)});
        require(uint160(token)>65535 && uint160(messenger)>65535 && uint160(transmitter)>65535);
        require(token!=messenger && messenger!=transmitter && transmitter!=token);
        networks[domain]=Network(chain,token,messenger,transmitter,false);
        chainUsed[chain]=true;domainOf[chain]=domain;
        controlReceipt=keccak256(abi.encode(controlReceipt,msg.sender,keccak256(msg.data)));
        emit NetworkAdded(domain,chain,review,token,messenger,transmitter);
    }
    mapping(uint32=>mapping(address=>Pair)) public assets;
    event PairAdded(uint32 indexed domain,address indexed asset,bytes32 indexed tokenId,address source,bytes32 review);
    // Token IDs are permissionless. Governance must independently establish issuer,
    // remote token, manager policy, precision, liquidity and service availability.
    function admitPair(uint32 d,address asset,address source,bytes32 tokenId,uint8 decimals,bytes32 review) external {
        require(msg.sender==governor() && block.chainid==destinationChain && review!=0);
        require(networks[d].chain!=0 && assets[d][asset].token==address(0));
        require(asset!=USD && source!=networks[d].token && uint160(source)>65535 && tokenId!=0 && decimals<=36);
        Pair memory p=Pair(source,tokenId,decimals);
        _resolve(asset,p);
        assets[d][asset]=p;
        controlReceipt=keccak256(abi.encode(controlReceipt,msg.sender,keccak256(msg.data)));
        emit PairAdded(d,asset,tokenId,source,review);
    }
    function _resolve(address asset,Pair memory p) private view {
        require(ICircleTokens(SERVICE).resolveTokenAddress(p.tokenId)==asset);
        require(ICircleTokens(SERVICE).resolveTokenManager(p.tokenId).code.length>0);
        require(ITokenDecimals(asset).decimals()==p.decimals);
    }
    mapping(address=>mapping(uint32=>mapping(address=>Lane))) private lanes;
    mapping(address=>bool) private seeded;
    event LateReceiptPolicy(address indexed evidence,uint32 indexed domain,address indexed asset,bool isolated);
    event RouteChange(address indexed evidence,uint32 indexed domain,address indexed asset,uint32 version,uint8 state,uint256 cap,bool fast,bytes32 identity);
    function _standard(uint32 d,uint256 chain,address token,bool fast) private {
        _network(d,chain,token,TM,${check(usdc.transmitter)},fast);
    }
    function _network(uint32 d,uint256 chain,address token,address messenger,address transmitter,bool fast) private {
        domainOf[chain]=d;
        networks[d]=Network(chain,token,messenger,transmitter,fast);
    }
    function _pair(uint32 d,address a,address source,bytes32 id,uint8 precision) private {
        assets[d][a]=Pair(source,id,precision);
    }
    constructor(){
        require(block.chainid==destinationChain);
        founder=msg.sender;
        uint256[50] memory known=[uint256(5042),5042002,${[...routes(5042),...routes(5042002)].map(x=>x.chain).join(',')}];
        for(uint256 i=0;i<known.length;++i)chainUsed[known[i]]=true;
${routes(c.chain).map(r=>check(r.messenger)===check(usdc.messenger)&&check(r.transmitter)===check(usdc.transmitter)?'        _standard('+[r.domain,r.chain,check(r.token),r.fast].join(',')+');':'        _network('+[r.domain,r.chain,check(r.token),check(r.messenger),check(r.transmitter),r.fast].join(',')+');').join('\n')}
${pairs(c.chain).map(p=>'        _pair('+[p.domain,check(p.token),check(p.source),p.tokenId,p.decimals].join(',')+');').join('\n')}
    }
    function isolated(address evidence,uint32 d,address asset) external view returns(bool){return lanes[evidence][d][asset].isolated;}
    function route(address evidence,uint32 domain,address asset,uint32 version) external view returns(Revision memory,uint32,uint8,uint256){
        Lane storage l=lanes[evidence][domain][asset];
        return(l.revisions[version],l.version,l.state,l.gross);
    }
    function status(uint32 d,address a) external view returns(uint32,uint8){
        Lane storage l=lanes[msg.sender][d][a];return(l.version,l.state);
    }
    function legacy(uint32 d) external view returns(uint256,address,address,bool){
        Network storage r=networks[d];
        return(r.chain,r.token,r.messenger,lanes[msg.sender][d][USD].state==1);
    }
    function seed(uint256 selected,uint256 fast,uint256 cap) external {
        require(!seeded[msg.sender]${c.unlimited?'':' && cap<=type(uint128).max'} && (fast & ~selected)==0);
        seeded[msg.sender]=true;
        for(uint32 d=0;selected!=0;++d){
            if((selected&1)!=0){
                _change(d,USD,0,${c.unlimited?'cap':'uint128(cap)'},0,(fast&1)!=0);
                _change(d,USD,1,0,1,false);
            }
            selected>>=1; fast>>=1;
        }
    }
    // 0 stage new revision, 1 activate, 2 suspend starts, 3 isolate mints, 4 retire.
    function change(uint32 d,address a,uint32 version,${c.amountType} cap,uint8 action,bool fast) external {
        require(seeded[msg.sender]);
        _change(d,a,version,cap,action,fast);
    }
    function _change(uint32 d,address a,uint32 version,${c.amountType} cap,uint8 action,bool fast) private {
        Network storage n=networks[d];
        Lane storage l=lanes[msg.sender][d][a];
        require(n.chain!=0 && version==l.version && action<=5);
        // Retirement is terminal for starts. A separate delayed vote can restore
        // late receipt handling without ever reopening authorizations.
        if(l.state==4){
            require(cap==0 && !fast && (action==3 || (action==5 && l.isolated)));
            l.isolated=action==3;
            emit LateReceiptPolicy(msg.sender,d,a,l.isolated);
            return;
        }
        require(action!=5);
        if(action==0){
            require(cap>0 && (!fast || (a==USD && n.fast)));
            Pair storage p=assets[d][a];
            if(a!=USD){require(p.token!=address(0));_resolve(a,p);}
            bytes32 lane=keccak256(abi.encode(block.chainid,address(this),msg.sender,d,a));
            bytes32 identity=keccak256(abi.encode(lane,n,p,cap,fast,version+1));
            l.revisions[++l.version]=Revision(cap,0,fast,identity);
            if(l.state!=3)l.state=2;
        }else{
            require(version!=0 && cap==0 && !fast);
            if(action==1){
                if(l.revisions[version].activated==0)l.revisions[version].activated=uint64(block.timestamp);
            }else if(action==4)require(l.gross==0);
            else require(l.state!=3 || action==3);
            if(action==3 || action==1)l.isolated=action==3;
            l.state=action;
        }
        Revision storage v=l.revisions[l.version];
        emit RouteChange(msg.sender,d,a,l.version,l.state,v.cap,v.fast,v.identity);
    }
    function reserve(bytes32 id) external {
        Order memory o=ISignedOrigin(msg.sender).order(id);
        Lane storage l=lanes[msg.sender][o.source][o.asset];
        Network storage n=networks[o.source];
        require(o.sourceChain!=destinationChain && o.sourceChain!=0 && o.sourceTx!=0);
        require(o.application!=0 && o.emitter!=address(0) && o.nonce!=0);
        require(o.sourceToken!=address(0) && o.sourceSender!=address(0));
        if(o.routeVersion==0){
            // Independent funded settlement is never an alternative ingress to a Circle lane.
            require(o.asset!=USD && o.finality==0 && o.circleNonce==0 && o.maxFee==0 && o.burnAmount==0);
            _source(o,true);
            uint32 known=domainOf[o.sourceChain];
            require(networks[known].chain!=o.sourceChain || (o.source==known && lanes[msg.sender][known][o.asset].version==0));
            return;
        }
        Revision storage v=l.revisions[o.routeVersion];
        require(o.sourceChain==n.chain && !l.isolated);
        if(o.operator==address(0))require(v.activated!=0);
        else {
            require(l.state==1 && l.version==o.routeVersion);
            require((l.gross+=o.gross)<=v.cap);
        }
        require(o.finality==2000 || (o.finality==1000 && v.fast));
        if(o.asset==USD){
            require(o.emitter==n.messenger && o.sourceToken==n.token && o.payloadHash==0);
            require(o.burnAmount>=o.gross && o.maxFee<o.burnAmount && o.maxFee<=o.gross/10 && o.burnAmount-o.gross<=o.maxFee);
        }else{
            Pair storage p=assets[o.source][o.asset];
            _resolve(o.asset,p);
            require(o.emitter==SERVICE && o.sourceToken==p.token && o.payloadHash!=0);
            require(o.burnAmount==o.gross && o.maxFee==0);
        }
    }
    function release(bytes32 id) external {
        Order memory o=ISignedOrigin(msg.sender).order(id);
        if(o.routeVersion==0)_source(o,false);
        else lanes[msg.sender][o.source][o.asset].gross-=o.gross;
    }
    function _word(address a) private pure returns(bytes32){return bytes32(uint256(uint160(a)));}
    function validate(bytes32 id,bytes calldata m,address vault) external view returns(uint256,bytes32){
        Order memory o=ISignedOrigin(msg.sender).order(id);
        Lane storage l=lanes[msg.sender][o.source][o.asset];
        require(block.chainid==destinationChain && !l.isolated && l.revisions[o.routeVersion].identity!=0);
        require(uint32(bytes4(m[:4]))==1 && uint32(bytes4(m[4:8]))==o.source && uint32(bytes4(m[8:12]))==26);
        require(bytes32(m[44:76])==_word(o.emitter) && uint32(bytes4(m[140:144]))==o.finality);
        uint32 executed=uint32(bytes4(m[144:148]));
        require(executed==2000 || (o.finality==1000 && executed==1000));
        bytes32 caller=bytes32(m[108:140]);
        if(o.asset!=USD){
            _resolve(o.asset,assets[o.source][o.asset]);
            require(bytes32(m[76:108])==_word(SERVICE) && (caller==0 || caller==_word(vault)));
            require(m.length>148 && keccak256(m[148:])==o.payloadHash);
            return (o.gross,_callback(o));
        }
        require(m.length==408 && bytes32(m[76:108])==_word(TM) && caller==_word(vault));
        require(uint32(bytes4(m[148:152]))==1 && bytes32(m[152:184])==_word(o.sourceToken));
        require(bytes32(m[184:216])==_word(vault) && bytes32(m[376:408])==id);
        require(bytes32(m[248:280])==_word(o.sourceSender));
        uint256 charged=uint256(bytes32(m[312:344]));
        require(charged<=o.maxFee && uint256(bytes32(m[280:312]))==o.maxFee && uint256(bytes32(m[216:248]))==o.burnAmount);
        uint256 expiry=uint256(bytes32(m[344:376]));
        require(expiry==0 || expiry>block.number);
        return (o.burnAmount-charged,0);
    }
    function verifyQuorum(bytes32 d,bytes calldata sig) external view returns(address admin){
        require(sig.length==65*(ISignedOrigin(msg.sender).threshold()+1));
        admin=ECDSA.recover(d,sig[:65]);
        address previous=address(0);
        for(uint256 j=65;j<sig.length;j+=65){
            address current=ECDSA.recover(d,sig[j:j+65]);
            require(current>previous && current!=admin && ISignedOrigin(msg.sender).verifier(current));
            previous=current;
        }
    }
    function _callback(Order memory o) private view returns(bytes32){
        return keccak256(abi.encodeWithSignature("executeWithCrossChainToken(uint32,bytes,bytes32,address,uint256,uint32,bytes)",
            o.source,abi.encodePacked(o.sourceSender),assets[o.source][o.asset].tokenId,o.asset,o.gross,uint32(2000),abi.encode(o.id)));
    }
}`;
}

return {schema,orderType,registryInterface,registry};
})();
const m46=(()=>{
// limits.js
// All UI amounts are strings. Legacy three-column rows are already in base units.
function governanceLimits(c){
 return `
    mapping(address=>uint256) public recognized;
    mapping(address=>bool) public enabled;
    mapping(address=>uint8) public precision;
${c.unlimited?`    mapping(bytes32=>bool) public recognizedReference;
`:`    mapping(address=>uint256) public absoluteSingle;
    mapping(address=>uint256) public absoluteDay;
    mapping(bytes32=>bool) public recognizedReference;
    mapping(address=>uint256) public hardSingle;
    mapping(address=>uint256) public hardDay;
`}    mapping(address=>bytes32) public fundingVault;
    struct Brake {${c.amountType} one;${c.amountType} day;uint256 until;}
    mapping(address=>Brake) public brake;
    ${c.unlimited?'event OperatingLimits(address indexed asset,uint256 one,uint256 day,bool enabled);':'event Limits(address indexed asset,uint256 one,uint256 day,uint256 hardOne,uint256 hardDaily,bool enabled);'}
    event Restricted(address indexed asset,uint256 one,uint256 day,uint256 until,bytes32 reason);
    event Recognized(address indexed asset,uint256 amount,bytes32 indexed referenceId);
    event Recovered(address indexed asset,address indexed to,uint256 amount);
    event Funding(address indexed vault,address indexed asset,uint256 debited,uint256 credited);
    event Destination(address indexed vault,bytes32 fingerprint);
    function _read(address a) private view returns(uint256){
        if(a==address(0))return address(this).balance;
        require(a.codehash==tokenCode[a] && ITokenDecimals(a).decimals()==precision[a]);
        return IERC20(a).balanceOf(address(this));
    }
    function unreconciled(address a) external view returns(uint256){
        uint256 balance=_read(a);
        return balance>recognized[a]?balance-recognized[a]:0;
    }
    function _set(address a,uint256 one,uint256 day,bool active) private {
        require(accepted[a] && one>0 && one<=day${c.unlimited?'':' && one<=hardSingle[a] && day<=hardDay[a]'});
        maximum[a]=one;daily[a]=day;enabled[a]=active;
        ${c.unlimited?'emit OperatingLimits(a,one,day,active);':'emit Limits(a,one,day,hardSingle[a],hardDay[a],active);'}
    }
    function _asset(address a,uint256 one,uint256 day,uint8 decimals${c.unlimited?'':',uint256 ceiling,uint256 period'}) private {
        require(!accepted[a] && a!=address(this) && fundingVault[a]==0 && scanned[a]==0);
        ${c.arc?'require(a!=ARC_USDC);':''}
        if(a!=address(0)){
            require(a.code.length!=0);
            uint8 actual=ITokenDecimals(a).decimals();
            require(actual<=36 && (decimals==255 || actual==decimals));
            precision[a]=actual;
            tokenCode[a]=a.codehash;
            _read(a);
        }else precision[a]=18;
${c.unlimited?'':`        require(ceiling<=period && period<=type(uint128).max);
        absoluteSingle[a]=ceiling; absoluteDay[a]=period;
        hardSingle[a]=ceiling; hardDay[a]=period;
`}        accepted[a]=true;
        _set(a,one,day,true);
    }
    function effective(address a) public view returns(uint256 one,uint256 day){
        if(!enabled[a])return(0,0);
        one=maximum[a];day=daily[a];
        Brake storage b=brake[a];
        if(block.timestamp<b.until){
            if(one>b.one)one=b.one;
            if(day>b.day)day=b.day;
        }
    }
    function restrict(address a,${c.amountType} one,${c.amountType} day,uint256 until,bytes32 reason) external nonReentrant {
        require(msg.sender==guardian && enabled[a] && reason!=0 && one<=day);
        (uint256 m,uint256 d)=effective(a);
        require(one<=m && day<=d && until>block.timestamp && until<=block.timestamp+3 days && until>=brake[a].until);
        brake[a]=Brake(one,day,until);
        emit Restricted(a,one,day,until,reason);
    }
    ${c.rolling?`// Include every overlapping hour. The oldest bucket is conservative by < 1 hour.
    function rollingSpent(address a) public view returns(uint256 total){
        uint256 h=block.timestamp/1 hours;
        for(uint256 j=0;j<=24 && j<=h;j++)total+=spent[a][h-j];
    }`:''}
    function _charge(address a,uint256 n) private {
        (uint256 one,uint256 day)=effective(a);
        require(n>0 && n<=one && _read(a)>=recognized[a]);
        recognized[a]-=n;
        ${c.rolling?'require(rollingSpent(a)+n<=day);spent[a][block.timestamp/1 hours]+=n;':'require((spent[a][block.timestamp/1 days]+=n)<=day);'}
    }
    mapping(address=>bool) public depositSource;
    event SourcePermission(address indexed source,bool enabled);
    event DepositCredit(address indexed source,address indexed token,bytes32 indexed ref,uint256 amount);
    // Only new, exact inflows from the caller. No data path to recognize donations.
    function creditDeposits(address a,uint256[] calldata amounts,bytes32[] calldata refs) external payable nonReentrant {
        require(!paused && depositSource[msg.sender] && enabled[a]);
        require(refs.length>0 && refs.length<=64 && refs.length==amounts.length);
        uint256 total;
        for(uint256 i=0;i<refs.length;++i){
            bytes32 ref=refs[i];
            require(ref!=0 && amounts[i]>0 && !recognizedReference[ref]);
            recognizedReference[ref]=true;
            total+=amounts[i];
            emit DepositCredit(msg.sender,a,ref,amounts[i]);
            emit Recognized(a,amounts[i],ref);
        }
        if(a==address(0))require(msg.value==total);
        else{
            require(msg.value==0);
            uint256 beforeVault=_read(a);
            uint256 beforeSender=IERC20(a).balanceOf(msg.sender);
            IERC20(a).safeTransferFrom(msg.sender,address(this),total);
            require(_read(a)==beforeVault+total && IERC20(a).balanceOf(msg.sender)+total==beforeSender);
        }
        require((recognized[a]+=total)<=_read(a));
    }
    function _policy(Proposal memory p) private {
        address a=p.target;Action k=p.action;
        ${c.arc?'':`if(k==Action.PairVault){
            require(a.code.length!=0 && ITreasuryTarget(a).owner()==address(this));
            require(pairedVault==address(0) || ITreasuryTarget(pairedVault).owner()!=address(this));
            _direct(a);
            pairedVault=a;
            _checkRoster();
            emit Paired(a);
            return;
        }`}
        if(k==Action.DepositSource){
            require(a!=address(0) && a!=address(this) && p.value<=1 && (!paused || p.value==0));
            depositSource[a]=p.value==1;
            emit SourcePermission(a,p.value==1);
        }else if(k==Action.Register){
${c.unlimited?`            require(p.data.length==64);
            (uint8 decimals,uint256 day)=abi.decode(p.data,(uint8,uint256));
            require(decimals<=36);
            _asset(a,p.value,day,decimals);
`:`            (uint8 decimals,uint256 day,uint256 ceiling,uint256 period)=abi.decode(p.data,(uint8,uint256,uint256,uint256));
            require(decimals<=36 && period<=${c.newCap} * uint256(10)**decimals);
            _asset(a,p.value,day,decimals,ceiling,period);
        }else if(k==Action.Ceilings){
            uint256 day=abi.decode(p.data,(uint256));
            require(p.value<=day && p.value<=absoluteSingle[a] && day<=absoluteDay[a]);
            hardSingle[a]=p.value;
            hardDay[a]=day;
            _set(a,maximum[a],daily[a],enabled[a]);
`}        }else if(k==Action.Configure){
            ${c.unlimited?'require(p.data.length==32);\n            ':''}_set(a,p.value,abi.decode(p.data,(uint256)),enabled[a]);
        }else if(k==Action.Activate){
            require(p.value<=1 && enabled[a]!=(p.value==1));
            // No debts accrue here. Unexecuted payments expire with this epoch.
            _read(a);
            _set(a,maximum[a],daily[a],p.value==1);
        }else if(k==Action.Recognize){
            require(accepted[a] && p.value>0 && (recognized[a]+=p.value)<=_read(a) && p.data.length==32 && bytes32(p.data)!=0);
            require(!recognizedReference[bytes32(p.data)]);
            recognizedReference[bytes32(p.data)]=true;
            emit Recognized(a,p.value,bytes32(p.data));
        }else if(k==Action.FundingRoute){
            require(p.value<=1 && !accepted[a] && a!=address(this));
            if(p.value==1){
                _direct(a);
                require(ITreasuryTarget(a).owner()==address(this));
                fundingVault[a]=a.codehash;
            }else delete fundingVault[a];
            emit Destination(a,fundingVault[a]);
        }else revert();
    }
    function _recover(Proposal memory p) private {
        address a=p.target;
        require(!accepted[a] && a!=address(this) && a.code.length>0 && p.value!=0);
        ${c.arc?'require(a!=ARC_USDC);':''}
        require(ITokenDecimals(a).decimals()<=36);
        _transfer(a,p.replacement,p.value);
        emit Recovered(a,p.replacement,p.value);
    }
    function _fund(Proposal memory p) private {
        address a=p.target;address dest=p.replacement;
        require(fundingVault[dest]!=0 && dest.codehash==fundingVault[dest]);
        ITreasuryTarget vault=ITreasuryTarget(dest);
        require(vault.owner()==address(this));
        uint256 n=p.value;
        _charge(a,n);
        address token=a;
        uint256 credit=n;
        ${c.arc?'if(a==address(0)){require(n%1e12==0);token=ARC_USDC;credit=n/1e12;}':''}
        uint256 beforeVault=vault.accounted(token);
        uint256 beforeBalance=vault.getVaultBalance(token);
        uint256 beforeFrom=_read(a);
        if(a==address(0))vault.fundCapital{value:n}(token,credit);
        else{
            IERC20 t=IERC20(a);
            require(t.allowance(address(this),dest)==0);
            t.forceApprove(dest,n);
            vault.fundCapital(token,n);
            t.forceApprove(dest,0);
            require(t.allowance(address(this),dest)==0);
        }
        require(_read(a)+n==beforeFrom && vault.getVaultBalance(token)==beforeBalance+credit);
        require(vault.accounted(token)==beforeVault+credit && dest.codehash==fundingVault[dest]);
        emit Funding(dest,a,n,credit);
    }`;
}

return {governanceLimits};
})();
const m47=(()=>{
// governance.js
const {registry}=m45;
const {governanceLimits}=m46;
const {controlMethods}=m32;
// No arbitrary self-execution. Only named governance actions can mutate the policy.
function governance(c) {
  return `
${c.arc?registry(c):''}
interface ITokenDecimals {function decimals() external view returns(uint8);}
interface ITreasuryTarget {
    function evidence() external view returns(address);
    function independent(address account) external view returns(bool);
    function verifier(address account) external view returns(bool);
    function getVaultBalance(address a) external view returns(uint256);
    function accounted(address a) external view returns(uint256);
    function fundCapital(address a,uint256 n) external payable;
    function controlReceipt() external view returns(bytes32);
    function owner() external view returns(address);
    function pendingOwner() external view returns(address);
    function isOperator(address) external view returns(bool);
    function authorizedDepositors(address) external view returns(bool);
    function turboFeeBps() external view returns(uint256);
    function broadPause() external view returns(bool);
    function stops() external view returns(uint256);
}
contract ${c.name} is ReentrancyGuard {
    using SafeERC20 for IERC20;
    enum Action { Transfer, Call, AddSigner, RemoveSigner, ReplaceSigner, Threshold, Route, Guardian, Resume, Register, Configure, Activate, Recognize, Recover, FundingRoute, Fund, Ceilings, DepositSource${c.arc?'':', PairVault'} }
    struct Proposal {
        Action action;
        address target;
        address replacement;
        uint256 value;
        bytes data;
        uint256 epoch;
        uint256 votes;
        uint256 ready;
        uint256 expires;
        address proposer;
        bool closed;
    }
    mapping(uint256 => Proposal) private proposals;
    mapping(uint256 => mapping(address => bool)) public approved;
    mapping(address => bool) public signer;
    mapping(address => mapping(bytes4 => bool)) public route;
    mapping(address=>mapping(bytes4=>bytes32)) public pinned;
    mapping(uint256=>bytes32) public proposedCode;
    mapping(uint256=>bytes32) public proposedReceipt;
    mapping(address=>bytes32) private scanned;
    mapping(address=>bytes32) public tokenCode;
    function treasuryAuthority() external pure returns(bytes32){return keccak256("${c.authority}");}
    mapping(address => bool) public accepted;
    mapping(address => mapping(uint256 => uint256)) public spent;
    mapping(address => uint256) public maximum;
    mapping(address => uint256) public daily;
    uint256 public epoch = 1;
    uint256 public threshold = ${c.threshold};
    uint256 public count;
    uint256 public sequence;
    address public guardian = ${c.guardian};
    bool public paused;
${c.unlimited?'    bool public constant UNLIMITED_STRUCTURAL_CAPACITY=true;\n':''}    bool public constant ROLLING=${c.rolling};
    uint256 public constant DELAY = ${c.delay};
    uint256 public constant TTL = ${c.ttl};
    event Proposed(uint256 indexed id, address indexed proposer, Action action, address target, address replacement, uint256 value, bytes data, uint256 epoch, uint256 expires);
    event Vote(uint256 indexed id, address indexed signer, bool approved, uint256 ready);
    event Cancelled(uint256 indexed id, address indexed by);
    event Executed(uint256 indexed id, address indexed by);
    event Policy(uint256 indexed epoch, uint256 threshold, uint256 count);
    event Membership(address indexed account, bool active);
    event Route(address indexed target, bytes4 selector, bool enabled);
    event Emergency(address indexed guardian, bool paused);
    event Payment(address indexed token, address indexed recipient, uint256 amount);
    event Received(address indexed from, uint256 amount);

    ${c.arc?'address constant ARC_USDC=0x3600000000000000000000000000000000000000;':''}
    ${c.arc?'TreasuryRouteRegistry public directory;':''}
    constructor() {
        ${c.arc?'directory=new TreasuryRouteRegistry();':''}
        require(block.chainid == ${c.chain});
${c.signers.map(a=>'        _member('+a+', true);').join('\n')}
        require(threshold >= 2 && threshold <= count);
        _asset(address(0), ${c.max}, ${c.daily},18${c.unlimited?'':','+c.hardMax+','+c.hardDaily});
${c.tokens.map(t=>'        _asset('+(c.unlimited?t.slice(0,4):t).join(', ')+');').join('\n')}
${c.routes.map(t=>'        _route('+(c.unlimited?t.slice(0,4):t).join(', ')+', true);').join('\n')}
        emit Policy(epoch, threshold, count);
    }
    receive() external payable { emit Received(msg.sender, msg.value); }
    modifier member() { require(signer[msg.sender]); _; }
    // Bounded by the 32 signer limit. Check both directions at binding,
    // migration, and every privileged change to either roster.
    address[] private members;
    address public pairedVault;
    ${c.arc?'':'event Paired(address indexed vault);'}
    function _separate(address who) private view {
        address b=pairedVault;
        if(b==address(0) || ITreasuryTarget(b).owner()!=address(this))return;
        require(ITreasuryTarget(b).independent(who));
        require(!ITreasuryTarget(ITreasuryTarget(b).evidence()).verifier(who));
    }
    function _checkRoster() private view {
        _separate(guardian);
        for(uint256 j=0;j<members.length;++j)_separate(members[j]);
    }
    function _track(address a,bool yes) private {
        if(yes){
            _separate(a);
            members.push(a);
        }else{
            for(uint256 i=0;i<members.length;++i)if(members[i]==a){
                members[i]=members[members.length-1];members.pop();return;
            }
            revert();
        }
    }
    function _member(address a,bool yes) private {
        require(a != address(0) && a != address(this) && signer[a] != yes && (!yes || a!=guardian));
        _track(a,yes);
        signer[a] = yes;
        if (yes) count++; else count--;
        emit Membership(a,yes);
    }
    ${governanceLimits(c)}
    // Reject delegation opcodes on enrollment. PUSH operands are data, not instructions.
    // solc can place a referenced constant between INVALID and the IPFS
    // trailer. Never interpret the digest bytes as executable instructions.
    function _trailer(bytes memory code,uint256 start) private pure returns(bool){
        uint256 tail=code.length-start;
        if(tail!=53 && tail!=85)return false;
        bytes32 first;
        assembly ("memory-safe") { first := mload(add(add(code,32),start)) }
        if(tail==85){
            if(first!=keccak256("Turbo Bridge"))return false;
            start+=32;
        }
        bytes10 prefix;
        bytes7 suffix;
        assembly ("memory-safe") {
            prefix := mload(add(add(code,32),start))
            suffix := mload(add(add(code,74),start))
        }
        return prefix==hex"a2646970667358221220" && suffix==hex"64736f6c634300"
            && code[start+51]==0 && code[start+52]==0x33;
    }
    function _direct(address a) private view {
        bytes memory code=a.code;
        for(uint256 j=0;j<code.length;++j){
            uint8 op=uint8(code[j]);
            if(op==0xfe && _trailer(code,j+1))break;
            require(op!=0xf4 && op!=0xf2);
            if(op>=0x60 && op<=0x7f)j+=op-0x5f;
        }
    }
    function _length(bytes4 k) private pure returns(uint256) {
${Object.entries(controlMethods(c.unlimited)).map(([sig,n])=>'        if(k==bytes4(keccak256("'+sig+'")))return '+(4+32*n)+';').join('\n')}
        return 0;
    }
    function _route(address a,bytes4 selector,bool yes) private {
        require(a != address(this) && !accepted[a] && selector != bytes4(0));
        ${c.arc?'require(a != 0x3600000000000000000000000000000000000000);':''}
        if(yes){
            require(a.code.length>0 && _length(selector)!=0);
            if(scanned[a]!=a.codehash){_direct(a);scanned[a]=a.codehash;}
            ITreasuryTarget(a).controlReceipt();
            pinned[a][selector]=a.codehash;
        } else delete pinned[a][selector];
        require(selector != IERC20.transfer.selector && selector != IERC20.approve.selector && selector != IERC20.transferFrom.selector);
        route[a][selector]=yes;
        emit Route(a,selector,yes);
    }
    function proposal(uint256 id) external view returns(Proposal memory) { return proposals[id]; }
    function pending(uint256 id) public view returns(bool) {
        Proposal storage p=proposals[id];
        return !p.closed && p.epoch==epoch && block.timestamp < p.expires;
    }
    function propose(Action action,address target,address replacement,uint256 value,bytes calldata data) external member nonReentrant returns(uint256 id) {
        if(action==Action.Call){
            require(value==0 && replacement==address(0) && data.length>=4);
            bytes4 k=bytes4(data[:4]);
            require(route[target][k] && pinned[target][k]==target.codehash && data.length==_length(k));
        }
        if(action==Action.Route)require(data.length==4 && value<=1 && (value==0 || target.code.length>0));
        id=++sequence;
        if(action==Action.Call)proposedReceipt[id]=ITreasuryTarget(target).controlReceipt();
        if(action==Action.Fund)proposedCode[id]=replacement.codehash;
        if(${c.arc?'':'action==Action.PairVault || '}action==Action.Route || action==Action.Call || action==Action.Register || action==Action.FundingRoute || action==Action.Recover)proposedCode[id]=target.codehash;
        uint256 expiry=block.timestamp+TTL;
        proposals[id]=Proposal(action,target,replacement,value,data,epoch,0,0,expiry,msg.sender,false);
        emit Proposed(id,msg.sender,action,target,replacement,value,data,epoch,expiry);
    }
    function approve(uint256 id) external member nonReentrant {
        require(pending(id) && !approved[id][msg.sender]);
        Proposal storage p=proposals[id];
        approved[id][msg.sender]=true;
        if (++p.votes == threshold) p.ready=block.timestamp+DELAY;
        emit Vote(id,msg.sender,true,p.ready);
    }
    function revoke(uint256 id) external member nonReentrant {
        require(pending(id) && approved[id][msg.sender]);
        Proposal storage p=proposals[id];
        approved[id][msg.sender]=false;
        if (--p.votes < threshold) p.ready=0;
        emit Vote(id,msg.sender,false,p.ready);
    }
    function cancel(uint256 id) external nonReentrant {
        require(pending(id) && ((msg.sender==guardian && proposals[id].action==Action.Transfer) || msg.sender==proposals[id].proposer));
        proposals[id].closed=true;
        emit Cancelled(id,msg.sender);
    }
    function pause() external nonReentrant {
        require(msg.sender==guardian && !paused);
        paused=true;
        ++epoch;
        emit Emergency(guardian,true);
    }
    function _send(address a,address to,uint256 n) private {
        _charge(a,n);
        _transfer(a,to,n);
        emit Payment(a,to,n);
    }
    function _transfer(address a,address to,uint256 n) private {
        require(to!=address(0) && to!=address(this));
        if (a==address(0)) {
            (bool ok,)=to.call{value:n}("");
            require(ok);
        } else {

            IERC20 token=IERC20(a);
            uint256 beforeFrom=token.balanceOf(address(this));
            uint256 beforeTo=token.balanceOf(to);
            token.safeTransfer(to,n);
            require(token.balanceOf(to)==beforeTo+n && token.balanceOf(address(this))+n==beforeFrom);
        }
    }
    function _checkedCall(Proposal memory p) private {
        address a=p.target;
        ITreasuryTarget target=ITreasuryTarget(a);
        bytes4 k=bytes4(p.data);
        require(route[a][k] && a.codehash==pinned[a][k] && a.code.length!=0 && p.data.length==_length(k));
        bytes32 expected=keccak256(abi.encode(target.controlReceipt(),address(this),keccak256(p.data)));
        (bool ok,bytes memory result)=a.call(p.data);
        require(ok && result.length==0 && target.controlReceipt()==expected && a.codehash==pinned[a][k]);
        uint256 value;
        if(p.data.length>=36){
            bytes memory data=p.data;
            assembly ("memory-safe") { value := mload(add(data,36)) }
        }
        address user=address(uint160(value));
        ${c.arc?`if(k==bytes4(keccak256("bindVault(address)"))){
            require(a==address(directory) && pairedVault==address(0));
            pairedVault=user;
            _checkRoster();
        }else `:''}if(k==bytes4(keccak256("acceptOwnership()")) && pairedVault==address(0)){
            pairedVault=a;
            _checkRoster();
        }else if(k==bytes4(keccak256("acceptOwnership()"))){require(a==pairedVault);_checkRoster();}
        if(pairedVault!=address(0) && (k==bytes4(keccak256("setRole(uint8,address,bool)")) ||
            k==bytes4(keccak256("addOperator(address)")) || k==bytes4(keccak256("addAuthorizedDepositor(address)")) ||
            k==bytes4(keccak256("rotate(address,address,uint256)"))))_checkRoster();
        if(k==bytes4(keccak256("pause()")))require(target.stops()&63==63);
        if(k==bytes4(keccak256("unpause()")))require(!ITreasuryTarget(a).broadPause());
        if(k==bytes4(keccak256("transferOwnership(address)")))require(target.pendingOwner()==user);
        if(k==bytes4(keccak256("acceptOwnership()")))require(target.owner()==address(this));
        if(k==bytes4(keccak256("setTurboFeeBps(uint256)")))require(target.turboFeeBps()==value);
        if(k==bytes4(keccak256("addOperator(address)")))require(target.isOperator(user));
        if(k==bytes4(keccak256("removeOperator(address)")))require(!target.isOperator(user));
        if(k==bytes4(keccak256("addAuthorizedDepositor(address)")))require(target.authorizedDepositors(user));
        if(k==bytes4(keccak256("removeAuthorizedDepositor(address)")))require(!target.authorizedDepositors(user));
    }
    function execute(uint256 id) external nonReentrant {
        Proposal memory p=proposals[id];
        require(pending(id) && p.votes>=threshold && block.timestamp>=p.ready);
        proposals[id].closed=true;
        Action k=p.action;
        address a=p.target;
        if (k==Action.Transfer) {
            require(!paused);
            _send(a,p.replacement,p.value);
        } else if (k==Action.Call) {
            // Revocation alone may cross a changed control receipt. A compromised
            // guardian must not be able to veto removal by repeatedly pausing.
            bool revokeRole;
            if(bytes4(p.data)==bytes4(keccak256("setRole(uint8,address,bool)")) && p.data.length==100){
                bytes memory payload=p.data;
                assembly ("memory-safe") { revokeRole := iszero(mload(add(payload,100))) }
            }
            if(paused && !revokeRole){
                bytes4 selector=bytes4(p.data);
                require(selector==bytes4(keccak256("pause()")) ||
                    selector==bytes4(keccak256("removeOperator(address)")) ||
                    selector==bytes4(keccak256("removeAuthorizedDepositor(address)")) ||
                    selector==bytes4(keccak256("unlockLiquidity(address,uint256,bytes32)")) ||
                    selector==bytes4(keccak256("schedule(bytes32)")) ||
                    selector==bytes4(keccak256("approveRecovery(bytes32,address,uint256,bytes32)")) ||
                    selector==bytes4(keccak256("correctBinding(bytes32,bytes32,bytes32)")));
            }
            require(a.codehash==proposedCode[id]);
            require(revokeRole || ITreasuryTarget(a).controlReceipt()==proposedReceipt[id]);
            _checkedCall(p);
            emit Policy(++epoch,threshold,count);
        } else if(k==Action.Fund){
            require(!paused && proposedCode[id]==p.replacement.codehash);
            _fund(p);
        } else if(k==Action.Recover){
            require(!paused && proposedCode[id]==a.codehash);
            _recover(p);
        } else {
            if(k>=Action.Register){
                if(${c.arc?'':'k==Action.PairVault || '}k==Action.Register || (k==Action.FundingRoute && p.value==1))require(proposedCode[id]==a.codehash);
                _policy(p);
            }
            if (k==Action.AddSigner) _member(a,true);
            if (k==Action.RemoveSigner) _member(a,false);
            if (k==Action.ReplaceSigner) { _member(a,false); _member(p.replacement,true); }
            if (k==Action.Threshold) threshold=p.value;
            if (k==Action.Route) {
                require(p.value==0 || a.codehash==proposedCode[id]);
                _route(a,bytes4(p.data),p.value==1);
            }
            if (k==Action.Guardian) { require(a!=address(0) && a!=address(this) && !signer[a]); _separate(a); guardian=a; emit Emergency(a,paused); }
            if (k==Action.Resume) { require(paused); paused=false; emit Emergency(guardian,false); }
            require(threshold>=2 && threshold<=count && count<=32);
            emit Policy(++epoch,threshold,count);
        }
        emit Executed(id,msg.sender);
    }
}`;
}

return {governance};
})();
const m48=(()=>{
// control.js
// All time-locked changes are bound to their complete ABI calldata and the current policy epoch.
function controls(c){
 return `
    enum Domain { Intents, Reservations, Fulfillments, Deposits, Withdrawals, Rebalancing, Settlement, Reimbursement, Recovery }
    uint256 public stops=63;
    uint256 private incident;
    bool public broadPause=true;
    uint256 private generation;
    event Incident(uint8 indexed domain,bool blocked,bytes32 reason,address indexed actor);
    uint256 public policyVersion=1;
    uint256 public permissionEpoch=1;
    uint256 public feeVersion=1;
    uint256 public feeLimit=${c.cap};
    uint256 public lifetime=MAX_LIFETIME;
    uint256 public constant POLICY_DELAY=${c.policyDelay};
    mapping(bytes32=>uint256) public eta;
    mapping(address=>uint256) public outstanding;
    function depositLimit(address a) external view returns(uint256){return policies[a].deposit?policies[a].limits[7]:0;}
    mapping(address=>bool) public closed;
    bytes32 public controlReceipt;
    event Breaker(uint256 previous,uint256 current,address indexed caller);
    event Scheduled(bytes32 indexed key,uint256 ready);
    event Risk(address indexed asset,uint256 indexed version,uint256[10] beforePolicy,uint256[10] afterPolicy);
    event Closed(address indexed asset);
    event GlobalPolicy(uint256 version,uint256 oldFee,uint256 newFee,uint256 oldLife,uint256 newLife);
    function _active(uint256 mask) private view {require(stops & mask==0);}
    modifier open(uint256 mask){_active(mask);_;}
    function _stable() private view {require(!_reentrancyGuardEntered());}
    modifier stable(){_stable();_;}
    function _receipt() private {controlReceipt=keccak256(abi.encode(controlReceipt,msg.sender,keccak256(msg.data)));}
    function paused() external view returns(bool){return stops!=0;}
    function _stop(uint256 next) private {
        emit Breaker(stops,next,msg.sender);
        if((next & ~stops)!=0)++permissionEpoch;
        stops=next;
        emit Halt(msg.sender,next!=0);
        _receipt();
    }
    function pause() external stable {
        require(roles[Role.Guardian][msg.sender]||msg.sender==owner);
        broadPause=true;
        emit Incident(9,true,keccak256("exposure freeze"),msg.sender);
        _stop(stops|63);
    }
    function unpause() external {
        _checkOwner();
        broadPause=false;
        emit Incident(9,false,keccak256("resume exposure"),msg.sender);
        _stop(incident);
    }
    function setStop(uint8 domain,bool stop) external {respond(domain,stop,keccak256("manual control"));}
    function respond(uint8 domain,bool stop,bytes32 reason) public stable {
        require(reason!=0 && domain<9 && (msg.sender==owner || (stop && roles[Role.Guardian][msg.sender])));
        uint256 bit=1<<domain;
        incident=stop?incident|bit:incident & ~bit;
        emit Incident(domain,stop,reason,msg.sender);
        _stop(stop?stops|bit:stops & ~bit);
    }
    function consumeChange(address principal,bytes32 hash,bool rotation) external stable {
        require(msg.sender==address(evidence) && principal==owner);
        if(hash==0)++policyVersion;else _wait(hash);
        ++permissionEpoch;
        if(rotation)++generation;
    }

    function independent(address a) external view returns(bool){
        return a!=owner && a!=pendingOwner && occupied[a]==0 && a!=address(this);
    }
    function schedule(bytes32 callHash) external governance {
        bytes32 key=keccak256(abi.encode(callHash,policyVersion,owner));
        eta[key]=block.timestamp+POLICY_DELAY;
        emit Scheduled(key,eta[key]);
    }
    function _delay() private {_wait(keccak256(msg.data));}
    function _wait(bytes32 hash) private {
        bytes32 key=keccak256(abi.encode(hash,policyVersion,owner));
        require(eta[key]>0 && block.timestamp>=eta[key] && block.timestamp<eta[key]+7 days);
        delete eta[key];
        ++policyVersion;
    }
    function updateGlobal(uint256 cap,uint256 life) external governance {
        _delay();
        require(cap<=MAX_FEE && life>0 && life<=30 days);
        emit GlobalPolicy(policyVersion,feeLimit,cap,lifetime,life);
        feeLimit=cap;lifetime=life;
        ++feeVersion;
    }
    event AssetControl(address indexed token,${c.unlimited?'':'uint256 ceiling,'}bool fulfillment);
    function addAsset(address a,uint8 decimals,${c.unlimited?'':'uint128 ceiling,'}bytes32 fingerprint) external governance {
        _delay();
        Policy storage p=policies[a];
        require(a.code.length>0 && a!=address(this) && ${c.unlimited?'!p.enrolled':'p.single==0 && ceiling>0'} && a.codehash==fingerprint && decimals<=36);
        require(IMetadata(a).decimals()==decimals);
        tokenHash[a]=fingerprint;
        _balance(a,address(this));
        p.decimals=decimals;
        p.deposit=true;
        p.withdraw=true;
        ${c.unlimited?'p.enrolled=true;':'p.single=ceiling;'}
        // Zero operating limits until the governance risk policy is executed.
        emit AssetControl(a,${c.unlimited?'':'ceiling,'}false);
    }
    function setFulfillment(address a,bool enabled) external governance {
        _delay();
        Policy storage p=policies[a];
        require(!closed[a] && ${c.unlimited?'p.enrolled':'p.single!=0'} && (!enabled || p.limits[5]>0));
        p.fulfill=enabled;
        ++permissionEpoch;
        emit AssetControl(a,${c.unlimited?'':'p.single,'}enabled);
    }
    function applyRisk(address a,uint256[10] calldata x) external {
        require(msg.sender==address(evidence));
        Policy storage p=policies[a];
        Book storage b=_books[a];
        if(closed[a]){
            for(uint256 j=0;j<7;j++)require(x[j]==p.limits[j]);
        }
        require(${c.unlimited?'p.enrolled':'x[7]<=p.single && x[8]<=p.single && x[5]<=p.single'});
        require(b.locked+b.pending<=x[3] && b.pending<=x[4]);
        if(outstanding[a]!=0){
            require(x[0]==p.limits[0] && x[4]>=p.limits[4] && x[5]>=p.limits[5] && x[6]>=p.limits[6] && x[9]>=p.limits[9]);
        }
        emit Risk(a,policyVersion,p.limits,x);
        p.limits=x;
    }
    function reduceExposure(address a,uint256 cap) external only(Role.Guardian) stable {
        Policy storage p=policies[a];
        require(!closed[a] && cap<p.limits[3] && cap>=_books[a].locked+_books[a].pending);
        uint256[10] memory old=p.limits;
        _receipt();
        p.limits[3]=cap;
        emit Risk(a,++policyVersion,old,p.limits);
    }
    function closeAsset(address a) external governance {
        _delay();
        require(!closed[a] && ${c.unlimited?'policies[a].enrolled':'policies[a].single>0'} && outstanding[a]==0 && _books[a].locked==0 && _books[a].pending==0);
        require(policies[a].limits[7]>0 && policies[a].limits[8]>0);
        closed[a]=true;
        policies[a].limits[0]=0;
        policies[a].limits[2]=0;
        policies[a].deposit=false;
        policies[a].fulfill=false;
        policies[a].withdraw=true;
        emit Closed(a);
    }
`;
}

return {controls};
})();
const m49=(()=>{
// quorum.js
// A non-custodial verifier. There is no path from this component to an asset transfer.
function quorum(c){
 return `
    mapping(address=>bool) public verifier;
    mapping(uint256=>address) public emitter;
    uint256 public threshold=${c.quorum};
    uint256 public count=${c.verifiers.length};
    mapping(bytes32=>uint256) public limit;${c.unlimited?'\n    mapping(bytes32=>bool) public hasLimit;':''}
    mapping(bytes32=>uint256) public exposure;
    mapping(bytes32=>uint256) private orderFeeVersion;
    mapping(bytes32=>bytes32) public reservedNonce;
    mapping(bytes32=>bytes32) public approval;
    bytes32 public controlReceipt;
    event Verifiers(address indexed oldKey,address indexed newKey,uint256 quorum);
    event ScopeLimit(bytes32 indexed scope,uint256 previous,uint256 current);
    event RecoveryApproved(bytes32 indexed id,address indexed from,uint256 amount,bytes32 provenance);
    function _policy() private {
        IReview(vault).consumeChange(msg.sender,keccak256(msg.data),msg.sig==this.rotate.selector);
    }
    function _record() private {
        controlReceipt=keccak256(abi.encode(controlReceipt,msg.sender,keccak256(msg.data)));
    }
    modifier policy(){_policy();_;_record();}
    function updateRisk(address a,uint256[10] calldata x) external policy {
${c.unlimited?'':'        for(uint256 j=0;j<10;j++)require(x[j]<=type(uint128).max);'}
        require(x[7]>0 && x[8]>0 && x[9]>=x[8]);
        if(!IReview(vault).closed(a)){
            require(x[2]<=x[0] && x[0]<=x[1]);
            require(x[3]>=x[4] && x[4]>=x[5] && x[6]>=x[5] && x[9]>=x[5]);
        }
        IReview(vault).applyRisk(a,x);
    }
    function rotate(address previous,address next,uint256 quorum) external policy {
        if(previous!=address(0)){require(verifier[previous]);verifier[previous]=false;--count;}
        if(next!=address(0)){
            require(!verifier[next] && next!=previous && IReview(vault).independent(next));
            verifier[next]=true;++count;
        }

        require(quorum>=2 && quorum<=count && count<=8);
        threshold=quorum;
        emit Verifiers(previous,next,quorum);
    }
    function setScope(address asset,uint8 kind,bytes32 key,uint256 cap) external policy {
${c.unlimited?`        require(kind<3 && key!=0);
        bytes32 scope=keccak256(abi.encode(asset,kind,key));
        emit ScopeLimit(scope,limit[scope],cap);
        hasLimit[scope]=true;
        limit[scope]=cap;
`:`        require(kind<3 && cap<=type(uint128).max);
        bytes32 scope=keccak256(abi.encode(asset,kind,key));
        emit ScopeLimit(scope,limit[scope]==0?type(uint256).max:limit[scope]-1,cap);
        limit[scope]=cap+1;
`}    }
    function approveRecovery(bytes32 id,address from,uint256 amount,bytes32 provenance) external policy {
        require(from!=address(0) && amount!=0 && provenance!=0 && orders[id].id!=0);
        approval[id]=keccak256(abi.encode(from,amount,provenance));
        emit RecoveryApproved(id,from,amount,provenance);
    }
    function recover(bytes32 id,address from,uint256 n,bytes32 provenance) external onlyVault {
        require(approval[id]==keccak256(abi.encode(from,n,provenance)));
        delete approval[id];
    }
    function _reserve(Order memory o,uint256 cap,bool add) private {
        bytes32[3] memory keys=[o.application,bytes32(o.sourceChain),bytes32(uint256(uint160(o.operator)))];
        for(uint8 i=0;i<3;i++){
            bytes32 scope=keccak256(abi.encode(o.asset,i,keys[i]));
            if(add){
                uint256 ceiling=limit[scope];
                require((exposure[scope]+=o.gross)<=(${c.unlimited?'hasLimit[scope]?ceiling:cap':'ceiling==0?cap:ceiling-1'}));
            }else exposure[scope]-=o.gross;
        }
    }
    function release(bytes32 id,bool paid) external onlyVault {
        Order memory o=orders[id];
        _reserve(o,0,false);
        ${c.cctp?'registry.release(id);':'_source(o,false);'}
        if(paid){
            receipts[keccak256(abi.encode(TURBO,id,vault))].received=o.fee;
            earnedByModule[o.asset][TURBO]+=o.fee;
        }
    }
${c.cctp?'':`    function _verifyQuorum(bytes32 d,bytes calldata sig) private view returns(address admin){
        require(sig.length==65*(threshold+1));
        admin=ECDSA.recover(d,sig[:65]);
        address previous;
        for(uint256 j=65;j<sig.length;j+=65){
            address current=ECDSA.recover(d,sig[j:j+65]);
            require(current>previous && current!=admin && verifier[current]);
            previous=current;
        }
    }`}`;
}

return {quorum};
})();
const m50=(()=>{
// evidence.js
const {sources}=m44;
const {ledger}=m37;
const {quorum}=m49;
// The evidence contract has no spending authority. Only the deploying vault can consume orders.
const {schema,orderType,registryInterface}=m45;

function evidence(c){
 return `
${orderType}
${c.cctp?registryInterface(c):''}
interface IReview {
    function closed(address a) external view returns(bool);
    function applyRisk(address a,uint256[10] calldata x) external;
    function owner() external view returns(address);
    function intentState(bytes32 id) external view returns(uint8);

    function register(bytes32,address,address,address,uint256,uint256,uint256) external returns(uint256,uint256);
    function roles(uint8,address) external view returns(bool);
    function permissionEpoch() external view returns(uint256);
    function feeBps(address,bytes32) external view returns(uint256);
    function feeLimit() external view returns(uint256);
    function feeVersion() external view returns(uint256);
    function depositLimit(address) external view returns(uint256);
    function stops() external view returns(uint256);
    function accounted(address a) external view returns(uint256);

    function consumeChange(address principal,bytes32 hash,bool rotation) external;
    function independent(address a) external view returns(bool);
}
contract TreasuryEvidence {
    ${c.cctp?'':sources(false,c.arc)}
    ${quorum(c)}
    ${ledger(c)}
    address public immutable vault;
    bytes32 public immutable separator;
    bytes32 public constant TYPEHASH=keccak256("${schema}");
    mapping(bytes32=>bool) public consumed;
    mapping(bytes32=>bool) public nonces;
    mapping(bytes32=>Order) private orders;
    ${c.cctp?'IRouteBook public registry; bytes32 private registryCode;':''}
    mapping(bytes32=>bytes32) public expected;
    mapping(bytes32=>bytes32) public assigned;
    event Bound(bytes32 indexed id,bytes32 indexed operation,bytes32 indexed digest,address signer);
    event Replaced(bytes32 indexed id,bytes32 indexed previous,bytes32 indexed next);
    event MessageBound(bytes32 indexed id,bytes32 indexed nonce);
    event RouteStatus(uint32 indexed domain,bool enabled);
    function _role(uint8 role,address account) private view returns(bool){
        return IReview(vault).roles(role,account);
    }
    function _sync(address a) private view {IReview(vault).accounted(a);}
    function _stops() private view returns(uint256){return IReview(vault).stops();}
    modifier onlyVault(){require(msg.sender==vault);_;}
    constructor(${c.cctp?'address initialOwner':''}){
        vault=msg.sender;
${c.verifiers.map(v=>'        verifier['+v+']=true;').join('\n')}
${c.emitters.map(([id,v])=>'        emitter['+id+']='+v+';').join('\n')}
        separator=keccak256(abi.encode(
            keccak256("EIP712Domain(string name,string version,uint256 chainId,address verifyingContract)"),
            keccak256("ContractForge Treasury"),keccak256("4"),block.chainid,msg.sender));
${c.cctp?`        address directory=IRouteAuthority(initialOwner).directory();
        registry=IRouteBook(directory);
        require(registry.governor()==initialOwner);
        require(registry.destinationChain()==block.chainid);
        registryCode=directory.codehash;
        registry.seed(${c.mask},${c.fastMask},${c.routeCap});`:''}
    }
    ${c.cctp?`
    function circleOrder(bytes32 id) external view returns(bool){return orders[id].routeVersion!=0;}
    function checkSuccessor(address next) external view onlyVault {
        require(address(registry).codehash==registryCode);
        registry.checkSuccessor(vault,next);
    }
    function routes(uint32 d) external view returns(uint256,address,address,bool){return registry.legacy(d);}
    function setRoute(uint32 d,bool enabled) external {
        (uint32 version,)=registry.status(d,0x3600000000000000000000000000000000000000);
        configureRoute(d,0x3600000000000000000000000000000000000000,version,0,enabled?1:2,false);
        emit RouteStatus(d,enabled);
    }
    function configureRoute(uint32 d,address asset,uint32 version,${c.amountType} cap,uint8 action,bool fast) public {
        IReview v=IReview(vault);
        require(address(registry).codehash==registryCode);
        _sync(asset);
        if(msg.sender==v.owner()){
            v.consumeChange(msg.sender,(action==2||action==3)?bytes32(0):keccak256(msg.data),false);
        }else{
            require((action==2||action==3) && _role(1,msg.sender));
            // Invalidate delayed reactivation queued before the incident.
            v.consumeChange(v.owner(),bytes32(0),false);
        }
        controlReceipt=keccak256(abi.encode(controlReceipt,msg.sender,keccak256(msg.data)));
        registry.change(d,asset,version,cap,action,fast);
    }
`:''}
    function order(bytes32 id) external view returns(Order memory){
        // 24 static fields. Copy with Solidity packing rules before returning ABI words.
        Order memory o=orders[id];
        assembly ("memory-safe") {return(o,768)}
    }
    function digest(Order calldata o) public view returns(bytes32){
        return keccak256(abi.encodePacked(hex"1901",separator,keccak256(abi.encode(TYPEHASH,o))));
    }
    function authorize(Order calldata o,bytes calldata signature) external {
        require(o.operator!=address(0) && _role(3,o.operator));
        _accept(o,signature);
    }
    // An Order signed with operator zero is exclusively a recovery instruction.
    // Same canonical replay sets and independent quorum, no payment permission.
    function recoverOrder(Order calldata o,bytes calldata signature) external {
        require(o.operator==address(0) && o.fee==0);
        _accept(o,signature);
    }
    function _accept(Order calldata o,bytes calldata signature) private {
        IReview v=IReview(vault);
        require(o.id!=0 && o.beneficiary!=address(0) && o.beneficiary!=vault && o.deadline>block.timestamp);
        require(o.epoch==v.permissionEpoch());
        require(block.chainid==${c.chain});
        ${c.cctp?'':`require(o.sourceChain!=0 && o.sourceChain!=block.chainid && o.sourceTx!=0);
        require(o.application!=0 && o.emitter!=address(0));
        require(o.sourceSender!=address(0) && o.sourceToken!=address(0) && o.nonce!=0);`}
        require(o.net+o.fee==o.gross && o.net>0 && orders[o.id].id==0);
        bytes32 op=keccak256(abi.encode(o.sourceChain,o.sourceTx,o.logIndex));
        require(!consumed[op] && !nonces[o.nonce]);
        bytes32 d=digest(o);
        address signer=${c.cctp?'registry.verifyQuorum':'_verifyQuorum'}(d,signature);
        require(_role(0,signer));
        consumed[op]=true;
        nonces[o.nonce]=true;
        orders[o.id]=o;
        ${c.cctp?`require(address(registry).codehash==registryCode);
        if(o.routeVersion!=0){
            require(o.circleNonce!=0 && reservedNonce[o.circleNonce]==0);
            reservedNonce[o.circleNonce]=o.id;
        }
        registry.reserve(o.id);`:`
        require(o.routeVersion==0 && o.finality==0 && o.circleNonce==0 && o.maxFee==0 && o.burnAmount==0);
        _source(o,true);`}
        _claim(o.application,o.id);
        _register(o);
        emit Bound(o.id,op,d,signer);
    }
    function _register(Order calldata o) private {
        (uint256 cap,uint256 version)=IReview(vault).register(o.id,o.asset,o.beneficiary,o.operator,o.gross,o.fee,o.deadline);
        orderFeeVersion[o.id]=version;
        if(o.operator!=address(0))_reserve(o,cap,true);
    }
    ${c.cctp?`
    mapping(bytes32=>bool) public usedNonce;
    function bindMessage(bytes32 id,bytes32 nonce) external {
        IReview v=IReview(vault);
        require(_role(0,msg.sender) && (_stops()&256)==0 && v.intentState(id)>=2);
        require(reservedNonce[nonce]==id && nonce!=0 && assigned[nonce]==0 && expected[id]==0 && orders[id].burnAmount!=0);
        assigned[nonce]=id;
        expected[id]=nonce;
        emit MessageBound(id,nonce);
    }
    // Keep the prior nonce assigned forever, even after correction.
    function correctBinding(bytes32 id,bytes32 oldNonce,bytes32 next) external policy {
        require(_stops()&256==0 && !usedNonce[oldNonce]);
        require(oldNonce!=0 && expected[id]==oldNonce && next!=0 && assigned[next]==0 && reservedNonce[next]==0);
        reservedNonce[next]=id;
        expected[id]=next;
        assigned[next]=id;
        emit Replaced(id,oldNonce,next);
    }
    function verify(bytes32 id,bytes calldata m) external onlyVault returns(uint256 received,bytes32 nonce,bytes32 hook) {
        nonce=bytes32(m[12:44]);
        require(nonce!=0 && nonce==expected[id] && assigned[nonce]==id && address(registry).codehash==registryCode);
        require(!usedNonce[nonce] && ITransmitter(${c.transmitter}).usedNonces(nonce)==0);
        usedNonce[nonce]=true;
        (received,hook)=registry.validate(id,m,vault);
    }`:''}
}
`;
}

return {evidence};
})();
const m51=(()=>{
// settlement.js
const {service}=m1;
function settlement(c) {
  return `
    enum Resolution { None, Due, Partial, Funded, Finalized }
    struct Reconciliation {uint256 paidAt; uint256 received; uint256 excess; Resolution status;}
    mapping(bytes32=>Reconciliation) private _progress;
    mapping(address=>uint256) public escrowed;
    mapping(address=>uint256) public surplus;
    event Credit(bytes32 indexed id,bytes32 indexed proof,uint256 amount,uint256 received,uint256 excess);
    function progress(bytes32 id) external view stable returns(Reconciliation memory){
        Reconciliation storage r=_progress[id];
        assembly ("memory-safe") {
            let out:=mload(0x40)
            for {let j:=0} lt(j,4) {j:=add(j,1)} {mstore(add(out,mul(j,32)),sload(add(r.slot,j)))}
            return(out,128)
        }
    }
    function _credit(bytes32 id,bytes32 proof,uint256 n) private {
        Intent storage i=intents[id];
        Reconciliation storage r=_progress[id];
        require(n>0 && proof!=0 && !usedProof[proof]);
        usedProof[proof]=true;
        if(i.proof==0)i.proof=proof;
        uint256 due=i.gross-r.received;
        uint256 credited=n>due?due:n;
        r.received+=credited;
        r.excess+=n-credited;
        surplus[i.asset]+=n-credited;
        escrowed[i.asset]+=credited;
        if(credited>0)r.status=r.received==i.gross?Resolution.Funded:Resolution.Partial;
        emit Credit(id,proof,n,r.received,r.excess);
        if(r.status==Resolution.Funded && (stops&64)==0)_settle(id);
    }
    function finalize(bytes32 id) external open(64) nonReentrant {_settle(id);}
    function _settle(bytes32 id) private {
        Intent storage i=intents[id];
        Reconciliation storage r=_progress[id];
        require(_state[id]==State.Fulfilled && r.status==Resolution.Funded && r.received==i.gross);
        require(_balance(i.asset,address(this))>=_capital[i.asset]);
        r.status=Resolution.Finalized;
        _state[id]=State.Settled;
        escrowed[i.asset]-=i.gross;
        _release(id,i.asset,true);
        Book storage b=_books[i.asset];
        b.pending-=i.gross;
        b.retained-=i.fee;
        b.reimbursed+=i.gross;

        _earn(i.asset,TURBO,id,i.fee);
        emit Reimbursed(id,i.asset,i.proof,i.gross);
        emit IntentSettled(id);
    }
    event Restored(bytes32 indexed id,address indexed asset,address indexed from,uint256 amount,bytes32 provenance);
    function restore(bytes32 id,uint256 n,bytes32 provenance) external ${c.assets.some(a=>a.native)?'payable ':''}open(384) nonReentrant {
        evidence.recover(id,msg.sender,n,provenance);
        address a=intents[id].asset;
        _fund(a,n,id);
        emit Restored(id,a,msg.sender,n,provenance);
    }
    function settleLiquidity(address asset,uint256 amount,bytes32 intentId) external only(Role.Settlement) open(128) nonReentrant {
        require(asset!=address(0));
        ${c.cctp?'if(evidence.circleOrder(intentId))require(_progress[intentId].status==Resolution.Partial);':''}
        _fund(asset,amount,intentId);
    }
${c.assets.some(a=>a.native)?`    function settleNative(bytes32 id) external payable only(Role.Settlement) open(128) nonReentrant {
        _fund(address(0),msg.value,id);
    }`:''}
    function _fund(address a,uint256 n,bytes32 id) private {
        Intent storage i=intents[id];
        require(i.asset==a);
        if(_state[id]==State.Failed){
            ${c.cctp?'require(!evidence.circleOrder(id));':''}
        }else require(_state[id]==State.Fulfilled);
        uint256 prior=_progress[id].received;
        if(prior!=0)require((stops&256)==0);
        require(n<=i.gross-prior);
        _pull(a,n);
        _classify(id,a,n,keccak256(abi.encode("funded",address(this),block.chainid,id,a,n,msg.sender,prior)));
    }
${c.cctp?`
    address public constant TRANSMITTER=${c.transmitter};
    address public constant MESSENGER=${c.messenger};

    bytes32 private dependencies;
    bytes32 private pendingHook;
    address private constant SERVICE=${ethers.utils.getAddress(service(c.chain))};
    // Only the exact ABI-encoded executeWithCrossChainToken payload committed by
    // the registry is accepted. No forwarding or user-chosen target.
    fallback(bytes calldata input) external returns(bytes memory){
        require(msg.sender==SERVICE && pendingHook!=0 && pendingHook==keccak256(input));
        delete pendingHook;
        return abi.encode(keccak256("circle-cctpx-execute-success"));
    }
    event Mint(bytes32 indexed id,bytes32 indexed nonce,bytes32 indexed messageHash);
    function _dependencies() private view returns(bytes32){
        return keccak256(abi.encode(TRANSMITTER.codehash,MESSENGER.codehash,USDC.codehash,SERVICE.codehash));
    }
    function receiveCctp(bytes32 id,bytes calldata m,bytes calldata attestation) external only(Role.Settlement) open(128) nonReentrant {
        require(_state[id]>=State.Fulfilled && attestation.length>0);
        require(dependencies==_dependencies());
        address asset=intents[id].asset;
        (uint256 n,bytes32 nonce,bytes32 hook)=evidence.verify(id,m);
        pendingHook=hook;
        uint256 held=_balance(asset,address(this));
        require(ITransmitter(TRANSMITTER).receiveMessage(m,attestation));
        require(ITransmitter(TRANSMITTER).usedNonces(nonce)==1);
        require(pendingHook==0 && dependencies==_dependencies() && _balance(asset,address(this))==held+n);
        _capital[asset]+=n;
        bytes32 proof=keccak256(m);
        _classify(id,asset,n,proof);
        emit Mint(id,nonce,proof);
    }`:''}
    function _classify(bytes32 id,address asset,uint256 n,bytes32 proof) private {
        if(_state[id]==State.Failed){
            _active(256);
            require(!usedProof[proof] && n!=0);
            usedProof[proof]=true;
            intents[id].proof=proof;
            escrowed[asset]+=n;
            _progress[id].received+=n;
            refundable[id]+=n;
            emit UserEscrow(id,intents[id].beneficiary,refundable[id]);
        }else _credit(id,proof,n);
    }
    mapping(bytes32=>uint256) public refundable;
    event UserEscrow(bytes32 indexed id,address indexed beneficiary,uint256 remaining);
    // Anyone may relay. The verified beneficiary is immutable and cannot be redirected.
    function claimCancelled(bytes32 id,uint256 n) external open(272) nonReentrant {
        Intent storage i=intents[id];
        address a=i.asset;
        _withdrawal(a,n);
        refundable[id]-=n;
        escrowed[a]-=n;
        _push(a,i.beneficiary,n);
        emit UserEscrow(id,i.beneficiary,refundable[id]);
    }`;
}

return {settlement};
})();
const m52=(()=>{
// vault.js
const {controls}=m48;
const {fees}=m37;
const {evidence}=m50;
const {settlement}=m51;

function vault(c) {
  // Emit each distinct rate table once. Calls are constructor-only, so the
  // optimizer can omit all initialization helpers from deployed bytecode.
  const rates=new Map();
  const init=c.assets.map(a=>{
    const key=JSON.stringify(a.fees.map(([module])=>module));
    // The fee ceiling is 2000 bps. Each of at most 16 rates fits in 12 bits.
    const packed=a.fees.reduce((word,[,bps],i)=>word|(BigInt(bps)<<BigInt(i*12)),0n);
    if(!rates.has(key))rates.set(key,{index:rates.size,entries:a.fees});
    const limits=[5,6,7,10,11,12,8,8,9].map(i=>a.values[i]);
    if(c.unlimited)limits[7]=a.withdrawal;
    return `        _register(${a.token},"${a.symbol}",Policy(${a.values.slice(0,4).join(',')},${c.unlimited?'true':a.structural},[uint256(${a.values[4]}),${limits.join(',')}]));
        _fees${rates.get(key).index}(${a.token},${packed});`;
  });
  const native=c.assets.some(a=>a.native);
  const legacy=c.assets.filter(a=>['USDC','EURC','cirBTC'].includes(a.symbol)&&!a.native);
  const turbo=legacy.find(a=>a.symbol==='USDC')?.token||c.assets[0].token;
  return `
${evidence(c)}
interface IMetadata { function decimals() external view returns(uint8); }
interface IAuthority {function treasuryAuthority() external view returns(bytes32);}
interface ITransmitter { function usedNonces(bytes32 nonce) external view returns(uint256); function receiveMessage(bytes calldata message, bytes calldata attestation) external returns(bool); }

contract ${c.name} is ReentrancyGuard {
    using SafeERC20 for IERC20;
    struct Policy {
        uint8 decimals;
        bool deposit;
        bool withdraw;
        bool fulfill;
        ${c.unlimited?'bool enrolled;':'uint256 single;'}
        uint256[10] limits;
    }
    struct Book {
        uint256 deposits;
        uint256 withdrawn;
        uint256 locked;
        uint256 pending;
        uint256 retained;
        uint256 payments;
        uint256 reimbursed;
        uint256 earned;
        uint256 revenue;
    }
    struct Intent {
        address asset;
        address beneficiary;
        uint256 gross;
        uint256 fee;
        uint256 net;
        uint256 deadline;

        bytes32 proof;
        bool locked;
        address operator;
        uint256 epoch;
    }
    enum State { None, Created, Fulfilled, Settled, Failed }
    enum Role { Admin, Guardian, Depositor, Operator, Settlement, Rebalancer }
    address public owner;
    address public pendingOwner;
    bytes32 private successorHash;
    TreasuryEvidence public evidence;
    mapping(address=>uint256) private _capital;
    function accounted(address a) external view stable returns(uint256){return _capital[a];}
    mapping(address=>bytes32) private tokenHash;

    ${controls(c)}
    ${fees(native)}
    uint256 public constant MAX_FEE = ${c.absoluteFee};
    uint256 private constant MAX_LIFETIME = ${c.life};
    bytes32 public constant TURBO = keccak256("Turbo Bridge");
    address private constant PRIMARY = ${turbo};
${legacy.map(a=>'    address public constant '+a.symbol.toUpperCase()+' = '+a.token+';').join('\n')}
    mapping(Role=>mapping(address=>bool)) public roles;
    mapping(address=>uint8) private occupied;
    mapping(address=>bool) public destinations;
    mapping(address=>Policy) private policies;
    mapping(address=>Book) private _books;
    mapping(address=>mapping(uint256=>uint256)) public dailyOut;
    mapping(address=>mapping(uint256=>uint256)) public dailyPaid;
${c.unlimited?'    bool public constant UNLIMITED_STRUCTURAL_CAPACITY=true;\n':''}    bool public constant ROLLING=${c.rolling};
    // Both ledgers use the same immutable clock. A policy change never erases buckets.
    function _consume(mapping(uint256=>uint256) storage ledger,uint256 n,uint256 cap) private {
        ${c.rolling?`uint256 h=block.timestamp/1 hours;
        uint256 total=n;
        for(uint256 j=0;j<=24 && j<=h;++j)total+=ledger[h-j];
        require(total<=cap);
        ledger[h]+=n;`:`require((ledger[block.timestamp/1 days]+=n)<=cap);`}
    }
    mapping(bytes32=>Intent) private intents;
    mapping(bytes32=>State) private _state;

    mapping(bytes32=>bool) public usedProof;
    mapping(address=>mapping(bytes32=>uint256)) public feeBps;

    event Deposited(address indexed asset,address indexed from,uint256 amount);
    event Withdrawn(address indexed asset,address indexed to,uint256 amount);
    event LiquidityLocked(address indexed asset,uint256 amount,bytes32 indexed intentId);
    event LiquidityUnlocked(address indexed asset,uint256 amount,bytes32 indexed intentId);
    event IntentCreated(bytes32 indexed intentId,address indexed user,address asset,uint256 amount);
    event IntentFulfilled(bytes32 indexed intentId,address indexed recipient,address asset,uint256 amount);
    event IntentSettled(bytes32 indexed intentId);
    event IntentFailed(bytes32 indexed intentId,string reason);
    event FeesCollected(address indexed asset,uint256 amount);
    event TurboFeeCollected(bytes32 indexed intentId,address indexed asset,uint256 feeAmount);
    event OperatorAdded(address indexed operator);
    event OperatorRemoved(address indexed operator);
    event TurboFeeUpdated(uint256 oldBps,uint256 newBps);
    event Ownership(address indexed current,address indexed proposed);
    event Permission(Role indexed role,address indexed account,bool enabled);
    event Destination(address indexed account,bool enabled);
    event Halt(address indexed actor,bool paused);
    event Rebalanced(address indexed asset,address indexed destination,uint256 amount);
    event Reimbursed(bytes32 indexed id,address indexed asset,bytes32 indexed proof,uint256 amount);
    event FeeRate(address indexed asset,bytes32 indexed module,uint256 bps);
    event Revenue(address indexed asset,bytes32 indexed module,bytes32 indexed referenceId,uint256 fee);
    event RevenuePaid(address indexed asset,uint256 amount);
    event Asset(address indexed asset,string symbol,uint8 decimals);

    function _checkOwner() private view {require(msg.sender==owner && !_reentrancyGuardEntered());}
    modifier governance(){ _checkOwner(); _; _receipt(); }
    function _checkRole(Role role) private view {require(roles[role][msg.sender]);}
    modifier only(Role role){ _checkRole(role); _; }
    // These fixed-size tuples have no dynamic offsets. Read only the documented
    // slots, writing the ABI result directly to fresh memory. No storage writes.
    function books(address a) external view stable returns(Book memory){
        Book storage b=_books[a];
        assembly ("memory-safe") {
            let out:=mload(0x40)
            for {let j:=0} lt(j,9) {j:=add(j,1)} {mstore(add(out,mul(j,32)),sload(add(b.slot,j)))}
            return(out,288)
        }
    }
    function intentState(bytes32 id) external view stable returns(State){return _state[id];}
    constructor(${c.linked?"address initialGovernance":""}) {
        require(block.chainid==${c.chain});
        ${c.linked?'require(initialGovernance!=address(0));':''}
        evidence=new TreasuryEvidence(${c.cctp?c.owner:''});
        owner=${c.owner};
        ${c.linked||c.cctp||c.unlimited?'require(IAuthority(owner).treasuryAuthority()==keccak256("'+c.authority+'"));':''}
        require(!evidence.verifier(owner) && owner!=address(this) ${c.contractOwner?'&& owner.code.length>0':''});
        emit Ownership(owner,address(0));
${c.roles.map(([k,v])=>'        _role(Role.'+k+','+v+',true);').join('\n')}
${c.destinations.map(v=>'        _destination('+v+',true);').join('\n')}
${init.join('\n')}
${c.cctp?'        require(TRANSMITTER.code.length>0 && MESSENGER.code.length>0);dependencies=_dependencies();':''}
    }
${Array.from(rates.values(),({index,entries})=>`    function _fees${index}(address asset,uint256 table) private {
${entries.map(([k],i)=>'        _rate(asset,keccak256("'+k+'"),(table>>'+(12*i)+')&4095);').join('\n')}
    }`).join('\n')}
    function _register(address a,string memory symbol,Policy memory p) private {
        require(${c.unlimited?'!policies[a].enrolled && p.enrolled':'policies[a].single==0 && p.single>0'});
        if(a!=address(0)) {
            require(a.code.length>0 && IMetadata(a).decimals()==p.decimals);
            _rawBalance(a,address(this));
        }
        policies[a]=p;
        tokenHash[a]=a.codehash;

        emit Asset(a,symbol,p.decimals);
    }
    function policy(address a) external view stable returns(Policy memory){
        Policy storage p=policies[a];
        assembly ("memory-safe") {
            let out:=mload(0x40)
            let flags:=sload(p.slot)
${c.unlimited?`            // Five packed bytes including enrollment, followed by ten full limit slots.
            for {let j:=0} lt(j,5) {j:=add(j,1)} {mstore(add(out,mul(j,32)),byte(sub(31,j),flags))}
            for {let j:=1} lt(j,11) {j:=add(j,1)} {mstore(add(out,mul(add(j,4),32)),sload(add(p.slot,j)))}
`:`            // decimals, deposit, withdraw and fulfill occupy one byte each.
            for {let j:=0} lt(j,4) {j:=add(j,1)} {mstore(add(out,mul(j,32)),byte(sub(31,j),flags))}
            // structural single and ten uint256 limits
            for {let j:=1} lt(j,12) {j:=add(j,1)} {mstore(add(out,mul(add(j,3),32)),sload(add(p.slot,j)))}
`}            return(out,480)
        }
    }
    function _verifier(address a) private view returns(bool){return evidence.verifier(a);}
    function _eligible(address a) private view {
        require(a!=address(0) && a!=address(this) && a!=owner && occupied[a]==0 && !_verifier(a));
    }
    ${c.cctp?'function _successor(address next) private view {evidence.checkSuccessor(next);}':''}
    function transferOwnership(address next) external governance {
        _eligible(next);
        ${c.contractOwner?"require(next.code.length>0);":""}
        ${c.cctp?'_successor(next);':c.linked||c.unlimited?'require(next.codehash==owner.codehash);':'if(next.code.length>0)require(IAuthority(next).treasuryAuthority()==keccak256("'+c.authority+'"));'}
        successorHash=next.codehash;
        pendingOwner=next;
        emit Ownership(owner,next);
    }
    function acceptOwnership() external stable {
        require(msg.sender==pendingOwner && msg.sender.codehash==successorHash && !_verifier(msg.sender));
        ${c.cctp?'_successor(msg.sender);':''}
        owner=msg.sender;
        ++permissionEpoch;++policyVersion;_receipt();
        pendingOwner=address(0);
        emit Ownership(owner,address(0));
    }
    function cancelOwnershipTransfer() external governance {
        pendingOwner=address(0);
        emit Ownership(owner,address(0));
    }
    function _role(Role r,address a,bool yes) private {
        require(roles[r][a]!=yes);
        if(yes){
            require(a!=pendingOwner);
            _eligible(a);
        }
        occupied[a]=yes?1:0;
        if(!yes && (r==Role.Admin || r==Role.Operator))++generation;
        roles[r][a]=yes;
        ++permissionEpoch;
        emit Permission(r,a,yes);
        if(r==Role.Operator){
            if(yes) emit OperatorAdded(a); else emit OperatorRemoved(a);
        }
    }
    function setRole(Role r,address a,bool yes) external governance { _role(r,a,yes); }
    function addOperator(address a) external governance { _role(Role.Operator,a,true); }
    function removeOperator(address a) external governance { _role(Role.Operator,a,false); }
    function operators(address a) external view returns(bool){return roles[Role.Operator][a];}
    function isOperator(address a) external view returns(bool){return roles[Role.Operator][a];}
    function addAuthorizedDepositor(address a) external governance { _role(Role.Depositor,a,true); }
    function removeAuthorizedDepositor(address a) external governance { _role(Role.Depositor,a,false); }
    function authorizedDepositors(address a) external view returns(bool){return roles[Role.Depositor][a];}
    function _destination(address to,bool yes) private {
        require(to!=address(0) && to!=address(this));
        destinations[to]=yes;
        emit Destination(to,yes);
    }
    function setDestination(address to,bool yes) external governance {_destination(to,yes);}
    function _rate(address a,bytes32 module,uint256 bps) private {
        require(${c.unlimited?'policies[a].enrolled':'policies[a].single!=0'} && bps<=feeLimit && module!=0);
        if(a==PRIMARY && module==TURBO) emit TurboFeeUpdated(feeBps[a][module],bps);
        ++feeVersion;
        feeBps[a][module]=bps;
        emit FeeRate(a,module,bps);
    }
    function setFee(address a,bytes32 module,uint256 bps) external governance {_rate(a,module,bps);}
    function setTurboFeeBps(uint256 bps) external governance {_rate(PRIMARY,TURBO,bps);}
    function turboFeeBps() external view returns(uint256){return feeBps[PRIMARY][TURBO];}
    function _earn(address a,bytes32 module,bytes32 id,uint256 fee) private {
        if(fee==0) return;
        _books[a].earned+=fee;${c.unlimited?'\n        require(_books[a].retained<=type(uint256).max-_books[a].earned);':''}
        _books[a].revenue+=fee;

        emit Revenue(a,module,id,fee);
        emit FeesCollected(a,fee);
        if(module==TURBO) emit TurboFeeCollected(id,a,fee);
    }
    function _rawBalance(address a,address who) private view returns(uint256){
        return IERC20(a).balanceOf(who);
    }
    function _balance(address a,address who) private view returns(uint256) {
        if(a!=address(0))require(a.codehash==tokenHash[a]);
        return ${native?"a==address(0)?who.balance:":""}_rawBalance(a,who);
    }
    function getVaultBalance(address a) public view stable returns(uint256){
        require(${c.unlimited?'policies[a].enrolled':'policies[a].single>0'});
        return _balance(a,address(this));
    }
    function _coverage(address a,uint256 floor) private view returns(bool,uint256){
        Book storage b=_books[a];
        uint256 held=_capital[a];
${c.unlimited?`        uint256 committed=b.locked+b.retained+b.revenue+escrowed[a]+surplus[a];
        if(_balance(a,address(this))<held || held<committed || held-committed<floor)return(false,0);
        return(true,held-committed-floor);
`:`        uint256 committed=b.locked+b.retained+b.revenue+floor+escrowed[a]+surplus[a];
        if(_balance(a,address(this))<held || held<committed)return(false,0);
        return(true,held-committed);
`}    }
    function _free(address a,uint256 floor) private view returns(uint256 free){
        (,free)=_coverage(a,floor);
    }
    function getAvailableLiquidity(address a) public view stable returns(uint256){return _free(a,policies[a].limits[0]);}
    function getAssetData(address a) external view returns(uint256 totalDeposited,uint256 available,uint256 locked,uint256 pendingSettlement,uint256 feesEarned){
        Book storage b=_books[a];
        return (b.deposits,getAvailableLiquidity(a),b.locked,b.pending,b.earned);
    }
    function emergency(address a) external view stable returns(bool){return _free(a,0)<=policies[a].limits[2];}
    function _pull(address a,uint256 n) private {
        require(n!=0${c.unlimited?'':' && n<=policies[a].single'});
        _capital[a]+=n;
        ${native?`if(a==address(0)){require(msg.value==n);return;}
        require(msg.value==0);`:''}
        uint256 beforeBalance=_balance(a,address(this));
        uint256 beforeUser=_balance(a,msg.sender);
        IERC20(a).safeTransferFrom(msg.sender,address(this),n);
        require(_balance(a,address(this))==beforeBalance+n && _balance(a,msg.sender)+n==beforeUser);
    }
    function _push(address a,address to,uint256 n) private {
        Policy storage p=policies[a];
        require(to!=address(this) && to!=address(0) && n>0${c.unlimited?'':' && n<=p.single'});
        _consume(dailyOut[a],n,p.limits[9]);
        uint256 beforeBalance=_balance(a,address(this));
        require(beforeBalance>=_capital[a]);
        _capital[a]-=n;
        ${native?`if(a==address(0)){
            (bool ok,)=to.call{value:n}("");
            require(ok);
        }else`:''}{
            _tokenOut(a,to,n);
        }
        require(_balance(a,address(this))+n==beforeBalance);
    }
    function _tokenOut(address a,address to,uint256 n) private {
        IERC20 t=IERC20(a);
        uint256 beforeTo=_rawBalance(a,to);
        uint256 beforeFrom=_rawBalance(a,address(this));
        t.safeTransfer(to,n);
        require(_rawBalance(a,to)==beforeTo+n && _rawBalance(a,address(this))+n==beforeFrom);
    }
    function _deposit(address a,uint256 n) private open(8) nonReentrant {
        if(msg.sender!=owner)_checkRole(Role.Depositor);
        require(policies[a].deposit && n<=policies[a].limits[7]);
        ${c.arc?`if(msg.sender==owner && a==0x3600000000000000000000000000000000000000){
            require(n!=0 && msg.value==n*1e12);
            _capital[a]+=n;
        }else {require(msg.value==0);_pull(a,n);}`:native?'_pull(a,n);':'require(msg.value==0);_pull(a,n);'}
        _books[a].deposits+=n;
        emit Deposited(a,msg.sender,n);
    }
    function deposit(address a,uint256 n) external ${native?"payable ":""}{_deposit(a,n);}
    event Reconciled(address indexed asset,uint256 amount,bool fromSurplus);
    function reconcile(address a,uint256 n,bool excess) external governance open(264) {
        _delay();
        require((policies[a].deposit || closed[a]) && n>0 && n<=policies[a].limits[7]);
        if(excess)surplus[a]-=n;else _capital[a]+=n;
        require(_balance(a,address(this))>=_capital[a]);
        emit Reconciled(a,n,excess);
    }
    function recoverToken(address a,uint256 n) external governance open(272) nonReentrant {
        _delay();
        require(a.code.length>0 && ${c.unlimited?'!policies[a].enrolled':'policies[a].single==0'} && n>0${c.arc?' && a!=0x3600000000000000000000000000000000000000':''});
        _tokenOut(a,owner,n);
        emit Withdrawn(a,owner,n);
    }
    function fundCapital(address a,uint256 n) external payable {require(msg.sender==owner);_deposit(a,n);}
    function _withdrawal(address a,uint256 n) private view {
        require(policies[a].withdraw && n<=policies[a].limits[8]);
    }
    function _withdraw(address a,uint256 n) private governance open(16) nonReentrant {
        _withdrawal(a,n);require(n<=_free(a,policies[a].limits[0]));
        _returnCapital(a,owner,n);
        emit Withdrawn(a,owner,n);
    }
    function withdraw(address a,uint256 n) external {_withdraw(a,n);}
${legacy.map(a=>['deposit','withdraw'].map(k=>'    function '+k+(a.symbol==='cirBTC'?'CirBTC':a.symbol)+'(uint256 amount) external { _'+k+'('+a.symbol.toUpperCase()+',amount); }').join('\n')).join('\n')}
    function rebalance(address a,address to,uint256 n) external only(Role.Rebalancer) open(32) nonReentrant {
        _withdrawal(a,n);require(!closed[a] && destinations[to] && n<=_free(a,policies[a].limits[1]));
        _returnCapital(a,to,n);
        emit Rebalanced(a,to,n);
    }
    function _returnCapital(address a,address to,uint256 n) private {
        _books[a].withdrawn+=n;
        _push(a,to,n);
    }
    function intent(bytes32 id) external view stable returns(Intent memory){
        Intent storage i=intents[id];
        assembly ("memory-safe") {
            let out:=mload(0x40)
            // Two full address slots, four uints, proof, packed locked/operator, epoch.
            for {let j:=0} lt(j,7) {j:=add(j,1)} {mstore(add(out,mul(j,32)),sload(add(i.slot,j)))}
            let pair:=sload(add(i.slot,7))
            mstore(add(out,224),and(pair,1))
            mstore(add(out,256),and(shr(8,pair),sub(shl(160,1),1)))
            mstore(add(out,288),sload(add(i.slot,8)))
            return(out,320)
        }
    }
    function register(bytes32 id,address asset,address to,address operator,uint256 gross,uint256 fee,uint256 deadline)
        external stable returns(uint256 cap,uint256 version){
        require(msg.sender==address(evidence) && _state[id]==State.None);
        Policy storage p=policies[asset];
        Intent storage i=intents[id];
        i.asset=asset;i.beneficiary=to;i.gross=gross;i.fee=fee;
        i.net=gross-fee;i.deadline=deadline;i.operator=operator;i.epoch=generation;
        require(deadline<=block.timestamp+lifetime);
        if(operator==address(0)){
            _active(256);
            require(${c.unlimited?'p.enrolled':'p.single!=0'});
            _state[id]=State.Failed;
            emit IntentFailed(id,"recovery");
            return(0,0);
        }
        _active(1);
        require(p.fulfill && gross<=p.limits[5]);
        uint256 rate=feeBps[asset][TURBO];
        require(rate<=feeLimit && fee==${c.unlimited?'gross/10000*rate+(gross%10000)*rate/10000':'gross*rate/10000'});
        outstanding[asset]++;
        _state[id]=State.Created;
        emit IntentCreated(id,to,asset,gross);
        return(p.limits[3],feeVersion);
    }
    function _release(bytes32 id,address a,bool paid) private {
        evidence.release(id,paid);
        outstanding[a]--;
    }
    function _created(bytes32 id,address asset,uint256 amount) private view returns(Intent storage i){
        i=intents[id];
        require(_state[id]==State.Created && i.asset==asset && i.gross==amount);
    }
    function _operator(Intent storage i) private view {
        require(i.operator==msg.sender && i.epoch==generation && block.timestamp<=i.deadline);
    }
    function lockLiquidity(address asset,uint256 amount,bytes32 intentId) external only(Role.Operator) open(2) nonReentrant {
        Intent storage i=_created(intentId,asset,amount);
        _operator(i);
        require(!i.locked && amount<=_free(asset,policies[asset].limits[0]));
        Book storage b=_books[asset];
        require(b.locked+b.pending+amount<=policies[asset].limits[3]);
        i.locked=true;
        b.locked+=amount;
        emit LiquidityLocked(asset,amount,intentId);
    }
    function unlockLiquidity(address asset,uint256 amount,bytes32 intentId) external open(256) nonReentrant {
        Intent storage i=_created(intentId,asset,amount);
        require(msg.sender==owner || roles[Role.Admin][msg.sender] || block.timestamp>i.deadline || i.epoch!=generation);
        if(i.locked){
            _books[asset].locked-=amount;
            i.locked=false;
            emit LiquidityUnlocked(asset,amount,intentId);
        }
        if(msg.sender==owner)_receipt();
        _release(intentId,asset,false);
        _state[intentId]=State.Failed;
        emit IntentFailed(intentId,block.timestamp>i.deadline?"expired":"cancelled");
    }
    function fulfillAndPay(address asset,uint256 amount,bytes32 intentId,address recipient) external {
        _pay(asset,amount,0,intentId,recipient);
    }
    function fulfillAndPayWithFee(address asset,uint256 grossAmount,uint256 feeAmount,bytes32 intentId,address recipient) external {
        _pay(asset,grossAmount,feeAmount,intentId,recipient);
    }
    function _pay(address a,uint256 gross,uint256 fee,bytes32 id,address to) private only(Role.Operator) open(4) nonReentrant {
        Intent storage i=_created(id,a,gross);
        _operator(i);
        require(i.locked && i.fee==fee && i.beneficiary==to);
        Policy storage p=policies[a];
        Book storage b=_books[a];
        (bool covered,)=_coverage(a,p.limits[0]);
        require(covered);
        _consume(dailyPaid[a],gross,p.limits[6]);
        require((b.pending+=gross)<=p.limits[4]);
        b.locked-=gross;
        b.payments+=i.net;
        b.retained+=fee;${c.unlimited?`
        // Reserve counter headroom for every pending reimbursement and fee.
        require(b.pending<=type(uint256).max-b.reimbursed && b.retained<=type(uint256).max-b.earned);`:''}
        _progress[id].paidAt=block.timestamp;
        _progress[id].status=Resolution.Due;
        evidence.charge(id);
        _state[id]=State.Fulfilled;
        i.locked=false;
        _push(a,to,i.net);
        emit IntentFulfilled(id,to,a,i.net);
    }
${settlement(c)}
}`;
}

return {vault};
})();
const m53=(()=>{
// generator.js
const {capsule}=m43;
const {allowed}=m32;
const {routes,destination,pairs}=m1;
const {governance}=m47;
const {vault}=m52;

// Arc contract directory. Addresses are chain-scoped, including testnet.
const arc={
  5042:['0xbEf5f6d51CB62b58e6A8f77868681825C6fe21c1','0x171A4217b86A807A64eB94757Db6849fb4bDbAA0',
    '0x81D40F21F12A8F0E3252Bccb954D722d4c464B64','0x28b5a0e9C621a5BadaA536219b3a228C8168cf5d','0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48'],
  5042002:['0x89B50855Aa3bE2F677cD6303Cec089B5F319D72a','0xf0C4a4CE82A5746AbAAd9425360Ab04fbBA432BF',
    '0xE737e5cEBEEBa77EFE34D4aa090756590b1CE275','0x8FE6B999Dc680CcFDD5Bf7EB0974218be2542DAA','0x1c7d4b196cb0c7b01d743fbc6116a902379c7238']
};
const usdc='0x3600000000000000000000000000000000000000';
const modules=['Turbo Bridge','Settlement','Payment Links','Invoices','Send Assets','MultiSend','Crosschain'];
const risk=['minimum','target','emergency','exposure','single','daily','maxPending','maxPayment','dailyPayments'];
const permissions=['Admin','Guardian','Depositor','Operator','Settlement','Rebalancer'];
function profile(chain){
  if(!arc[chain])return [];
  return [usdc,...arc[chain].slice(0,2)].map((token,i)=>({
    symbol:['USDC','EURC','cirBTC'][i],token,decimals:[6,6,8][i],deposit:true,withdraw:true,fulfill:i===0,
    fees:Object.fromEntries(modules.map((k,j)=>[k,[100,5,200,200,20,20,10][j]]))
  }));
}
function check(ok,message){if(!ok)throw Error(message);}
function number(n,label,max=2n**128n-1n,min=0){
  check(/^(0|[1-9][0-9]{0,77})$/.test(String(n)) && (!Number.isInteger(n)||Number.isSafeInteger(n)) &&
    BigInt(n)>=min && BigInt(n)<=max,label+' must be an integer between '+min+' and '+max);
  return BigInt(n);
}
const UINT256=(1n<<256n)-1n;
function units(value,decimals,wide=false){
  const [whole,frac='']=String(value).split('.');
  check(typeof value==='string' && /^(0|[1-9][0-9]*)(\.[0-9]+)?$/.test(value) && frac.length<=decimals,'Enter a positive decimal amount with at most '+decimals+' decimal places, or 0');
  return number(BigInt(whole+frac.padEnd(decimals,'0')),'Token amount',wide?UINT256:undefined);
}
function arcUnits(native){
  const wei=number(native,'Native units',2n**256n-1n);
  return {units:wei/1000000000000n,dust:wei%1000000000000n};
}
function address(x){
  const v=String(x||'').trim();
  check(/^0x[0-9a-fA-F]{40}$/.test(v) && BigInt(v)>65535n && !/^0x(.)\1{39}$/i.test(v),'Enter a nonzero public address, without placeholders: '+v);
  return ethers.utils.getAddress(v);
}
function unique(items,label){check(items.length===new Set(items).size,'Duplicate '+label);return items;}
function lines(input){return String(input||'').trim().split(/\n/).map(s=>s.trim()).filter(Boolean);}
function dependencies(oz){
  const paths=['token/ERC20/IERC20','utils/introspection/IERC165','interfaces/IERC1363','token/ERC20/utils/SafeERC20','utils/ReentrancyGuard','utils/cryptography/ECDSA'];
  return paths.map(p=>oz['@openzeppelin/contracts/'+p+'.sol'].replace(/^(\/\/ SPDX-License-Identifier:|pragma solidity |import ).*$/gm,'').trim()).join('\n\n');
}
function policy(a,c){
  const s=a.symbol;
  check(/^[A-Za-z][A-Za-z0-9_]{0,15}$/.test(s),'Invalid asset symbol');
  const native=a.native===true;
  check(!native||!c.arc,'Arc uses only ERC-20 USDC for vault accounting');
  const token=native?'address(0)':address(a.token);
  const decimals=Number(number(a.decimals,s+' decimals',36));
  check(!native||decimals===18,'Native assets use 18 decimals');
  const weth=destination(c.chain)?.extra.WETH;
  for(const t of profile(c.chain).concat(weth?[{...weth,symbol:"WETH"}]:[])){
    if(s.toLowerCase()===t.symbol.toLowerCase()||t.token.toLowerCase()===token.toLowerCase())
      check(s===t.symbol && token===t.token && decimals===t.decimals,'Use the verified '+t.symbol+' on this network');
  }
  const flags=[a.deposit,a.withdraw,a.fulfill];
  check(flags.every(v=>typeof v==='boolean') && (a.withdraw||a.fulfill),'Enable an exit for '+s);
  const limits=risk.map(k=>limitAmount(a[k],decimals,s+' '+k,c.unlimited));
  const withdrawal=c.unlimited?limitAmount(a.withdrawal||a.single,decimals,s+' withdrawal',true):limits[4];
  const structural=c.unlimited?undefined:limitAmount(a.structural||a.single,decimals,s+' structural transaction ceiling');
  check(c.unlimited||structural>=limits[4],s+': structural ceiling must cover the operating single limit');
  const [min,target,emergency,exposure,single,daily,pending,payment,cap]=limits;
  check(emergency<=min && min<=target && single>0n && withdrawal>0n && daily>=withdrawal && (!c.unlimited||daily>=payment) && pending<=exposure &&
    payment<=pending && (c.unlimited||payment<=single) && cap>=payment && (!a.fulfill||payment>0n),s+': check reserve order, exposure, per-operation and daily caps');
  const fees=Object.entries(a.fees).sort(([a],[b])=>a<b?-1:a>b?1:0).map(([k,v])=>{
    check(/^[A-Za-z][A-Za-z0-9 _-]{0,31}$/.test(k),'Invalid fee module');
    return [k,number(v,k,c.cap)];
  });
  check(fees.length<=16,'At most 16 fee modules per asset');
  return {symbol:s,token,native,withdrawal,structural,values:[decimals,...flags,...limits],fees};
}
function limitAmount(value,decimals,label,wide=false){
  try{return units(value,decimals,wide);}
  catch{throw Error(label+': enter a non-negative token amount with at most '+decimals+' decimal places. Do not enter scaled units.');}
}
function tokenRows(input){
  const known=profile(Number(input.chain)),wide=input.capacity==='unlimited';
  return lines(input.tokens).map((line,i)=>{
    const label='Accepted Tokens row '+(i+1);
    const [a,...cols]=line.split(/\s+/);
    let v;
    try{v=address(a);}catch{throw Error(label+': invalid token address');}
    const token=known.find(t=>t.token===v);
    check(!known.length||v!==usdc,label+': Arc USDC uses the native limits only');
    const legacy=cols.length===2;
    check(!wide||cols.length!==5,label+': remove both fixed ceilings in Unlimited mode');
    check(legacy||cols.length===3||cols.length===5,label+': use address decimals single daily [hardSingle hardDaily]');
    const dec=legacy?(token?.decimals??255):Number(number(cols.shift(),label+' decimals',36));
    check(!token||dec===token.decimals,label+': '+token?.symbol+' requires '+token?.decimals+' decimals');
    const [one,day,upper=one,total=day]=cols.map((x,j)=>legacy?number(x,label+' legacy base units',wide?UINT256:undefined):limitAmount(x,dec,label+' '+['transaction','daily','hard transaction','hard daily'][j],wide));
    check(one>0n&&day>=one&&upper>=one&&total>=day&&total>=upper,label+': check transaction, daily and safety ceilings');
    return [v,one,day,dec,upper,total];
  });
}
function generate(input,oz){
  check(input.capacity===undefined || ['fixed','unlimited'].includes(input.capacity),'Choose a valid financial capacity mode');
  const c={unlimited:input.capacity==='unlimited',name:input.name,chain:Number(number(input.chain,'Chain ID',Number.MAX_SAFE_INTEGER,1))};
  c.arc=!!arc[c.chain];
  c.authority='ContractForge Governance V4.4 '+(c.unlimited?'Unlimited':'Fixed');
  c.amountType=c.unlimited?'uint256':'uint128';
  check(input.confirmed===true,'Review and confirm all public addresses');
  check(/^[A-Z][A-Za-z0-9_]{0,62}$/.test(c.name)&&!['IGovernanceProfile','IVaultLink','IEvidenceLink','ICircleTokens','IRouteBook','IRouteAuthority','TreasuryRouteRegistry','ISignedOrigin','Brake','IReview','ITokenDecimals','IAuthority','ITreasuryTarget','Order','TreasuryEvidence','ECDSA','Receipt','Domain','Resolution','Reconciliation','IERC20','IERC165','IERC1363','SafeERC20','ReentrancyGuard','IMetadata','ITransmitter','Policy','Intent','Book','State','Role','Action','Proposal'].includes(c.name),'Use a unique Solidity name starting with a capital letter');
  let body;
  if(input.kind==='governance'){
    c.signers=unique(lines(input.signers).map(address),'signer');
    check(c.signers.length<=32,'At most 32 signers');
    c.threshold=number(input.threshold,'Threshold',c.signers.length,2);
    c.guardian=address(input.guardian);
    check(!c.signers.includes(c.guardian),'Use a separate guardian');
    c.delay=number(input.delay,'Timelock',2592000,60);
    c.ttl=number(input.ttl,'Lifetime',31536000,c.delay+1n);
    c.max=limitAmount(input.max,18,'Native transaction cap',c.unlimited);
    c.daily=limitAmount(input.daily,18,'Native daily cap',c.unlimited);
    if(!c.unlimited){
      c.hardMax=limitAmount(input.hardMax||input.max,18,'Native transaction ceiling');
      c.hardDaily=limitAmount(input.hardDaily||input.daily,18,'Native daily ceiling');
      c.newCap=number(input.newCap||'1000000','Future token daily ceiling in whole tokens',10n**30n,1);
    }
    c.rolling=input.rolling===true;
    check(c.max>0n && c.daily>=c.max,'Native daily cap must cover the positive transaction cap');
    check(c.unlimited||(c.hardMax>=c.max && c.hardDaily>=c.daily && c.hardDaily>=c.hardMax),'Native safety ceilings must cover both limits');
    c.tokens=tokenRows(input);
    unique(c.tokens.map(t=>t[0]),'token');
    c.routes=lines(input.routes).map(line=>{
      const [t,k,...extra]=line.split(/\s+/), v=address(t);
      check(!extra.length && /^0x[a-fA-F0-9]{8}$/.test(k) && allowed(k,c.unlimited) &&
        !c.tokens.some(([a])=>v===a) && !(c.arc&&v===usdc),'Invalid route or reserved selector');
      return [v,k.toLowerCase()];
    });
    unique(c.routes.map(t=>t.join()),'route');
    check(c.tokens.length<=16 && c.routes.length<=64,'Too many tokens or routes');
    body=governance(c);
  }else{
    check(input.kind==='vault','Unknown treasury mode');
    c.linked=input.linked===true;
    c.contractOwner=c.unlimited||c.linked||input.contractOwner===true;
    c.owner=c.linked?'initialGovernance':address(input.owner);
    c.roles=permissions.flatMap(k=>lines(input[k]).map(v=>[k,address(v)]));
    for(const key of permissions.slice(0,5))check(c.roles.some(([k])=>k===key),'Enter '+key+' address');
    unique(c.roles.map(t=>t[1]),'role address');
    check(!c.roles.some(t=>t[1]===c.owner),'Owner must be separate from operational roles');
    c.verifiers=unique(lines(input.verifiers).map(address),'verifier');
    check(c.verifiers.length>=2 && c.verifiers.length<=8 && c.verifiers.every(a=>a!==c.owner && !c.roles.some(t=>t[1]===a)),'Use 2–8 independent financial verifiers, separate from operational roles');
    c.quorum=number(input.quorum,'Verifier quorum',c.verifiers.length,2);
    c.emitters=lines(input.emitters).map(line=>{
      const [id,emitter,...extra]=line.split(/\s+/);
      check(!extra.length,'Use source chain and event emitter per line');
      return [number(id,'Origin chain',Number.MAX_SAFE_INTEGER,1),address(emitter)];
    });
    check(c.emitters.length<=16,'At most 16 source emitters');
    unique(c.emitters.map(t=>t[0]),'source chain');
    c.destinations=unique(lines(input.destinations).map(address),'destination');
    check(c.roles.length<=32 && c.destinations.length<=32 && (!!c.destinations.length===c.roles.some(([k])=>k==='Rebalancer')),'Pair rebalancers with approved destinations (up to 32 entries)');
    c.cap=number(input.cap,'Initial operational fee limit',2000);
    c.absoluteFee=number(input.absoluteFee===''||input.absoluteFee==null?input.cap:input.absoluteFee,'Absolute structural fee ceiling',2000,c.cap);
    c.rolling=input.rolling===true;
    c.life=number(input.life,'Intent lifetime',2592000,1);
    check(input.assets.length>0 && input.assets.length<=8,'Choose 1–8 assets');
    c.assets=input.assets.map(a=>policy(a,c));
    unique(c.assets.map(a=>a.token),'asset');
    unique(c.assets.map(a=>a.symbol.toUpperCase()),'symbol');
    c.policyDelay=number(input.policyDelay??86400,'Policy delay',2592000,3600);
    c.cctp=input.cctp===true;
    if(c.cctp){
      c.contractOwner=true;
      check(c.arc && c.assets.some(a=>a.token===usdc),'CCTP requires the Arc USDC asset');
      [c.transmitter,c.messenger]=arc[c.chain].slice(2,4).map(address);
      const selected=unique(input.domains??[0],'CCTP domain');
      c.sources=routes(c.chain).filter(r=>selected.includes(r.domain));
      c.fast=unique(input.fastDomains??[],'Fast domain');
      check(c.fast.every(d=>c.sources.some(r=>r.domain===d&&r.fast)),'Fast requires an eligible selected source');
      c.routeCap=limitAmount(input.routeCap||input.assets.find(a=>a.symbol==='USDC').exposure,6,'USDC route exposure',c.unlimited);
      check(c.routeCap>0n,'USDC route exposure must be positive');
      c.mask=c.sources.reduce((mask,r)=>mask|(1n<<BigInt(r.domain)),0n);
      c.fastMask=c.fast.reduce((mask,d)=>mask|(1n<<BigInt(d)),0n);
      check(c.sources.length>0 && c.sources.length===selected.length,'Choose at least one listed EVM origin');
    }
    // A blank list denies ingress until a scoped policy is approved.
    body=vault(c);
  }
  const code='// SPDX-License-Identifier: MIT\n// ContractForge '+'T4.4'+' | maturity: experimental | NOT AUDITED\npragma solidity ^0.8.24;\n\n// OpenZeppelin Contracts 5.4.0 (MIT)\n'+capsule(input)+'\n'+dependencies(oz)+'\n'+body+'\n';
  const labTokens=c.tokens?.map(([a,,,d])=>[a,d])||c.assets?.filter(a=>!a.native).map(a=>[a.token,a.values[0]])||[];
  const labEndpoints=c.cctp?[c.messenger,c.transmitter]:[];
  return {name:c.name,capacity:c.unlimited?'unlimited':'fixed',code,labTokens,labEndpoints,template:'treasury-'+input.kind,problems:[],chain:c.chain};
}

return {arc,modules,risk,permissions,profile,units,arcUnits,limitAmount,tokenRows,generate};
})();
const m54=(()=>{
// backup.js
// Only public constructor and policy fields belong in a portable Solidity file.
// Keep drafts, workspace state, live route responses and confirmations out.
function backup(input){
  const wide=input.capacity==='unlimited';
  const out={kind:input.kind,name:input.name,chain:Number(input.chain),
    capacity:wide?'unlimited':'fixed',rolling:!!input.rolling};
  const copy=(target,obj,keys)=>{
    for(const k of keys)target[k]=String(obj[k]??'');
  };
  if(input.kind==='governance'){
    copy(out,input,['threshold','delay','ttl','guardian','signers','tokens','routes','max','daily']);
    if(!wide)copy(out,input,['hardMax','hardDaily','newCap']);
  }else{
    copy(out,input,['life','cap','verifiers','quorum','emitters','destinations','Admin','Guardian','Depositor','Operator','Settlement','Rebalancer']);
    out.policyDelay=String(input.policyDelay??86400);
    out.absoluteFee=String(input.absoluteFee||input.cap);
    out.linked=input.linked===true;
    out.contractOwner=wide||input.contractOwner===true;
    if(!out.linked)out.owner=input.owner;
    out.cctp=input.cctp===true;
    if(out.cctp){
      out.domains=[...(input.domains??[0])].sort((a,b)=>a-b);
      out.fastDomains=[...(input.fastDomains??[])].sort((a,b)=>a-b);
      out.routeCap=String(input.routeCap||input.assets.find(a=>a.symbol==='USDC').exposure);
    }
    out.assets=input.assets.map(a=>{
      const b={symbol:a.symbol,token:a.native?'':a.token,native:a.native===true,
        deposit:a.deposit,withdraw:a.withdraw,fulfill:a.fulfill};
      copy(b,a,['decimals','minimum','target','emergency','exposure','single','daily','maxPending','maxPayment','dailyPayments']);
      if(wide)b.withdrawal=String(a.withdrawal||a.single);
      else b.structural=String(a.structural||a.single);
      b.fees=Object.fromEntries(Object.keys(a.fees).sort().map(k=>[k,String(a.fees[k])]));
      return b;
    });
  }
  return out;
}
function capsule(input){
  const text=JSON.stringify(backup(input));
  return '// CF-Treasury-4.5 '+ethers.utils.base64.encode(ethers.utils.toUtf8Bytes(text));
}

return {backup,capsule};
})();
const m55=(()=>{
// methods.js
const methods={
 'setAppFee(address,bytes32,bytes32,uint256,bool)':5,'bindVault(address)':1,'review(bytes32,bytes32)':2,
 'configureSource(uint256,address,bytes32,bytes32,address,address,uint256,bytes32,uint32)':9,
 'admitPair(uint32,address,address,bytes32,uint8,bytes32)':6,
 'admitDomain(uint32,uint256,address,address,address,bytes32)':6,
 'configureRoute(uint32,address,uint32,uint128,uint8,bool)':6,'setFulfillment(address,bool)':2,'addAsset(address,uint8,uint128,bytes32)':4,
 'respond(uint8,bool,bytes32)':3,'rotate(address,address,uint256)':3,'setScope(address,uint8,bytes32,uint256)':4,
 'approveRecovery(bytes32,address,uint256,bytes32)':4,'recoverToken(address,uint256)':2,'reconcile(address,uint256,bool)':3,
 'addOperator(address)':1,'removeOperator(address)':1,'addAuthorizedDepositor(address)':1,'removeAuthorizedDepositor(address)':1,
 'setTurboFeeBps(uint256)':1,'setFee(address,bytes32,uint256)':3,'pause()':0,'unpause()':0,'setStop(uint8,bool)':2,
 'transferOwnership(address)':1,'acceptOwnership()':0,'cancelOwnershipTransfer()':0,'setRole(uint8,address,bool)':3,
 'setDestination(address,bool)':2,'withdraw(address,uint256)':2,'withdrawUSDC(uint256)':1,'withdrawEURC(uint256)':1,
 'withdrawCirBTC(uint256)':1,'disburse(bytes32,uint256,bool)':3,'setRoute(uint32,bool)':2,'schedule(bytes32)':1,
 'updateRisk(address,uint256[10])':11,'updateGlobal(uint256,uint256)':2,'correctBinding(bytes32,bytes32,bytes32)':3,'closeAsset(address)':1,'unlockLiquidity(address,uint256,bytes32)':3
};
// Only the administrative selectors that differ with the amount representation change.
const wideMethods={...methods};
delete wideMethods['configureRoute(uint32,address,uint32,uint128,uint8,bool)'];
delete wideMethods['addAsset(address,uint8,uint128,bytes32)'];
wideMethods['configureRoute(uint32,address,uint32,uint256,uint8,bool)']=6;
wideMethods['addAsset(address,uint8,bytes32)']=3;
const controlMethods=wide=>wide?wideMethods:methods;
const allowed=(k,wide=false)=>Object.keys(controlMethods(wide)).some(sig=>ethers.utils.id(sig).slice(0,10)===k.toLowerCase());

return {methods,controlMethods,allowed};
})();
const m56=(()=>{
// registry.js
const {sources}=m44;
const {routes,service,pairs,destination}=m1;

const schema='Order(bytes32 id,uint256 sourceChain,uint32 source,address sourceToken,address sourceSender,bytes32 sourceTx,uint256 logIndex,address asset,address beneficiary,uint256 gross,uint256 fee,uint256 net,uint256 deadline,bytes32 nonce,bytes32 application,uint256 burnAmount,uint256 maxFee,uint256 epoch,address emitter,address operator,bytes32 circleNonce,uint32 routeVersion,uint32 finality,bytes32 payloadHash)';
const orderType='struct Order {\n    '+schema.slice(6,-1).split(',').join(';\n    ')+';\n}';
const registryInterface=c=>`
interface IRouteAuthority { function directory() external view returns(address); }
interface IRouteBook {
    function governor() external view returns(address);
    function checkSuccessor(address vault,address next,bool accept) external;
    function destinationChain() external view returns(uint256);
    function verifyQuorum(bytes32 d,bytes calldata sig) external view returns(address);
    function seed(uint256 selected,uint256 fast,uint256 cap) external;
    function change(uint32 d,address a,uint32 version,${c.amountType} cap,uint8 action,bool fast) external;
    function legacy(uint32 d) external view returns(uint256,address,address,bool);
    function status(uint32 d,address a) external view returns(uint32,uint8);
    function reserve(bytes32 id) external;
    function release(bytes32 id) external;
    function validate(bytes32 id,bytes calldata m,address vault) external view returns(uint256,bytes32);
}`;

// Created by Governance on Arc. Each Evidence instance has a private namespace keyed by
// msg.sender. The directory has no call, approval, callback receiver or asset withdrawal API.
function registry(c){
 const check=ethers.utils.getAddress;
 const usdc=destination(c.chain);
 return `
${orderType}
interface IGovernanceProfile {
    function threshold() external view returns(uint256);
    function count() external view returns(uint256);
    function paused() external view returns(bool);
}
interface IVaultLink {
    function roles(uint8,address) external view returns(bool);
    function owner() external view returns(address);
    function evidence() external view returns(address);
}
interface IEvidenceLink {
    function registry() external view returns(address);
    function vault() external view returns(address);
}
interface ICircleTokens {
    function resolveTokenAddress(bytes32 tokenId) external view returns(address);
    function resolveTokenManager(bytes32 tokenId) external view returns(address);
}
interface ISignedOrigin {function emitter(uint256 chain) external view returns(address);function threshold() external view returns(uint256);function verifier(address who) external view returns(bool);function order(bytes32 id) external view returns(Order memory);}
contract TreasuryRouteRegistry {
    ${sources(true,true)}
    uint256 public constant destinationChain=${c.chain};
    address private constant USD=0x3600000000000000000000000000000000000000;
    address private constant TM=${check(usdc.messenger)};
    address private constant SERVICE=${check(service(c.chain))};
    struct Network {uint256 chain;address token;address messenger;address transmitter;bool fast;}
    struct Pair {address token;bytes32 tokenId;uint8 decimals;}
    struct Revision {${c.amountType} cap;uint64 activated;bool fast;bytes32 identity;}
    struct Lane {uint32 version;uint8 state;bool isolated;uint256 gross;mapping(uint32=>Revision) revisions;}
    mapping(uint32=>Network) public networks;
    mapping(uint256=>bool) private chainUsed;
    mapping(uint256=>uint32) private domainOf;
    address private founder;
    address public authorityVault;
    bytes32 private authorityCode;
    bytes32 private vaultCode;
    event AuthorityBound(address indexed vault, address indexed governance, bytes32 fingerprint);
    // Only a governed, one-time opt-in can anchor registry admission to a Vault.
    // Resolve the current owner on every admission, including after migration.
    function governor() public view returns(address current){
        if(authorityVault==address(0))return founder;
        require(authorityVault.codehash==vaultCode);
        current=IVaultLink(authorityVault).owner();
        require(current.codehash==authorityCode);
    }
    function bindVault(address vault) external {
        require(authorityVault==address(0) && msg.sender==founder && IVaultLink(vault).owner()==founder);
        address e=IVaultLink(vault).evidence();
        require(seeded[e] && IEvidenceLink(e).vault()==vault && IEvidenceLink(e).registry()==address(this));
        authorityVault=vault;
        vaultCode=vault.codehash;
        authorityCode=msg.sender.codehash;
        controlReceipt=keccak256(abi.encode(controlReceipt,msg.sender,keccak256(msg.data)));
        emit AuthorityBound(vault,msg.sender,authorityCode);
        delete founder;
    }
    function checkSuccessor(address vault,address next,bool accept) external {
        require(vault==authorityVault && vault!=address(0) && next.code.length!=0);
        require(next!=governor() && IVaultLink(vault).evidence()==msg.sender);
        require(IGovernanceProfile(next).threshold()>=2 && IGovernanceProfile(next).count()>=IGovernanceProfile(next).threshold());
        require(!IGovernanceProfile(next).paused());
        // Only this Vault's original Evidence can advance the pin during atomic acceptance.
        if(accept){
            authorityCode=next.codehash;
            emit AuthorityBound(vault,next,authorityCode);
        }
    }
    bytes32 public controlReceipt;
    event NetworkAdded(uint32 indexed domain,uint256 indexed chain,bytes32 indexed review,address token,address messenger,address transmitter);
    // The remote deployments cannot be introspected from Arc. Require an explicit
    // review record, a separate Lane approval, and quorum on every signed order.
    function admitDomain(uint32 domain,uint256 chain,address token,address messenger,address transmitter,bytes32 review) external {
        require(msg.sender==governor() && block.chainid==destinationChain && review!=0);
        // Explicit unsupported families, USYC-only BNB, Arc destination and CCTP broadcast domain.
        require(domain!=4 && domain!=5 && domain!=8 && domain!=9 && domain!=17 && domain!=25 && domain!=26 && domain!=27 && domain!=type(uint32).max);
        require(networks[domain].chain==0 && !chainUsed[chain] && chain!=0 && chain!=56 && chain!=97);
        require(messenger==TM && transmitter==${check(usdc.transmitter)});
        require(uint160(token)>65535 && uint160(messenger)>65535 && uint160(transmitter)>65535);
        require(token!=messenger && messenger!=transmitter && transmitter!=token);
        networks[domain]=Network(chain,token,messenger,transmitter,false);
        chainUsed[chain]=true;domainOf[chain]=domain;
        controlReceipt=keccak256(abi.encode(controlReceipt,msg.sender,keccak256(msg.data)));
        emit NetworkAdded(domain,chain,review,token,messenger,transmitter);
    }
    mapping(uint32=>mapping(address=>Pair)) public assets;
    event PairAdded(uint32 indexed domain,address indexed asset,bytes32 indexed tokenId,address source,bytes32 review);
    // Token IDs are permissionless. Governance must independently establish issuer,
    // remote token, manager policy, precision, liquidity and service availability.
    function admitPair(uint32 d,address asset,address source,bytes32 tokenId,uint8 decimals,bytes32 review) external {
        require(msg.sender==governor() && block.chainid==destinationChain && review!=0);
        require(networks[d].chain!=0 && assets[d][asset].token==address(0));
        require(asset!=USD && source!=networks[d].token && uint160(source)>65535 && tokenId!=0 && decimals<=36);
        Pair memory p=Pair(source,tokenId,decimals);
        _resolve(asset,p);
        assets[d][asset]=p;
        controlReceipt=keccak256(abi.encode(controlReceipt,msg.sender,keccak256(msg.data)));
        emit PairAdded(d,asset,tokenId,source,review);
    }
    function _resolve(address asset,Pair memory p) private view {
        require(ICircleTokens(SERVICE).resolveTokenAddress(p.tokenId)==asset);
        require(ICircleTokens(SERVICE).resolveTokenManager(p.tokenId).code.length>0);
        require(ITokenDecimals(asset).decimals()==p.decimals);
    }
    mapping(address=>mapping(uint32=>mapping(address=>Lane))) private lanes;
    mapping(address=>bool) private seeded;
    event LateReceiptPolicy(address indexed evidence,uint32 indexed domain,address indexed asset,bool isolated);
    event RouteChange(address indexed evidence,uint32 indexed domain,address indexed asset,uint32 version,uint8 state,uint256 cap,bool fast,bytes32 identity);
    function _standard(uint32 d,uint256 chain,address token,bool fast) private {
        _network(d,chain,token,TM,${check(usdc.transmitter)},fast);
    }
    function _network(uint32 d,uint256 chain,address token,address messenger,address transmitter,bool fast) private {
        domainOf[chain]=d;
        networks[d]=Network(chain,token,messenger,transmitter,fast);
    }
    function _pair(uint32 d,address a,address source,bytes32 id,uint8 precision) private {
        assets[d][a]=Pair(source,id,precision);
    }
    constructor(){
        require(block.chainid==destinationChain);
        founder=msg.sender;
        uint256[50] memory known=[uint256(5042),5042002,${[...routes(5042),...routes(5042002)].map(x=>x.chain).join(',')}];
        for(uint256 i=0;i<known.length;++i)chainUsed[known[i]]=true;
${routes(c.chain).map(r=>check(r.messenger)===check(usdc.messenger)&&check(r.transmitter)===check(usdc.transmitter)?'        _standard('+[r.domain,r.chain,check(r.token),r.fast].join(',')+');':'        _network('+[r.domain,r.chain,check(r.token),check(r.messenger),check(r.transmitter),r.fast].join(',')+');').join('\n')}
${pairs(c.chain).map(p=>'        _pair('+[p.domain,check(p.token),check(p.source),p.tokenId,p.decimals].join(',')+');').join('\n')}
    }
    function isolated(address evidence,uint32 d,address asset) external view returns(bool){return lanes[evidence][d][asset].isolated;}
    function route(address evidence,uint32 domain,address asset,uint32 version) external view returns(Revision memory,uint32,uint8,uint256){
        Lane storage l=lanes[evidence][domain][asset];
        return(l.revisions[version],l.version,l.state,l.gross);
    }
    function status(uint32 d,address a) external view returns(uint32,uint8){
        Lane storage l=lanes[msg.sender][d][a];return(l.version,l.state);
    }
    function legacy(uint32 d) external view returns(uint256,address,address,bool){
        Network storage r=networks[d];
        return(r.chain,r.token,r.messenger,lanes[msg.sender][d][USD].state==1);
    }
    function seed(uint256 selected,uint256 fast,uint256 cap) external {
        require(!seeded[msg.sender]${c.unlimited?'':' && cap<=type(uint128).max'} && (fast & ~selected)==0);
        seeded[msg.sender]=true;
        for(uint32 d=0;selected!=0;++d){
            if((selected&1)!=0){
                _change(d,USD,0,${c.unlimited?'cap':'uint128(cap)'},0,(fast&1)!=0);
                _change(d,USD,1,0,1,false);
            }
            selected>>=1; fast>>=1;
        }
    }
    // 0 stage new revision, 1 activate, 2 suspend starts, 3 isolate mints, 4 retire.
    function change(uint32 d,address a,uint32 version,${c.amountType} cap,uint8 action,bool fast) external {
        require(seeded[msg.sender]);
        _change(d,a,version,cap,action,fast);
    }
    function _change(uint32 d,address a,uint32 version,${c.amountType} cap,uint8 action,bool fast) private {
        Network storage n=networks[d];
        Lane storage l=lanes[msg.sender][d][a];
        require(n.chain!=0 && version==l.version && action<=5);
        // Retirement is terminal for starts. A separate delayed vote can restore
        // late receipt handling without ever reopening authorizations.
        if(l.state==4){
            require(cap==0 && !fast && (action==3 || (action==5 && l.isolated)));
            l.isolated=action==3;
            emit LateReceiptPolicy(msg.sender,d,a,l.isolated);
            return;
        }
        require(action!=5);
        if(action==0){
            require(cap>0 && (!fast || (a==USD && n.fast)));
            Pair storage p=assets[d][a];
            if(a!=USD){require(p.token!=address(0));_resolve(a,p);}
            bytes32 lane=keccak256(abi.encode(block.chainid,address(this),msg.sender,d,a));
            bytes32 identity=keccak256(abi.encode(lane,n,p,cap,fast,version+1));
            l.revisions[++l.version]=Revision(cap,0,fast,identity);
            if(l.state!=3)l.state=2;
        }else{
            require(version!=0 && cap==0 && !fast);
            if(action==1){
                if(l.revisions[version].activated==0)l.revisions[version].activated=uint64(block.timestamp);
            }else if(action==4)require(l.gross==0);
            else require(l.state!=3 || action==3);
            if(action==3 || action==1)l.isolated=action==3;
            l.state=action;
        }
        Revision storage v=l.revisions[l.version];
        emit RouteChange(msg.sender,d,a,l.version,l.state,v.cap,v.fast,v.identity);
    }
    function reserve(bytes32 id) external {
        Order memory o=ISignedOrigin(msg.sender).order(id);
        Lane storage l=lanes[msg.sender][o.source][o.asset];
        Network storage n=networks[o.source];
        require(o.sourceChain!=destinationChain && o.sourceChain!=0 && o.sourceTx!=0);
        require(o.application!=0 && o.emitter!=address(0) && o.nonce!=0);
        require(o.sourceToken!=address(0) && o.sourceSender!=address(0));
        if(o.routeVersion==0){
            // Independent funded settlement is never an alternative ingress to a Circle lane.
            require(o.asset!=USD && o.finality==0 && o.circleNonce==0 && o.maxFee==0 && o.burnAmount==0);
            _source(o,true);
            uint32 known=domainOf[o.sourceChain];
            require(networks[known].chain!=o.sourceChain || (o.source==known && lanes[msg.sender][known][o.asset].version==0));
            return;
        }
        Revision storage v=l.revisions[o.routeVersion];
        require(o.sourceChain==n.chain && !l.isolated);
        if(o.operator==address(0))require(v.activated!=0);
        else {
            require(l.state==1 && l.version==o.routeVersion);
            require((l.gross+=o.gross)<=v.cap);
        }
        require(o.finality==2000 || (o.finality==1000 && v.fast));
        if(o.asset==USD){
            require(o.emitter==n.messenger && o.sourceToken==n.token && o.payloadHash==0);
            require(o.burnAmount>=o.gross && o.maxFee<o.burnAmount && o.maxFee<=o.gross/10 && o.burnAmount-o.gross<=o.maxFee);
        }else{
            Pair storage p=assets[o.source][o.asset];
            _resolve(o.asset,p);
            require(o.emitter==SERVICE && o.sourceToken==p.token && o.payloadHash!=0);
            require(o.burnAmount==o.gross && o.maxFee==0);
        }
    }
    function release(bytes32 id) external {
        Order memory o=ISignedOrigin(msg.sender).order(id);
        if(o.routeVersion==0)_source(o,false);
        else lanes[msg.sender][o.source][o.asset].gross-=o.gross;
    }
    function _word(address a) private pure returns(bytes32){return bytes32(uint256(uint160(a)));}
    function validate(bytes32 id,bytes calldata m,address vault) external view returns(uint256,bytes32){
        Order memory o=ISignedOrigin(msg.sender).order(id);
        Lane storage l=lanes[msg.sender][o.source][o.asset];
        require(block.chainid==destinationChain && !l.isolated && l.revisions[o.routeVersion].identity!=0);
        require(uint32(bytes4(m[:4]))==1 && uint32(bytes4(m[4:8]))==o.source && uint32(bytes4(m[8:12]))==26);
        require(bytes32(m[44:76])==_word(o.emitter) && uint32(bytes4(m[140:144]))==o.finality);
        uint32 executed=uint32(bytes4(m[144:148]));
        require(executed==2000 || (o.finality==1000 && executed==1000));
        bytes32 caller=bytes32(m[108:140]);
        if(o.asset!=USD){
            _resolve(o.asset,assets[o.source][o.asset]);
            require(bytes32(m[76:108])==_word(SERVICE) && (caller==0 || caller==_word(vault)));
            require(m.length>148 && keccak256(m[148:])==o.payloadHash);
            return (o.gross,_callback(o));
        }
        require(m.length==408 && bytes32(m[76:108])==_word(TM) && caller==_word(vault));
        require(uint32(bytes4(m[148:152]))==1 && bytes32(m[152:184])==_word(o.sourceToken));
        require(bytes32(m[184:216])==_word(vault) && bytes32(m[376:408])==id);
        require(bytes32(m[248:280])==_word(o.sourceSender));
        uint256 charged=uint256(bytes32(m[312:344]));
        require(charged<=o.maxFee && uint256(bytes32(m[280:312]))==o.maxFee && uint256(bytes32(m[216:248]))==o.burnAmount);
        uint256 expiry=uint256(bytes32(m[344:376]));
        require(expiry==0 || expiry>block.number);
        return (o.burnAmount-charged,0);
    }
    function verifyQuorum(bytes32 d,bytes calldata sig) external view returns(address admin){
        require(sig.length==65*(ISignedOrigin(msg.sender).threshold()+1));
        admin=ECDSA.recover(d,sig[:65]);
        address previous=address(0);
        for(uint256 j=65;j<sig.length;j+=65){
            address current=ECDSA.recover(d,sig[j:j+65]);
            require(current>previous && current!=admin && ISignedOrigin(msg.sender).verifier(current));
            previous=current;
        }
    }
    function _callback(Order memory o) private view returns(bytes32){
        return keccak256(abi.encodeWithSignature("executeWithCrossChainToken(uint32,bytes,bytes32,address,uint256,uint32,bytes)",
            o.source,abi.encodePacked(o.sourceSender),assets[o.source][o.asset].tokenId,o.asset,o.gross,uint32(2000),abi.encode(o.id)));
    }
}`;
}

return {schema,orderType,registryInterface,registry};
})();
const m57=(()=>{
// governance.js
const {registry}=m56;
const {governanceLimits}=m46;
const {controlMethods}=m55;
// No arbitrary self-execution. Only named governance actions can mutate the policy.
function governance(c) {
  return `
${c.arc?registry(c):''}
interface ITokenDecimals {function decimals() external view returns(uint8);}
interface ITreasuryTarget {
    function evidence() external view returns(address);
    function independent(address account) external view returns(bool);
    function verifier(address account) external view returns(bool);
    function getVaultBalance(address a) external view returns(uint256);
    function accounted(address a) external view returns(uint256);
    function fundCapital(address a,uint256 n) external payable;
    function controlReceipt() external view returns(bytes32);
    function owner() external view returns(address);
    function pendingOwner() external view returns(address);
    function isOperator(address) external view returns(bool);
    function authorizedDepositors(address) external view returns(bool);
    function turboFeeBps() external view returns(uint256);
    function broadPause() external view returns(bool);
    function stops() external view returns(uint256);
}
contract ${c.name} is ReentrancyGuard {
    using SafeERC20 for IERC20;
    enum Action { Transfer, Call, AddSigner, RemoveSigner, ReplaceSigner, Threshold, Route, Guardian, Resume, Register, Configure, Activate, Recognize, Recover, FundingRoute, Fund, Ceilings, DepositSource${c.arc?'':', PairVault'} }
    struct Proposal {
        Action action;
        address target;
        address replacement;
        uint256 value;
        bytes data;
        uint256 epoch;
        uint256 votes;
        uint256 ready;
        uint256 expires;
        address proposer;
        bool closed;
    }
    mapping(uint256 => Proposal) private proposals;
    mapping(uint256 => mapping(address => bool)) public approved;
    mapping(address => bool) public signer;
    mapping(address => mapping(bytes4 => bool)) public route;
    mapping(address=>mapping(bytes4=>bytes32)) public pinned;
    mapping(uint256=>bytes32) public proposedCode;
    mapping(uint256=>bytes32) public proposedReceipt;
    mapping(address=>bytes32) private scanned;
    mapping(address=>bytes32) public tokenCode;
    function treasuryAuthority() external pure returns(bytes32){return keccak256("${c.authority}");}
    mapping(address => bool) public accepted;
    mapping(address => mapping(uint256 => uint256)) public spent;
    mapping(address => uint256) public maximum;
    mapping(address => uint256) public daily;
    uint256 public epoch = 1;
    uint256 public threshold = ${c.threshold};
    uint256 public count;
    uint256 public sequence;
    address public guardian = ${c.guardian};
    bool public paused;
${c.unlimited?'    bool public constant UNLIMITED_STRUCTURAL_CAPACITY=true;\n':''}    bool public constant ROLLING=${c.rolling};
    uint256 public constant DELAY = ${c.delay};
    uint256 public constant TTL = ${c.ttl};
    event Proposed(uint256 indexed id, address indexed proposer, Action action, address target, address replacement, uint256 value, bytes data, uint256 epoch, uint256 expires);
    event Vote(uint256 indexed id, address indexed signer, bool approved, uint256 ready);
    event Cancelled(uint256 indexed id, address indexed by);
    event Executed(uint256 indexed id, address indexed by);
    event Policy(uint256 indexed epoch, uint256 threshold, uint256 count);
    event Membership(address indexed account, bool active);
    event Route(address indexed target, bytes4 selector, bool enabled);
    event Emergency(address indexed guardian, bool paused);
    event Payment(address indexed token, address indexed recipient, uint256 amount);
    event Received(address indexed from, uint256 amount);

    ${c.arc?'address constant ARC_USDC=0x3600000000000000000000000000000000000000;':''}
    ${c.arc?'TreasuryRouteRegistry public directory;':''}
    constructor() {
        ${c.arc?'directory=new TreasuryRouteRegistry();':''}
        require(block.chainid == ${c.chain});
${c.signers.map(a=>'        _member('+a+', true);').join('\n')}
        require(threshold >= 2 && threshold <= count);
        _asset(address(0), ${c.max}, ${c.daily},18${c.unlimited?'':','+c.hardMax+','+c.hardDaily});
${c.tokens.map(t=>'        _asset('+(c.unlimited?t.slice(0,4):t).join(', ')+');').join('\n')}
${c.routes.map(t=>'        _route('+(c.unlimited?t.slice(0,4):t).join(', ')+', true);').join('\n')}
        emit Policy(epoch, threshold, count);
    }
    receive() external payable { emit Received(msg.sender, msg.value); }
    modifier member() { require(signer[msg.sender]); _; }
    // Bounded by the 32 signer limit. Check both directions at binding,
    // migration, and every privileged change to either roster.
    address[] private members;
    address public pairedVault;
    ${c.arc?'':'event Paired(address indexed vault);'}
    function _separate(address who) private view {
        address b=pairedVault;
        if(b==address(0) || ITreasuryTarget(b).owner()!=address(this))return;
        require(ITreasuryTarget(b).independent(who));
        require(!ITreasuryTarget(ITreasuryTarget(b).evidence()).verifier(who));
    }
    function _checkRoster() private view {
        _separate(guardian);
        for(uint256 j=0;j<members.length;++j)_separate(members[j]);
    }
    function _track(address a,bool yes) private {
        if(yes){
            _separate(a);
            members.push(a);
        }else{
            for(uint256 i=0;i<members.length;++i)if(members[i]==a){
                members[i]=members[members.length-1];members.pop();return;
            }
            revert();
        }
    }
    function _member(address a,bool yes) private {
        require(a != address(0) && a != address(this) && signer[a] != yes && (!yes || a!=guardian));
        _track(a,yes);
        signer[a] = yes;
        if (yes) count++; else count--;
        emit Membership(a,yes);
    }
    ${governanceLimits(c)}
    // Reject delegation opcodes on enrollment. PUSH operands are data, not instructions.
    // solc can place a referenced constant between INVALID and the IPFS
    // trailer. Never interpret the digest bytes as executable instructions.
    function _trailer(bytes memory code,uint256 start) private pure returns(bool){
        uint256 tail=code.length-start;
        if(tail!=53 && tail!=85)return false;
        bytes32 first;
        assembly ("memory-safe") { first := mload(add(add(code,32),start)) }
        if(tail==85){
            if(first!=keccak256("Turbo Bridge"))return false;
            start+=32;
        }
        bytes10 prefix;
        bytes7 suffix;
        assembly ("memory-safe") {
            prefix := mload(add(add(code,32),start))
            suffix := mload(add(add(code,74),start))
        }
        return prefix==hex"a2646970667358221220" && suffix==hex"64736f6c634300"
            && code[start+51]==0 && code[start+52]==0x33;
    }
    function _direct(address a) private view {
        bytes memory code=a.code;
        for(uint256 j=0;j<code.length;++j){
            uint8 op=uint8(code[j]);
            if(op==0xfe && _trailer(code,j+1))break;
            require(op!=0xf4 && op!=0xf2);
            if(op>=0x60 && op<=0x7f)j+=op-0x5f;
        }
    }
    function _length(bytes4 k) private pure returns(uint256) {
        // Packed selector / argument count records. No caller-provided table or arbitrary selector.
        bytes memory table=hex"${Object.entries(controlMethods(c.unlimited)).map(([sig,n])=>ethers.utils.id(sig).slice(2,10)+n.toString(16).padStart(2,'0')).join('')}";
        for(uint256 i=0;i<table.length;i+=5){
            bytes4 key;
            assembly ("memory-safe") { key:=shl(224,mload(add(add(table,4),i))) }
            if(k==key)return 4+32*uint256(uint8(table[i+4]));
        }
        return 0;
    }
    function _route(address a,bytes4 selector,bool yes) private {
        require(a != address(this) && !accepted[a] && selector != bytes4(0));
        ${c.arc?'require(a != 0x3600000000000000000000000000000000000000);':''}
        if(yes){
            require(a.code.length>0 && _length(selector)!=0);
            if(scanned[a]!=a.codehash){_direct(a);scanned[a]=a.codehash;}
            ITreasuryTarget(a).controlReceipt();
            pinned[a][selector]=a.codehash;
        } else delete pinned[a][selector];
        require(selector != IERC20.transfer.selector && selector != IERC20.approve.selector && selector != IERC20.transferFrom.selector);
        route[a][selector]=yes;
        emit Route(a,selector,yes);
    }
    function proposal(uint256 id) external view returns(Proposal memory) { return proposals[id]; }
    function pending(uint256 id) public view returns(bool) {
        Proposal storage p=proposals[id];
        return !p.closed && p.epoch==epoch && block.timestamp < p.expires;
    }
    function propose(Action action,address target,address replacement,uint256 value,bytes calldata data) external member nonReentrant returns(uint256 id) {
        if(action==Action.Call){
            require(value==0 && replacement==address(0) && data.length>=4);
            bytes4 k=bytes4(data[:4]);
            require(route[target][k] && pinned[target][k]==target.codehash && data.length==_length(k));
        }
        if(action==Action.Route)require(data.length==4 && value<=1 && (value==0 || target.code.length>0));
        id=++sequence;
        if(action==Action.Call)proposedReceipt[id]=ITreasuryTarget(target).controlReceipt();
        if(action==Action.Fund)proposedCode[id]=replacement.codehash;
        if(${c.arc?'':'action==Action.PairVault || '}action==Action.Route || action==Action.Call || action==Action.Register || action==Action.FundingRoute || action==Action.Recover)proposedCode[id]=target.codehash;
        uint256 expiry=block.timestamp+TTL;
        proposals[id]=Proposal(action,target,replacement,value,data,epoch,0,0,expiry,msg.sender,false);
        emit Proposed(id,msg.sender,action,target,replacement,value,data,epoch,expiry);
    }
    function approve(uint256 id) external member nonReentrant {
        require(pending(id) && !approved[id][msg.sender]);
        Proposal storage p=proposals[id];
        approved[id][msg.sender]=true;
        if (++p.votes == threshold) p.ready=block.timestamp+DELAY;
        emit Vote(id,msg.sender,true,p.ready);
    }
    function revoke(uint256 id) external member nonReentrant {
        require(pending(id) && approved[id][msg.sender]);
        Proposal storage p=proposals[id];
        approved[id][msg.sender]=false;
        if (--p.votes < threshold) p.ready=0;
        emit Vote(id,msg.sender,false,p.ready);
    }
    function cancel(uint256 id) external nonReentrant {
        require(pending(id) && ((msg.sender==guardian && proposals[id].action==Action.Transfer) || msg.sender==proposals[id].proposer));
        proposals[id].closed=true;
        emit Cancelled(id,msg.sender);
    }
    function pause() external nonReentrant {
        require(msg.sender==guardian && !paused);
        paused=true;
        ++epoch;
        emit Emergency(guardian,true);
    }
    function _send(address a,address to,uint256 n) private {
        _charge(a,n);
        _transfer(a,to,n);
        emit Payment(a,to,n);
    }
    function _transfer(address a,address to,uint256 n) private {
        require(to!=address(0) && to!=address(this));
        if (a==address(0)) {
            (bool ok,)=to.call{value:n}("");
            require(ok);
        } else {

            IERC20 token=IERC20(a);
            uint256 beforeFrom=token.balanceOf(address(this));
            uint256 beforeTo=token.balanceOf(to);
            token.safeTransfer(to,n);
            require(token.balanceOf(to)==beforeTo+n && token.balanceOf(address(this))+n==beforeFrom);
        }
    }
    function _checkedCall(Proposal memory p) private {
        address a=p.target;
        ITreasuryTarget target=ITreasuryTarget(a);
        bytes4 k=bytes4(p.data);
        require(route[a][k] && a.codehash==pinned[a][k] && a.code.length!=0 && p.data.length==_length(k));
        bytes32 expected=keccak256(abi.encode(target.controlReceipt(),address(this),keccak256(p.data)));
        (bool ok,bytes memory result)=a.call(p.data);
        require(ok && result.length==0 && target.controlReceipt()==expected && a.codehash==pinned[a][k]);
        uint256 value;
        if(p.data.length>=36){
            bytes memory data=p.data;
            assembly ("memory-safe") { value := mload(add(data,36)) }
        }
        address user=address(uint160(value));
        ${c.arc?`if(k==bytes4(keccak256("bindVault(address)"))){
            require(a==address(directory) && pairedVault==address(0));
            pairedVault=user;
            _checkRoster();
        }else `:''}if(k==bytes4(keccak256("acceptOwnership()")) && pairedVault==address(0)){
            pairedVault=a;
            _checkRoster();
        }else if(k==bytes4(keccak256("acceptOwnership()"))){require(a==pairedVault);_checkRoster();}
        if(pairedVault!=address(0) && (k==bytes4(keccak256("setRole(uint8,address,bool)")) ||
            k==bytes4(keccak256("addOperator(address)")) || k==bytes4(keccak256("addAuthorizedDepositor(address)")) ||
            k==bytes4(keccak256("rotate(address,address,uint256)"))))_checkRoster();
        if(k==bytes4(keccak256("pause()")))require(target.stops()&63==63);
        if(k==bytes4(keccak256("unpause()")))require(!ITreasuryTarget(a).broadPause());
        if(k==bytes4(keccak256("transferOwnership(address)")))require(target.pendingOwner()==user);
        if(k==bytes4(keccak256("acceptOwnership()")))require(target.owner()==address(this));
        if(k==bytes4(keccak256("setTurboFeeBps(uint256)")))require(target.turboFeeBps()==value);
        if(k==bytes4(keccak256("addOperator(address)")))require(target.isOperator(user));
        if(k==bytes4(keccak256("removeOperator(address)")))require(!target.isOperator(user));
        if(k==bytes4(keccak256("addAuthorizedDepositor(address)")))require(target.authorizedDepositors(user));
        if(k==bytes4(keccak256("removeAuthorizedDepositor(address)")))require(!target.authorizedDepositors(user));
    }
    function execute(uint256 id) external nonReentrant {
        Proposal memory p=proposals[id];
        require(pending(id) && p.votes>=threshold && block.timestamp>=p.ready);
        proposals[id].closed=true;
        Action k=p.action;
        address a=p.target;
        if (k==Action.Transfer) {
            require(!paused);
            _send(a,p.replacement,p.value);
        } else if (k==Action.Call) {
            // Revocation alone may cross a changed control receipt. A compromised
            // guardian must not be able to veto removal by repeatedly pausing.
            bool revokeRole;
            if(bytes4(p.data)==bytes4(keccak256("setRole(uint8,address,bool)")) && p.data.length==100){
                bytes memory payload=p.data;
                assembly ("memory-safe") { revokeRole := iszero(mload(add(payload,100))) }
            }
            if(paused && !revokeRole){
                bytes4 selector=bytes4(p.data);
                require(selector==bytes4(keccak256("pause()")) ||
                    selector==bytes4(keccak256("removeOperator(address)")) ||
                    selector==bytes4(keccak256("removeAuthorizedDepositor(address)")) ||
                    selector==bytes4(keccak256("unlockLiquidity(address,uint256,bytes32)")) ||
                    selector==bytes4(keccak256("schedule(bytes32)")) ||
                    selector==bytes4(keccak256("review(bytes32,bytes32)")) ||
                    selector==bytes4(keccak256("approveRecovery(bytes32,address,uint256,bytes32)")) ||
                    selector==bytes4(keccak256("correctBinding(bytes32,bytes32,bytes32)")));
            }
            require(a.codehash==proposedCode[id]);
            require(revokeRole || ITreasuryTarget(a).controlReceipt()==proposedReceipt[id]);
            _checkedCall(p);
            emit Policy(++epoch,threshold,count);
        } else if(k==Action.Fund){
            require(!paused && proposedCode[id]==p.replacement.codehash);
            _fund(p);
        } else if(k==Action.Recover){
            require(!paused && proposedCode[id]==a.codehash);
            _recover(p);
        } else {
            if(k>=Action.Register){
                if(${c.arc?'':'k==Action.PairVault || '}k==Action.Register || (k==Action.FundingRoute && p.value==1))require(proposedCode[id]==a.codehash);
                _policy(p);
            }
            if (k==Action.AddSigner) _member(a,true);
            if (k==Action.RemoveSigner) _member(a,false);
            if (k==Action.ReplaceSigner) { _member(a,false); _member(p.replacement,true); }
            if (k==Action.Threshold) threshold=p.value;
            if (k==Action.Route) {
                require(p.value==0 || a.codehash==proposedCode[id]);
                _route(a,bytes4(p.data),p.value==1);
            }
            if (k==Action.Guardian) { require(a!=address(0) && a!=address(this) && !signer[a]); _separate(a); guardian=a; emit Emergency(a,paused); }
            if (k==Action.Resume) { require(paused); paused=false; emit Emergency(guardian,false); }
            require(threshold>=2 && threshold<=count && count<=32);
            emit Policy(++epoch,threshold,count);
        }
        emit Executed(id,msg.sender);
    }
}`;
}

return {governance};
})();
const m58=(()=>{
// control.js
// All time-locked changes are bound to their complete ABI calldata and the current policy epoch.
function controls(c){
 return `
    enum Domain { Intents, Reservations, Fulfillments, Deposits, Withdrawals, Rebalancing, Settlement, Reimbursement, Recovery }
    uint256 public stops=63;
    uint256 private incident;
    bool public broadPause=true;
    uint256 private generation;
    event Incident(uint8 indexed domain,bool blocked,bytes32 reason,address indexed actor);
    uint256 public policyVersion=1;
    uint256 public permissionEpoch=1;
    uint256 public feeVersion=1;
    uint256 public feeLimit=${c.cap};
    uint256 public lifetime=MAX_LIFETIME;
    uint256 public constant POLICY_DELAY=${c.policyDelay};
    mapping(bytes32=>uint256) public eta;
    mapping(address=>uint256) public outstanding;
    function depositLimit(address a) external view returns(uint256){return _policy(a).deposit?_policy(a).limits[7]:0;}
    mapping(address=>bool) public closed;
    bytes32 public controlReceipt;
    event Breaker(uint256 previous,uint256 current,address indexed caller);
    event Scheduled(bytes32 indexed key,uint256 ready);
    event Risk(address indexed asset,uint256 indexed version,uint256[10] beforePolicy,uint256[10] afterPolicy);
    event Closed(address indexed asset);
    event GlobalPolicy(uint256 version,uint256 oldFee,uint256 newFee,uint256 oldLife,uint256 newLife);
    function _active(uint256 mask) private view {require(stops & mask==0);}
    modifier open(uint256 mask){_active(mask);_;}
    function _stable() private view {require(!_reentrancyGuardEntered());}
    modifier stable(){_stable();_;}
    function _receipt() private {controlReceipt=keccak256(abi.encode(controlReceipt,msg.sender,keccak256(msg.data)));}
    function paused() external view returns(bool){return stops!=0;}
    function _stop(uint256 next) private {
        emit Breaker(stops,next,msg.sender);
        if((next & ~stops)!=0){
            ++permissionEpoch;++policyVersion;
            if(pendingOwner!=address(0))_clearPending();
        }
        stops=next;
        emit Halt(msg.sender,next!=0);
        _receipt();
    }
    function pause() external stable {
        require(_hasRole(Role.Guardian,msg.sender)||msg.sender==owner);
        broadPause=true;
        emit Incident(9,true,keccak256("exposure freeze"),msg.sender);
        _stop(stops|63);
    }
    function unpause() external {
        _checkOwner();
        broadPause=false;
        emit Incident(9,false,keccak256("resume exposure"),msg.sender);
        _stop(incident);
    }
    function setStop(uint8 domain,bool stop) external {respond(domain,stop,keccak256("manual control"));}
    function respond(uint8 domain,bool stop,bytes32 reason) public stable {
        require(reason!=0 && domain<9 && (msg.sender==owner || (stop && _hasRole(Role.Guardian,msg.sender))));
        uint256 bit=1<<domain;
        incident=stop?incident|bit:incident & ~bit;
        emit Incident(domain,stop,reason,msg.sender);
        _stop(incident | (broadPause?63:0));
    }
    function consumeChange(address principal,bytes32 hash,bool rotation) external stable {
        _onlyEvidence();require( principal==owner);
        if(hash==0)++policyVersion;else _wait(hash);
        ++permissionEpoch;
        if(rotation)++generation;
        if(hash!=0)++feeVersion; // A delayed Evidence update can change application terms.
    }

    function independent(address a) external view returns(bool){
        return a!=owner && a!=pendingOwner && occupied[a]==0 && a!=address(this);
    }
    function schedule(bytes32 callHash) external governance {
        bytes32 key=keccak256(abi.encode(callHash,policyVersion,owner));
        eta[key]=block.timestamp+POLICY_DELAY;
        emit Scheduled(key,eta[key]);
    }
    function _delay() private {_wait(keccak256(msg.data));}
    function _wait(bytes32 hash) private {
        bytes32 key=keccak256(abi.encode(hash,policyVersion,owner));
        require(eta[key]>0 && block.timestamp>=eta[key] && block.timestamp<eta[key]+7 days);
        delete eta[key];
        ++policyVersion;
    }
    function updateGlobal(uint256 cap,uint256 life) external governance {
        _delay();
        require(cap<=MAX_FEE && life>0 && life<=30 days);
        emit GlobalPolicy(policyVersion,feeLimit,cap,lifetime,life);
        feeLimit=cap;lifetime=life;
        ++feeVersion;
    }
    event AssetControl(address indexed token,${c.unlimited?'':'uint256 ceiling,'}bool fulfillment);
    function addAsset(address a,uint8 decimals,${c.unlimited?'':'uint128 ceiling,'}bytes32 fingerprint) external governance {
        _delay();
        Policy storage p=_policy(a);
        require(a.code.length>0 && a!=address(this) && ${c.unlimited?'!p.enrolled':'p.single==0 && ceiling>0'} && a.codehash==fingerprint && decimals<=36);
        require(IMetadata(a).decimals()==decimals);
        tokenHash[a]=fingerprint;
        _balance(a,address(this));
        p.decimals=decimals;
        p.deposit=true;
        p.withdraw=true;
        ${c.unlimited?'p.enrolled=true;':'p.single=ceiling;'}
        // Zero operating limits until the governance risk policy is executed.
        emit AssetControl(a,${c.unlimited?'':'ceiling,'}false);
    }
    function setFulfillment(address a,bool enabled) external governance {
        _delay();
        Policy storage p=_policy(a);
        require(!_closed(a) && ${c.unlimited?'p.enrolled':'p.single!=0'} && (!enabled || p.limits[5]>0));
        p.fulfill=enabled;
        ++permissionEpoch;
        emit AssetControl(a,${c.unlimited?'':'p.single,'}enabled);
    }
    function applyRisk(address a,uint256[10] calldata x) external {
        _onlyEvidence();
        Policy storage p=_policy(a);
        Book storage b=_book(a);
        if(_closed(a)){
            for(uint256 j=0;j<7;j++)require(x[j]==p.limits[j]);
        }
        require(${c.unlimited?'p.enrolled':'x[7]<=p.single && x[8]<=p.single && x[5]<=p.single'});
        require(b.locked+b.pending<=x[3] && b.pending<=x[4]);
        if(outstanding[a]!=0){
            require(x[0]==p.limits[0] && x[4]>=p.limits[4] && x[5]>=p.limits[5] && x[6]>=p.limits[6] && x[9]>=p.limits[9]);
        }
        emit Risk(a,policyVersion,p.limits,x);
        p.limits=x;
    }
    function reduceExposure(address a,uint256 cap) external only(Role.Guardian) stable {
        Policy storage p=_policy(a);
        require(!_closed(a) && cap<p.limits[3] && cap>=_book(a).locked+_book(a).pending);
        uint256[10] memory old=p.limits;
        _receipt();
        p.limits[3]=cap;
        emit Risk(a,++policyVersion,old,p.limits);
    }
    function closeAsset(address a) external governance {
        _delay();
        require(!_closed(a) && ${c.unlimited?'_policy(a).enrolled':'_policy(a).single>0'} && outstanding[a]==0 && _book(a).locked==0 && _book(a).pending==0);
        require(_policy(a).limits[7]>0 && _policy(a).limits[8]>0);
        closed[a]=true;
        _policy(a).limits[0]=0;
        _policy(a).limits[2]=0;
        _policy(a).deposit=false;
        _policy(a).fulfill=false;
        _policy(a).withdraw=true;
        emit Closed(a);
    }
`;
}

return {controls};
})();
const m59=(()=>{
// fees.js
function ledger(c){
 return `
    bytes32 private constant TURBO=keccak256("Turbo Bridge");
    mapping(address=>mapping(bytes32=>uint256)) public earnedByModule;
    struct Receipt {
        address asset;
        bytes32 module;
        bytes32 application;
        bytes32 operation;
        address payer;
        uint256 version;
        uint256 due;
        uint256 received;
        uint256 refunded;
        uint256 withdrawn;
    }
    mapping(bytes32=>Receipt) private receipts;
    // One economic operation per application, across all assets and modules.
    mapping(bytes32=>bool) private committed;
    function _claim(bytes32 application,bytes32 operation) private returns(bytes32 key){
        key=keccak256(abi.encode(application,operation));
        require(!committed[key]);
        committed[key]=true;
    }
    mapping(address=>uint256) public withdrawnRevenue;
    mapping(address=>uint256) public refundedRevenue;
    event Billed(bytes32 indexed key,bytes32 indexed app,bytes32 indexed operation,address asset,bytes32 module,address payer,uint256 due,uint256 version);
    event Disbursed(bytes32 indexed key,uint256 amount,bool refund);
    function receipt(bytes32 key) external view returns(Receipt memory){_sync(address(0));
        Receipt memory r=receipts[key];
        // Ten static words. No dynamic offsets.
        assembly ("memory-safe") {return(r,320)}
    }
    function _bill(bytes32 key,Receipt memory r) private {
        require(r.payer!=address(0) && r.operation!=0 && receipts[key].payer==address(0));
        receipts[key]=r;
        emit Billed(key,r.application,r.operation,r.asset,r.module,r.payer,r.due,r.version);
    }
    function bill(address a,bytes32 module,bytes32 application,bytes32 operation,address payer,uint256 gross)
      external returns(bytes32 key) {
        IReview v=IReview(vault);
        _sync(a);
        require(_role(0,msg.sender) && _stops()&8==0);
        require(module!=TURBO && application!=0${c.unlimited?'':' && gross<=type(uint128).max'});
        key=_claim(application,operation);
        uint256 due=quoteFee(a,module,application,gross);
        require(due>0 && due<=v.depositLimit(a));
        _bill(key,Receipt(a,module,application,operation,payer,v.feeVersion(),due,0,0,0));
    }
    function charge(bytes32 id) external onlyVault {
        Order storage o=orders[id];
        ${c.cctp?`if(o.routeVersion!=0){
            (,uint8 state)=registry.status(o.source,o.asset);
            require(state!=3 && address(registry).codehash==registryCode);
        }`:''}
        _bill(keccak256(abi.encode(TURBO,id,vault)),Receipt(o.asset,TURBO,o.application,id,o.sourceSender,orderFeeVersion[id],o.fee,0,0,0));
    }
    function collect(address a,bytes32 m,bytes32 key,uint256 n,address payer) external onlyVault {
        Receipt storage r=receipts[key];
        require(m!=TURBO && r.module==m && r.asset==a && r.payer==payer);
        require((r.received+=n)<=r.due);
        earnedByModule[a][m]+=n;
    }
    function debit(bytes32 key,uint256 n,bool refund) external onlyVault returns(address a,address payer){
        Receipt storage r=receipts[key];
        a=r.asset;
        require(r.refunded+r.withdrawn+n<=r.received);
        if(refund){
            require(r.module!=TURBO);
            r.refunded+=n;refundedRevenue[a]+=n;
            payer=r.payer;
        }else{
            r.withdrawn+=n;withdrawnRevenue[a]+=n;
        }
        emit Disbursed(key,n,refund);
    }`;
}
function fees(native){
 return `
    function collectFee(address a,bytes32 module,bytes32 key,uint256 amount) external ${native?'payable ':''}open(8) nonReentrant {
        require(_policy(a).deposit && amount<=_policy(a).limits[7]);
        evidence.collect(a,module,key,amount,msg.sender);
        _pull(a,amount);
        _earn(a,module,key,amount);
    }
    function disburse(bytes32 key,uint256 n,bool refund) external governance open(16) nonReentrant {
        (address a,address payer)=evidence.debit(key,n,refund);
        _withdrawal(a,n);
        if(!refund)emit RevenuePaid(a,n);
        _book(a).revenue-=n;
        _push(a,refund?payer:owner,n);
    }`;
}

return {ledger,fees};
})();
const m60=(()=>{
// evidence.js
const {sources}=m44;
const {ledger}=m59;
const {quorum}=m49;
// The evidence contract has no spending authority. Only the deploying vault can consume orders.
const {schema,orderType,registryInterface}=m56;

function evidence(c){
 return `
${orderType}
${c.cctp?registryInterface(c):''}
interface ICandidate {
    function DELAY() external view returns(uint256);
    function count() external view returns(uint256);
    function threshold() external view returns(uint256);
    function paused() external view returns(bool);
}
interface IReview {
    function closed(address a) external view returns(bool);
    function applyRisk(address a,uint256[10] calldata x) external;
    function owner() external view returns(address);
    function intentState(bytes32 id) external view returns(uint8);

    function register(bytes32,address,address,address,uint256,uint256,uint256) external returns(uint256,uint256);
    function roles(uint8,address) external view returns(bool);
    function permissionEpoch() external view returns(uint256);
    function feeBps(address,bytes32) external view returns(uint256);
    function feeLimit() external view returns(uint256);
    function feeVersion() external view returns(uint256);
    function depositLimit(address) external view returns(uint256);
    function stops() external view returns(uint256);
    function accounted(address a) external view returns(uint256);

    function consumeChange(address principal,bytes32 hash,bool rotation) external;
    function independent(address a) external view returns(bool);
}
contract TreasuryEvidence {
    ${c.cctp?'':sources(false,c.arc)}
    ${quorum(c)}
    ${ledger(c)}
    bytes32 public immutable separator;
    bytes32 public constant TYPEHASH=keccak256("${schema}");
    mapping(bytes32=>bool) public consumed;
    mapping(bytes32=>bool) public nonces;
    mapping(bytes32=>Order) private orders;
    ${c.cctp?'IRouteBook public registry; bytes32 private registryCode;':''}
    mapping(bytes32=>bytes32) public expected;
    mapping(bytes32=>bytes32) public assigned;
    event Bound(bytes32 indexed id,bytes32 indexed operation,bytes32 indexed digest,address signer);
    event Replaced(bytes32 indexed id,bytes32 indexed previous,bytes32 indexed next);
    event MessageBound(bytes32 indexed id,bytes32 indexed nonce);
    event RouteStatus(uint32 indexed domain,bool enabled);
    function _role(uint8 role,address account) private view returns(bool){
        return IReview(vault).roles(role,account);
    }
    function _sync(address a) private view {IReview(vault).accounted(a);}
    function _stops() private view returns(uint256){return IReview(vault).stops();}
    modifier onlyVault(){require(msg.sender==vault);_;}
    constructor(${c.cctp?'address initialOwner':''}){
        vault=msg.sender;
${c.verifiers.map(v=>'        verifier['+v+']=true;').join('\n')}
${c.emitters.map(([id,v])=>'        emitter['+id+']='+v+';').join('\n')}
        separator=keccak256(abi.encode(
            keccak256("EIP712Domain(string name,string version,uint256 chainId,address verifyingContract)"),
            keccak256("ContractForge Treasury"),keccak256("4"),block.chainid,msg.sender));
${c.cctp?`        address directory=IRouteAuthority(initialOwner).directory();
        registry=IRouteBook(directory);
        require(registry.governor()==initialOwner);
        require(registry.destinationChain()==block.chainid);
        registryCode=directory.codehash;
        registry.seed(${c.mask},${c.fastMask},${c.routeCap});`:''}
    }
    ${c.cctp?`
    function circleOrder(bytes32 id) external view returns(bool){return orders[id].routeVersion!=0;}
    function routes(uint32 d) external view returns(uint256,address,address,bool){return registry.legacy(d);}
    function setRoute(uint32 d,bool enabled) external {
        (uint32 version,)=registry.status(d,0x3600000000000000000000000000000000000000);
        configureRoute(d,0x3600000000000000000000000000000000000000,version,0,enabled?1:2,false);
        emit RouteStatus(d,enabled);
    }
    function configureRoute(uint32 d,address asset,uint32 version,${c.amountType} cap,uint8 action,bool fast) public {
        IReview v=IReview(vault);
        require(address(registry).codehash==registryCode);
        _sync(asset);
        if(msg.sender==v.owner()){
            v.consumeChange(msg.sender,(action==2||action==3)?bytes32(0):keccak256(msg.data),false);
        }else{
            require((action==2||action==3) && _role(1,msg.sender));
            // Invalidate delayed reactivation queued before the incident.
            v.consumeChange(v.owner(),bytes32(0),false);
        }
        controlReceipt=keccak256(abi.encode(controlReceipt,msg.sender,keccak256(msg.data)));
        registry.change(d,asset,version,cap,action,fast);
    }
`:''}
    // Evidence of independent review. The subject commits to a single purpose and state.
    // Constructor-only binding in a trailing storage slot. No setters or delegatecall.
    address public vault;
    mapping(bytes32=>bytes32) public reviews;
    mapping(bytes32=>uint256) private overridesBps;
    event ApplicationRate(bytes32 indexed scope,uint256 rate,bool enabled);
    function setAppFee(address a,bytes32 module,bytes32 app,uint256 bps,bool enabled) external policy {
        require(module!=0 && app!=0 && bps<=IReview(vault).feeLimit() && (enabled || bps==0));
        bytes32 key=keccak256(abi.encode(a,module,app));
        overridesBps[key]=enabled?bps+1:0;
        emit ApplicationRate(key,bps,enabled);
    }
    function quoteFee(address a,bytes32 module,bytes32 app,uint256 gross) public view returns(uint256){
        uint256 entry=overridesBps[keccak256(abi.encode(a,module,app))];
        uint256 rate=entry==0?IReview(vault).feeBps(a,module):entry-1;
        require(rate<=IReview(vault).feeLimit());
        return gross/10000*rate+(gross%10000)*rate/10000;
    }
    event Review(bytes32 indexed subject,bytes32 indexed report);
    function review(bytes32 subject,bytes32 report) external policy {
        require(subject!=0);
        reviews[subject]=report;
        emit Review(subject,report);
    }
    ${c.cctp||c.linked||c.unlimited?`function checkSuccessor(address next,bool accept) external onlyVault {
        IReview v=IReview(vault);
        address old=v.owner();
        if(next.codehash!=old.codehash){
            bytes32 key=keccak256(abi.encode("handover",block.chainid,vault,old,next,next.codehash,v.permissionEpoch()));
            require(reviews[key]!=0 && _stops()&63==63);
            ICandidate candidate=ICandidate(next);
            require(candidate.DELAY()>=ICandidate(old).DELAY());
            ${c.cctp?'':'require(candidate.threshold()>=2 && candidate.threshold()<=candidate.count() && !candidate.paused());'}
            if(accept)delete reviews[key];
        }
        ${c.cctp?'require(address(registry).codehash==registryCode);registry.checkSuccessor(vault,next,accept);':''}
    }`:''}
    function order(bytes32 id) external view returns(Order memory){
        // 24 static fields. Copy with Solidity packing rules before returning ABI words.
        Order memory o=orders[id];
        assembly ("memory-safe") {return(o,768)}
    }
    function digest(Order calldata o) public view returns(bytes32){
        return keccak256(abi.encodePacked(hex"1901",separator,keccak256(abi.encode(TYPEHASH,o))));
    }
    function authorize(Order calldata o,bytes calldata signature) external {
        require(o.operator!=address(0) && _role(3,o.operator));
        require(o.fee==quoteFee(o.asset,TURBO,o.application,o.gross));
        _accept(o,signature);
    }
    // An Order signed with operator zero is exclusively a recovery instruction.
    // Same canonical replay sets and independent quorum, no payment permission.
    function recoverOrder(Order calldata o,bytes calldata signature) external {
        require(o.operator==address(0) && o.fee==0);
        _accept(o,signature);
    }
    function _accept(Order calldata o,bytes calldata signature) private {
        IReview v=IReview(vault);
        require(o.id!=0 && o.beneficiary!=address(0) && o.beneficiary!=vault && o.deadline>block.timestamp);
        require(o.epoch==v.permissionEpoch());
        require(block.chainid==${c.chain});
        ${c.cctp?'':`require(o.sourceChain!=0 && o.sourceChain!=block.chainid && o.sourceTx!=0);
        require(o.application!=0 && o.emitter!=address(0));
        require(o.sourceSender!=address(0) && o.sourceToken!=address(0) && o.nonce!=0);`}
        require(o.net+o.fee==o.gross && o.net>0 && orders[o.id].id==0);
        bytes32 op=keccak256(abi.encode(o.sourceChain,o.sourceTx,o.logIndex));
        require(!consumed[op] && !nonces[o.nonce]);
        bytes32 d=digest(o);
        address signer=${c.cctp?'registry.verifyQuorum':'_verifyQuorum'}(d,signature);
        require(_role(0,signer));
        if(o.operator==address(0) && o.sourceSender!=o.beneficiary){
            require(reviews[d]!=0);
            delete reviews[d];
        }
        consumed[op]=true;
        nonces[o.nonce]=true;
        orders[o.id]=o;
        ${c.cctp?`require(address(registry).codehash==registryCode);
        if(o.routeVersion!=0){
            _unused(o.circleNonce);
            require(reservedNonce[o.circleNonce]==0);
            reservedNonce[o.circleNonce]=o.id;
        }
        registry.reserve(o.id);`:`
        require(o.routeVersion==0 && o.finality==0 && o.circleNonce==0 && o.maxFee==0 && o.burnAmount==0);
        _source(o,true);`}
        _claim(o.application,o.id);
        _register(o);
        emit Bound(o.id,op,d,signer);
    }
    function _register(Order calldata o) private {
        (uint256 cap,uint256 version)=IReview(vault).register(o.id,o.asset,o.beneficiary,o.operator,o.gross,o.fee,o.deadline);
        orderFeeVersion[o.id]=version;
        if(o.operator!=address(0))_reserve(o,cap,true);
    }
    ${c.cctp?`
    mapping(bytes32=>bool) public usedNonce;
    function _unused(bytes32 nonce) private view {
        require(nonce!=0 && !usedNonce[nonce] && ITransmitter(${c.transmitter}).usedNonces(nonce)==0);
    }
    function bindMessage(bytes32 id,bytes32 nonce) external {
        IReview v=IReview(vault);
        require(_role(0,msg.sender) && (_stops()&256)==0 && v.intentState(id)>=2);
        _unused(nonce);
        require(reservedNonce[nonce]==id && assigned[nonce]==0 && expected[id]==0 && orders[id].burnAmount!=0);
        assigned[nonce]=id;
        expected[id]=nonce;
        emit MessageBound(id,nonce);
    }
    // Keep the prior nonce assigned forever, even after correction.
    function correctBinding(bytes32 id,bytes32 oldNonce,bytes32 next) external policy {
        require(_stops()&256==0);
        _unused(oldNonce);
        _unused(next);
        require(oldNonce!=0 && expected[id]==oldNonce && next!=0 && assigned[next]==0 && reservedNonce[next]==0);
        reservedNonce[next]=id;
        expected[id]=next;
        assigned[next]=id;
        emit Replaced(id,oldNonce,next);
    }
    function verify(bytes32 id,bytes calldata m) external onlyVault returns(uint256 received,bytes32 nonce,bytes32 hook) {
        nonce=bytes32(m[12:44]);
        require(nonce!=0 && nonce==expected[id] && assigned[nonce]==id && address(registry).codehash==registryCode);
        _unused(nonce);
        usedNonce[nonce]=true;
        (received,hook)=registry.validate(id,m,vault);
    }`:''}
}
`;
}

return {evidence};
})();
const m61=(()=>{
// settlement.js
const {service}=m1;
function settlement(c) {
  return `
    enum Resolution { None, Due, Partial, Funded, Finalized }
    struct Reconciliation {uint256 paidAt; uint256 received; uint256 excess; Resolution status;}
    mapping(bytes32=>Reconciliation) private _progress;
    mapping(address=>uint256) public escrowed;
    mapping(address=>uint256) public surplus;
    event Credit(bytes32 indexed id,bytes32 indexed proof,uint256 amount,uint256 received,uint256 excess);
    function progress(bytes32 id) external view stable returns(Reconciliation memory){
        Reconciliation storage r=_resolution(id);
        assembly ("memory-safe") {
            let out:=mload(0x40)
            for {let j:=0} lt(j,4) {j:=add(j,1)} {mstore(add(out,mul(j,32)),sload(add(r.slot,j)))}
            return(out,128)
        }
    }
    function _credit(bytes32 id,bytes32 proof,uint256 n) private {
        Intent storage i=_intent(id);
        Reconciliation storage r=_resolution(id);
        require(n>0 && proof!=0 && !usedProof[proof]);
        usedProof[proof]=true;
        if(i.proof==0)i.proof=proof;
        uint256 due=i.gross-r.received;
        uint256 credited=n>due?due:n;
        r.received+=credited;
        r.excess+=n-credited;
        surplus[i.asset]+=n-credited;
        escrowed[i.asset]+=credited;
        if(credited>0)r.status=r.received==i.gross?Resolution.Funded:Resolution.Partial;
        emit Credit(id,proof,n,r.received,r.excess);
        if(r.status==Resolution.Funded && (stops&64)==0)_settle(id);
    }
    function finalize(bytes32 id) external open(64) nonReentrant {_settle(id);}
    function _settle(bytes32 id) private {
        Intent storage i=_intent(id);
        Reconciliation storage r=_resolution(id);
        require(_statusOf(id)==State.Fulfilled && r.status==Resolution.Funded && r.received==i.gross);
        require(_balance(i.asset,address(this))>=_capital[i.asset]);
        r.status=Resolution.Finalized;
        _state[id]=State.Settled;
        escrowed[i.asset]-=i.gross;
        _release(id,i.asset,true);
        Book storage b=_book(i.asset);
        b.pending-=i.gross;
        b.retained-=i.fee;
        b.reimbursed+=i.gross;

        _earn(i.asset,TURBO,id,i.fee);
        emit Reimbursed(id,i.asset,i.proof,i.gross);
        emit IntentSettled(id);
    }
    event Restored(bytes32 indexed id,address indexed asset,address indexed from,uint256 amount,bytes32 provenance);
    function restore(bytes32 id,uint256 n,bytes32 provenance) external ${c.assets.some(a=>a.native)?'payable ':''}open(384) nonReentrant {
        evidence.recover(id,msg.sender,n,provenance);
        address a=_intent(id).asset;
        _fund(a,n,id);
        emit Restored(id,a,msg.sender,n,provenance);
    }
    function settleLiquidity(address asset,uint256 amount,bytes32 intentId) external only(Role.Settlement) open(128) nonReentrant {
        require(asset!=address(0));
        ${c.cctp?'if(_isCircle(intentId))require(_resolution(intentId).status==Resolution.Partial);':''}
        _fund(asset,amount,intentId);
    }
${c.assets.some(a=>a.native)?`    function settleNative(bytes32 id) external payable only(Role.Settlement) open(128) nonReentrant {
        _fund(address(0),msg.value,id);
    }`:''}
    function _fund(address a,uint256 n,bytes32 id) private {
        Intent storage i=_intent(id);
        require(i.asset==a);
        if(_statusOf(id)==State.Failed){
            ${c.cctp?'require(!_isCircle(id));':''}
        }else require(_statusOf(id)==State.Fulfilled);
        uint256 prior=_resolution(id).received;
        if(prior!=0)require((stops&256)==0);
        require(n<=i.gross-prior);
        _pull(a,n);
        _classify(id,a,n,keccak256(abi.encode("funded",address(this),block.chainid,id,a,n,msg.sender,prior)));
    }
${c.cctp?`
    function _isCircle(bytes32 id) private view returns(bool){return evidence.circleOrder(id);}
    address public constant TRANSMITTER=${c.transmitter};
    address public constant MESSENGER=${c.messenger};

    bytes32 private dependencies;
    bytes32 private pendingHook;
    address private constant SERVICE=${ethers.utils.getAddress(service(c.chain))};
    // Only the exact ABI-encoded executeWithCrossChainToken payload committed by
    // the registry is accepted. No forwarding or user-chosen target.
    fallback(bytes calldata input) external returns(bytes memory){
        require(msg.sender==SERVICE && pendingHook!=0 && pendingHook==keccak256(input));
        delete pendingHook;
        return abi.encode(keccak256("circle-cctpx-execute-success"));
    }
    event Mint(bytes32 indexed id,bytes32 indexed nonce,bytes32 indexed messageHash);
    function _dependencies() private view returns(bytes32){
        return keccak256(abi.encode(TRANSMITTER.codehash,MESSENGER.codehash,USDC.codehash,SERVICE.codehash));
    }
    function receiveCctp(bytes32 id,bytes calldata m,bytes calldata attestation) external only(Role.Settlement) open(128) nonReentrant {
        require(_statusOf(id)>=State.Fulfilled && attestation.length>0);
        require(dependencies==_dependencies());
        address asset=_intent(id).asset;
        (uint256 n,bytes32 nonce,bytes32 hook)=evidence.verify(id,m);
        pendingHook=hook;
        uint256 held=_balance(asset,address(this));
        require(ITransmitter(TRANSMITTER).receiveMessage(m,attestation));
        require(ITransmitter(TRANSMITTER).usedNonces(nonce)==1);
        require(pendingHook==0 && dependencies==_dependencies() && _balance(asset,address(this))==held+n);
        _capital[asset]+=n;
        bytes32 proof=keccak256(m);
        _classify(id,asset,n,proof);
        emit Mint(id,nonce,proof);
    }`:''}
    function _classify(bytes32 id,address asset,uint256 n,bytes32 proof) private {
        if(_statusOf(id)==State.Failed){
            _active(256);
            require(!usedProof[proof] && n!=0);
            usedProof[proof]=true;
            _intent(id).proof=proof;
            escrowed[asset]+=n;
            _resolution(id).received+=n;
            refundable[id]+=n;
            emit UserEscrow(id,_intent(id).beneficiary,refundable[id]);
        }else _credit(id,proof,n);
    }
    mapping(bytes32=>uint256) public refundable;
    event UserEscrow(bytes32 indexed id,address indexed beneficiary,uint256 remaining);
    // Anyone may relay. The verified beneficiary is immutable and cannot be redirected.
    function claimCancelled(bytes32 id,uint256 n) external open(272) nonReentrant {
        Intent storage i=_intent(id);
        address a=i.asset;
        _withdrawal(a,n);
        refundable[id]-=n;
        escrowed[a]-=n;
        _push(a,i.beneficiary,n);
        emit UserEscrow(id,i.beneficiary,refundable[id]);
    }`;
}

return {settlement};
})();
const m62=(()=>{
// vault.js
const {controls}=m58;
const {fees}=m59;
const {evidence}=m60;
const {settlement}=m61;

function vault(c) {
  // Emit each distinct rate table once. Calls are constructor-only, so the
  // optimizer can omit all initialization helpers from deployed bytecode.
  const rates=new Map();
  const init=c.assets.map(a=>{
    const key=JSON.stringify(a.fees.map(([module])=>module));
    // The fee ceiling is 2000 bps. Each of at most 16 rates fits in 12 bits.
    const packed=a.fees.reduce((word,[,bps],i)=>word|(BigInt(bps)<<BigInt(i*12)),0n);
    if(!rates.has(key))rates.set(key,{index:rates.size,entries:a.fees});
    const limits=[5,6,7,10,11,12,8,8,9].map(i=>a.values[i]);
    if(c.unlimited)limits[7]=a.withdrawal;
    return `        _register(${a.token},"${a.symbol}",Policy(${a.values.slice(0,4).join(',')},${c.unlimited?'true':a.structural},[uint256(${a.values[4]}),${limits.join(',')}]));
        _fees${rates.get(key).index}(${a.token},${packed});`;
  });
  const native=c.assets.some(a=>a.native);
  const legacy=c.assets.filter(a=>['USDC','EURC','cirBTC'].includes(a.symbol)&&!a.native);
  const turbo=legacy.find(a=>a.symbol==='USDC')?.token||c.assets[0].token;
  return `
${evidence(c)}
interface IMetadata { function decimals() external view returns(uint8); }
interface IAuthority {function treasuryAuthority() external view returns(bytes32);}
interface ITransmitter { function usedNonces(bytes32 nonce) external view returns(uint256); function receiveMessage(bytes calldata message, bytes calldata attestation) external returns(bool); }

contract ${c.name} is ReentrancyGuard {
    using SafeERC20 for IERC20;
    struct Policy {
        uint8 decimals;
        bool deposit;
        bool withdraw;
        bool fulfill;
        ${c.unlimited?'bool enrolled;':'uint256 single;'}
        uint256[10] limits;
    }
    struct Book {
        uint256 deposits;
        uint256 withdrawn;
        uint256 locked;
        uint256 pending;
        uint256 retained;
        uint256 payments;
        uint256 reimbursed;
        uint256 earned;
        uint256 revenue;
    }
    struct Intent {
        address asset;
        address beneficiary;
        uint256 gross;
        uint256 fee;
        uint256 net;
        uint256 deadline;

        bytes32 proof;
        bool locked;
        address operator;
        uint256 epoch;
    }
    enum State { None, Created, Fulfilled, Settled, Failed }
    enum Role { Admin, Guardian, Depositor, Operator, Settlement, Rebalancer }
    address public owner;
    address public pendingOwner;
    bytes32 private successorHash;
    TreasuryEvidence public evidence;
    mapping(address=>uint256) private _capital;
    function accounted(address a) external view stable returns(uint256){return _capital[a];}
    mapping(address=>bytes32) private tokenHash;

    ${controls(c)}
    ${fees(native)}
    uint256 public constant MAX_FEE = ${c.absoluteFee};
    uint256 private constant MAX_LIFETIME = ${c.life};
    bytes32 public constant TURBO = keccak256("Turbo Bridge");
    address private constant PRIMARY = ${turbo};
${legacy.map(a=>'    address public constant '+a.symbol.toUpperCase()+' = '+a.token+';').join('\n')}
    mapping(Role=>mapping(address=>bool)) public roles;
    mapping(address=>uint8) private occupied;
    mapping(address=>bool) public destinations;
    mapping(address=>Policy) private policies;
    mapping(address=>Book) private _books;
    mapping(address=>mapping(uint256=>uint256)) public dailyOut;
    mapping(address=>mapping(uint256=>uint256)) public dailyPaid;
${c.unlimited?'    bool public constant UNLIMITED_STRUCTURAL_CAPACITY=true;\n':''}    bool public constant ROLLING=${c.rolling};
    // Both ledgers use the same immutable clock. A policy change never erases buckets.
    function _consume(mapping(uint256=>uint256) storage ledger,uint256 n,uint256 cap) private {
        ${c.rolling?`uint256 h=block.timestamp/1 hours;
        uint256 total=n;
        for(uint256 j=0;j<=24 && j<=h;++j)total+=ledger[h-j];
        require(total<=cap);
        ledger[h]+=n;`:`require((ledger[block.timestamp/1 days]+=n)<=cap);`}
    }
    mapping(bytes32=>Intent) private intents;
    mapping(bytes32=>State) private _state;

    mapping(bytes32=>bool) public usedProof;
    mapping(address=>mapping(bytes32=>uint256)) public feeBps;

    event Deposited(address indexed asset,address indexed from,uint256 amount);
    event Withdrawn(address indexed asset,address indexed to,uint256 amount);
    event LiquidityLocked(address indexed asset,uint256 amount,bytes32 indexed intentId);
    event LiquidityUnlocked(address indexed asset,uint256 amount,bytes32 indexed intentId);
    event IntentCreated(bytes32 indexed intentId,address indexed user,address asset,uint256 amount);
    event IntentFulfilled(bytes32 indexed intentId,address indexed recipient,address asset,uint256 amount);
    event IntentSettled(bytes32 indexed intentId);
    event IntentFailed(bytes32 indexed intentId,string reason);
    event FeesCollected(address indexed asset,uint256 amount);
    event TurboFeeCollected(bytes32 indexed intentId,address indexed asset,uint256 feeAmount);
    event OperatorAdded(address indexed operator);
    event OperatorRemoved(address indexed operator);
    event TurboFeeUpdated(uint256 oldBps,uint256 newBps);
    event Ownership(address indexed current,address indexed proposed);
    event Permission(Role indexed role,address indexed account,bool enabled);
    event Destination(address indexed account,bool enabled);
    event Halt(address indexed actor,bool paused);
    event Rebalanced(address indexed asset,address indexed destination,uint256 amount);
    event Reimbursed(bytes32 indexed id,address indexed asset,bytes32 indexed proof,uint256 amount);
    event FeeRate(address indexed asset,bytes32 indexed module,uint256 bps);
    event Revenue(address indexed asset,bytes32 indexed module,bytes32 indexed referenceId,uint256 fee);
    event RevenuePaid(address indexed asset,uint256 amount);
    event Asset(address indexed asset,string symbol,uint8 decimals);

    // Share typed lookups across entry points without changing the public mapping getters or slots.
    function _policy(address a) private view returns(Policy storage p){return policies[a];}
    function _book(address a) private view returns(Book storage b){return _books[a];}
    function _resolution(bytes32 id) private view returns(Reconciliation storage r){return _progress[id];}
    function _intent(bytes32 id) private view returns(Intent storage i){return intents[id];}
    function _hasRole(Role r,address a) private view returns(bool){return roles[r][a];}
    function _closed(address a) private view returns(bool){return closed[a];}
    function _statusOf(bytes32 id) private view returns(State){return _state[id];}
    function _onlyEvidence() private view {require(msg.sender==address(evidence));}
    function _checkOwner() private view {require(msg.sender==owner && !_reentrancyGuardEntered());}
    modifier governance(){ _checkOwner(); _; _receipt(); }
    function _checkRole(Role role) private view {require(_hasRole(role,msg.sender));}
    modifier only(Role role){ _checkRole(role); _; }
    // These fixed-size tuples have no dynamic offsets. Read only the documented
    // slots, writing the ABI result directly to fresh memory. No storage writes.
    function books(address a) external view stable returns(Book memory){
        Book storage b=_book(a);
        assembly ("memory-safe") {
            let out:=mload(0x40)
            for {let j:=0} lt(j,9) {j:=add(j,1)} {mstore(add(out,mul(j,32)),sload(add(b.slot,j)))}
            return(out,288)
        }
    }
    function intentState(bytes32 id) external view stable returns(State){return _statusOf(id);}
    constructor(${c.linked?"address initialGovernance":""}) {
        require(block.chainid==${c.chain});
        ${c.linked?'require(initialGovernance!=address(0));':''}
        evidence=new TreasuryEvidence(${c.cctp?c.owner:''});
        owner=${c.owner};
        ${c.linked||c.cctp||c.unlimited?'require(IAuthority(owner).treasuryAuthority()==keccak256("'+c.authority+'"));':''}
        require(!evidence.verifier(owner) && owner!=address(this) ${c.contractOwner?'&& owner.code.length>0':''});
        emit Ownership(owner,address(0));
${c.roles.map(([k,v])=>'        _role(Role.'+k+','+v+',true);').join('\n')}
${c.destinations.map(v=>'        _destination('+v+',true);').join('\n')}
${init.join('\n')}
${c.cctp?'        require(TRANSMITTER.code.length>0 && MESSENGER.code.length>0);dependencies=_dependencies();':''}
    }
${Array.from(rates.values(),({index,entries})=>`    function _fees${index}(address asset,uint256 table) private {
${entries.map(([k],i)=>'        _rate(asset,keccak256("'+k+'"),(table>>'+(12*i)+')&4095);').join('\n')}
    }`).join('\n')}
    function _register(address a,string memory symbol,Policy memory p) private {
        require(${c.unlimited?'!_policy(a).enrolled && p.enrolled':'_policy(a).single==0 && p.single>0'});
        if(a!=address(0)) {
            require(a.code.length>0 && IMetadata(a).decimals()==p.decimals);
            _rawBalance(a,address(this));
        }
        policies[a]=p;
        tokenHash[a]=a.codehash;

        emit Asset(a,symbol,p.decimals);
    }
    function policy(address a) external view stable returns(Policy memory){
        Policy storage p=_policy(a);
        assembly ("memory-safe") {
            let out:=mload(0x40)
            let flags:=sload(p.slot)
${c.unlimited?`            // Five packed bytes including enrollment, followed by ten full limit slots.
            for {let j:=0} lt(j,5) {j:=add(j,1)} {mstore(add(out,mul(j,32)),byte(sub(31,j),flags))}
            for {let j:=1} lt(j,11) {j:=add(j,1)} {mstore(add(out,mul(add(j,4),32)),sload(add(p.slot,j)))}
`:`            // decimals, deposit, withdraw and fulfill occupy one byte each.
            for {let j:=0} lt(j,4) {j:=add(j,1)} {mstore(add(out,mul(j,32)),byte(sub(31,j),flags))}
            // structural single and ten uint256 limits
            for {let j:=1} lt(j,12) {j:=add(j,1)} {mstore(add(out,mul(add(j,3),32)),sload(add(p.slot,j)))}
`}            return(out,480)
        }
    }
    function _verifier(address a) private view returns(bool){return evidence.verifier(a);}
    function _eligible(address a) private view {
        require(a!=address(0) && a!=address(this) && a!=owner && occupied[a]==0 && !_verifier(a));
    }
    ${c.cctp||c.linked||c.unlimited?'function _successor(address next,bool accept) private {evidence.checkSuccessor(next,accept);}':''}
    function transferOwnership(address next) external governance {
        _eligible(next);
        ${c.contractOwner?"require(next.code.length>0);":""}
        ${c.cctp||c.linked||c.unlimited?'_successor(next,false);':'if(next.code.length>0)require(IAuthority(next).treasuryAuthority()==keccak256("'+c.authority+'"));'}
        successorHash=next.codehash;
        pendingOwner=next;
        emit Ownership(owner,next);
    }
    function acceptOwnership() external stable {
        require(msg.sender==pendingOwner && msg.sender.codehash==successorHash && !_verifier(msg.sender));
        ${c.cctp||c.linked||c.unlimited?'_successor(msg.sender,true);':''}
        owner=msg.sender;
        ++permissionEpoch;++policyVersion;_receipt();
        _clearPending();
    }
    function _clearPending() private {
        pendingOwner=address(0);
        emit Ownership(owner,address(0));
    }
    function cancelOwnershipTransfer() external governance {
        ++permissionEpoch;
        _clearPending();
    }
    function _role(Role r,address a,bool yes) private {
        require(_hasRole(r,a)!=yes);
        if(yes){
            require(a!=pendingOwner);
            _eligible(a);
        }
        occupied[a]=yes?1:0;
        if(!yes && (r==Role.Admin || r==Role.Operator))++generation;
        roles[r][a]=yes;
        ++permissionEpoch;
        emit Permission(r,a,yes);
        if(r==Role.Operator){
            if(yes) emit OperatorAdded(a); else emit OperatorRemoved(a);
        }
    }
    function setRole(Role r,address a,bool yes) external governance { _role(r,a,yes); }
    function addOperator(address a) external governance { _role(Role.Operator,a,true); }
    function removeOperator(address a) external governance { _role(Role.Operator,a,false); }
    function operators(address a) external view returns(bool){return _hasRole(Role.Operator,a);}
    function isOperator(address a) external view returns(bool){return _hasRole(Role.Operator,a);}
    function addAuthorizedDepositor(address a) external governance { _role(Role.Depositor,a,true); }
    function removeAuthorizedDepositor(address a) external governance { _role(Role.Depositor,a,false); }
    function authorizedDepositors(address a) external view returns(bool){return _hasRole(Role.Depositor,a);}
    function _destination(address to,bool yes) private {
        require(to!=address(0) && to!=address(this));
        destinations[to]=yes;
        emit Destination(to,yes);
    }
    function setDestination(address to,bool yes) external governance {_destination(to,yes);}
    function _rate(address a,bytes32 module,uint256 bps) private {
        require(${c.unlimited?'_policy(a).enrolled':'_policy(a).single!=0'} && bps<=feeLimit && module!=0);
        if(a==PRIMARY && module==TURBO) emit TurboFeeUpdated(feeBps[a][module],bps);
        ++feeVersion;
        feeBps[a][module]=bps;
        emit FeeRate(a,module,bps);
    }
    function setFee(address a,bytes32 module,uint256 bps) external governance {_rate(a,module,bps);}
    function setTurboFeeBps(uint256 bps) external governance {_rate(PRIMARY,TURBO,bps);}
    function turboFeeBps() external view returns(uint256){return feeBps[PRIMARY][TURBO];}
    function _earn(address a,bytes32 module,bytes32 id,uint256 fee) private {
        if(fee==0) return;
        _book(a).earned+=fee;${c.unlimited?'\n        require(_book(a).retained<=type(uint256).max-_book(a).earned);':''}
        _book(a).revenue+=fee;

        emit Revenue(a,module,id,fee);
        emit FeesCollected(a,fee);
        if(module==TURBO) emit TurboFeeCollected(id,a,fee);
    }
    function _rawBalance(address a,address who) private view returns(uint256){
        return IERC20(a).balanceOf(who);
    }
    function _balance(address a,address who) private view returns(uint256) {
        if(a!=address(0))require(a.codehash==tokenHash[a]);
        return ${native?"a==address(0)?who.balance:":""}_rawBalance(a,who);
    }
    function getVaultBalance(address a) public view stable returns(uint256){
        require(${c.unlimited?'_policy(a).enrolled':'_policy(a).single>0'});
        return _balance(a,address(this));
    }
    function _coverage(address a,uint256 floor) private view returns(bool,uint256){
        Book storage b=_book(a);
        uint256 held=_capital[a];
${c.unlimited?`        uint256 committed=b.locked+b.retained+b.revenue+escrowed[a]+surplus[a];
        if(_balance(a,address(this))<held || held<committed || held-committed<floor)return(false,0);
        return(true,held-committed-floor);
`:`        uint256 committed=b.locked+b.retained+b.revenue+floor+escrowed[a]+surplus[a];
        if(_balance(a,address(this))<held || held<committed)return(false,0);
        return(true,held-committed);
`}    }
    function _free(address a,uint256 floor) private view returns(uint256 free){
        (,free)=_coverage(a,floor);
    }
    function getAvailableLiquidity(address a) public view stable returns(uint256){return _free(a,_policy(a).limits[0]);}
    function getAssetData(address a) external view returns(uint256 totalDeposited,uint256 available,uint256 locked,uint256 pendingSettlement,uint256 feesEarned){
        Book storage b=_book(a);
        return (b.deposits,getAvailableLiquidity(a),b.locked,b.pending,b.earned);
    }
    function emergency(address a) external view stable returns(bool){return _free(a,0)<=_policy(a).limits[2];}
    function _pull(address a,uint256 n) private {
        require(n!=0${c.unlimited?'':' && n<=_policy(a).single'});
        _capital[a]+=n;
        ${native?`if(a==address(0)){require(msg.value==n);return;}
        require(msg.value==0);`:''}
        uint256 beforeBalance=_balance(a,address(this));
        uint256 beforeUser=_balance(a,msg.sender);
        IERC20(a).safeTransferFrom(msg.sender,address(this),n);
        require(_balance(a,address(this))==beforeBalance+n && _balance(a,msg.sender)+n==beforeUser);
    }
    function _push(address a,address to,uint256 n) private {
        Policy storage p=_policy(a);
        require(to!=address(this) && to!=address(0) && n>0${c.unlimited?'':' && n<=p.single'});
        _consume(dailyOut[a],n,p.limits[9]);
        uint256 beforeBalance=_balance(a,address(this));
        require(beforeBalance>=_capital[a]);
        _capital[a]-=n;
        ${native?`if(a==address(0)){
            (bool ok,)=to.call{value:n}("");
            require(ok);
        }else`:''}{
            _tokenOut(a,to,n);
        }
        require(_balance(a,address(this))+n==beforeBalance);
    }
    function _tokenOut(address a,address to,uint256 n) private {
        IERC20 t=IERC20(a);
        uint256 beforeTo=_rawBalance(a,to);
        uint256 beforeFrom=_rawBalance(a,address(this));
        t.safeTransfer(to,n);
        require(_rawBalance(a,to)==beforeTo+n && _rawBalance(a,address(this))+n==beforeFrom);
    }
    function _deposit(address a,uint256 n) private open(8) nonReentrant {
        if(msg.sender!=owner)_checkRole(Role.Depositor);
        require(_policy(a).deposit && n<=_policy(a).limits[7]);
        ${c.arc?`if(msg.sender==owner && a==0x3600000000000000000000000000000000000000){
            require(n!=0 && msg.value==n*1e12);
            _capital[a]+=n;
        }else {require(msg.value==0);_pull(a,n);}`:native?'_pull(a,n);':'require(msg.value==0);_pull(a,n);'}
        _book(a).deposits+=n;
        emit Deposited(a,msg.sender,n);
    }
    function deposit(address a,uint256 n) external ${native?"payable ":""}{_deposit(a,n);}
    event Reconciled(address indexed asset,uint256 amount,bool fromSurplus);
    function reconcile(address a,uint256 n,bool excess) external governance open(264) {
        _delay();
        require((_policy(a).deposit || _closed(a)) && n>0 && n<=_policy(a).limits[7]);
        if(excess)surplus[a]-=n;else _capital[a]+=n;
        require(_balance(a,address(this))>=_capital[a]);
        emit Reconciled(a,n,excess);
    }
    function recoverToken(address a,uint256 n) external governance open(272) nonReentrant {
        _delay();
        require(a.code.length>0 && ${c.unlimited?'!_policy(a).enrolled':'_policy(a).single==0'} && n>0${c.arc?' && a!=0x3600000000000000000000000000000000000000':''});
        _tokenOut(a,owner,n);
        emit Withdrawn(a,owner,n);
    }
    function fundCapital(address a,uint256 n) external payable {require(msg.sender==owner);_deposit(a,n);}
    function _withdrawal(address a,uint256 n) private view {
        require(_policy(a).withdraw && n<=_policy(a).limits[8]);
    }
    function _withdraw(address a,uint256 n) private governance open(16) nonReentrant {
        _withdrawal(a,n);require(n<=_free(a,_policy(a).limits[0]));
        _returnCapital(a,owner,n);
        emit Withdrawn(a,owner,n);
    }
    function withdraw(address a,uint256 n) external {_withdraw(a,n);}
${legacy.map(a=>['deposit','withdraw'].map(k=>'    function '+k+(a.symbol==='cirBTC'?'CirBTC':a.symbol)+'(uint256 amount) external { _'+k+'('+a.symbol.toUpperCase()+',amount); }').join('\n')).join('\n')}
    function rebalance(address a,address to,uint256 n) external only(Role.Rebalancer) open(32) nonReentrant {
        _withdrawal(a,n);require(!_closed(a) && destinations[to] && n<=_free(a,_policy(a).limits[1]));
        _returnCapital(a,to,n);
        emit Rebalanced(a,to,n);
    }
    function _returnCapital(address a,address to,uint256 n) private {
        _book(a).withdrawn+=n;
        _push(a,to,n);
    }
    function intent(bytes32 id) external view stable returns(Intent memory){
        Intent storage i=_intent(id);
        assembly ("memory-safe") {
            let out:=mload(0x40)
            // Two full address slots, four uints, proof, packed locked/operator, epoch.
            for {let j:=0} lt(j,7) {j:=add(j,1)} {mstore(add(out,mul(j,32)),sload(add(i.slot,j)))}
            let pair:=sload(add(i.slot,7))
            mstore(add(out,224),and(pair,1))
            mstore(add(out,256),and(shr(8,pair),sub(shl(160,1),1)))
            mstore(add(out,288),sload(add(i.slot,8)))
            return(out,320)
        }
    }
    function register(bytes32 id,address asset,address to,address operator,uint256 gross,uint256 fee,uint256 deadline)
        external stable returns(uint256 cap,uint256 version){
        _onlyEvidence();require( _statusOf(id)==State.None);
        Policy storage p=_policy(asset);
        Intent storage i=_intent(id);
        i.asset=asset;i.beneficiary=to;i.gross=gross;i.fee=fee;
        i.net=gross-fee;i.deadline=deadline;i.operator=operator;i.epoch=generation;
        require(deadline<=block.timestamp+lifetime);
        if(operator==address(0)){
            _active(256);
            require(${c.unlimited?'p.enrolled':'p.single!=0'});
            _state[id]=State.Failed;
            emit IntentFailed(id,"recovery");
            return(0,0);
        }
        _active(1);
        require(p.fulfill && gross<=p.limits[5]);
        // Evidence validates exact application terms. Retain an independent upper bound here.
        require(fee<=${c.unlimited?'gross/10000*feeLimit+(gross%10000)*feeLimit/10000':'gross*feeLimit/10000'});
        outstanding[asset]++;
        _state[id]=State.Created;
        emit IntentCreated(id,to,asset,gross);
        return(p.limits[3],feeVersion);
    }
    function _release(bytes32 id,address a,bool paid) private {
        evidence.release(id,paid);
        outstanding[a]--;
    }
    function _created(bytes32 id,address asset,uint256 amount) private view returns(Intent storage i){
        i=_intent(id);
        require(_statusOf(id)==State.Created && i.asset==asset && i.gross==amount);
    }
    function _operator(Intent storage i) private view {
        require(i.operator==msg.sender && i.epoch==generation && block.timestamp<=i.deadline);
    }
    function lockLiquidity(address asset,uint256 amount,bytes32 intentId) external only(Role.Operator) open(2) nonReentrant {
        Intent storage i=_created(intentId,asset,amount);
        _operator(i);
        require(!i.locked && amount<=_free(asset,_policy(asset).limits[0]));
        Book storage b=_book(asset);
        require(b.locked+b.pending+amount<=_policy(asset).limits[3]);
        i.locked=true;
        b.locked+=amount;
        emit LiquidityLocked(asset,amount,intentId);
    }
    function unlockLiquidity(address asset,uint256 amount,bytes32 intentId) external open(256) nonReentrant {
        Intent storage i=_created(intentId,asset,amount);
        require(msg.sender==owner || _hasRole(Role.Admin,msg.sender) || block.timestamp>i.deadline || i.epoch!=generation);
        if(i.locked){
            _book(asset).locked-=amount;
            i.locked=false;
            emit LiquidityUnlocked(asset,amount,intentId);
        }
        if(msg.sender==owner)_receipt();
        _release(intentId,asset,false);
        _state[intentId]=State.Failed;
        emit IntentFailed(intentId,block.timestamp>i.deadline?"expired":"cancelled");
    }
    function fulfillAndPay(address asset,uint256 amount,bytes32 intentId,address recipient) external {
        _pay(asset,amount,0,intentId,recipient);
    }
    function fulfillAndPayWithFee(address asset,uint256 grossAmount,uint256 feeAmount,bytes32 intentId,address recipient) external {
        _pay(asset,grossAmount,feeAmount,intentId,recipient);
    }
    function _pay(address a,uint256 gross,uint256 fee,bytes32 id,address to) private only(Role.Operator) open(4) nonReentrant {
        Intent storage i=_created(id,a,gross);
        _operator(i);
        require(i.locked && i.fee==fee && i.beneficiary==to);
        Policy storage p=_policy(a);
        Book storage b=_book(a);
        (bool covered,)=_coverage(a,p.limits[0]);
        require(covered);
        _consume(dailyPaid[a],gross,p.limits[6]);
        require((b.pending+=gross)<=p.limits[4]);
        b.locked-=gross;
        b.payments+=i.net;
        b.retained+=fee;${c.unlimited?`
        // Reserve counter headroom for every pending reimbursement and fee.
        require(b.pending<=type(uint256).max-b.reimbursed && b.retained<=type(uint256).max-b.earned);`:''}
        _resolution(id).paidAt=block.timestamp;
        _resolution(id).status=Resolution.Due;
        evidence.charge(id);
        _state[id]=State.Fulfilled;
        i.locked=false;
        _push(a,to,i.net);
        emit IntentFulfilled(id,to,a,i.net);
    }
${settlement(c)}
}`;
}

return {vault};
})();
const m63=(()=>{
// generator.js
const {capsule}=m54;
const {allowed}=m55;
const {routes,destination,pairs}=m1;
const {governance}=m57;
const {vault}=m62;

// Arc contract directory. Addresses are chain-scoped, including testnet.
const arc={
  5042:['0xbEf5f6d51CB62b58e6A8f77868681825C6fe21c1','0x171A4217b86A807A64eB94757Db6849fb4bDbAA0',
    '0x81D40F21F12A8F0E3252Bccb954D722d4c464B64','0x28b5a0e9C621a5BadaA536219b3a228C8168cf5d','0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48'],
  5042002:['0x89B50855Aa3bE2F677cD6303Cec089B5F319D72a','0xf0C4a4CE82A5746AbAAd9425360Ab04fbBA432BF',
    '0xE737e5cEBEEBa77EFE34D4aa090756590b1CE275','0x8FE6B999Dc680CcFDD5Bf7EB0974218be2542DAA','0x1c7d4b196cb0c7b01d743fbc6116a902379c7238']
};
const usdc='0x3600000000000000000000000000000000000000';
const modules=['Turbo Bridge','Settlement','Payment Links','Invoices','Send Assets','MultiSend','Crosschain'];
const risk=['minimum','target','emergency','exposure','single','daily','maxPending','maxPayment','dailyPayments'];
const permissions=['Admin','Guardian','Depositor','Operator','Settlement','Rebalancer'];
function profile(chain){
  if(!arc[chain])return [];
  return [usdc,...arc[chain].slice(0,2)].map((token,i)=>({
    symbol:['USDC','EURC','cirBTC'][i],token,decimals:[6,6,8][i],deposit:true,withdraw:true,fulfill:i===0,
    fees:Object.fromEntries(modules.map((k,j)=>[k,[100,5,200,200,20,20,10][j]]))
  }));
}
function check(ok,message){if(!ok)throw Error(message);}
function number(n,label,max=2n**128n-1n,min=0){
  check(/^(0|[1-9][0-9]{0,77})$/.test(String(n)) && (!Number.isInteger(n)||Number.isSafeInteger(n)) &&
    BigInt(n)>=min && BigInt(n)<=max,label+' must be an integer between '+min+' and '+max);
  return BigInt(n);
}
const UINT256=(1n<<256n)-1n;
function units(value,decimals,wide=false){
  const [whole,frac='']=String(value).split('.');
  check(typeof value==='string' && /^(0|[1-9][0-9]*)(\.[0-9]+)?$/.test(value) && frac.length<=decimals,'Enter a positive decimal amount with at most '+decimals+' decimal places, or 0');
  return number(BigInt(whole+frac.padEnd(decimals,'0')),'Token amount',wide?UINT256:undefined);
}
function arcUnits(native){
  const wei=number(native,'Native units',2n**256n-1n);
  return {units:wei/1000000000000n,dust:wei%1000000000000n};
}
function address(x){
  const v=String(x||'').trim();
  check(/^0x[0-9a-fA-F]{40}$/.test(v) && BigInt(v)>65535n && !/^0x(.)\1{39}$/i.test(v),'Enter a nonzero public address, without placeholders: '+v);
  return ethers.utils.getAddress(v);
}
function unique(items,label){check(items.length===new Set(items).size,'Duplicate '+label);return items;}
function lines(input){return String(input||'').trim().split(/\n/).map(s=>s.trim()).filter(Boolean);}
function dependencies(oz){
  const paths=['token/ERC20/IERC20','utils/introspection/IERC165','interfaces/IERC1363','token/ERC20/utils/SafeERC20','utils/ReentrancyGuard','utils/cryptography/ECDSA'];
  return paths.map(p=>oz['@openzeppelin/contracts/'+p+'.sol'].replace(/^(\/\/ SPDX-License-Identifier:|pragma solidity |import ).*$/gm,'').trim()).join('\n\n');
}
function policy(a,c){
  const s=a.symbol;
  check(/^[A-Za-z][A-Za-z0-9_]{0,15}$/.test(s),'Invalid asset symbol');
  const native=a.native===true;
  check(!native||!c.arc,'Arc uses only ERC-20 USDC for vault accounting');
  const token=native?'address(0)':address(a.token);
  const decimals=Number(number(a.decimals,s+' decimals',36));
  check(!native||decimals===18,'Native assets use 18 decimals');
  const weth=destination(c.chain)?.extra.WETH;
  for(const t of profile(c.chain).concat(weth?[{...weth,symbol:"WETH"}]:[])){
    if(s.toLowerCase()===t.symbol.toLowerCase()||t.token.toLowerCase()===token.toLowerCase())
      check(s===t.symbol && token===t.token && decimals===t.decimals,'Use the verified '+t.symbol+' on this network');
  }
  const flags=[a.deposit,a.withdraw,a.fulfill];
  check(flags.every(v=>typeof v==='boolean') && (a.withdraw||a.fulfill),'Enable an exit for '+s);
  const limits=risk.map(k=>limitAmount(a[k],decimals,s+' '+k,c.unlimited));
  const withdrawal=c.unlimited?limitAmount(a.withdrawal||a.single,decimals,s+' withdrawal',true):limits[4];
  const structural=c.unlimited?undefined:limitAmount(a.structural||a.single,decimals,s+' structural transaction ceiling');
  check(c.unlimited||structural>=limits[4],s+': structural ceiling must cover the operating single limit');
  const [min,target,emergency,exposure,single,daily,pending,payment,cap]=limits;
  check(emergency<=min && min<=target && single>0n && withdrawal>0n && daily>=withdrawal && (!c.unlimited||daily>=payment) && pending<=exposure &&
    payment<=pending && (c.unlimited||payment<=single) && cap>=payment && (!a.fulfill||payment>0n),s+': check reserve order, exposure, per-operation and daily caps');
  const fees=Object.entries(a.fees).sort(([a],[b])=>a<b?-1:a>b?1:0).map(([k,v])=>{
    check(/^[A-Za-z][A-Za-z0-9 _-]{0,31}$/.test(k),'Invalid fee module');
    return [k,number(v,k,c.cap)];
  });
  check(fees.length<=16,'At most 16 fee modules per asset');
  return {symbol:s,token,native,withdrawal,structural,values:[decimals,...flags,...limits],fees};
}
function limitAmount(value,decimals,label,wide=false){
  try{return units(value,decimals,wide);}
  catch{throw Error(label+': enter a non-negative token amount with at most '+decimals+' decimal places. Do not enter scaled units.');}
}
function tokenRows(input){
  const known=profile(Number(input.chain)),wide=input.capacity==='unlimited';
  return lines(input.tokens).map((line,i)=>{
    const label='Accepted Tokens row '+(i+1);
    const [a,...cols]=line.split(/\s+/);
    let v;
    try{v=address(a);}catch{throw Error(label+': invalid token address');}
    const token=known.find(t=>t.token===v);
    check(!known.length||v!==usdc,label+': Arc USDC uses the native limits only');
    const legacy=cols.length===2;
    check(!wide||cols.length!==5,label+': remove both fixed ceilings in Unlimited mode');
    check(legacy||cols.length===3||cols.length===5,label+': use address decimals single daily [hardSingle hardDaily]');
    const dec=legacy?(token?.decimals??255):Number(number(cols.shift(),label+' decimals',36));
    check(!token||dec===token.decimals,label+': '+token?.symbol+' requires '+token?.decimals+' decimals');
    const [one,day,upper=one,total=day]=cols.map((x,j)=>legacy?number(x,label+' legacy base units',wide?UINT256:undefined):limitAmount(x,dec,label+' '+['transaction','daily','hard transaction','hard daily'][j],wide));
    check(one>0n&&day>=one&&upper>=one&&total>=day&&total>=upper,label+': check transaction, daily and safety ceilings');
    return [v,one,day,dec,upper,total];
  });
}
function generate(input,oz){
  check(input.capacity===undefined || ['fixed','unlimited'].includes(input.capacity),'Choose a valid financial capacity mode');
  const c={unlimited:input.capacity==='unlimited',name:input.name,chain:Number(number(input.chain,'Chain ID',Number.MAX_SAFE_INTEGER,1))};
  c.arc=!!arc[c.chain];
  c.authority='ContractForge Governance V4.5 '+(c.unlimited?'Unlimited':'Fixed');
  c.amountType=c.unlimited?'uint256':'uint128';
  check(input.confirmed===true,'Review and confirm all public addresses');
  check(/^[A-Z][A-Za-z0-9_]{0,62}$/.test(c.name)&&!['ICandidate','IGovernanceProfile','IVaultLink','IEvidenceLink','ICircleTokens','IRouteBook','IRouteAuthority','TreasuryRouteRegistry','ISignedOrigin','Brake','IReview','ITokenDecimals','IAuthority','ITreasuryTarget','Order','TreasuryEvidence','ECDSA','Receipt','Domain','Resolution','Reconciliation','IERC20','IERC165','IERC1363','SafeERC20','ReentrancyGuard','IMetadata','ITransmitter','Policy','Intent','Book','State','Role','Action','Proposal'].includes(c.name),'Use a unique Solidity name starting with a capital letter');
  let body;
  if(input.kind==='governance'){
    c.signers=unique(lines(input.signers).map(address),'signer');
    check(c.signers.length<=32,'At most 32 signers');
    c.threshold=number(input.threshold,'Threshold',c.signers.length,2);
    c.guardian=address(input.guardian);
    check(!c.signers.includes(c.guardian),'Use a separate guardian');
    c.delay=number(input.delay,'Timelock',2592000,60);
    c.ttl=number(input.ttl,'Lifetime',31536000,c.delay+1n);
    c.max=limitAmount(input.max,18,'Native transaction cap',c.unlimited);
    c.daily=limitAmount(input.daily,18,'Native daily cap',c.unlimited);
    if(!c.unlimited){
      c.hardMax=limitAmount(input.hardMax||input.max,18,'Native transaction ceiling');
      c.hardDaily=limitAmount(input.hardDaily||input.daily,18,'Native daily ceiling');
      c.newCap=number(input.newCap||'1000000','Future token daily ceiling in whole tokens',10n**30n,1);
    }
    c.rolling=input.rolling===true;
    check(c.max>0n && c.daily>=c.max,'Native daily cap must cover the positive transaction cap');
    check(c.unlimited||(c.hardMax>=c.max && c.hardDaily>=c.daily && c.hardDaily>=c.hardMax),'Native safety ceilings must cover both limits');
    c.tokens=tokenRows(input);
    unique(c.tokens.map(t=>t[0]),'token');
    c.routes=lines(input.routes).map(line=>{
      const [t,k,...extra]=line.split(/\s+/), v=address(t);
      check(!extra.length && /^0x[a-fA-F0-9]{8}$/.test(k) && allowed(k,c.unlimited) &&
        !c.tokens.some(([a])=>v===a) && !(c.arc&&v===usdc),'Invalid route or reserved selector');
      return [v,k.toLowerCase()];
    });
    unique(c.routes.map(t=>t.join()),'route');
    check(c.tokens.length<=16 && c.routes.length<=64,'Too many tokens or routes');
    body=governance(c);
  }else{
    check(input.kind==='vault','Unknown treasury mode');
    c.linked=input.linked===true;
    c.contractOwner=c.unlimited||c.linked||input.contractOwner===true;
    c.owner=c.linked?'initialGovernance':address(input.owner);
    c.roles=permissions.flatMap(k=>lines(input[k]).map(v=>[k,address(v)]));
    for(const key of permissions.slice(0,5))check(c.roles.some(([k])=>k===key),'Enter '+key+' address');
    unique(c.roles.map(t=>t[1]),'role address');
    check(!c.roles.some(t=>t[1]===c.owner),'Owner must be separate from operational roles');
    c.verifiers=unique(lines(input.verifiers).map(address),'verifier');
    check(c.verifiers.length>=2 && c.verifiers.length<=8 && c.verifiers.every(a=>a!==c.owner && !c.roles.some(t=>t[1]===a)),'Use 2–8 independent financial verifiers, separate from operational roles');
    c.quorum=number(input.quorum,'Verifier quorum',c.verifiers.length,2);
    c.emitters=lines(input.emitters).map(line=>{
      const [id,emitter,...extra]=line.split(/\s+/);
      check(!extra.length,'Use source chain and event emitter per line');
      return [number(id,'Origin chain',Number.MAX_SAFE_INTEGER,1),address(emitter)];
    });
    check(c.emitters.length<=16,'At most 16 source emitters');
    unique(c.emitters.map(t=>t[0]),'source chain');
    c.destinations=unique(lines(input.destinations).map(address),'destination');
    check(c.roles.length<=32 && c.destinations.length<=32 && (!!c.destinations.length===c.roles.some(([k])=>k==='Rebalancer')),'Pair rebalancers with approved destinations (up to 32 entries)');
    c.cap=number(input.cap,'Initial operational fee limit',2000);
    c.absoluteFee=number(input.absoluteFee===''||input.absoluteFee==null?input.cap:input.absoluteFee,'Absolute structural fee ceiling',2000,c.cap);
    c.rolling=input.rolling===true;
    c.life=number(input.life,'Intent lifetime',2592000,1);
    check(input.assets.length>0 && input.assets.length<=8,'Choose 1–8 assets');
    c.assets=input.assets.map(a=>policy(a,c));
    unique(c.assets.map(a=>a.token),'asset');
    unique(c.assets.map(a=>a.symbol.toUpperCase()),'symbol');
    c.policyDelay=number(input.policyDelay??86400,'Policy delay',2592000,3600);
    c.cctp=input.cctp===true;
    if(c.cctp){
      c.contractOwner=true;
      check(c.arc && c.assets.some(a=>a.token===usdc),'CCTP requires the Arc USDC asset');
      [c.transmitter,c.messenger]=arc[c.chain].slice(2,4).map(address);
      const selected=unique(input.domains??[0],'CCTP domain');
      c.sources=routes(c.chain).filter(r=>selected.includes(r.domain));
      c.fast=unique(input.fastDomains??[],'Fast domain');
      check(c.fast.every(d=>c.sources.some(r=>r.domain===d&&r.fast)),'Fast requires an eligible selected source');
      c.routeCap=limitAmount(input.routeCap||input.assets.find(a=>a.symbol==='USDC').exposure,6,'USDC route exposure',c.unlimited);
      check(c.routeCap>0n,'USDC route exposure must be positive');
      c.mask=c.sources.reduce((mask,r)=>mask|(1n<<BigInt(r.domain)),0n);
      c.fastMask=c.fast.reduce((mask,d)=>mask|(1n<<BigInt(d)),0n);
      check(c.sources.length>0 && c.sources.length===selected.length,'Choose at least one listed EVM origin');
    }
    // A blank list denies ingress until a scoped policy is approved.
    body=vault(c);
  }
  const code='// SPDX-License-Identifier: MIT\n// ContractForge '+'T4.5'+' | maturity: experimental | NOT AUDITED\npragma solidity ^0.8.24;\n\n// OpenZeppelin Contracts 5.4.0 (MIT)\n'+capsule(input)+'\n'+dependencies(oz)+'\n'+body+'\n';
  const labTokens=c.tokens?.map(([a,,,d])=>[a,d])||c.assets?.filter(a=>!a.native).map(a=>[a.token,a.values[0]])||[];
  const labEndpoints=c.cctp?[c.messenger,c.transmitter]:[];
  return {name:c.name,capacity:c.unlimited?'unlimited':'fixed',code,labTokens,labEndpoints,template:'treasury-'+input.kind,problems:[],chain:c.chain};
}

return {arc,modules,risk,permissions,profile,units,arcUnits,limitAmount,tokenRows,generate};
})();
const m64=(()=>{
// backup.js
// Only public constructor and policy fields belong in a portable Solidity file.
// Keep drafts, workspace state, live route responses and confirmations out.
function backup(input){
  const wide=input.capacity==='unlimited';
  const out={kind:input.kind,name:input.name,chain:Number(input.chain),
    capacity:wide?'unlimited':'fixed',rolling:!!input.rolling};
  const copy=(target,obj,keys)=>{
    for(const k of keys)target[k]=String(obj[k]??'');
  };
  if(input.kind==='governance'){
    copy(out,input,['threshold','delay','ttl','guardian','signers','tokens','routes','max','daily']);
    if(!wide)copy(out,input,['hardMax','hardDaily','newCap']);
  }else{
    copy(out,input,['life','cap','verifiers','quorum','emitters','destinations','Admin','Guardian','Depositor','Operator','Settlement','Rebalancer']);
    out.policyDelay=String(input.policyDelay??86400);
    out.absoluteFee=String(input.absoluteFee||input.cap);
    out.linked=input.linked===true;
    out.contractOwner=wide||input.contractOwner===true;
    if(!out.linked)out.owner=input.owner;
    out.cctp=input.cctp===true;
    if(out.cctp){
      out.domains=[...(input.domains??[0])].sort((a,b)=>a-b);
      out.fastDomains=[...(input.fastDomains??[])].sort((a,b)=>a-b);
      out.routeCap=String(input.routeCap||input.assets.find(a=>a.symbol==='USDC').exposure);
    }
    out.assets=input.assets.map(a=>{
      const b={symbol:a.symbol,token:a.native?'':a.token,native:a.native===true,
        deposit:a.deposit,withdraw:a.withdraw,fulfill:a.fulfill};
      copy(b,a,['decimals','minimum','target','emergency','exposure','single','daily','maxPending','maxPayment','dailyPayments']);
      if(wide)b.withdrawal=String(a.withdrawal||a.single);
      else b.structural=String(a.structural||a.single);
      b.fees=Object.fromEntries(Object.keys(a.fees).sort().map(k=>[k,String(a.fees[k])]));
      return b;
    });
  }
  return out;
}
function capsule(input){
  const text=JSON.stringify(backup(input));
  return '// CF-Treasury-4.6 '+ethers.utils.base64.encode(ethers.utils.toUtf8Bytes(text));
}

return {backup,capsule};
})();
const m65=(()=>{
// sources.js
// Only an independently signed Order can reserve a non-Circle source.
// Arc stores policy on the existing directory to avoid duplicating code in Vault initcode.
function sources(directory,arc){
 return `
    struct Source {
        address emitter;
        address token;
        bytes32 service;
        bytes32 review;
        uint256 cap;
        bytes32 commitment;
    }
    mapping(uint256=>bool) public scopedChain;
    mapping(bytes32=>uint32) public sourceVersion;
    mapping(bytes32=>mapping(uint32=>Source)) public sources;
    mapping(bytes32=>uint256) public sourceExposure;
    mapping(bytes32=>bool) public suspended;
    mapping(bytes32=>uint32) private revisionOf;
    event SourcePolicy(bytes32 indexed key,uint32 indexed version,uint256 chain,address asset,bytes32 application,bytes32 commitment);
    event SourceStopped(bytes32 indexed key,uint32 indexed version,bytes32 reason);

    function _key(uint256 chain,address asset,bytes32 app) private pure returns(bytes32){
        return keccak256(abi.encode(chain,asset,app));
    }
    // Zero cap closes ingress. Existing signed reservations keep the original commitment.
    function configureSource(uint256 chain,address asset,bytes32 app,bytes32 service,address remote,address token,
        uint256 cap,bytes32 review,uint32 previous) external ${directory?'':'policy'} {
        ${directory?`require(msg.sender==governor() && authorityVault!=address(0));
        controlReceipt=keccak256(abi.encode(controlReceipt,msg.sender,keccak256(msg.data)));`:
        'require(msg.sender.code.length!=0);'}
        require(chain!=0 && chain!=block.chainid && app!=0 && service!=0 && review!=0);
        require(remote!=address(0) && token!=address(0));
        ${arc?'require(asset!=0x3600000000000000000000000000000000000000);':''}
        bytes32 k=_key(chain,asset,app);
        require(previous==sourceVersion[k]);
        scopedChain[chain]=true;
        uint32 version=++sourceVersion[k];
        Source storage p=sources[k][version];
        p.emitter=remote;p.token=token;p.service=service;p.review=review;p.cap=cap;
        p.commitment=keccak256(abi.encode(block.chainid,address(this),k,version,keccak256(msg.data)));
        revisionOf[p.commitment]=version;
        suspended[k]=false;
        emit SourcePolicy(k,version,chain,asset,app,p.commitment);
    }
    function suspendSource(bytes32 k,bytes32 reason) external {
        ${directory?`require(authorityVault!=address(0) && IVaultLink(authorityVault).roles(1,msg.sender));`:
        'require(IReview(vault).roles(1,msg.sender));'}
        require(sourceVersion[k]!=0 && reason!=0 && !suspended[k]);
        suspended[k]=true;
        ++sourceVersion[k]; // invalidate any expansion proposed before the incident
        emit SourceStopped(k,sourceVersion[k],reason);
    }
    function _source(Order memory o,bool add) private returns(bool historical) {
        bytes32 k=_key(o.sourceChain,o.asset,o.application);
        if(!add){
            ${directory?'if(o.payloadHash!=0)require(IVaultLink(authorityVault).evidence()==msg.sender);':''}
            if(o.payloadHash!=0)sourceExposure[k]-=o.gross;
            return false;
        }
        uint32 version=sourceVersion[k];
        // Historical commitments can only open a reviewed escrow instruction.
        // They cannot grant a reservation, payment or active exposure.
        bool recovery=o.operator==address(0);
        if(recovery && o.payloadHash!=0){
            uint32 prior=revisionOf[o.payloadHash];
            require(prior!=0);
            historical=prior!=version || suspended[k];
            version=prior;
        }
        if(version==0 || (recovery && o.payloadHash==0)){
            require((recovery || !scopedChain[o.sourceChain]) && o.payloadHash==0 && o.emitter!=address(0) && o.emitter==${directory?'ISignedOrigin(msg.sender).emitter(o.sourceChain)':'emitter[o.sourceChain]'});
            return scopedChain[o.sourceChain];
        }
        ${directory?'require(IVaultLink(authorityVault).evidence()==msg.sender);':''}
        Source storage p=sources[k][version];
        require((historical || !suspended[k]) && p.cap!=0 && p.commitment==o.payloadHash && p.emitter==o.emitter && p.token==o.sourceToken);
        if(o.operator!=address(0))require((sourceExposure[k]+=o.gross)<=p.cap);
    }`;
}

return {sources};
})();
const m66=(()=>{
// registry.js
const {sources}=m65;
const {routes,service,pairs,destination}=m1;

const schema='Order(bytes32 id,uint256 sourceChain,uint32 source,address sourceToken,address sourceSender,bytes32 sourceTx,uint256 logIndex,address asset,address beneficiary,uint256 gross,uint256 fee,uint256 net,uint256 deadline,bytes32 nonce,bytes32 application,uint256 burnAmount,uint256 maxFee,uint256 epoch,address emitter,address operator,bytes32 circleNonce,uint32 routeVersion,uint32 finality,bytes32 payloadHash)';
const orderType='struct Order {\n    '+schema.slice(6,-1).split(',').join(';\n    ')+';\n}';
const registryInterface=c=>`
interface IRouteAuthority { function directory() external view returns(address); }
interface IRouteBook {
    function governor() external view returns(address);
    function checkSuccessor(address vault,address next,bool accept) external returns(bytes32 reviewed);
    function destinationChain() external view returns(uint256);
    function verifyQuorum(bytes32 d,bytes calldata sig) external view returns(address);
    function seed(uint256 selected,uint256 fast,uint256 cap) external;
    function change(uint32 d,address a,uint32 version,${c.amountType} cap,uint8 action,bool fast) external;
    function legacy(uint32 d) external view returns(uint256,address,address,bool);
    function status(uint32 d,address a) external view returns(uint32,uint8);
    function reserve(bytes32 id) external returns(bool historical);
    function release(bytes32 id) external;
    function validate(bytes32 id,bytes calldata m,address vault) external view returns(uint256,bytes32);
}`;

// Created by Governance on Arc. Each Evidence instance has a private namespace keyed by
// msg.sender. The directory has no call, approval, callback receiver or asset withdrawal API.
// Both directory and standalone profiles use this exact handover predicate.
function successor(directory){
 return `
    mapping(bytes32=>bool) private endorsed;
    event Endorsed(bytes32 indexed digest);
    function _subject(address next) private view returns(bytes32 key){
        address b=${directory?'authorityVault':'vault'};
        ${directory?'IVaultLink':'IReview'} v=${directory?'IVaultLink':'IReview'}(b);
        address old=v.owner();
        ${directory?'IGovernanceProfile':'ICandidate'} candidate=${directory?'IGovernanceProfile':'ICandidate'}(next);
        require(next.code.length>0 && v.stops()&63==63);
        require(candidate.DELAY()>=${directory?'IGovernanceProfile':'ICandidate'}(old).DELAY());
        require(candidate.treasuryAuthority()==${directory?'IGovernanceProfile':'ICandidate'}(old).treasuryAuthority());
        require(candidate.threshold()>=2 && candidate.threshold()<=candidate.count() && candidate.count()<=32 && !candidate.paused());
        return keccak256(abi.encode("handover",block.chainid,b,old,next,next.codehash,v.permissionEpoch(),candidate.governanceProfile()));
    }
    // The report is scheduled by the outgoing multisig. A separate financial
    // quorum and Admin attest its exact post-review digest before nomination.
    function endorsement(address next) public view returns(bytes32){
        bytes32 key=_subject(next);
        bytes32 report=${directory?'IEvidenceLink(IVaultLink(authorityVault).evidence()).reviews(key)':'reviews[key]'};
        require(report!=0);
        return keccak256(abi.encode("ContractForge handover 4.6",address(this),key,report));
    }
    function endorse(address next,bytes calldata signatures) external {
        bytes32 d=endorsement(next);
        ${directory?`IVaultLink v=IVaultLink(authorityVault);
        require(v.roles(0,_verify(v.evidence(),d,signatures)));`:'require(_role(0,_verifyQuorum(d,signatures)));'}
        endorsed[d]=true;
        emit Endorsed(d);
    }
    function _approved(address next,bool accept) private returns(bytes32) {
        bytes32 d=endorsement(next);
        require(endorsed[d]);
        if(accept)delete endorsed[d];
        return _subject(next);
    }`;
}
const candidateProfile=`
    function governanceProfile() external view returns(bytes32);
    function treasuryAuthority() external view returns(bytes32);
    function DELAY() external view returns(uint256);`;

function registry(c){
 const check=ethers.utils.getAddress;
 const usdc=destination(c.chain);
 return `
${orderType}
interface IGovernanceProfile {
    ${candidateProfile}
    function threshold() external view returns(uint256);
    function count() external view returns(uint256);
    function paused() external view returns(bool);
}
interface IVaultLink {
    function permissionEpoch() external view returns(uint256);
    function stops() external view returns(uint256);
    function roles(uint8,address) external view returns(bool);
    function owner() external view returns(address);
    function evidence() external view returns(address);
}
interface IEvidenceLink {
    function reviews(bytes32 key) external view returns(bytes32);
    function registry() external view returns(address);
    function vault() external view returns(address);
}
interface ICircleTokens {
    function resolveTokenAddress(bytes32 tokenId) external view returns(address);
    function resolveTokenManager(bytes32 tokenId) external view returns(address);
}
interface ISignedOrigin {function emitter(uint256 chain) external view returns(address);function threshold() external view returns(uint256);function verifier(address who) external view returns(bool);function order(bytes32 id) external view returns(Order memory);}
contract TreasuryRouteRegistry {
    ${sources(true,true)}
    uint256 public constant destinationChain=${c.chain};
    address private constant USD=0x3600000000000000000000000000000000000000;
    address private constant TM=${check(usdc.messenger)};
    address private constant SERVICE=${check(service(c.chain))};
    struct Network {uint256 chain;address token;address messenger;address transmitter;bool fast;}
    struct Pair {address token;bytes32 tokenId;uint8 decimals;}
    struct Revision {${c.amountType} cap;uint64 activated;bool fast;bytes32 identity;}
    struct Lane {uint32 version;uint8 state;bool isolated;uint256 gross;mapping(uint32=>Revision) revisions;}
    mapping(uint32=>Network) public networks;
    mapping(uint256=>bool) private chainUsed;
    mapping(uint256=>uint32) private domainOf;
    address private founder;
    address public authorityVault;
    bytes32 private authorityCode;
    bytes32 private vaultCode;
    event AuthorityBound(address indexed vault, address indexed governance, bytes32 fingerprint);
    // Only a governed, one-time opt-in can anchor registry admission to a Vault.
    // Resolve the current owner on every admission, including after migration.
    ${successor(true)}
    function governor() public view returns(address current){
        if(authorityVault==address(0))return founder;
        require(authorityVault.codehash==vaultCode);
        current=IVaultLink(authorityVault).owner();
        require(current.codehash==authorityCode);
    }
    function bindVault(address vault) external {
        require(authorityVault==address(0) && msg.sender==founder && IVaultLink(vault).owner()==founder);
        address e=IVaultLink(vault).evidence();
        require(seeded[e] && IEvidenceLink(e).vault()==vault && IEvidenceLink(e).registry()==address(this));
        authorityVault=vault;
        vaultCode=vault.codehash;
        authorityCode=msg.sender.codehash;
        controlReceipt=keccak256(abi.encode(controlReceipt,msg.sender,keccak256(msg.data)));
        emit AuthorityBound(vault,msg.sender,authorityCode);
        delete founder;
    }
    function checkSuccessor(address vault,address next,bool accept) external returns(bytes32 reviewed) {
        require(vault==authorityVault && vault!=address(0) && next.code.length!=0);
        require(next!=governor() && IVaultLink(vault).evidence()==msg.sender);
        require(IGovernanceProfile(next).threshold()>=2 && IGovernanceProfile(next).count()>=IGovernanceProfile(next).threshold());
        require(!IGovernanceProfile(next).paused());
        if(next.codehash!=authorityCode)reviewed=_approved(next,accept);
        // Only this Vault's original Evidence can advance the pin during atomic acceptance.
        if(accept){
            authorityCode=next.codehash;
            emit AuthorityBound(vault,next,authorityCode);
        }
    }
    bytes32 public controlReceipt;
    event NetworkAdded(uint32 indexed domain,uint256 indexed chain,bytes32 indexed review,address token,address messenger,address transmitter);
    // The remote deployments cannot be introspected from Arc. Require an explicit
    // review record, a separate Lane approval, and quorum on every signed order.
    function admitDomain(uint32 domain,uint256 chain,address token,address messenger,address transmitter,bytes32 review) external {
        require(msg.sender==governor() && block.chainid==destinationChain && review!=0);
        // Explicit unsupported families, USYC-only BNB, Arc destination and CCTP broadcast domain.
        require(domain!=4 && domain!=5 && domain!=8 && domain!=9 && domain!=17 && domain!=25 && domain!=26 && domain!=27 && domain!=type(uint32).max);
        require(networks[domain].chain==0 && !chainUsed[chain] && chain!=0 && chain!=56 && chain!=97);
        require(messenger==TM && transmitter==${check(usdc.transmitter)});
        require(uint160(token)>65535 && uint160(messenger)>65535 && uint160(transmitter)>65535);
        require(token!=messenger && messenger!=transmitter && transmitter!=token);
        networks[domain]=Network(chain,token,messenger,transmitter,false);
        chainUsed[chain]=true;domainOf[chain]=domain;
        controlReceipt=keccak256(abi.encode(controlReceipt,msg.sender,keccak256(msg.data)));
        emit NetworkAdded(domain,chain,review,token,messenger,transmitter);
    }
    mapping(uint32=>mapping(address=>Pair)) public assets;
    event PairAdded(uint32 indexed domain,address indexed asset,bytes32 indexed tokenId,address source,bytes32 review);
    // Token IDs are permissionless. Governance must independently establish issuer,
    // remote token, manager policy, precision, liquidity and service availability.
    function admitPair(uint32 d,address asset,address source,bytes32 tokenId,uint8 decimals,bytes32 review) external {
        require(msg.sender==governor() && block.chainid==destinationChain && review!=0);
        require(networks[d].chain!=0 && assets[d][asset].token==address(0));
        require(asset!=USD && source!=networks[d].token && uint160(source)>65535 && tokenId!=0 && decimals<=36);
        Pair memory p=Pair(source,tokenId,decimals);
        _resolve(asset,p);
        assets[d][asset]=p;
        controlReceipt=keccak256(abi.encode(controlReceipt,msg.sender,keccak256(msg.data)));
        emit PairAdded(d,asset,tokenId,source,review);
    }
    function _resolve(address asset,Pair memory p) private view {
        require(ICircleTokens(SERVICE).resolveTokenAddress(p.tokenId)==asset);
        require(ICircleTokens(SERVICE).resolveTokenManager(p.tokenId).code.length>0);
        require(ITokenDecimals(asset).decimals()==p.decimals);
    }
    mapping(address=>mapping(uint32=>mapping(address=>Lane))) private lanes;
    mapping(address=>bool) private seeded;
    event LateReceiptPolicy(address indexed evidence,uint32 indexed domain,address indexed asset,bool isolated);
    event RouteChange(address indexed evidence,uint32 indexed domain,address indexed asset,uint32 version,uint8 state,uint256 cap,bool fast,bytes32 identity);
    function _standard(uint32 d,uint256 chain,address token,bool fast) private {
        _network(d,chain,token,TM,${check(usdc.transmitter)},fast);
    }
    function _network(uint32 d,uint256 chain,address token,address messenger,address transmitter,bool fast) private {
        domainOf[chain]=d;
        networks[d]=Network(chain,token,messenger,transmitter,fast);
    }
    function _pair(uint32 d,address a,address source,bytes32 id,uint8 precision) private {
        assets[d][a]=Pair(source,id,precision);
    }
    constructor(){
        require(block.chainid==destinationChain);
        founder=msg.sender;
        uint256[50] memory known=[uint256(5042),5042002,${[...routes(5042),...routes(5042002)].map(x=>x.chain).join(',')}];
        for(uint256 i=0;i<known.length;++i)chainUsed[known[i]]=true;
${routes(c.chain).map(r=>check(r.messenger)===check(usdc.messenger)&&check(r.transmitter)===check(usdc.transmitter)?'        _standard('+[r.domain,r.chain,check(r.token),r.fast].join(',')+');':'        _network('+[r.domain,r.chain,check(r.token),check(r.messenger),check(r.transmitter),r.fast].join(',')+');').join('\n')}
${pairs(c.chain).map(p=>'        _pair('+[p.domain,check(p.token),check(p.source),p.tokenId,p.decimals].join(',')+');').join('\n')}
    }
    function isolated(address evidence,uint32 d,address asset) external view returns(bool){return lanes[evidence][d][asset].isolated;}
    function route(address evidence,uint32 domain,address asset,uint32 version) external view returns(Revision memory,uint32,uint8,uint256){
        Lane storage l=lanes[evidence][domain][asset];
        return(l.revisions[version],l.version,l.state,l.gross);
    }
    function status(uint32 d,address a) external view returns(uint32,uint8){
        Lane storage l=lanes[msg.sender][d][a];return(l.version,l.state);
    }
    function legacy(uint32 d) external view returns(uint256,address,address,bool){
        Network storage r=networks[d];
        return(r.chain,r.token,r.messenger,lanes[msg.sender][d][USD].state==1);
    }
    function seed(uint256 selected,uint256 fast,uint256 cap) external {
        require(!seeded[msg.sender]${c.unlimited?'':' && cap<=type(uint128).max'} && (fast & ~selected)==0);
        seeded[msg.sender]=true;
        for(uint32 d=0;selected!=0;++d){
            if((selected&1)!=0){
                _change(d,USD,0,${c.unlimited?'cap':'uint128(cap)'},0,(fast&1)!=0);
                _change(d,USD,1,0,1,false);
            }
            selected>>=1; fast>>=1;
        }
    }
    // 0 stage new revision, 1 activate, 2 suspend starts, 3 isolate mints, 4 retire.
    function change(uint32 d,address a,uint32 version,${c.amountType} cap,uint8 action,bool fast) external {
        require(seeded[msg.sender]);
        _change(d,a,version,cap,action,fast);
    }
    function _change(uint32 d,address a,uint32 version,${c.amountType} cap,uint8 action,bool fast) private {
        Network storage n=networks[d];
        Lane storage l=lanes[msg.sender][d][a];
        require(n.chain!=0 && version==l.version && action<=5);
        // Retirement is terminal for starts. A separate delayed vote can restore
        // late receipt handling without ever reopening authorizations.
        if(l.state==4){
            require(cap==0 && !fast && (action==3 || (action==5 && l.isolated)));
            l.isolated=action==3;
            emit LateReceiptPolicy(msg.sender,d,a,l.isolated);
            return;
        }
        require(action!=5);
        if(action==0){
            require(cap>0 && (!fast || (a==USD && n.fast)));
            Pair storage p=assets[d][a];
            if(a!=USD){require(p.token!=address(0));_resolve(a,p);}
            bytes32 lane=keccak256(abi.encode(block.chainid,address(this),msg.sender,d,a));
            bytes32 identity=keccak256(abi.encode(lane,n,p,cap,fast,version+1));
            l.revisions[++l.version]=Revision(cap,0,fast,identity);
            if(l.state!=3)l.state=2;
        }else{
            require(version!=0 && cap==0 && !fast);
            if(action==1){
                if(l.revisions[version].activated==0)l.revisions[version].activated=uint64(block.timestamp);
            }else if(action==4)require(l.gross==0);
            else require(l.state!=3 || action==3);
            if(action==3 || action==1)l.isolated=action==3;
            l.state=action;
        }
        Revision storage v=l.revisions[l.version];
        emit RouteChange(msg.sender,d,a,l.version,l.state,v.cap,v.fast,v.identity);
    }
    function reserve(bytes32 id) external returns(bool historical) {
        Order memory o=ISignedOrigin(msg.sender).order(id);
        Lane storage l=lanes[msg.sender][o.source][o.asset];
        Network storage n=networks[o.source];
        require(o.sourceChain!=destinationChain && o.sourceChain!=0 && o.sourceTx!=0);
        require(o.application!=0 && o.emitter!=address(0) && o.nonce!=0);
        require(o.sourceToken!=address(0) && o.sourceSender!=address(0));
        if(o.routeVersion==0){
            // Independent funded settlement is never an alternative ingress to a Circle lane.
            require(o.asset!=USD && o.finality==0 && o.circleNonce==0 && o.maxFee==0 && o.burnAmount==0);
            historical=_source(o,true);
            uint32 known=domainOf[o.sourceChain];
            require(networks[known].chain!=o.sourceChain || (o.source==known && lanes[msg.sender][known][o.asset].version==0));
            return historical;
        }
        Revision storage v=l.revisions[o.routeVersion];
        require(o.sourceChain==n.chain && !l.isolated);
        if(o.operator==address(0))require(v.activated!=0);
        else {
            require(l.state==1 && l.version==o.routeVersion);
            require((l.gross+=o.gross)<=v.cap);
        }
        require(o.finality==2000 || (o.finality==1000 && v.fast));
        if(o.asset==USD){
            require(o.emitter==n.messenger && o.sourceToken==n.token && o.payloadHash==0);
            require(o.burnAmount>=o.gross && o.maxFee<o.burnAmount && o.maxFee<=o.gross/10 && o.burnAmount-o.gross<=o.maxFee);
        }else{
            Pair storage p=assets[o.source][o.asset];
            _resolve(o.asset,p);
            require(o.emitter==SERVICE && o.sourceToken==p.token && o.payloadHash!=0);
            require(o.burnAmount==o.gross && o.maxFee==0);
        }
    }
    function release(bytes32 id) external {
        Order memory o=ISignedOrigin(msg.sender).order(id);
        if(o.routeVersion==0)_source(o,false);
        else lanes[msg.sender][o.source][o.asset].gross-=o.gross;
    }
    function _word(address a) private pure returns(bytes32){return bytes32(uint256(uint160(a)));}
    function validate(bytes32 id,bytes calldata m,address vault) external view returns(uint256,bytes32){
        Order memory o=ISignedOrigin(msg.sender).order(id);
        Lane storage l=lanes[msg.sender][o.source][o.asset];
        require(block.chainid==destinationChain && !l.isolated && l.revisions[o.routeVersion].identity!=0);
        require(uint32(bytes4(m[:4]))==1 && uint32(bytes4(m[4:8]))==o.source && uint32(bytes4(m[8:12]))==26);
        require(bytes32(m[44:76])==_word(o.emitter) && uint32(bytes4(m[140:144]))==o.finality);
        uint32 executed=uint32(bytes4(m[144:148]));
        require(executed==2000 || (o.finality==1000 && executed==1000));
        bytes32 caller=bytes32(m[108:140]);
        if(o.asset!=USD){
            _resolve(o.asset,assets[o.source][o.asset]);
            require(bytes32(m[76:108])==_word(SERVICE) && (caller==0 || caller==_word(vault)));
            require(m.length>148 && keccak256(m[148:])==o.payloadHash);
            return (o.gross,_callback(o));
        }
        require(m.length==408 && bytes32(m[76:108])==_word(TM) && caller==_word(vault));
        require(uint32(bytes4(m[148:152]))==1 && bytes32(m[152:184])==_word(o.sourceToken));
        require(bytes32(m[184:216])==_word(vault) && bytes32(m[376:408])==id);
        require(bytes32(m[248:280])==_word(o.sourceSender));
        uint256 charged=uint256(bytes32(m[312:344]));
        require(charged<=o.maxFee && uint256(bytes32(m[280:312]))==o.maxFee && uint256(bytes32(m[216:248]))==o.burnAmount);
        uint256 expiry=uint256(bytes32(m[344:376]));
        require(expiry==0 || expiry>block.number);
        return (o.burnAmount-charged,0);
    }
    function verifyQuorum(bytes32 d,bytes calldata sig) external view returns(address admin){
        return _verify(msg.sender,d,sig);
    }
    function _verify(address origin,bytes32 d,bytes calldata sig) private view returns(address admin){
        require(sig.length==65*(ISignedOrigin(origin).threshold()+1));
        admin=ECDSA.recover(d,sig[:65]);
        address previous=address(0);
        for(uint256 j=65;j<sig.length;j+=65){
            address current=ECDSA.recover(d,sig[j:j+65]);
            require(current>previous && current!=admin && ISignedOrigin(origin).verifier(current));
            previous=current;
        }
    }
    function _callback(Order memory o) private view returns(bytes32){
        return keccak256(abi.encodeWithSignature("executeWithCrossChainToken(uint32,bytes,bytes32,address,uint256,uint32,bytes)",
            o.source,abi.encodePacked(o.sourceSender),assets[o.source][o.asset].tokenId,o.asset,o.gross,uint32(2000),abi.encode(o.id)));
    }
}`;
}

return {schema,orderType,registryInterface,successor,candidateProfile,registry};
})();
const m67=(()=>{
// governance.js
const {registry}=m66;
const {governanceLimits}=m46;
const {controlMethods}=m55;
// No arbitrary self-execution. Only named governance actions can mutate the policy.
function governance(c) {
  return `
${c.arc?registry(c):''}
interface ITokenDecimals {function decimals() external view returns(uint8);}
interface ITreasuryTarget {
    function evidence() external view returns(address);
    function independent(address account) external view returns(bool);
    function verifier(address account) external view returns(bool);
    function getVaultBalance(address a) external view returns(uint256);
    function accounted(address a) external view returns(uint256);
    function fundCapital(address a,uint256 n) external payable;
    function controlReceipt() external view returns(bytes32);
    function owner() external view returns(address);
    function pendingOwner() external view returns(address);
    function isOperator(address) external view returns(bool);
    function authorizedDepositors(address) external view returns(bool);
    function turboFeeBps() external view returns(uint256);
    function broadPause() external view returns(bool);
    function stops() external view returns(uint256);
}
contract ${c.name} is ReentrancyGuard {
    using SafeERC20 for IERC20;
    enum Action { Transfer, Call, AddSigner, RemoveSigner, ReplaceSigner, Threshold, Route, Guardian, Resume, Register, Configure, Activate, Recognize, Recover, FundingRoute, Fund, Ceilings, DepositSource${c.arc?'':', PairVault'} }
    struct Proposal {
        Action action;
        address target;
        address replacement;
        uint256 value;
        bytes data;
        uint256 epoch;
        uint256 votes;
        uint256 ready;
        uint256 expires;
        address proposer;
        bool closed;
    }
    mapping(uint256 => Proposal) private proposals;
    mapping(uint256 => mapping(address => bool)) public approved;
    mapping(address => bool) public signer;
    mapping(address => mapping(bytes4 => bool)) public route;
    mapping(address=>mapping(bytes4=>bytes32)) public pinned;
    mapping(uint256=>bytes32) public proposedCode;
    mapping(uint256=>bytes32) public proposedReceipt;
    mapping(address=>bytes32) private scanned;
    mapping(address=>bytes32) public tokenCode;
    function treasuryAuthority() external pure returns(bytes32){return keccak256("${c.authority}");}
    mapping(address => bool) public accepted;
    mapping(address => mapping(uint256 => uint256)) public spent;
    mapping(address => uint256) public maximum;
    mapping(address => uint256) public daily;
    uint256 public epoch = 1;
    uint256 public threshold = ${c.threshold};
    uint256 public count;
    uint256 public sequence;
    address public guardian = ${c.guardian};
    bool public paused;
${c.unlimited?'    bool public constant UNLIMITED_STRUCTURAL_CAPACITY=true;\n':''}    bool public constant ROLLING=${c.rolling};
    uint256 public constant DELAY = ${c.delay};
    uint256 public constant TTL = ${c.ttl};
    event Proposed(uint256 indexed id, address indexed proposer, Action action, address target, address replacement, uint256 value, bytes data, uint256 epoch, uint256 expires);
    event Vote(uint256 indexed id, address indexed signer, bool approved, uint256 ready);
    event Cancelled(uint256 indexed id, address indexed by);
    event Executed(uint256 indexed id, address indexed by);
    event Policy(uint256 indexed epoch, uint256 threshold, uint256 count);
    event Membership(address indexed account, bool active);
    event Route(address indexed target, bytes4 selector, bool enabled);
    event Emergency(address indexed guardian, bool paused);
    event Payment(address indexed token, address indexed recipient, uint256 amount);
    event Received(address indexed from, uint256 amount);

    ${c.arc?'address constant ARC_USDC=0x3600000000000000000000000000000000000000;':''}
    ${c.arc?'TreasuryRouteRegistry public directory;':''}
    constructor() {
        ${c.arc?'directory=new TreasuryRouteRegistry();':''}
        require(block.chainid == ${c.chain});
${c.signers.map(a=>'        _member('+a+', true);').join('\n')}
        require(threshold >= 2 && threshold <= count);
        _asset(address(0), ${c.max}, ${c.daily},18${c.unlimited?'':','+c.hardMax+','+c.hardDaily});
${c.tokens.map(t=>'        _asset('+(c.unlimited?t.slice(0,4):t).join(', ')+');').join('\n')}
${c.routes.map(t=>'        _route('+(c.unlimited?t.slice(0,4):t).join(', ')+', true);').join('\n')}
        emit Policy(epoch, threshold, count);
    }
    receive() external payable { emit Received(msg.sender, msg.value); }
    modifier member() { require(signer[msg.sender]); _; }
    // Bounded by the 32 signer limit. Check both directions at binding,
    // migration, and every privileged change to either roster.
    address[] private members;
    address public pairedVault;
    // The roster commitment remains stable during a selector approval.
    function governanceProfile() external view returns(bytes32) {
        return keccak256(abi.encode(block.chainid,members,guardian,threshold,DELAY,TTL));
    }
    ${c.arc?'':'event Paired(address indexed vault);'}
    function _separate(address who) private view {
        address b=pairedVault;
        if(b==address(0) || ITreasuryTarget(b).owner()!=address(this))return;
        require(ITreasuryTarget(b).independent(who));
        require(!ITreasuryTarget(ITreasuryTarget(b).evidence()).verifier(who));
    }
    function _checkRoster() private view {
        _separate(guardian);
        for(uint256 j=0;j<members.length;++j)_separate(members[j]);
    }
    function _track(address a,bool yes) private {
        if(yes){
            _separate(a);
            members.push(a);
        }else{
            for(uint256 i=0;i<members.length;++i)if(members[i]==a){
                members[i]=members[members.length-1];members.pop();return;
            }
            revert();
        }
    }
    function _member(address a,bool yes) private {
        require(a != address(0) && a != address(this) && signer[a] != yes && (!yes || a!=guardian));
        _track(a,yes);
        signer[a] = yes;
        if (yes) count++; else count--;
        emit Membership(a,yes);
    }
    ${governanceLimits(c)}
    // Reject delegation opcodes on enrollment. PUSH operands are data, not instructions.
    // solc can place a referenced constant between INVALID and the IPFS
    // trailer. Never interpret the digest bytes as executable instructions.
    function _trailer(bytes memory code,uint256 start) private pure returns(bool){
        uint256 tail=code.length-start;
        if(tail!=53 && tail!=85)return false;
        bytes32 first;
        assembly ("memory-safe") { first := mload(add(add(code,32),start)) }
        if(tail==85){
            if(first!=keccak256("Turbo Bridge"))return false;
            start+=32;
        }
        bytes10 prefix;
        bytes7 suffix;
        assembly ("memory-safe") {
            prefix := mload(add(add(code,32),start))
            suffix := mload(add(add(code,74),start))
        }
        return prefix==hex"a2646970667358221220" && suffix==hex"64736f6c634300"
            && code[start+51]==0 && code[start+52]==0x33;
    }
    function _direct(address a) private view {
        bytes memory code=a.code;
        for(uint256 j=0;j<code.length;++j){
            uint8 op=uint8(code[j]);
            if(op==0xfe && _trailer(code,j+1))break;
            require(op!=0xf4 && op!=0xf2);
            if(op>=0x60 && op<=0x7f)j+=op-0x5f;
        }
    }
    function _length(bytes4 k) private pure returns(uint256) {
        // Packed selector / argument count records. No caller-provided table or arbitrary selector.
        bytes memory table=hex"${Object.entries(controlMethods(c.unlimited)).map(([sig,n])=>ethers.utils.id(sig).slice(2,10)+n.toString(16).padStart(2,'0')).join('')}";
        for(uint256 i=0;i<table.length;i+=5){
            bytes4 key;
            assembly ("memory-safe") { key:=shl(224,mload(add(add(table,4),i))) }
            if(k==key)return 4+32*uint256(uint8(table[i+4]));
        }
        return 0;
    }
    function _route(address a,bytes4 selector,bool yes) private {
        require(a != address(this) && !accepted[a] && selector != bytes4(0));
        ${c.arc?'require(a != 0x3600000000000000000000000000000000000000);':''}
        if(yes){
            require(a.code.length>0 && _length(selector)!=0);
            if(scanned[a]!=a.codehash){_direct(a);scanned[a]=a.codehash;}
            ITreasuryTarget(a).controlReceipt();
            pinned[a][selector]=a.codehash;
        } else delete pinned[a][selector];
        require(selector != IERC20.transfer.selector && selector != IERC20.approve.selector && selector != IERC20.transferFrom.selector);
        route[a][selector]=yes;
        emit Route(a,selector,yes);
    }
    function proposal(uint256 id) external view returns(Proposal memory) { return proposals[id]; }
    function pending(uint256 id) public view returns(bool) {
        Proposal storage p=proposals[id];
        return !p.closed && p.epoch==epoch && block.timestamp < p.expires;
    }
    function propose(Action action,address target,address replacement,uint256 value,bytes calldata data) external member nonReentrant returns(uint256 id) {
        if(action==Action.Call){
            require(value==0 && replacement==address(0) && data.length>=4);
            bytes4 k=bytes4(data[:4]);
            require(route[target][k] && pinned[target][k]==target.codehash && data.length==_length(k));
        }
        if(action==Action.Route)require(data.length==4 && value<=1 && (value==0 || target.code.length>0));
        id=++sequence;
        if(action==Action.Call)proposedReceipt[id]=ITreasuryTarget(target).controlReceipt();
        if(action==Action.Fund)proposedCode[id]=replacement.codehash;
        if(${c.arc?'':'action==Action.PairVault || '}action==Action.Route || action==Action.Call || action==Action.Register || action==Action.FundingRoute || action==Action.Recover)proposedCode[id]=target.codehash;
        uint256 expiry=block.timestamp+TTL;
        proposals[id]=Proposal(action,target,replacement,value,data,epoch,0,0,expiry,msg.sender,false);
        emit Proposed(id,msg.sender,action,target,replacement,value,data,epoch,expiry);
    }
    function approve(uint256 id) external member nonReentrant {
        require(pending(id) && !approved[id][msg.sender]);
        Proposal storage p=proposals[id];
        approved[id][msg.sender]=true;
        if (++p.votes == threshold) p.ready=block.timestamp+DELAY;
        emit Vote(id,msg.sender,true,p.ready);
    }
    function revoke(uint256 id) external member nonReentrant {
        require(pending(id) && approved[id][msg.sender]);
        Proposal storage p=proposals[id];
        approved[id][msg.sender]=false;
        if (--p.votes < threshold) p.ready=0;
        emit Vote(id,msg.sender,false,p.ready);
    }
    function cancel(uint256 id) external nonReentrant {
        require(pending(id) && ((msg.sender==guardian && proposals[id].action==Action.Transfer) || msg.sender==proposals[id].proposer));
        proposals[id].closed=true;
        emit Cancelled(id,msg.sender);
    }
    function pause() external nonReentrant {
        require(msg.sender==guardian && !paused);
        paused=true;
        ++epoch;
        emit Emergency(guardian,true);
    }
    function _send(address a,address to,uint256 n) private {
        _charge(a,n);
        _transfer(a,to,n);
        emit Payment(a,to,n);
    }
    function _transfer(address a,address to,uint256 n) private {
        require(to!=address(0) && to!=address(this));
        if (a==address(0)) {
            (bool ok,)=to.call{value:n}("");
            require(ok);
        } else {

            IERC20 token=IERC20(a);
            uint256 beforeFrom=token.balanceOf(address(this));
            uint256 beforeTo=token.balanceOf(to);
            token.safeTransfer(to,n);
            require(token.balanceOf(to)==beforeTo+n && token.balanceOf(address(this))+n==beforeFrom);
        }
    }
    function _checkedCall(Proposal memory p) private {
        address a=p.target;
        ITreasuryTarget target=ITreasuryTarget(a);
        bytes4 k=bytes4(p.data);
        require(route[a][k] && a.codehash==pinned[a][k] && a.code.length!=0 && p.data.length==_length(k));
        bytes32 expected=keccak256(abi.encode(target.controlReceipt(),address(this),keccak256(p.data)));
        (bool ok,bytes memory result)=a.call(p.data);
        require(ok && result.length==0 && target.controlReceipt()==expected && a.codehash==pinned[a][k]);
        uint256 value;
        if(p.data.length>=36){
            bytes memory data=p.data;
            assembly ("memory-safe") { value := mload(add(data,36)) }
        }
        address user=address(uint160(value));
        ${c.arc?`if(k==bytes4(keccak256("bindVault(address)"))){
            require(a==address(directory) && pairedVault==address(0));
            pairedVault=user;
            _checkRoster();
        }else `:''}if(k==bytes4(keccak256("acceptOwnership()")) && pairedVault==address(0)){
            pairedVault=a;
            _checkRoster();
        }else if(k==bytes4(keccak256("acceptOwnership()"))){require(a==pairedVault);_checkRoster();}
        if(pairedVault!=address(0) && (k==bytes4(keccak256("setRole(uint8,address,bool)")) ||
            k==bytes4(keccak256("addOperator(address)")) || k==bytes4(keccak256("addAuthorizedDepositor(address)")) ||
            k==bytes4(keccak256("rotate(address,address,uint256)"))))_checkRoster();
        if(k==bytes4(keccak256("pause()")))require(target.stops()&63==63);
        if(k==bytes4(keccak256("unpause()")))require(!ITreasuryTarget(a).broadPause());
        if(k==bytes4(keccak256("transferOwnership(address)")))require(target.pendingOwner()==user);
        if(k==bytes4(keccak256("acceptOwnership()")))require(target.owner()==address(this));
        if(k==bytes4(keccak256("setTurboFeeBps(uint256)")))require(target.turboFeeBps()==value);
        if(k==bytes4(keccak256("addOperator(address)")))require(target.isOperator(user));
        if(k==bytes4(keccak256("removeOperator(address)")))require(!target.isOperator(user));
        if(k==bytes4(keccak256("addAuthorizedDepositor(address)")))require(target.authorizedDepositors(user));
        if(k==bytes4(keccak256("removeAuthorizedDepositor(address)")))require(!target.authorizedDepositors(user));
    }
    function execute(uint256 id) external nonReentrant {
        Proposal memory p=proposals[id];
        require(pending(id) && p.votes>=threshold && block.timestamp>=p.ready);
        proposals[id].closed=true;
        Action k=p.action;
        address a=p.target;
        if (k==Action.Transfer) {
            require(!paused);
            _send(a,p.replacement,p.value);
        } else if (k==Action.Call) {
            // Revocation alone may cross a changed control receipt. A compromised
            // guardian must not be able to veto removal by repeatedly pausing.
            bool revokeRole;
            if(bytes4(p.data)==bytes4(keccak256("setRole(uint8,address,bool)")) && p.data.length==100){
                bytes memory payload=p.data;
                assembly ("memory-safe") { revokeRole := iszero(mload(add(payload,100))) }
            }
            if(paused && !revokeRole){
                bytes4 selector=bytes4(p.data);
                require(selector==bytes4(keccak256("pause()")) ||
                    selector==bytes4(keccak256("removeOperator(address)")) ||
                    selector==bytes4(keccak256("removeAuthorizedDepositor(address)")) ||
                    selector==bytes4(keccak256("unlockLiquidity(address,uint256,bytes32)")) ||
                    selector==bytes4(keccak256("schedule(bytes32)")) ||
                    selector==bytes4(keccak256("review(bytes32,bytes32)")) ||
                    selector==bytes4(keccak256("approveRecovery(bytes32,address,uint256,bytes32)")) ||
                    selector==bytes4(keccak256("correctBinding(bytes32,bytes32,bytes32)")));
            }
            require(a.codehash==proposedCode[id]);
            require(revokeRole || ITreasuryTarget(a).controlReceipt()==proposedReceipt[id]);
            _checkedCall(p);
            emit Policy(++epoch,threshold,count);
        } else if(k==Action.Fund){
            require(!paused && proposedCode[id]==p.replacement.codehash);
            _fund(p);
        } else if(k==Action.Recover){
            require(!paused && proposedCode[id]==a.codehash);
            _recover(p);
        } else {
            if(k>=Action.Register){
                if(${c.arc?'':'k==Action.PairVault || '}k==Action.Register || (k==Action.FundingRoute && p.value==1))require(proposedCode[id]==a.codehash);
                _policy(p);
            }
            if (k==Action.AddSigner) _member(a,true);
            if (k==Action.RemoveSigner) _member(a,false);
            if (k==Action.ReplaceSigner) { _member(a,false); _member(p.replacement,true); }
            if (k==Action.Threshold) threshold=p.value;
            if (k==Action.Route) {
                require(p.value==0 || a.codehash==proposedCode[id]);
                _route(a,bytes4(p.data),p.value==1);
            }
            if (k==Action.Guardian) { require(a!=address(0) && a!=address(this) && !signer[a]); _separate(a); guardian=a; emit Emergency(a,paused); }
            if (k==Action.Resume) { require(paused); paused=false; emit Emergency(guardian,false); }
            require(threshold>=2 && threshold<=count && count<=32);
            emit Policy(++epoch,threshold,count);
        }
        emit Executed(id,msg.sender);
    }
}`;
}

return {governance};
})();
const m68=(()=>{
// control.js
// All time-locked changes are bound to their complete ABI calldata and the current policy epoch.
function controls(c){
 return `
    enum Domain { Intents, Reservations, Fulfillments, Deposits, Withdrawals, Rebalancing, Settlement, Reimbursement, Recovery }
    uint256 public stops=63;
    uint256 private incident;
    bool public broadPause=true;
    uint256 private generation;
    event Incident(uint8 indexed domain,bool blocked,bytes32 reason,address indexed actor);
    uint256 public policyVersion=1;
    uint256 public permissionEpoch=1;
    uint256 public feeVersion=1;
    uint256 public feeLimit=${c.cap};
    uint256 public lifetime=MAX_LIFETIME;
    uint256 public constant POLICY_DELAY=${c.policyDelay};
    mapping(bytes32=>uint256) public eta;
    mapping(address=>uint256) public outstanding;
    function depositLimit(address a) external view returns(uint256){return _policy(a).deposit?_policy(a).limits[7]:0;}
    mapping(address=>bool) public closed;
    bytes32 public controlReceipt;
    event Breaker(uint256 previous,uint256 current,address indexed caller);
    event Scheduled(bytes32 indexed key,uint256 ready);
    event Risk(address indexed asset,uint256 indexed version,uint256[10] beforePolicy,uint256[10] afterPolicy);
    event Closed(address indexed asset);
    event GlobalPolicy(uint256 version,uint256 oldFee,uint256 newFee,uint256 oldLife,uint256 newLife);
    function _active(uint256 mask) private view {require(stops & mask==0);}
    modifier open(uint256 mask){_active(mask);_;}
    function _stable() private view {require(!_reentrancyGuardEntered());}
    modifier stable(){_stable();_;}
    function _receipt() private {controlReceipt=keccak256(abi.encode(controlReceipt,msg.sender,keccak256(msg.data)));}
    function paused() external view returns(bool){return stops!=0;}
    function _stop(uint256 next,bool restrictive) private {
        emit Breaker(stops,next,msg.sender);
        if(restrictive){
            ++permissionEpoch;++policyVersion;
            if(pendingOwner!=address(0))_clearPending();
        }
        stops=next;
        emit Halt(msg.sender,next!=0);
        _receipt();
    }
    function pause() external stable {
        require(_hasRole(Role.Guardian,msg.sender)||msg.sender==owner);
        bool fresh=!broadPause;
        broadPause=true;
        emit Incident(9,true,keccak256("exposure freeze"),msg.sender);
        _stop(stops|63,fresh);
    }
    function unpause() external {
        _checkOwner();
        broadPause=false;
        emit Incident(9,false,keccak256("resume exposure"),msg.sender);
        _stop(incident,false);
    }
    function setStop(uint8 domain,bool stop) external {respond(domain,stop,keccak256("manual control"));}
    function respond(uint8 domain,bool stop,bytes32 reason) public stable {
        require(reason!=0 && domain<9 && (msg.sender==owner || (stop && _hasRole(Role.Guardian,msg.sender))));
        uint256 bit=1<<domain;
        bool fresh=stop && incident&bit==0;
        incident=stop?incident|bit:incident & ~bit;
        emit Incident(domain,stop,reason,msg.sender);
        _stop(incident | (broadPause?63:0),fresh);
    }
    function consumeChange(address principal,bytes32 hash,bool rotation) external stable {
        _onlyEvidence();require( principal==owner);
        if(hash==0)++policyVersion;else _wait(hash);
        ++permissionEpoch;
        if(rotation)++generation;
        if(hash!=0)++feeVersion; // A delayed Evidence update can change application terms.
    }

    function independent(address a) external view returns(bool){
        return a!=owner && a!=pendingOwner && occupied[a]==0 && a!=address(this);
    }
    function schedule(bytes32 callHash) external governance {
        bytes32 key=keccak256(abi.encode(callHash,policyVersion,owner));
        eta[key]=block.timestamp+POLICY_DELAY;
        emit Scheduled(key,eta[key]);
    }
    function _delay() private {_wait(keccak256(msg.data));}
    function _wait(bytes32 hash) private {
        bytes32 key=keccak256(abi.encode(hash,policyVersion,owner));
        require(eta[key]>0 && block.timestamp>=eta[key] && block.timestamp<eta[key]+7 days);
        delete eta[key];
        ++policyVersion;
    }
    function updateGlobal(uint256 cap,uint256 life) external governance {
        _delay();
        require(cap<=MAX_FEE && life>0 && life<=30 days);
        emit GlobalPolicy(policyVersion,feeLimit,cap,lifetime,life);
        feeLimit=cap;lifetime=life;
        ++feeVersion;
    }
    event AssetControl(address indexed token,${c.unlimited?'':'uint256 ceiling,'}bool fulfillment);
    function addAsset(address a,uint8 decimals,${c.unlimited?'':'uint128 ceiling,'}bytes32 fingerprint) external governance {
        _delay();
        Policy storage p=_policy(a);
        require(a.code.length>0 && a!=address(this) && ${c.unlimited?'!p.enrolled':'p.single==0 && ceiling>0'} && a.codehash==fingerprint && decimals<=36);
        tokenHash[a]=fingerprint;
        p.decimals=decimals;
        _held(a);
        p.deposit=true;
        p.withdraw=true;
        ${c.unlimited?'p.enrolled=true;':'p.single=ceiling;'}
        // Zero operating limits until the governance risk policy is executed.
        emit AssetControl(a,${c.unlimited?'':'ceiling,'}false);
    }
    function setFulfillment(address a,bool enabled) external governance {
        _delay();
        Policy storage p=_policy(a);
        require(!_closed(a) && ${c.unlimited?'p.enrolled':'p.single!=0'} && (!enabled || p.limits[5]>0));
        p.fulfill=enabled;
        ++permissionEpoch;
        emit AssetControl(a,${c.unlimited?'':'p.single,'}enabled);
    }
    function applyRisk(address a,uint256[10] calldata x) external {
        _onlyEvidence();
        Policy storage p=_policy(a);
        Book storage b=_book(a);
        if(_closed(a)){
            for(uint256 j=0;j<7;j++)require(x[j]==p.limits[j]);
        }
        require(${c.unlimited?'p.enrolled':'x[7]<=p.single && x[8]<=p.single && x[5]<=p.single'});
        require(b.locked+b.pending<=x[3] && b.pending<=x[4]);
        if(outstanding[a]!=0){
            require(x[0]==p.limits[0] && x[4]>=p.limits[4] && x[5]>=p.limits[5] && x[6]>=p.limits[6] && x[9]>=p.limits[9]);
        }
        emit Risk(a,policyVersion,p.limits,x);
        p.limits=x;
    }
    function reduceExposure(address a,uint256 cap) external only(Role.Guardian) stable {
        Policy storage p=_policy(a);
        require(!_closed(a) && cap<p.limits[3] && cap>=_book(a).locked+_book(a).pending);
        uint256[10] memory old=p.limits;
        _receipt();
        p.limits[3]=cap;
        emit Risk(a,++policyVersion,old,p.limits);
    }
    function closeAsset(address a) external governance {
        _delay();
        require(!_closed(a) && ${c.unlimited?'_policy(a).enrolled':'_policy(a).single>0'} && outstanding[a]==0 && _book(a).locked==0 && _book(a).pending==0);
        require(_policy(a).limits[7]>0 && _policy(a).limits[8]>0);
        closed[a]=true;
        _policy(a).limits[0]=0;
        _policy(a).limits[2]=0;
        _policy(a).deposit=false;
        _policy(a).fulfill=false;
        _policy(a).withdraw=true;
        emit Closed(a);
    }
`;
}

return {controls};
})();
const m69=(()=>{
// fees.js
function ledger(c){
 return `
    bytes32 private constant TURBO=keccak256("Turbo Bridge");
    mapping(address=>mapping(bytes32=>uint256)) public earnedByModule;
    struct Receipt {
        address asset;
        bytes32 module;
        bytes32 application;
        bytes32 operation;
        address payer;
        uint256 version;
        uint256 due;
        uint256 received;
        uint256 refunded;
        uint256 withdrawn;
    }
    mapping(bytes32=>Receipt) private receipts;
    // One economic operation per application, across all assets and modules.
    mapping(bytes32=>bool) private committed;
    // Service operation must be the canonical origin leg, not a relayer request ID.
    mapping(bytes32=>bool) private invoiced;
    function _claim(bytes32 application,bytes32 operation) private returns(bytes32 key){
        key=keccak256(abi.encode(application,operation));
        require(!committed[key]);
        committed[key]=true;
    }
    mapping(address=>uint256) public withdrawnRevenue;
    mapping(address=>uint256) public refundedRevenue;
    event Billed(bytes32 indexed key,bytes32 indexed app,bytes32 indexed operation,address asset,bytes32 module,address payer,uint256 due,uint256 version);
    event Disbursed(bytes32 indexed key,uint256 amount,bool refund);
    function receipt(bytes32 key) external view returns(Receipt memory){_sync(address(0));
        Receipt memory r=receipts[key];
        // Ten static words. No dynamic offsets.
        assembly ("memory-safe") {return(r,320)}
    }
    function _bill(bytes32 key,Receipt memory r) private {
        require(r.payer!=address(0) && r.operation!=0 && receipts[key].payer==address(0));
        receipts[key]=r;
        emit Billed(key,r.application,r.operation,r.asset,r.module,r.payer,r.due,r.version);
    }
    function bill(address a,bytes32 module,bytes32 application,bytes32 operation,address payer,uint256 gross)
      external returns(bytes32 key) {
        IReview v=IReview(vault);
        _sync(a);
        require(_role(0,msg.sender) && _stops()&8==0);
        require(module!=TURBO && application!=0${c.unlimited?'':' && gross<=type(uint128).max'});
        require(!invoiced[operation] && !consumed[operation]);
        invoiced[operation]=true;
        key=_claim(application,operation);
        uint256 due=quoteFee(a,module,application,gross);
        require(due>0 && due<=v.depositLimit(a));
        _bill(key,Receipt(a,module,application,operation,payer,v.feeVersion(),due,0,0,0));
    }
    function charge(bytes32 id) external onlyVault {
        Order storage o=orders[id];
        ${c.cctp?`if(o.routeVersion!=0){
            (,uint8 state)=registry.status(o.source,o.asset);
            require(state!=3 && address(registry).codehash==registryCode);
        }`:''}
        _bill(keccak256(abi.encode(TURBO,id,vault)),Receipt(o.asset,TURBO,o.application,id,o.sourceSender,orderFeeVersion[id],o.fee,0,0,0));
    }
    function collect(address a,bytes32 m,bytes32 key,uint256 n,address payer) external onlyVault {
        Receipt storage r=receipts[key];
        require(m!=TURBO && r.module==m && r.asset==a && r.payer==payer);
        require((r.received+=n)<=r.due);
        earnedByModule[a][m]+=n;
    }
    function debit(bytes32 key,uint256 n,bool refund) external onlyVault returns(address a,address payer){
        Receipt storage r=receipts[key];
        a=r.asset;
        require(r.refunded+r.withdrawn+n<=r.received);
        if(refund){
            require(r.module!=TURBO);
            r.refunded+=n;refundedRevenue[a]+=n;
            payer=r.payer;
        }else{
            r.withdrawn+=n;withdrawnRevenue[a]+=n;
        }
        emit Disbursed(key,n,refund);
    }`;
}
function fees(native){
 return `
    function collectFee(address a,bytes32 module,bytes32 key,uint256 amount) external ${native?'payable ':''}open(8) nonReentrant {
        require(_policy(a).deposit && amount<=_policy(a).limits[7]);
        evidence.collect(a,module,key,amount,msg.sender);
        _pull(a,amount);
        _earn(a,module,key,amount);
    }
    function disburse(bytes32 key,uint256 n,bool refund) external governance open(16) nonReentrant {
        (address a,address payer)=evidence.debit(key,n,refund);
        _withdrawal(a,n);
        if(!refund)emit RevenuePaid(a,n);
        _book(a).revenue-=n;
        _push(a,refund?payer:owner,n);
    }`;
}

return {ledger,fees};
})();
const m70=(()=>{
// evidence.js
const {sources}=m65;
const {ledger}=m69;
const {quorum}=m49;
// The evidence contract has no spending authority. Only the deploying vault can consume orders.
const {successor,candidateProfile,schema,orderType,registryInterface}=m66;

function evidence(c){
 return `
${orderType}
${c.cctp?registryInterface(c):''}
interface ICandidate {
    ${candidateProfile}
    function count() external view returns(uint256);
    function threshold() external view returns(uint256);
    function paused() external view returns(bool);
}
interface IReview {
    function closed(address a) external view returns(bool);
    function applyRisk(address a,uint256[10] calldata x) external;
    function owner() external view returns(address);
    function intentState(bytes32 id) external view returns(uint8);

    function register(bytes32,address,address,address,uint256,uint256,uint256) external returns(uint256,uint256);
    function roles(uint8,address) external view returns(bool);
    function permissionEpoch() external view returns(uint256);
    function feeBps(address,bytes32) external view returns(uint256);
    function feeLimit() external view returns(uint256);
    function feeVersion() external view returns(uint256);
    function depositLimit(address) external view returns(uint256);
    function stops() external view returns(uint256);
    function accounted(address a) external view returns(uint256);

    function consumeChange(address principal,bytes32 hash,bool rotation) external;
    function independent(address a) external view returns(bool);
}
contract TreasuryEvidence {
    ${c.cctp?'':sources(false,c.arc)}
    ${quorum(c)}
    ${ledger(c)}
    bytes32 public immutable separator;
    bytes32 public constant TYPEHASH=keccak256("${schema}");
    mapping(bytes32=>bool) public consumed;
    mapping(bytes32=>bool) public nonces;
    mapping(bytes32=>Order) private orders;
    ${c.cctp?'IRouteBook public registry; bytes32 private registryCode;':''}
    mapping(bytes32=>bytes32) public expected;
    mapping(bytes32=>bytes32) public assigned;
    event Bound(bytes32 indexed id,bytes32 indexed operation,bytes32 indexed digest,address signer);
    event Replaced(bytes32 indexed id,bytes32 indexed previous,bytes32 indexed next);
    event MessageBound(bytes32 indexed id,bytes32 indexed nonce);
    event RouteStatus(uint32 indexed domain,bool enabled);
    function _role(uint8 role,address account) private view returns(bool){
        return IReview(vault).roles(role,account);
    }
    function _sync(address a) private view {IReview(vault).accounted(a);}
    function _stops() private view returns(uint256){return IReview(vault).stops();}
    modifier onlyVault(){require(msg.sender==vault);_;}
    constructor(${c.cctp?'address initialOwner':''}){
        vault=msg.sender;
${c.verifiers.map(v=>'        verifier['+v+']=true;').join('\n')}
${c.emitters.map(([id,v])=>'        emitter['+id+']='+v+';').join('\n')}
        separator=keccak256(abi.encode(
            keccak256("EIP712Domain(string name,string version,uint256 chainId,address verifyingContract)"),
            keccak256("ContractForge Treasury"),keccak256("4"),block.chainid,msg.sender));
${c.cctp?`        address directory=IRouteAuthority(initialOwner).directory();
        registry=IRouteBook(directory);
        require(registry.governor()==initialOwner);
        require(registry.destinationChain()==block.chainid);
        registryCode=directory.codehash;
        registry.seed(${c.mask},${c.fastMask},${c.routeCap});`:''}
    }
    ${c.cctp?`
    function circleOrder(bytes32 id) external view returns(bool){return orders[id].routeVersion!=0;}
    function routes(uint32 d) external view returns(uint256,address,address,bool){return registry.legacy(d);}
    function setRoute(uint32 d,bool enabled) external {
        (uint32 version,)=registry.status(d,0x3600000000000000000000000000000000000000);
        configureRoute(d,0x3600000000000000000000000000000000000000,version,0,enabled?1:2,false);
        emit RouteStatus(d,enabled);
    }
    function configureRoute(uint32 d,address asset,uint32 version,${c.amountType} cap,uint8 action,bool fast) public {
        IReview v=IReview(vault);
        require(address(registry).codehash==registryCode);
        _sync(asset);
        if(msg.sender==v.owner()){
            v.consumeChange(msg.sender,(action==2||action==3)?bytes32(0):keccak256(msg.data),false);
        }else{
            require((action==2||action==3) && _role(1,msg.sender));
            // Invalidate delayed reactivation queued before the incident.
            v.consumeChange(v.owner(),bytes32(0),false);
        }
        controlReceipt=keccak256(abi.encode(controlReceipt,msg.sender,keccak256(msg.data)));
        registry.change(d,asset,version,cap,action,fast);
    }
`:''}
    // Evidence of independent review. The subject commits to a single purpose and state.
    // Constructor-only binding in a trailing storage slot. No setters or delegatecall.
    address public vault;
    mapping(bytes32=>bytes32) public reviews;
    mapping(bytes32=>uint256) private overridesBps;
    event ApplicationRate(bytes32 indexed scope,uint256 rate,bool enabled);
    function setAppFee(address a,bytes32 module,bytes32 app,uint256 bps,bool enabled) external policy {
        require(module!=0 && app!=0 && bps<=IReview(vault).feeLimit() && (enabled || bps==0));
        bytes32 key=keccak256(abi.encode(a,module,app));
        overridesBps[key]=enabled?bps+1:0;
        emit ApplicationRate(key,bps,enabled);
    }
    function quoteFee(address a,bytes32 module,bytes32 app,uint256 gross) public view returns(uint256){
        uint256 entry=overridesBps[keccak256(abi.encode(a,module,app))];
        return _price(a,module,gross,entry);
    }
    function _price(address a,bytes32 module,uint256 gross,uint256 entry) private view returns(uint256){
        uint256 rate=entry==0?IReview(vault).feeBps(a,module):entry-1;
        require(rate<=IReview(vault).feeLimit());
        return gross/10000*rate+(gross%10000)*rate/10000;
    }
    event Review(bytes32 indexed subject,bytes32 indexed report);
    function review(bytes32 subject,bytes32 report) external policy {
        require(subject!=0);
        reviews[subject]=report;
        emit Review(subject,report);
    }
    ${!c.cctp&&(c.linked||c.unlimited)?successor(false):''}
    ${c.cctp||c.linked||c.unlimited?`function checkSuccessor(address next,bool accept) external onlyVault {
        ${c.cctp?`require(address(registry).codehash==registryCode);
        bytes32 key=registry.checkSuccessor(vault,next,accept);`:
        `bytes32 key;
        if(next.codehash!=IReview(vault).owner().codehash)key=_approved(next,accept);`}
        if(accept && key!=0)delete reviews[key];
    }`:''}
    function order(bytes32 id) external view returns(Order memory){
        // 24 static fields. Copy with Solidity packing rules before returning ABI words.
        Order memory o=orders[id];
        assembly ("memory-safe") {return(o,768)}
    }
    function digest(Order calldata o) public view returns(bytes32){
        return keccak256(abi.encodePacked(hex"1901",separator,keccak256(abi.encode(TYPEHASH,o))));
    }
    function authorize(Order calldata o,bytes calldata signature) external {
        require(o.operator!=address(0) && _role(3,o.operator));
        bytes32 lane=keccak256(abi.encode(TURBO,o.sourceChain,o.source,o.routeVersion,o.emitter));
        uint256 entry=overridesBps[keccak256(abi.encode(o.asset,lane,o.application))];
        require(o.fee==(entry==0?quoteFee(o.asset,TURBO,o.application,o.gross):_price(o.asset,TURBO,o.gross,entry)));
        _accept(o,signature);
    }
    // An Order signed with operator zero is exclusively a recovery instruction.
    // Same canonical replay sets and independent quorum, no payment permission.
    function recoverOrder(Order calldata o,bytes calldata signature) external {
        require(o.operator==address(0) && o.fee==0);
        _accept(o,signature);
    }
    function _accept(Order calldata o,bytes calldata signature) private {
        IReview v=IReview(vault);
        require(o.id!=0 && o.beneficiary!=address(0) && o.beneficiary!=vault && o.deadline>block.timestamp);
        require(o.epoch==v.permissionEpoch());
        require(block.chainid==${c.chain});
        ${c.cctp?'':`require(o.sourceChain!=0 && o.sourceChain!=block.chainid && o.sourceTx!=0);
        require(o.application!=0 && o.emitter!=address(0));
        require(o.sourceSender!=address(0) && o.sourceToken!=address(0) && o.nonce!=0);`}
        require(o.net+o.fee==o.gross && o.net>0 && orders[o.id].id==0);
        bytes32 op=keccak256(abi.encode(o.sourceChain,o.sourceTx,o.logIndex));
        require(!consumed[op] && !nonces[o.nonce] && (o.operator==address(0) || !invoiced[op]));
        bytes32 d=digest(o);
        address signer=${c.cctp?'registry.verifyQuorum':'_verifyQuorum'}(d,signature);
        require(_role(0,signer));
        bool historical;
        consumed[op]=true;
        nonces[o.nonce]=true;
        orders[o.id]=o;
        ${c.cctp?`require(address(registry).codehash==registryCode);
        if(o.routeVersion!=0){
            _unused(o.circleNonce);
            require(reservedNonce[o.circleNonce]==0);
            reservedNonce[o.circleNonce]=o.id;
        }
        historical=registry.reserve(o.id);`:`
        require(o.routeVersion==0 && o.finality==0 && o.circleNonce==0 && o.maxFee==0 && o.burnAmount==0);
        historical=_source(o,true);`}
        if(o.operator==address(0)){
            if(historical || o.sourceSender!=o.beneficiary){
                require(reviews[d]!=0);
                delete reviews[d];
            }
        }else _claim(o.application,o.id);
        _register(o);
        emit Bound(o.id,op,d,signer);
    }
    function _register(Order calldata o) private {
        (uint256 cap,uint256 version)=IReview(vault).register(o.id,o.asset,o.beneficiary,o.operator,o.gross,o.fee,o.deadline);
        orderFeeVersion[o.id]=version;
        if(o.operator!=address(0))_reserve(o,cap,true);
    }
    ${c.cctp?`
    mapping(bytes32=>bool) public usedNonce;
    function _unused(bytes32 nonce) private view {
        require(nonce!=0 && !usedNonce[nonce] && ITransmitter(${c.transmitter}).usedNonces(nonce)==0);
    }
    function bindMessage(bytes32 id,bytes32 nonce) external {
        IReview v=IReview(vault);
        require(_role(0,msg.sender) && (_stops()&256)==0 && v.intentState(id)>=2);
        _unused(nonce);
        require(reservedNonce[nonce]==id && assigned[nonce]==0 && expected[id]==0 && orders[id].burnAmount!=0);
        assigned[nonce]=id;
        expected[id]=nonce;
        emit MessageBound(id,nonce);
    }
    // Keep the prior nonce assigned forever, even after correction.
    function correctBinding(bytes32 id,bytes32 oldNonce,bytes32 next) external policy {
        require(_stops()&256==0);
        _unused(oldNonce);
        _unused(next);
        require(oldNonce!=0 && expected[id]==oldNonce && next!=0 && assigned[next]==0 && reservedNonce[next]==0);
        reservedNonce[next]=id;
        expected[id]=next;
        assigned[next]=id;
        emit Replaced(id,oldNonce,next);
    }
    function verify(bytes32 id,bytes calldata m) external onlyVault returns(uint256 received,bytes32 nonce,bytes32 hook) {
        nonce=bytes32(m[12:44]);
        require(nonce!=0 && nonce==expected[id] && assigned[nonce]==id && address(registry).codehash==registryCode);
        _unused(nonce);
        usedNonce[nonce]=true;
        (received,hook)=registry.validate(id,m,vault);
    }`:''}
}
`;
}

return {evidence};
})();
const m71=(()=>{
// settlement.js
const {service}=m1;
function settlement(c) {
  return `
    enum Resolution { None, Due, Partial, Funded, Finalized }
    struct Reconciliation {uint256 paidAt; uint256 received; uint256 excess; Resolution status;}
    mapping(bytes32=>Reconciliation) private _progress;
    mapping(address=>uint256) public escrowed;
    mapping(address=>uint256) public surplus;
    event Credit(bytes32 indexed id,bytes32 indexed proof,uint256 amount,uint256 received,uint256 excess);
    function progress(bytes32 id) external view stable returns(Reconciliation memory){
        Reconciliation storage r=_resolution(id);
        assembly ("memory-safe") {
            let out:=mload(0x40)
            for {let j:=0} lt(j,4) {j:=add(j,1)} {mstore(add(out,mul(j,32)),sload(add(r.slot,j)))}
            return(out,128)
        }
    }
    function _credit(bytes32 id,bytes32 proof,uint256 n) private {
        Intent storage i=_intent(id);
        Reconciliation storage r=_resolution(id);
        require(n>0 && proof!=0 && !usedProof[proof]);
        usedProof[proof]=true;
        if(i.proof==0)i.proof=proof;
        uint256 due=i.gross-r.received;
        uint256 credited=n>due?due:n;
        r.received+=credited;
        r.excess+=n-credited;
        surplus[i.asset]+=n-credited;
        escrowed[i.asset]+=credited;
        if(credited>0)r.status=r.received==i.gross?Resolution.Funded:Resolution.Partial;
        emit Credit(id,proof,n,r.received,r.excess);
        if(r.status==Resolution.Funded && (stops&64)==0)_settle(id);
    }
    function finalize(bytes32 id) external open(64) nonReentrant {_settle(id);}
    function _settle(bytes32 id) private {
        Intent storage i=_intent(id);
        Reconciliation storage r=_resolution(id);
        require(_statusOf(id)==State.Fulfilled && r.status==Resolution.Funded && r.received==i.gross);
        require(_held(i.asset)>=_capital[i.asset]);
        r.status=Resolution.Finalized;
        _state[id]=State.Settled;
        escrowed[i.asset]-=i.gross;
        _release(id,i.asset,true);
        Book storage b=_book(i.asset);
        b.pending-=i.gross;
        b.retained-=i.fee;
        b.reimbursed+=i.gross;

        _earn(i.asset,TURBO,id,i.fee);
        emit Reimbursed(id,i.asset,i.proof,i.gross);
        emit IntentSettled(id);
    }
    event Restored(bytes32 indexed id,address indexed asset,address indexed from,uint256 amount,bytes32 provenance);
    function restore(bytes32 id,uint256 n,bytes32 provenance) external ${c.assets.some(a=>a.native)?'payable ':''}open(384) nonReentrant {
        evidence.recover(id,msg.sender,n,provenance);
        address a=_intent(id).asset;
        _fund(a,n,id);
        emit Restored(id,a,msg.sender,n,provenance);
    }
    function settleLiquidity(address asset,uint256 amount,bytes32 intentId) external only(Role.Settlement) open(128) nonReentrant {
        require(asset!=address(0));
        ${c.cctp?'if(_isCircle(intentId))require(_resolution(intentId).status==Resolution.Partial);':''}
        _fund(asset,amount,intentId);
    }
${c.assets.some(a=>a.native)?`    function settleNative(bytes32 id) external payable only(Role.Settlement) open(128) nonReentrant {
        _fund(address(0),msg.value,id);
    }`:''}
    function _fund(address a,uint256 n,bytes32 id) private {
        Intent storage i=_intent(id);
        require(i.asset==a);
        if(_statusOf(id)==State.Failed){
            ${c.cctp?'require(!_isCircle(id));':''}
        }else require(_statusOf(id)==State.Fulfilled);
        uint256 prior=_resolution(id).received;
        if(prior!=0)require((stops&256)==0);
        require(n<=i.gross-prior);
        _pull(a,n);
        _classify(id,a,n,keccak256(abi.encode("funded",address(this),block.chainid,id,a,n,msg.sender,prior)));
    }
${c.cctp?`
    function _isCircle(bytes32 id) private view returns(bool){return evidence.circleOrder(id);}
    address public constant TRANSMITTER=${c.transmitter};
    address public constant MESSENGER=${c.messenger};

    bytes32 private dependencies;
    bytes32 private pendingHook;
    address private constant SERVICE=${ethers.utils.getAddress(service(c.chain))};
    // Only the exact ABI-encoded executeWithCrossChainToken payload committed by
    // the registry is accepted. No forwarding or user-chosen target.
    fallback(bytes calldata input) external returns(bytes memory){
        require(msg.sender==SERVICE && pendingHook!=0 && pendingHook==keccak256(input));
        delete pendingHook;
        return abi.encode(keccak256("circle-cctpx-execute-success"));
    }
    event Mint(bytes32 indexed id,bytes32 indexed nonce,bytes32 indexed messageHash);
    function _dependencies() private view returns(bytes32){
        return keccak256(abi.encode(TRANSMITTER.codehash,MESSENGER.codehash,USDC.codehash,SERVICE.codehash));
    }
    function receiveCctp(bytes32 id,bytes calldata m,bytes calldata attestation) external only(Role.Settlement) open(128) nonReentrant {
        require(_statusOf(id)>=State.Fulfilled && attestation.length>0);
        require(dependencies==_dependencies());
        address asset=_intent(id).asset;
        (uint256 n,bytes32 nonce,bytes32 hook)=evidence.verify(id,m);
        pendingHook=hook;
        uint256 held=_held(asset);
        require(ITransmitter(TRANSMITTER).receiveMessage(m,attestation));
        require(ITransmitter(TRANSMITTER).usedNonces(nonce)==1);
        require(pendingHook==0 && dependencies==_dependencies() && _held(asset)==held+n);
        _capital[asset]+=n;
        bytes32 proof=keccak256(m);
        _classify(id,asset,n,proof);
        emit Mint(id,nonce,proof);
    }`:''}
    function _classify(bytes32 id,address asset,uint256 n,bytes32 proof) private {
        if(_statusOf(id)==State.Failed){
            _active(256);
            require(!usedProof[proof] && n!=0);
            usedProof[proof]=true;
            _intent(id).proof=proof;
            escrowed[asset]+=n;
            _resolution(id).received+=n;
            refundable[id]+=n;
            emit UserEscrow(id,_intent(id).beneficiary,refundable[id]);
        }else _credit(id,proof,n);
    }
    mapping(bytes32=>uint256) public refundable;
    event UserEscrow(bytes32 indexed id,address indexed beneficiary,uint256 remaining);
    // Anyone may relay. The verified beneficiary is immutable and cannot be redirected.
    function claimCancelled(bytes32 id,uint256 n) external open(272) nonReentrant {
        Intent storage i=_intent(id);
        address a=i.asset;
        _withdrawal(a,n);
        refundable[id]-=n;
        escrowed[a]-=n;
        _push(a,i.beneficiary,n);
        emit UserEscrow(id,i.beneficiary,refundable[id]);
    }`;
}

return {settlement};
})();
const m72=(()=>{
// vault.js
const {controls}=m68;
const {fees}=m69;
const {evidence}=m70;
const {settlement}=m71;

function vault(c) {
  // Emit each distinct rate table once. Calls are constructor-only, so the
  // optimizer can omit all initialization helpers from deployed bytecode.
  const rates=new Map();
  const init=c.assets.map(a=>{
    const key=JSON.stringify(a.fees.map(([module])=>module));
    // The fee ceiling is 2000 bps. Each of at most 16 rates fits in 12 bits.
    const packed=a.fees.reduce((word,[,bps],i)=>word|(BigInt(bps)<<BigInt(i*12)),0n);
    if(!rates.has(key))rates.set(key,{index:rates.size,entries:a.fees});
    const limits=[5,6,7,10,11,12,8,8,9].map(i=>a.values[i]);
    if(c.unlimited)limits[7]=a.withdrawal;
    return `        _register(${a.token},"${a.symbol}",Policy(${a.values.slice(0,4).join(',')},${c.unlimited?'true':a.structural},[uint256(${a.values[4]}),${limits.join(',')}]));
        _fees${rates.get(key).index}(${a.token},${packed});`;
  });
  const native=c.assets.some(a=>a.native);
  const legacy=c.assets.filter(a=>['USDC','EURC','cirBTC'].includes(a.symbol)&&!a.native);
  const turbo=legacy.find(a=>a.symbol==='USDC')?.token||c.assets[0].token;
  return `
${evidence(c)}
interface IMetadata { function decimals() external view returns(uint8); }
interface IAuthority {function treasuryAuthority() external view returns(bytes32);}
interface ITransmitter { function usedNonces(bytes32 nonce) external view returns(uint256); function receiveMessage(bytes calldata message, bytes calldata attestation) external returns(bool); }

contract ${c.name} is ReentrancyGuard {
    using SafeERC20 for IERC20;
    struct Policy {
        uint8 decimals;
        bool deposit;
        bool withdraw;
        bool fulfill;
        ${c.unlimited?'bool enrolled;':'uint256 single;'}
        uint256[10] limits;
    }
    struct Book {
        uint256 deposits;
        uint256 withdrawn;
        uint256 locked;
        uint256 pending;
        uint256 retained;
        uint256 payments;
        uint256 reimbursed;
        uint256 earned;
        uint256 revenue;
    }
    struct Intent {
        address asset;
        address beneficiary;
        uint256 gross;
        uint256 fee;
        uint256 net;
        uint256 deadline;

        bytes32 proof;
        bool locked;
        address operator;
        uint256 epoch;
    }
    enum State { None, Created, Fulfilled, Settled, Failed }
    enum Role { Admin, Guardian, Depositor, Operator, Settlement, Rebalancer }
    address public owner;
    address public pendingOwner;
    bytes32 private successorHash;
    TreasuryEvidence public evidence;
    mapping(address=>uint256) private _capital;
    function accounted(address a) external view stable returns(uint256){return _capital[a];}
    mapping(address=>bytes32) private tokenHash;

    ${controls(c)}
    ${fees(native)}
    uint256 public constant MAX_FEE = ${c.absoluteFee};
    uint256 private constant MAX_LIFETIME = ${c.life};
    bytes32 public constant TURBO = keccak256("Turbo Bridge");
    address private constant PRIMARY = ${turbo};
${legacy.map(a=>'    address public constant '+a.symbol.toUpperCase()+' = '+a.token+';').join('\n')}
    mapping(Role=>mapping(address=>bool)) public roles;
    mapping(address=>uint8) private occupied;
    mapping(address=>bool) public destinations;
    mapping(address=>Policy) private policies;
    mapping(address=>Book) private _books;
    mapping(address=>mapping(uint256=>uint256)) public dailyOut;
    mapping(address=>mapping(uint256=>uint256)) public dailyPaid;
${c.unlimited?'    bool public constant UNLIMITED_STRUCTURAL_CAPACITY=true;\n':''}    bool public constant ROLLING=${c.rolling};
    // Both ledgers use the same immutable clock. A policy change never erases buckets.
    function _consume(mapping(uint256=>uint256) storage ledger,uint256 n,uint256 cap) private {
        ${c.rolling?`uint256 h=block.timestamp/1 hours;
        uint256 total=n;
        for(uint256 j=0;j<=24 && j<=h;++j)total+=ledger[h-j];
        require(total<=cap);
        ledger[h]+=n;`:`require((ledger[block.timestamp/1 days]+=n)<=cap);`}
    }
    mapping(bytes32=>Intent) private intents;
    mapping(bytes32=>State) private _state;

    mapping(bytes32=>bool) public usedProof;
    mapping(address=>mapping(bytes32=>uint256)) public feeBps;

    event Deposited(address indexed asset,address indexed from,uint256 amount);
    event Withdrawn(address indexed asset,address indexed to,uint256 amount);
    event LiquidityLocked(address indexed asset,uint256 amount,bytes32 indexed intentId);
    event LiquidityUnlocked(address indexed asset,uint256 amount,bytes32 indexed intentId);
    event IntentCreated(bytes32 indexed intentId,address indexed user,address asset,uint256 amount);
    event IntentFulfilled(bytes32 indexed intentId,address indexed recipient,address asset,uint256 amount);
    event IntentSettled(bytes32 indexed intentId);
    event IntentFailed(bytes32 indexed intentId,string reason);
    event FeesCollected(address indexed asset,uint256 amount);
    event TurboFeeCollected(bytes32 indexed intentId,address indexed asset,uint256 feeAmount);
    event OperatorAdded(address indexed operator);
    event OperatorRemoved(address indexed operator);
    event TurboFeeUpdated(uint256 oldBps,uint256 newBps);
    event Ownership(address indexed current,address indexed proposed);
    event Permission(Role indexed role,address indexed account,bool enabled);
    event Destination(address indexed account,bool enabled);
    event Halt(address indexed actor,bool paused);
    event Rebalanced(address indexed asset,address indexed destination,uint256 amount);
    event Reimbursed(bytes32 indexed id,address indexed asset,bytes32 indexed proof,uint256 amount);
    event FeeRate(address indexed asset,bytes32 indexed module,uint256 bps);
    event Revenue(address indexed asset,bytes32 indexed module,bytes32 indexed referenceId,uint256 fee);
    event RevenuePaid(address indexed asset,uint256 amount);
    event Asset(address indexed asset,string symbol,uint8 decimals);

    // Share typed lookups across entry points without changing the public mapping getters or slots.
    function _policy(address a) private view returns(Policy storage p){return policies[a];}
    function _book(address a) private view returns(Book storage b){return _books[a];}
    function _resolution(bytes32 id) private view returns(Reconciliation storage r){return _progress[id];}
    function _intent(bytes32 id) private view returns(Intent storage i){return intents[id];}
    function _hasRole(Role r,address a) private view returns(bool){return roles[r][a];}
    function _closed(address a) private view returns(bool){return closed[a];}
    function _statusOf(bytes32 id) private view returns(State){return _state[id];}
    function _onlyEvidence() private view {require(msg.sender==address(evidence));}
    function _checkOwner() private view {require(msg.sender==owner && !_reentrancyGuardEntered());}
    modifier governance(){ _checkOwner(); _; _receipt(); }
    function _checkRole(Role role) private view {require(_hasRole(role,msg.sender));}
    modifier only(Role role){ _checkRole(role); _; }
    // These fixed-size tuples have no dynamic offsets. Read only the documented
    // slots, writing the ABI result directly to fresh memory. No storage writes.
    function books(address a) external view stable returns(Book memory){
        Book storage b=_book(a);
        assembly ("memory-safe") {
            let out:=mload(0x40)
            for {let j:=0} lt(j,9) {j:=add(j,1)} {mstore(add(out,mul(j,32)),sload(add(b.slot,j)))}
            return(out,288)
        }
    }
    function intentState(bytes32 id) external view stable returns(State){return _statusOf(id);}
    constructor(${c.linked?"address initialGovernance":""}) {
        require(block.chainid==${c.chain});
        ${c.linked?'require(initialGovernance!=address(0));':''}
        evidence=new TreasuryEvidence(${c.cctp?c.owner:''});
        owner=${c.owner};
        ${c.linked||c.cctp||c.unlimited?'require(IAuthority(owner).treasuryAuthority()==keccak256("'+c.authority+'"));':''}
        require(!evidence.verifier(owner) && owner!=address(this) ${c.contractOwner?'&& owner.code.length>0':''});
        emit Ownership(owner,address(0));
${c.roles.map(([k,v])=>'        _role(Role.'+k+','+v+',true);').join('\n')}
${c.destinations.map(v=>'        _destination('+v+',true);').join('\n')}
${init.join('\n')}
${c.cctp?'        require(TRANSMITTER.code.length>0 && MESSENGER.code.length>0);dependencies=_dependencies();':''}
    }
${Array.from(rates.values(),({index,entries})=>`    function _fees${index}(address asset,uint256 table) private {
${entries.map(([k],i)=>'        _rate(asset,keccak256("'+k+'"),(table>>'+(12*i)+')&4095);').join('\n')}
    }`).join('\n')}
    function _register(address a,string memory symbol,Policy memory p) private {
        require(${c.unlimited?'!_policy(a).enrolled && p.enrolled':'_policy(a).single==0 && p.single>0'});
        if(a!=address(0)) {
            require(a.code.length>0 && IMetadata(a).decimals()==p.decimals);
            _rawBalance(a,address(this));
        }
        policies[a]=p;
        tokenHash[a]=a.codehash;

        emit Asset(a,symbol,p.decimals);
    }
    function policy(address a) external view stable returns(Policy memory){
        Policy storage p=_policy(a);
        assembly ("memory-safe") {
            let out:=mload(0x40)
            let flags:=sload(p.slot)
${c.unlimited?`            // Five packed bytes including enrollment, followed by ten full limit slots.
            for {let j:=0} lt(j,5) {j:=add(j,1)} {mstore(add(out,mul(j,32)),byte(sub(31,j),flags))}
            for {let j:=1} lt(j,11) {j:=add(j,1)} {mstore(add(out,mul(add(j,4),32)),sload(add(p.slot,j)))}
`:`            // decimals, deposit, withdraw and fulfill occupy one byte each.
            for {let j:=0} lt(j,4) {j:=add(j,1)} {mstore(add(out,mul(j,32)),byte(sub(31,j),flags))}
            // structural single and ten uint256 limits
            for {let j:=1} lt(j,12) {j:=add(j,1)} {mstore(add(out,mul(add(j,3),32)),sload(add(p.slot,j)))}
`}            return(out,480)
        }
    }
    function _verifier(address a) private view returns(bool){return evidence.verifier(a);}
    function _eligible(address a) private view {
        require(a!=address(0) && a!=address(this) && a!=owner && occupied[a]==0 && !_verifier(a));
    }
    ${c.cctp||c.linked||c.unlimited?'function _successor(address next,bool accept) private {evidence.checkSuccessor(next,accept);}':''}
    function transferOwnership(address next) external governance {
        _eligible(next);
        ${c.contractOwner?"require(next.code.length>0);":""}
        ${c.cctp||c.linked||c.unlimited?'_successor(next,false);':'if(next.code.length>0)require(IAuthority(next).treasuryAuthority()==keccak256("'+c.authority+'"));'}
        successorHash=next.codehash;
        pendingOwner=next;
        emit Ownership(owner,next);
    }
    function acceptOwnership() external stable {
        require(msg.sender==pendingOwner && msg.sender.codehash==successorHash && !_verifier(msg.sender));
        ${c.cctp||c.linked||c.unlimited?'_successor(msg.sender,true);':''}
        owner=msg.sender;
        ++permissionEpoch;++policyVersion;_receipt();
        _clearPending();
    }
    function _clearPending() private {
        pendingOwner=address(0);
        emit Ownership(owner,address(0));
    }
    function cancelOwnershipTransfer() external governance {
        ++permissionEpoch;
        _clearPending();
    }
    function _role(Role r,address a,bool yes) private {
        require(_hasRole(r,a)!=yes);
        if(yes){
            require(a!=pendingOwner);
            _eligible(a);
        }
        occupied[a]=yes?1:0;
        if(!yes && (r==Role.Admin || r==Role.Operator))++generation;
        roles[r][a]=yes;
        ++permissionEpoch;
        emit Permission(r,a,yes);
        if(r==Role.Operator){
            if(yes) emit OperatorAdded(a); else emit OperatorRemoved(a);
        }
    }
    function setRole(Role r,address a,bool yes) external governance { _role(r,a,yes); }
    function addOperator(address a) external governance { _role(Role.Operator,a,true); }
    function removeOperator(address a) external governance { _role(Role.Operator,a,false); }
    function operators(address a) external view returns(bool){return _hasRole(Role.Operator,a);}
    function isOperator(address a) external view returns(bool){return _hasRole(Role.Operator,a);}
    function addAuthorizedDepositor(address a) external governance { _role(Role.Depositor,a,true); }
    function removeAuthorizedDepositor(address a) external governance { _role(Role.Depositor,a,false); }
    function authorizedDepositors(address a) external view returns(bool){return _hasRole(Role.Depositor,a);}
    function _destination(address to,bool yes) private {
        require(to!=address(0) && to!=address(this));
        destinations[to]=yes;
        emit Destination(to,yes);
    }
    function setDestination(address to,bool yes) external governance {_destination(to,yes);}
    function _rate(address a,bytes32 module,uint256 bps) private {
        require(${c.unlimited?'_policy(a).enrolled':'_policy(a).single!=0'} && bps<=feeLimit && module!=0);
        if(a==PRIMARY && module==TURBO) emit TurboFeeUpdated(feeBps[a][module],bps);
        ++feeVersion;
        feeBps[a][module]=bps;
        emit FeeRate(a,module,bps);
    }
    function setFee(address a,bytes32 module,uint256 bps) external governance {_rate(a,module,bps);}
    function setTurboFeeBps(uint256 bps) external governance {_rate(PRIMARY,TURBO,bps);}
    function turboFeeBps() external view returns(uint256){return feeBps[PRIMARY][TURBO];}
    function _earn(address a,bytes32 module,bytes32 id,uint256 fee) private {
        if(fee==0) return;
        _book(a).earned+=fee;${c.unlimited?'\n        require(_book(a).retained<=type(uint256).max-_book(a).earned);':''}
        _book(a).revenue+=fee;

        emit Revenue(a,module,id,fee);
        emit FeesCollected(a,fee);
        if(module==TURBO) emit TurboFeeCollected(id,a,fee);
    }
    function _rawBalance(address a,address who) private view returns(uint256){
        return IERC20(a).balanceOf(who);
    }
    function _checkToken(address a) private view {
        if(a!=address(0))require(a.codehash==tokenHash[a] && IMetadata(a).decimals()==_policy(a).decimals);
    }
    function _held(address a) private view returns(uint256){
        return _balance(a,address(this));
    }
    function _balance(address a,address who) private view returns(uint256) {
        _checkToken(a);
        return ${native?"a==address(0)?who.balance:":""}_rawBalance(a,who);
    }
    function getVaultBalance(address a) public view stable returns(uint256){
        require(${c.unlimited?'_policy(a).enrolled':'_policy(a).single>0'});
        return _held(a);
    }
    function _coverage(address a,uint256 floor) private view returns(bool,uint256){
        Book storage b=_book(a);
        uint256 held=_capital[a];
${c.unlimited?`        uint256 committed=b.locked+b.retained+b.revenue+escrowed[a]+surplus[a];
        if(_held(a)<held || held<committed || held-committed<floor)return(false,0);
        return(true,held-committed-floor);
`:`        uint256 committed=b.locked+b.retained+b.revenue+floor+escrowed[a]+surplus[a];
        if(_held(a)<held || held<committed)return(false,0);
        return(true,held-committed);
`}    }
    function _free(address a,uint256 floor) private view returns(uint256 free){
        (,free)=_coverage(a,floor);
    }
    function getAvailableLiquidity(address a) public view stable returns(uint256){return _free(a,_policy(a).limits[0]);}
    function getAssetData(address a) external view returns(uint256 totalDeposited,uint256 available,uint256 locked,uint256 pendingSettlement,uint256 feesEarned){
        Book storage b=_book(a);
        return (b.deposits,getAvailableLiquidity(a),b.locked,b.pending,b.earned);
    }
    function emergency(address a) external view stable returns(bool){return _free(a,0)<=_policy(a).limits[2];}
    function _pull(address a,uint256 n) private {
        require(n!=0${c.unlimited?'':' && n<=_policy(a).single'});
        _capital[a]+=n;
        ${native?`if(a==address(0)){require(msg.value==n);return;}
        require(msg.value==0);`:''}
        uint256 beforeBalance=_held(a);
        uint256 beforeUser=_balance(a,msg.sender);
        IERC20(a).safeTransferFrom(msg.sender,address(this),n);
        require(_held(a)==beforeBalance+n && _balance(a,msg.sender)+n==beforeUser);
    }
    function _push(address a,address to,uint256 n) private {
        Policy storage p=_policy(a);
        require(to!=address(this) && to!=address(0) && n>0${c.unlimited?'':' && n<=p.single'});
        _consume(dailyOut[a],n,p.limits[9]);
        uint256 beforeBalance=_held(a);
        require(beforeBalance>=_capital[a]);
        _capital[a]-=n;
        ${native?`if(a==address(0)){
            (bool ok,)=to.call{value:n}("");
            require(ok);
        }else`:''}{
            _tokenOut(a,to,n,beforeBalance);
        }
        ${native?'if(a==address(0))require(address(this).balance+n==beforeBalance);else ':''}_checkToken(a);
    }
    function _tokenOut(address a,address to,uint256 n,uint256 beforeFrom) private {
        IERC20 t=IERC20(a);
        uint256 beforeTo=_rawBalance(a,to);

        t.safeTransfer(to,n);
        require(_rawBalance(a,to)==beforeTo+n && _rawBalance(a,address(this))+n==beforeFrom);
    }
    function _deposit(address a,uint256 n) private open(8) nonReentrant {
        if(msg.sender!=owner)_checkRole(Role.Depositor);
        require(_policy(a).deposit && n<=_policy(a).limits[7]);
        ${c.arc?`if(msg.sender==owner && a==0x3600000000000000000000000000000000000000){
            require(n!=0 && msg.value==n*1e12);
            _capital[a]+=n;
        }else {require(msg.value==0);_pull(a,n);}`:native?'_pull(a,n);':'require(msg.value==0);_pull(a,n);'}
        _books[a].deposits+=n;
        emit Deposited(a,msg.sender,n);
    }
    function deposit(address a,uint256 n) external ${native?"payable ":""}{_deposit(a,n);}
    event Reconciled(address indexed asset,uint256 amount,bool fromSurplus);
    function reconcile(address a,uint256 n,bool excess) external governance open(264) {
        _delay();
        require((_policy(a).deposit || _closed(a)) && n>0 && n<=_policy(a).limits[7]);
        if(excess)surplus[a]-=n;else _capital[a]+=n;
        require(_held(a)>=_capital[a]);
        emit Reconciled(a,n,excess);
    }
    function recoverToken(address a,uint256 n) external governance open(272) nonReentrant {
        _delay();
        require(a.code.length>0 && ${c.unlimited?'!_policy(a).enrolled':'_policy(a).single==0'} && n>0${c.arc?' && a!=0x3600000000000000000000000000000000000000':''});
        _tokenOut(a,owner,n,_rawBalance(a,address(this)));
        emit Withdrawn(a,owner,n);
    }
    function fundCapital(address a,uint256 n) external payable {require(msg.sender==owner);_deposit(a,n);}
    function _withdrawal(address a,uint256 n) private view {
        require(_policy(a).withdraw && n<=_policy(a).limits[8]);
    }
    function _withdraw(address a,uint256 n) private governance open(16) nonReentrant {
        _withdrawal(a,n);require(n<=_free(a,_policy(a).limits[0]));
        _returnCapital(a,owner,n);
        emit Withdrawn(a,owner,n);
    }
    function withdraw(address a,uint256 n) external {_withdraw(a,n);}
${legacy.map(a=>['deposit','withdraw'].map(k=>'    function '+k+(a.symbol==='cirBTC'?'CirBTC':a.symbol)+'(uint256 amount) external { _'+k+'('+a.symbol.toUpperCase()+',amount); }').join('\n')).join('\n')}
    function rebalance(address a,address to,uint256 n) external only(Role.Rebalancer) open(32) nonReentrant {
        _withdrawal(a,n);require(!_closed(a) && destinations[to] && n<=_free(a,_policy(a).limits[1]));
        _returnCapital(a,to,n);
        emit Rebalanced(a,to,n);
    }
    function _returnCapital(address a,address to,uint256 n) private {
        _book(a).withdrawn+=n;
        _push(a,to,n);
    }
    function intent(bytes32 id) external view stable returns(Intent memory){
        Intent storage i=_intent(id);
        assembly ("memory-safe") {
            let out:=mload(0x40)
            // Two full address slots, four uints, proof, packed locked/operator, epoch.
            for {let j:=0} lt(j,7) {j:=add(j,1)} {mstore(add(out,mul(j,32)),sload(add(i.slot,j)))}
            let pair:=sload(add(i.slot,7))
            mstore(add(out,224),and(pair,1))
            mstore(add(out,256),and(shr(8,pair),sub(shl(160,1),1)))
            mstore(add(out,288),sload(add(i.slot,8)))
            return(out,320)
        }
    }
    function register(bytes32 id,address asset,address to,address operator,uint256 gross,uint256 fee,uint256 deadline)
        external stable returns(uint256 cap,uint256 version){
        _onlyEvidence();require( _statusOf(id)==State.None);
        Policy storage p=_policy(asset);
        Intent storage i=_intent(id);
        intents[id].asset=asset;i.beneficiary=to;i.gross=gross;i.fee=fee;
        i.net=gross-fee;i.deadline=deadline;i.operator=operator;i.epoch=generation;
        require(deadline<=block.timestamp+lifetime);
        if(operator==address(0)){
            _active(256);
            require(${c.unlimited?'p.enrolled':'p.single!=0'});
            _state[id]=State.Failed;
            emit IntentFailed(id,"recovery");
            return(0,0);
        }
        _active(1);
        require(p.fulfill && gross<=p.limits[5]);
        // Evidence validates exact application terms. Retain an independent upper bound here.
        require(fee<=${c.unlimited?'gross/10000*feeLimit+(gross%10000)*feeLimit/10000':'gross*feeLimit/10000'});
        outstanding[asset]++;
        _state[id]=State.Created;
        emit IntentCreated(id,to,asset,gross);
        return(p.limits[3],feeVersion);
    }
    function _release(bytes32 id,address a,bool paid) private {
        evidence.release(id,paid);
        outstanding[a]--;
    }
    function _created(bytes32 id,address asset,uint256 amount) private view returns(Intent storage i){
        i=_intent(id);
        require(_statusOf(id)==State.Created && i.asset==asset && i.gross==amount);
    }
    function _operator(Intent storage i) private view {
        require(i.operator==msg.sender && i.epoch==generation && block.timestamp<=i.deadline);
    }
    function lockLiquidity(address asset,uint256 amount,bytes32 intentId) external only(Role.Operator) open(2) nonReentrant {
        Intent storage i=_created(intentId,asset,amount);
        _operator(i);
        require(!i.locked && amount<=_free(asset,_policy(asset).limits[0]));
        Book storage b=_book(asset);
        require(b.locked+b.pending+amount<=_policy(asset).limits[3]);
        i.locked=true;
        b.locked+=amount;
        emit LiquidityLocked(asset,amount,intentId);
    }
    function unlockLiquidity(address asset,uint256 amount,bytes32 intentId) external open(256) nonReentrant {
        Intent storage i=_created(intentId,asset,amount);
        require(msg.sender==owner || _hasRole(Role.Admin,msg.sender) || block.timestamp>i.deadline || i.epoch!=generation);
        if(i.locked){
            _book(asset).locked-=amount;
            i.locked=false;
            emit LiquidityUnlocked(asset,amount,intentId);
        }
        if(msg.sender==owner)_receipt();
        _release(intentId,asset,false);
        _state[intentId]=State.Failed;
        emit IntentFailed(intentId,block.timestamp>i.deadline?"expired":"cancelled");
    }
    function fulfillAndPay(address asset,uint256 amount,bytes32 intentId,address recipient) external {
        _pay(asset,amount,0,intentId,recipient);
    }
    function fulfillAndPayWithFee(address asset,uint256 grossAmount,uint256 feeAmount,bytes32 intentId,address recipient) external {
        _pay(asset,grossAmount,feeAmount,intentId,recipient);
    }
    function _pay(address a,uint256 gross,uint256 fee,bytes32 id,address to) private only(Role.Operator) open(4) nonReentrant {
        Intent storage i=_created(id,a,gross);
        _operator(i);
        require(i.locked && i.fee==fee && i.beneficiary==to);
        Policy storage p=_policy(a);
        Book storage b=_book(a);
        (bool covered,)=_coverage(a,p.limits[0]);
        require(covered);
        _consume(dailyPaid[a],gross,p.limits[6]);
        require((b.pending+=gross)<=p.limits[4]);
        b.locked-=gross;
        b.payments+=i.net;
        b.retained+=fee;${c.unlimited?`
        // Reserve counter headroom for every pending reimbursement and fee.
        require(b.pending<=type(uint256).max-b.reimbursed && b.retained<=type(uint256).max-b.earned);`:''}
        _progress[id].paidAt=block.timestamp;
        _resolution(id).status=Resolution.Due;
        evidence.charge(id);
        _state[id]=State.Fulfilled;
        i.locked=false;
        _push(a,to,i.net);
        emit IntentFulfilled(id,to,a,i.net);
    }
${settlement(c)}
}`;
}

return {vault};
})();
const m73=(()=>{
// generator.js
const {capsule}=m64;
const {allowed}=m55;
const {routes,destination,pairs}=m1;
const {governance}=m67;
const {vault}=m72;

// Arc contract directory. Addresses are chain-scoped, including testnet.
const arc={
  5042:['0xbEf5f6d51CB62b58e6A8f77868681825C6fe21c1','0x171A4217b86A807A64eB94757Db6849fb4bDbAA0',
    '0x81D40F21F12A8F0E3252Bccb954D722d4c464B64','0x28b5a0e9C621a5BadaA536219b3a228C8168cf5d','0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48'],
  5042002:['0x89B50855Aa3bE2F677cD6303Cec089B5F319D72a','0xf0C4a4CE82A5746AbAAd9425360Ab04fbBA432BF',
    '0xE737e5cEBEEBa77EFE34D4aa090756590b1CE275','0x8FE6B999Dc680CcFDD5Bf7EB0974218be2542DAA','0x1c7d4b196cb0c7b01d743fbc6116a902379c7238']
};
const usdc='0x3600000000000000000000000000000000000000';
const modules=['Turbo Bridge','Settlement','Payment Links','Invoices','Send Assets','MultiSend','Crosschain'];
const risk=['minimum','target','emergency','exposure','single','daily','maxPending','maxPayment','dailyPayments'];
const permissions=['Admin','Guardian','Depositor','Operator','Settlement','Rebalancer'];
function profile(chain){
  if(!arc[chain])return [];
  return [usdc,...arc[chain].slice(0,2)].map((token,i)=>({
    symbol:['USDC','EURC','cirBTC'][i],token,decimals:[6,6,8][i],deposit:true,withdraw:true,fulfill:i===0,
    fees:Object.fromEntries(modules.map((k,j)=>[k,[100,5,200,200,20,20,10][j]]))
  }));
}
function check(ok,message){if(!ok)throw Error(message);}
function number(n,label,max=2n**128n-1n,min=0){
  check(/^(0|[1-9][0-9]{0,77})$/.test(String(n)) && (!Number.isInteger(n)||Number.isSafeInteger(n)) &&
    BigInt(n)>=min && BigInt(n)<=max,label+' must be an integer between '+min+' and '+max);
  return BigInt(n);
}
const UINT256=(1n<<256n)-1n;
function units(value,decimals,wide=false){
  const [whole,frac='']=String(value).split('.');
  check(typeof value==='string' && /^(0|[1-9][0-9]*)(\.[0-9]+)?$/.test(value) && frac.length<=decimals,'Enter a positive decimal amount with at most '+decimals+' decimal places, or 0');
  return number(BigInt(whole+frac.padEnd(decimals,'0')),'Token amount',wide?UINT256:undefined);
}
function arcUnits(native){
  const wei=number(native,'Native units',2n**256n-1n);
  return {units:wei/1000000000000n,dust:wei%1000000000000n};
}
function address(x){
  const v=String(x||'').trim();
  check(/^0x[0-9a-fA-F]{40}$/.test(v) && BigInt(v)>65535n && !/^0x(.)\1{39}$/i.test(v),'Enter a nonzero public address, without placeholders: '+v);
  return ethers.utils.getAddress(v);
}
function unique(items,label){check(items.length===new Set(items).size,'Duplicate '+label);return items;}
function lines(input){return String(input||'').trim().split(/\n/).map(s=>s.trim()).filter(Boolean);}
function dependencies(oz){
  const paths=['token/ERC20/IERC20','utils/introspection/IERC165','interfaces/IERC1363','token/ERC20/utils/SafeERC20','utils/ReentrancyGuard','utils/cryptography/ECDSA'];
  return paths.map(p=>oz['@openzeppelin/contracts/'+p+'.sol'].replace(/^(\/\/ SPDX-License-Identifier:|pragma solidity |import ).*$/gm,'').trim()).join('\n\n');
}
function policy(a,c){
  const s=a.symbol;
  check(/^[A-Za-z][A-Za-z0-9_]{0,15}$/.test(s),'Invalid asset symbol');
  const native=a.native===true;
  check(!native||!c.arc,'Arc uses only ERC-20 USDC for vault accounting');
  const token=native?'address(0)':address(a.token);
  const decimals=Number(number(a.decimals,s+' decimals',36));
  check(!native||decimals===18,'Native assets use 18 decimals');
  const weth=destination(c.chain)?.extra.WETH;
  for(const t of profile(c.chain).concat(weth?[{...weth,symbol:"WETH"}]:[])){
    if(s.toLowerCase()===t.symbol.toLowerCase()||t.token.toLowerCase()===token.toLowerCase())
      check(s===t.symbol && token===t.token && decimals===t.decimals,'Use the verified '+t.symbol+' on this network');
  }
  const flags=[a.deposit,a.withdraw,a.fulfill];
  check(flags.every(v=>typeof v==='boolean') && (a.withdraw||a.fulfill),'Enable an exit for '+s);
  const limits=risk.map(k=>limitAmount(a[k],decimals,s+' '+k,c.unlimited));
  const withdrawal=c.unlimited?limitAmount(a.withdrawal||a.single,decimals,s+' withdrawal',true):limits[4];
  const structural=c.unlimited?undefined:limitAmount(a.structural||a.single,decimals,s+' structural transaction ceiling');
  check(c.unlimited||structural>=limits[4],s+': structural ceiling must cover the operating single limit');
  const [min,target,emergency,exposure,single,daily,pending,payment,cap]=limits;
  check(emergency<=min && min<=target && single>0n && withdrawal>0n && daily>=withdrawal && (!c.unlimited||daily>=payment) && pending<=exposure &&
    payment<=pending && (c.unlimited||payment<=single) && cap>=payment && (!a.fulfill||payment>0n),s+': check reserve order, exposure, per-operation and daily caps');
  const fees=Object.entries(a.fees).sort(([a],[b])=>a<b?-1:a>b?1:0).map(([k,v])=>{
    check(/^[A-Za-z][A-Za-z0-9 _-]{0,31}$/.test(k),'Invalid fee module');
    return [k,number(v,k,c.cap)];
  });
  check(fees.length<=16,'At most 16 fee modules per asset');
  return {symbol:s,token,native,withdrawal,structural,values:[decimals,...flags,...limits],fees};
}
function limitAmount(value,decimals,label,wide=false){
  try{return units(value,decimals,wide);}
  catch{throw Error(label+': enter a non-negative token amount with at most '+decimals+' decimal places. Do not enter scaled units.');}
}
function tokenRows(input){
  const known=profile(Number(input.chain)),wide=input.capacity==='unlimited';
  return lines(input.tokens).map((line,i)=>{
    const label='Accepted Tokens row '+(i+1);
    const [a,...cols]=line.split(/\s+/);
    let v;
    try{v=address(a);}catch{throw Error(label+': invalid token address');}
    const token=known.find(t=>t.token===v);
    check(!known.length||v!==usdc,label+': Arc USDC uses the native limits only');
    const legacy=cols.length===2;
    check(!wide||cols.length!==5,label+': remove both fixed ceilings in Unlimited mode');
    check(legacy||cols.length===3||cols.length===5,label+': use address decimals single daily [hardSingle hardDaily]');
    const dec=legacy?(token?.decimals??255):Number(number(cols.shift(),label+' decimals',36));
    check(!token||dec===token.decimals,label+': '+token?.symbol+' requires '+token?.decimals+' decimals');
    const [one,day,upper=one,total=day]=cols.map((x,j)=>legacy?number(x,label+' legacy base units',wide?UINT256:undefined):limitAmount(x,dec,label+' '+['transaction','daily','hard transaction','hard daily'][j],wide));
    check(one>0n&&day>=one&&upper>=one&&total>=day&&total>=upper,label+': check transaction, daily and safety ceilings');
    return [v,one,day,dec,upper,total];
  });
}
function generate(input,oz){
  check(input.capacity===undefined || ['fixed','unlimited'].includes(input.capacity),'Choose a valid financial capacity mode');
  const c={unlimited:input.capacity==='unlimited',name:input.name,chain:Number(number(input.chain,'Chain ID',Number.MAX_SAFE_INTEGER,1))};
  c.arc=!!arc[c.chain];
  c.authority='ContractForge Governance V4.6 '+(c.unlimited?'Unlimited':'Fixed');
  c.amountType=c.unlimited?'uint256':'uint128';
  check(input.confirmed===true,'Review and confirm all public addresses');
  check(/^[A-Z][A-Za-z0-9_]{0,62}$/.test(c.name)&&!['ICandidate','IGovernanceProfile','IVaultLink','IEvidenceLink','ICircleTokens','IRouteBook','IRouteAuthority','TreasuryRouteRegistry','ISignedOrigin','Brake','IReview','ITokenDecimals','IAuthority','ITreasuryTarget','Order','TreasuryEvidence','ECDSA','Receipt','Domain','Resolution','Reconciliation','IERC20','IERC165','IERC1363','SafeERC20','ReentrancyGuard','IMetadata','ITransmitter','Policy','Intent','Book','State','Role','Action','Proposal'].includes(c.name),'Use a unique Solidity name starting with a capital letter');
  let body;
  if(input.kind==='governance'){
    c.signers=unique(lines(input.signers).map(address),'signer');
    check(c.signers.length<=32,'At most 32 signers');
    c.threshold=number(input.threshold,'Threshold',c.signers.length,2);
    c.guardian=address(input.guardian);
    check(!c.signers.includes(c.guardian),'Use a separate guardian');
    c.delay=number(input.delay,'Timelock',2592000,60);
    c.ttl=number(input.ttl,'Lifetime',31536000,c.delay+1n);
    c.max=limitAmount(input.max,18,'Native transaction cap',c.unlimited);
    c.daily=limitAmount(input.daily,18,'Native daily cap',c.unlimited);
    if(!c.unlimited){
      c.hardMax=limitAmount(input.hardMax||input.max,18,'Native transaction ceiling');
      c.hardDaily=limitAmount(input.hardDaily||input.daily,18,'Native daily ceiling');
      c.newCap=number(input.newCap||'1000000','Future token daily ceiling in whole tokens',10n**30n,1);
    }
    c.rolling=input.rolling===true;
    check(c.max>0n && c.daily>=c.max,'Native daily cap must cover the positive transaction cap');
    check(c.unlimited||(c.hardMax>=c.max && c.hardDaily>=c.daily && c.hardDaily>=c.hardMax),'Native safety ceilings must cover both limits');
    c.tokens=tokenRows(input);
    unique(c.tokens.map(t=>t[0]),'token');
    c.routes=lines(input.routes).map(line=>{
      const [t,k,...extra]=line.split(/\s+/), v=address(t);
      check(!extra.length && /^0x[a-fA-F0-9]{8}$/.test(k) && allowed(k,c.unlimited) &&
        !c.tokens.some(([a])=>v===a) && !(c.arc&&v===usdc),'Invalid route or reserved selector');
      return [v,k.toLowerCase()];
    });
    unique(c.routes.map(t=>t.join()),'route');
    check(c.tokens.length<=16 && c.routes.length<=64,'Too many tokens or routes');
    body=governance(c);
  }else{
    check(input.kind==='vault','Unknown treasury mode');
    c.linked=input.linked===true;
    c.contractOwner=c.unlimited||c.linked||input.contractOwner===true;
    c.owner=c.linked?'initialGovernance':address(input.owner);
    c.roles=permissions.flatMap(k=>lines(input[k]).map(v=>[k,address(v)]));
    for(const key of permissions.slice(0,5))check(c.roles.some(([k])=>k===key),'Enter '+key+' address');
    unique(c.roles.map(t=>t[1]),'role address');
    check(!c.roles.some(t=>t[1]===c.owner),'Owner must be separate from operational roles');
    c.verifiers=unique(lines(input.verifiers).map(address),'verifier');
    check(c.verifiers.length>=2 && c.verifiers.length<=8 && c.verifiers.every(a=>a!==c.owner && !c.roles.some(t=>t[1]===a)),'Use 2–8 independent financial verifiers, separate from operational roles');
    c.quorum=number(input.quorum,'Verifier quorum',c.verifiers.length,2);
    c.emitters=lines(input.emitters).map(line=>{
      const [id,emitter,...extra]=line.split(/\s+/);
      check(!extra.length,'Use source chain and event emitter per line');
      return [number(id,'Origin chain',Number.MAX_SAFE_INTEGER,1),address(emitter)];
    });
    check(c.emitters.length<=16,'At most 16 source emitters');
    unique(c.emitters.map(t=>t[0]),'source chain');
    c.destinations=unique(lines(input.destinations).map(address),'destination');
    check(c.roles.length<=32 && c.destinations.length<=32 && (!!c.destinations.length===c.roles.some(([k])=>k==='Rebalancer')),'Pair rebalancers with approved destinations (up to 32 entries)');
    c.cap=number(input.cap,'Initial operational fee limit',2000);
    c.absoluteFee=number(input.absoluteFee===''||input.absoluteFee==null?input.cap:input.absoluteFee,'Absolute structural fee ceiling',2000,c.cap);
    c.rolling=input.rolling===true;
    c.life=number(input.life,'Intent lifetime',2592000,1);
    check(input.assets.length>0 && input.assets.length<=8,'Choose 1–8 assets');
    c.assets=input.assets.map(a=>policy(a,c));
    unique(c.assets.map(a=>a.token),'asset');
    unique(c.assets.map(a=>a.symbol.toUpperCase()),'symbol');
    c.policyDelay=number(input.policyDelay??86400,'Policy delay',2592000,3600);
    c.cctp=input.cctp===true;
    if(c.cctp){
      c.contractOwner=true;
      check(c.arc && c.assets.some(a=>a.token===usdc),'CCTP requires the Arc USDC asset');
      [c.transmitter,c.messenger]=arc[c.chain].slice(2,4).map(address);
      const selected=unique(input.domains??[0],'CCTP domain');
      c.sources=routes(c.chain).filter(r=>selected.includes(r.domain));
      c.fast=unique(input.fastDomains??[],'Fast domain');
      check(c.fast.every(d=>c.sources.some(r=>r.domain===d&&r.fast)),'Fast requires an eligible selected source');
      c.routeCap=limitAmount(input.routeCap||input.assets.find(a=>a.symbol==='USDC').exposure,6,'USDC route exposure',c.unlimited);
      check(c.routeCap>0n,'USDC route exposure must be positive');
      c.mask=c.sources.reduce((mask,r)=>mask|(1n<<BigInt(r.domain)),0n);
      c.fastMask=c.fast.reduce((mask,d)=>mask|(1n<<BigInt(d)),0n);
      check(c.sources.length>0 && c.sources.length===selected.length,'Choose at least one listed EVM origin');
    }
    // A blank list denies ingress until a scoped policy is approved.
    body=vault(c);
  }
  const code='// SPDX-License-Identifier: MIT\n// ContractForge '+'T4.6'+' | maturity: experimental | NOT AUDITED\npragma solidity ^0.8.24;\n\n// OpenZeppelin Contracts 5.4.0 (MIT)\n'+capsule(input)+'\n'+dependencies(oz)+'\n'+body+'\n';
  const labTokens=c.tokens?.map(([a,,,d])=>[a,d])||c.assets?.filter(a=>!a.native).map(a=>[a.token,a.values[0]])||[];
  const labEndpoints=c.cctp?[c.messenger,c.transmitter]:[];
  const roles=c.signers?{signers:c.signers,guardian:c.guardian,threshold:String(c.threshold),delay:String(c.delay),ttl:String(c.ttl)}:undefined;
  const operations=c.roles?[...c.roles.map(x=>x[1]),...c.verifiers]:[];
  return {roles,operations,initialOwner:!c.linked&&(c.cctp||c.unlimited)&&c.owner||undefined,name:c.name,capacity:c.unlimited?'unlimited':'fixed',code,labTokens,labEndpoints,template:'treasury-'+input.kind,problems:[],chain:c.chain};
}

return {arc,modules,risk,permissions,profile,units,arcUnits,limitAmount,tokenRows,generate};
})();
const m74=(()=>{
// backup.js
// Only public constructor and policy fields belong in a portable Solidity file.
// Keep drafts, workspace state, live route responses and confirmations out.
function backup(input){
  const wide=input.capacity==='unlimited';
  const out={kind:input.kind,name:input.name,chain:Number(input.chain),
    capacity:wide?'unlimited':'fixed',rolling:!!input.rolling};
  const copy=(target,obj,keys)=>{
    for(const k of keys)target[k]=String(obj[k]??'');
  };
  if(input.kind==='governance'){
    copy(out,input,['threshold','delay','ttl','guardian','signers','tokens','routes','max','daily']);
    if(!wide)copy(out,input,['hardMax','hardDaily','newCap']);
  }else{
    copy(out,input,['life','cap','verifiers','quorum','emitters','destinations','Admin','Guardian','Depositor','Operator','Settlement','Rebalancer']);
    out.policyDelay=String(input.policyDelay??86400);
    out.absoluteFee=String(input.absoluteFee||input.cap);
    out.linked=input.linked===true;
    out.contractOwner=wide||input.contractOwner===true;
    if(!out.linked)out.owner=input.owner;
    out.cctp=input.cctp===true;
    if(out.cctp){
      out.domains=[...(input.domains??[0])].sort((a,b)=>a-b);
      out.fastDomains=[...(input.fastDomains??[])].sort((a,b)=>a-b);
      out.routeCap=String(input.routeCap||input.assets.find(a=>a.symbol==='USDC').exposure);
    }
    out.assets=input.assets.map(a=>{
      const b={symbol:a.symbol,token:a.native?'':a.token,native:a.native===true,
        deposit:a.deposit,withdraw:a.withdraw,fulfill:a.fulfill};
      copy(b,a,['decimals','minimum','target','emergency','exposure','single','daily','maxPending','maxPayment','dailyPayments']);
      if(wide)b.withdrawal=String(a.withdrawal||a.single);
      else b.structural=String(a.structural||a.single);
      b.fees=Object.fromEntries(Object.keys(a.fees).sort().map(k=>[k,String(a.fees[k])]));
      return b;
    });
  }
  return out;
}
function capsule(input){
  const text=JSON.stringify(backup(input));
  return '// CF-Treasury-4.7 '+ethers.utils.base64.encode(ethers.utils.toUtf8Bytes(text));
}

return {backup,capsule};
})();
const m75=(()=>{
// sources.js
// Only an independently signed Order can reserve a non-Circle source.
// Arc stores policy on the existing directory to avoid duplicating code in Vault initcode.
function sources(directory,arc){
 return `
    struct Source {
        address emitter;
        address token;
        bytes32 service;
        bytes32 review;
        uint256 cap;
        bytes32 commitment;
    }
    mapping(uint256=>bool) public scopedChain;
    mapping(bytes32=>uint32) public sourceVersion;
    mapping(bytes32=>mapping(uint32=>Source)) public sources;
    mapping(bytes32=>uint256) public sourceExposure;
    mapping(bytes32=>bool) public suspended;
    mapping(bytes32=>uint32) private revisionOf;
    ${directory?`// Sequence numbers order on-chain policies even within the same block.
    uint256 private policySequence;
    mapping(bytes32=>uint256) private sourceBirth;`:''}
    event SourcePolicy(bytes32 indexed key,uint32 indexed version,uint256 chain,address asset,bytes32 application,bytes32 commitment);
    event SourceStopped(bytes32 indexed key,uint32 indexed version,bytes32 reason);

    function _key(uint256 chain,address asset,bytes32 app) private pure returns(bytes32){
        return keccak256(abi.encode(chain,asset,app));
    }
    // Zero cap closes ingress. Existing signed reservations keep the original commitment.
    function configureSource(uint256 chain,address asset,bytes32 app,bytes32 service,address remote,address token,
        uint256 cap,bytes32 review,uint32 previous) external ${directory?'':'policy'} {
        ${directory?`require(msg.sender==governor() && authorityVault!=address(0));
        controlReceipt=keccak256(abi.encode(controlReceipt,msg.sender,keccak256(msg.data)));`:
        'require(msg.sender.code.length!=0);'}
        require(chain!=0 && chain!=block.chainid && app!=0 && service!=0 && review!=0);
        require(remote!=address(0) && token!=address(0));
        ${arc?'require(asset!=0x3600000000000000000000000000000000000000);':''}
        bytes32 k=_key(chain,asset,app);
        require(previous==sourceVersion[k]);
        scopedChain[chain]=true;
        uint32 version=++sourceVersion[k];
        Source storage p=sources[k][version];
        p.emitter=remote;p.token=token;p.service=service;p.review=review;p.cap=cap;
        p.commitment=keccak256(abi.encode(block.chainid,address(this),k,version,keccak256(msg.data)));
        revisionOf[p.commitment]=version;
        ${directory?'sourceBirth[p.commitment]=++policySequence;':''}
        suspended[k]=false;
        emit SourcePolicy(k,version,chain,asset,app,p.commitment);
    }
    function suspendSource(bytes32 k,bytes32 reason) external {
        ${directory?`require(authorityVault!=address(0) && IVaultLink(authorityVault).roles(1,msg.sender));`:
        'require(IReview(vault).roles(1,msg.sender));'}
        require(sourceVersion[k]!=0 && reason!=0 && !suspended[k]);
        suspended[k]=true;
        ++sourceVersion[k]; // invalidate any expansion proposed before the incident
        emit SourceStopped(k,sourceVersion[k],reason);
    }
    function _source(Order memory o,bool add) private returns(bool historical) {
        bytes32 k=_key(o.sourceChain,o.asset,o.application);
        if(!add){
            ${directory?'if(o.payloadHash!=0)require(IVaultLink(authorityVault).evidence()==msg.sender);':''}
            if(o.payloadHash!=0)sourceExposure[k]-=o.gross;
            return false;
        }
        uint32 version=sourceVersion[k];
        // Historical commitments can only open a reviewed escrow instruction.
        // They cannot grant a reservation, payment or active exposure.
        bool recovery=o.operator==address(0);
        if(recovery && o.payloadHash!=0){
            uint32 prior=revisionOf[o.payloadHash];
            require(prior!=0);
            historical=prior!=version || suspended[k];
            version=prior;
        }
        if(version==0 || (recovery && o.payloadHash==0)){
            require((recovery || !scopedChain[o.sourceChain]) && o.payloadHash==0 && o.emitter!=address(0) && o.emitter==${directory?'ISignedOrigin(msg.sender).emitter(o.sourceChain)':'emitter[o.sourceChain]'});
            return scopedChain[o.sourceChain];
        }
        ${directory?'require(IVaultLink(authorityVault).evidence()==msg.sender);':''}
        Source storage p=sources[k][version];
        require((historical || !suspended[k]) && p.cap!=0 && p.commitment==o.payloadHash && p.emitter==o.emitter && p.token==o.sourceToken);
        if(o.operator!=address(0))require((sourceExposure[k]+=o.gross)<=p.cap);
    }`;
}

return {sources};
})();
const m76=(()=>{
// registry.js
const {sources}=m75;
const {routes,service,pairs,destination}=m1;

const schema='Order(bytes32 id,uint256 sourceChain,uint32 source,address sourceToken,address sourceSender,bytes32 sourceTx,uint256 logIndex,address asset,address beneficiary,uint256 gross,uint256 fee,uint256 net,uint256 deadline,bytes32 nonce,bytes32 application,uint256 burnAmount,uint256 maxFee,uint256 epoch,address emitter,address operator,bytes32 circleNonce,uint32 routeVersion,uint32 finality,bytes32 payloadHash)';
const orderType='struct Order {\n    '+schema.slice(6,-1).split(',').join(';\n    ')+';\n}';
const registryInterface=c=>`
interface IRouteAuthority { function directory() external view returns(address); }
interface IRouteBook {
    function governor() external view returns(address);
    function checkSuccessor(address vault,address next,bool accept) external returns(bytes32 reviewed);
    function destinationChain() external view returns(uint256);
    function verifyQuorum(bytes32 d,bytes calldata sig) external view returns(address);
    function seed(uint256 selected,uint256 fast,uint256 cap) external;
    function change(uint32 d,address a,uint32 version,${c.amountType} cap,uint8 action,bool fast) external;
    function legacy(uint32 d) external view returns(uint256,address,address,bool);
    function status(uint32 d,address a) external view returns(uint32,uint8);
    function reserve(bytes32 id) external returns(bool historical);
    function release(bytes32 id) external;
    function validate(bytes32 id,bytes calldata m,address vault) external view returns(uint256,bytes32);
}`;

// Created by Governance on Arc. Each Evidence instance has a private namespace keyed by
// msg.sender. The directory has no call, approval, callback receiver or asset withdrawal API.
// Both directory and standalone profiles use this exact handover predicate.
function successor(directory){
 return `
    mapping(bytes32=>bool) private endorsed;
    event Endorsed(bytes32 indexed digest);
    function _subject(address next) private view returns(bytes32 key){
        address b=${directory?'authorityVault':'vault'};
        ${directory?'IVaultLink':'IReview'} v=${directory?'IVaultLink':'IReview'}(b);
        address old=v.owner();
        ${directory?'IGovernanceProfile':'ICandidate'} candidate=${directory?'IGovernanceProfile':'ICandidate'}(next);
        require(next.code.length>0 && v.stops()&63==63);
        require(candidate.DELAY()>=${directory?'IGovernanceProfile':'ICandidate'}(old).DELAY());
        require(candidate.treasuryAuthority()==${directory?'IGovernanceProfile':'ICandidate'}(old).treasuryAuthority());
        require(candidate.threshold()>=2 && candidate.threshold()<=candidate.count() && candidate.count()<=32 && !candidate.paused());
        return keccak256(abi.encode("handover",block.chainid,b,old,next,next.codehash,v.permissionEpoch(),candidate.governanceProfile()));
    }
    // The report is scheduled by the outgoing multisig. A separate financial
    // quorum and Admin attest its exact post-review digest before nomination.
    function endorsement(address next) public view returns(bytes32){
        bytes32 key=_subject(next);
        bytes32 report=${directory?'IEvidenceLink(IVaultLink(authorityVault).evidence()).reviews(key)':'reviews[key]'};
        require(report!=0);
        return keccak256(abi.encode("ContractForge handover 4.7",address(this),key,report));
    }
    function endorse(address next,bytes calldata signatures) external {
        bytes32 d=endorsement(next);
        ${directory?`IVaultLink v=IVaultLink(authorityVault);
        require(v.roles(0,_verify(v.evidence(),d,signatures)));`:'require(_role(0,_verifyQuorum(d,signatures)));'}
        endorsed[d]=true;
        emit Endorsed(d);
    }
    function _approved(address next,bool accept) private returns(bytes32) {
        bytes32 d=endorsement(next);
        require(endorsed[d]);
        if(accept)delete endorsed[d];
        return _subject(next);
    }`;
}
const candidateProfile=`
    function governanceProfile() external view returns(bytes32);
    function treasuryAuthority() external view returns(bytes32);
    function DELAY() external view returns(uint256);`;

function registry(c){
 const check=ethers.utils.getAddress;
 const usdc=destination(c.chain);
 return `
${orderType}
interface IGovernanceProfile {
    ${candidateProfile}
    function threshold() external view returns(uint256);
    function count() external view returns(uint256);
    function paused() external view returns(bool);
}
interface IVaultLink {
    function permissionEpoch() external view returns(uint256);
    function stops() external view returns(uint256);
    function roles(uint8,address) external view returns(bool);
    function owner() external view returns(address);
    function evidence() external view returns(address);
}
interface IEvidenceLink {
    function reviews(bytes32 key) external view returns(bytes32);
    function registry() external view returns(address);
    function vault() external view returns(address);
}
interface ICircleTokens {
    function resolveTokenAddress(bytes32 tokenId) external view returns(address);
    function resolveTokenManager(bytes32 tokenId) external view returns(address);
}
interface ISignedOrigin {function emitter(uint256 chain) external view returns(address);function threshold() external view returns(uint256);function verifier(address who) external view returns(bool);function order(bytes32 id) external view returns(Order memory);}
contract TreasuryRouteRegistry {
    ${sources(true,true)}
    uint256 public constant destinationChain=${c.chain};
    address private constant USD=0x3600000000000000000000000000000000000000;
    address private constant TM=${check(usdc.messenger)};
    address private constant SERVICE=${check(service(c.chain))};
    struct Network {uint256 chain;address token;address messenger;address transmitter;bool fast;}
    struct Pair {address token;bytes32 tokenId;uint8 decimals;}
    struct Revision {${c.amountType} cap;uint64 activated;bool fast;bytes32 identity;}
    struct Lane {uint32 version;uint8 state;bool isolated;uint256 gross;uint256 firstCircle;mapping(uint32=>Revision) revisions;mapping(uint32=>bytes32) managerPin;}
    mapping(uint32=>Network) public networks;
    mapping(uint256=>bool) private chainUsed;
    mapping(uint256=>uint32) private domainOf;
    address private founder;
    address public authorityVault;
    bytes32 private authorityCode;
    bytes32 private vaultCode;
    event AuthorityBound(address indexed vault, address indexed governance, bytes32 fingerprint);
    // Only a governed, one-time opt-in can anchor registry admission to a Vault.
    // Resolve the current owner on every admission, including after migration.
    ${successor(true)}
    function governor() public view returns(address current){
        if(authorityVault==address(0))return founder;
        require(authorityVault.codehash==vaultCode);
        current=IVaultLink(authorityVault).owner();
        require(current.codehash==authorityCode);
    }
    function bindVault(address vault) external {
        require(authorityVault==address(0) && msg.sender==founder && IVaultLink(vault).owner()==founder);
        address e=IVaultLink(vault).evidence();
        require(seeded[e] && IEvidenceLink(e).vault()==vault && IEvidenceLink(e).registry()==address(this));
        authorityVault=vault;
        vaultCode=vault.codehash;
        authorityCode=msg.sender.codehash;
        controlReceipt=keccak256(abi.encode(controlReceipt,msg.sender,keccak256(msg.data)));
        emit AuthorityBound(vault,msg.sender,authorityCode);
        delete founder;
    }
    function checkSuccessor(address vault,address next,bool accept) external returns(bytes32 reviewed) {
        require(vault==authorityVault && vault!=address(0) && next.code.length!=0);
        require(next!=governor() && IVaultLink(vault).evidence()==msg.sender);
        require(IGovernanceProfile(next).threshold()>=IGovernanceProfile(governor()).threshold() && IGovernanceProfile(next).count()>=IGovernanceProfile(next).threshold());
        require(!IGovernanceProfile(next).paused());
        if(next.codehash!=authorityCode)reviewed=_approved(next,accept);
        // Only this Vault's original Evidence can advance the pin during atomic acceptance.
        if(accept){
            authorityCode=next.codehash;
            emit AuthorityBound(vault,next,authorityCode);
        }
    }
    bytes32 public controlReceipt;
    event NetworkAdded(uint32 indexed domain,uint256 indexed chain,bytes32 indexed review,address token,address messenger,address transmitter);
    // The remote deployments cannot be introspected from Arc. Require an explicit
    // review record, a separate Lane approval, and quorum on every signed order.
    function admitDomain(uint32 domain,uint256 chain,address token,address messenger,address transmitter,bytes32 review) external {
        require(msg.sender==governor() && block.chainid==destinationChain && review!=0);
        // Explicit unsupported families, USYC-only BNB, Arc destination and CCTP broadcast domain.
        require(domain!=4 && domain!=5 && domain!=8 && domain!=9 && domain!=17 && domain!=25 && domain!=26 && domain!=27 && domain!=type(uint32).max);
        require(networks[domain].chain==0 && !chainUsed[chain] && chain!=0 && chain!=56 && chain!=97);
        require(messenger==TM && transmitter==${check(usdc.transmitter)});
        require(uint160(token)>65535 && uint160(messenger)>65535 && uint160(transmitter)>65535);
        require(token!=messenger && messenger!=transmitter && transmitter!=token);
        networks[domain]=Network(chain,token,messenger,transmitter,false);
        chainUsed[chain]=true;domainOf[chain]=domain;
        controlReceipt=keccak256(abi.encode(controlReceipt,msg.sender,keccak256(msg.data)));
        emit NetworkAdded(domain,chain,review,token,messenger,transmitter);
    }
    mapping(uint32=>mapping(address=>Pair)) public assets;
    event PairAdded(uint32 indexed domain,address indexed asset,bytes32 indexed tokenId,address source,bytes32 review);
    // Token IDs are permissionless. Governance must independently establish issuer,
    // remote token, manager policy, precision, liquidity and service availability.
    function admitPair(uint32 d,address asset,address source,bytes32 tokenId,uint8 decimals,bytes32 review) external {
        require(msg.sender==governor() && block.chainid==destinationChain && review!=0);
        require(networks[d].chain!=0 && assets[d][asset].token==address(0));
        require(asset!=USD && source!=networks[d].token && uint160(source)>65535 && tokenId!=0 && decimals<=36);
        Pair memory p=Pair(source,tokenId,decimals);
        _resolve(asset,p);
        assets[d][asset]=p;
        controlReceipt=keccak256(abi.encode(controlReceipt,msg.sender,keccak256(msg.data)));
        emit PairAdded(d,asset,tokenId,source,review);
    }
    function _resolve(address asset,Pair memory p) private view returns(bytes32){
        require(ICircleTokens(SERVICE).resolveTokenAddress(p.tokenId)==asset);
        address manager=ICircleTokens(SERVICE).resolveTokenManager(p.tokenId);
        require(manager.code.length>0);
        require(ITokenDecimals(asset).decimals()==p.decimals);
        return keccak256(abi.encode(manager,manager.codehash,SERVICE.codehash));
    }
    mapping(address=>mapping(uint32=>mapping(address=>Lane))) private lanes;
    mapping(address=>bool) private seeded;
    event LateReceiptPolicy(address indexed evidence,uint32 indexed domain,address indexed asset,bool isolated);
    event RouteChange(address indexed evidence,uint32 indexed domain,address indexed asset,uint32 version,uint8 state,uint256 cap,bool fast,bytes32 identity);
    function _standard(uint32 d,uint256 chain,address token,bool fast) private {
        _network(d,chain,token,TM,${check(usdc.transmitter)},fast);
    }
    function _network(uint32 d,uint256 chain,address token,address messenger,address transmitter,bool fast) private {
        domainOf[chain]=d;
        networks[d]=Network(chain,token,messenger,transmitter,fast);
    }
    function _pair(uint32 d,address a,address source,bytes32 id,uint8 precision) private {
        assets[d][a]=Pair(source,id,precision);
    }
    constructor(){
        require(block.chainid==destinationChain);
        founder=msg.sender;
        uint256[${routes(5042).length+routes(5042002).length+2}] memory known=[uint256(5042),5042002,${[...routes(5042),...routes(5042002)].map(x=>x.chain).join(',')}];
        for(uint256 i=0;i<known.length;++i)chainUsed[known[i]]=true;
${routes(c.chain).map(r=>check(r.messenger)===check(usdc.messenger)&&check(r.transmitter)===check(usdc.transmitter)?'        _standard('+[r.domain,r.chain,check(r.token),r.fast].join(',')+');':'        _network('+[r.domain,r.chain,check(r.token),check(r.messenger),check(r.transmitter),r.fast].join(',')+');').join('\n')}
${pairs(c.chain).map(p=>'        _pair('+[p.domain,check(p.token),check(p.source),p.tokenId,p.decimals].join(',')+');').join('\n')}
    }
    function isolated(address evidence,uint32 d,address asset) external view returns(bool){return lanes[evidence][d][asset].isolated;}
    function route(address evidence,uint32 domain,address asset,uint32 version) external view returns(Revision memory,uint32,uint8,uint256){
        Lane storage l=lanes[evidence][domain][asset];
        return(l.revisions[version],l.version,l.state,l.gross);
    }
    function status(uint32 d,address a) external view returns(uint32,uint8){
        Lane storage l=lanes[msg.sender][d][a];return(l.version,l.state);
    }
    function legacy(uint32 d) external view returns(uint256,address,address,bool){
        Network storage r=networks[d];
        return(r.chain,r.token,r.messenger,lanes[msg.sender][d][USD].state==1);
    }
    function seed(uint256 selected,uint256 fast,uint256 cap) external {
        require(!seeded[msg.sender]${c.unlimited?'':' && cap<=type(uint128).max'} && (fast & ~selected)==0);
        seeded[msg.sender]=true;
        for(uint32 d=0;selected!=0;++d){
            if((selected&1)!=0){
                _change(d,USD,0,${c.unlimited?'cap':'uint128(cap)'},0,(fast&1)!=0);
                _change(d,USD,1,0,1,false);
            }
            selected>>=1; fast>>=1;
        }
    }
    // 0 stage new revision, 1 activate, 2 suspend starts, 3 isolate mints, 4 retire.
    function change(uint32 d,address a,uint32 version,${c.amountType} cap,uint8 action,bool fast) external {
        require(seeded[msg.sender]);
        _change(d,a,version,cap,action,fast);
    }
    function _change(uint32 d,address a,uint32 version,${c.amountType} cap,uint8 action,bool fast) private {
        Network storage n=networks[d];
        Lane storage l=lanes[msg.sender][d][a];
        require(n.chain!=0 && version==l.version && action<=5);
        // Retirement is terminal for starts. A separate delayed vote can restore
        // late receipt handling without ever reopening authorizations.
        if(l.state==4){
            require(cap==0 && !fast && (action==3 || (action==5 && l.isolated)));
            l.isolated=action==3;
            emit LateReceiptPolicy(msg.sender,d,a,l.isolated);
            return;
        }
        require(action!=5);
        if(action==0){
            require(cap>0 && (!fast || (a==USD && n.fast)));
            Pair storage p=assets[d][a];
            if(a!=USD){
                require(p.token!=address(0));
                if(version==0)l.firstCircle=++policySequence;
                l.managerPin[version+1]=_resolve(a,p);
            }
            bytes32 lane=keccak256(abi.encode(block.chainid,address(this),msg.sender,d,a));
            bytes32 identity=keccak256(abi.encode(lane,n,p,cap,fast,version+1));
            l.revisions[++l.version]=Revision(cap,0,fast,identity);
            if(l.state!=3)l.state=2;
        }else{
            require(version!=0 && cap==0 && !fast);
            if(action==1){
                if(l.revisions[version].activated==0)l.revisions[version].activated=uint64(block.timestamp);
            }else if(action==4)require(l.gross==0);
            else require(l.state!=3 || action==3);
            if(action==3 || action==1)l.isolated=action==3;
            l.state=action;
        }
        Revision storage v=l.revisions[l.version];
        emit RouteChange(msg.sender,d,a,l.version,l.state,v.cap,v.fast,v.identity);
    }
    function reserve(bytes32 id) external returns(bool historical) {
        Order memory o=ISignedOrigin(msg.sender).order(id);
        Lane storage l=lanes[msg.sender][o.source][o.asset];
        Network storage n=networks[o.source];
        require(o.sourceChain!=destinationChain && o.sourceChain!=0 && o.sourceTx!=0);
        require(o.application!=0 && o.emitter!=address(0) && o.nonce!=0);
        require(o.sourceToken!=address(0) && o.sourceSender!=address(0));
        if(o.routeVersion==0){
            // Independent funded settlement is never an alternative ingress to a Circle lane.
            require(o.asset!=USD && o.finality==0 && o.circleNonce==0 && o.maxFee==0 && o.burnAmount==0);
            historical=_source(o,true);
            uint32 known=domainOf[o.sourceChain];
            if(networks[known].chain==o.sourceChain){
                require(o.source==known);
                if(l.version!=0){
                    // Escrow only. No exposure and no authority to receive a Circle message.
                    // Source must predate the first lane. A legacy emitter is constructor-bound.
                    require(o.operator==address(0) && l.firstCircle!=0);
                    if(o.payloadHash!=0)require(sourceBirth[o.payloadHash]!=0 && sourceBirth[o.payloadHash]<l.firstCircle);
                    return true;
                }
            }
            return historical;
        }
        Revision storage v=l.revisions[o.routeVersion];
        require(o.sourceChain==n.chain && !l.isolated);
        if(o.operator==address(0))require(v.activated!=0);
        else {
            require(l.state==1 && l.version==o.routeVersion);
            require((l.gross+=o.gross)<=v.cap);
        }
        require(o.finality==2000 || (o.finality==1000 && v.fast));
        if(o.asset==USD){
            require(o.emitter==n.messenger && o.sourceToken==n.token && o.payloadHash==0);
            require(o.burnAmount>=o.gross && o.maxFee<o.burnAmount && o.maxFee<=o.gross/10 && o.burnAmount-o.gross<=o.maxFee);
        }else{
            Pair storage p=assets[o.source][o.asset];
            require(l.managerPin[o.routeVersion]==_resolve(o.asset,p));
            require(o.emitter==SERVICE && o.sourceToken==p.token && o.payloadHash!=0);
            require(o.burnAmount==o.gross && o.maxFee==0);
        }
    }
    function release(bytes32 id) external {
        Order memory o=ISignedOrigin(msg.sender).order(id);
        if(o.routeVersion==0)_source(o,false);
        else lanes[msg.sender][o.source][o.asset].gross-=o.gross;
    }
    function _word(address a) private pure returns(bytes32){return bytes32(uint256(uint160(a)));}
    function validate(bytes32 id,bytes calldata m,address vault) external view returns(uint256,bytes32){
        Order memory o=ISignedOrigin(msg.sender).order(id);
        Lane storage l=lanes[msg.sender][o.source][o.asset];
        require(block.chainid==destinationChain && !l.isolated && l.revisions[o.routeVersion].identity!=0);
        require(uint32(bytes4(m[:4]))==1 && uint32(bytes4(m[4:8]))==o.source && uint32(bytes4(m[8:12]))==26);
        require(bytes32(m[44:76])==_word(o.emitter) && uint32(bytes4(m[140:144]))==o.finality);
        uint32 executed=uint32(bytes4(m[144:148]));
        require(executed==2000 || (o.finality==1000 && executed==1000));
        require(bytes32(m[108:140])==_word(vault));
        if(o.asset!=USD){
            require(l.managerPin[o.routeVersion]==_resolve(o.asset,assets[o.source][o.asset]));
            require(bytes32(m[76:108])==_word(SERVICE));
            require(m.length>148 && keccak256(m[148:])==o.payloadHash);
            return (o.gross,_callback(o));
        }
        require(m.length==408 && bytes32(m[76:108])==_word(TM));
        require(uint32(bytes4(m[148:152]))==1 && bytes32(m[152:184])==_word(o.sourceToken));
        require(bytes32(m[184:216])==_word(vault) && bytes32(m[376:408])==id);
        require(bytes32(m[248:280])==_word(o.sourceSender));
        uint256 charged=uint256(bytes32(m[312:344]));
        require(charged<=o.maxFee && uint256(bytes32(m[280:312]))==o.maxFee && uint256(bytes32(m[216:248]))==o.burnAmount);
        uint256 expiry=uint256(bytes32(m[344:376]));
        require(expiry==0 || expiry>block.number);
        return (o.burnAmount-charged,0);
    }
    function verifyQuorum(bytes32 d,bytes calldata sig) external view returns(address admin){
        return _verify(msg.sender,d,sig);
    }
    function _verify(address origin,bytes32 d,bytes calldata sig) private view returns(address admin){
        require(sig.length==65*(ISignedOrigin(origin).threshold()+1));
        admin=ECDSA.recover(d,sig[:65]);
        address previous=address(0);
        for(uint256 j=65;j<sig.length;j+=65){
            address current=ECDSA.recover(d,sig[j:j+65]);
            require(current>previous && current!=admin && ISignedOrigin(origin).verifier(current));
            previous=current;
        }
    }
    function _callback(Order memory o) private view returns(bytes32){
        return keccak256(abi.encodeWithSignature("executeWithCrossChainToken(uint32,bytes,bytes32,address,uint256,uint32,bytes)",
            o.source,abi.encodePacked(o.sourceSender),assets[o.source][o.asset].tokenId,o.asset,o.gross,uint32(2000),abi.encode(o.id)));
    }
}`;
}

return {schema,orderType,registryInterface,successor,candidateProfile,registry};
})();
const m77=(()=>{
// limits.js
// All UI amounts are strings. Legacy three-column rows are already in base units.
function governanceLimits(c){
 return `
    mapping(address=>uint256) public recognized;
    mapping(address=>bool) public enabled;
    mapping(address=>uint8) public precision;
${c.unlimited?`    mapping(bytes32=>bool) public recognizedReference;
`:`    mapping(address=>uint256) public absoluteSingle;
    mapping(address=>uint256) public absoluteDay;
    mapping(bytes32=>bool) public recognizedReference;
    mapping(address=>uint256) public hardSingle;
    mapping(address=>uint256) public hardDay;
`}    mapping(address=>bytes32) public fundingVault;
    struct Brake {${c.amountType} one;${c.amountType} day;uint256 until;}
    mapping(address=>Brake) public brake;
    ${c.unlimited?'event OperatingLimits(address indexed asset,uint256 one,uint256 day,bool enabled);':'event Limits(address indexed asset,uint256 one,uint256 day,uint256 hardOne,uint256 hardDaily,bool enabled);'}
    event Restricted(address indexed asset,uint256 one,uint256 day,uint256 until,bytes32 reason);
    event Recognized(address indexed asset,uint256 amount,bytes32 indexed referenceId);
    event Recovered(address indexed asset,address indexed to,uint256 amount);
    event Funding(address indexed vault,address indexed asset,uint256 debited,uint256 credited);
    event Destination(address indexed vault,bytes32 fingerprint);
    function _read(address a) private view returns(uint256){
        if(a==address(0))return address(this).balance;
        require(a.codehash==tokenCode[a] && ITokenDecimals(a).decimals()==precision[a]);
        return IERC20(a).balanceOf(address(this));
    }
    function unreconciled(address a) external view returns(uint256){
        uint256 balance=_read(a);
        return balance>recognized[a]?balance-recognized[a]:0;
    }
    function _set(address a,uint256 one,uint256 day,bool active) private {
        require(accepted[a] && one>0 && one<=day${c.unlimited?'':' && one<=hardSingle[a] && day<=hardDay[a]'});
        maximum[a]=one;daily[a]=day;enabled[a]=active;
        ${c.unlimited?'emit OperatingLimits(a,one,day,active);':'emit Limits(a,one,day,hardSingle[a],hardDay[a],active);'}
    }
    function _asset(address a,uint256 one,uint256 day,uint8 decimals${c.unlimited?'':',uint256 ceiling,uint256 period'}) private {
        require(!accepted[a] && a!=address(this) && fundingVault[a]==0 && scanned[a]==0);
        ${c.arc?'require(a!=ARC_USDC);':''}
        if(a!=address(0)){
            require(a.code.length!=0);
            uint8 actual=ITokenDecimals(a).decimals();
            require(actual<=36 && (decimals==255 || actual==decimals));
            precision[a]=actual;
            tokenCode[a]=a.codehash;
            _read(a);
        }else precision[a]=18;
${c.unlimited?'':`        require(ceiling<=period && period<=type(uint128).max);
        absoluteSingle[a]=ceiling; absoluteDay[a]=period;
        hardSingle[a]=ceiling; hardDay[a]=period;
`}        accepted[a]=true;
        _set(a,one,day,true);
    }
    function effective(address a) public view returns(uint256 one,uint256 day){
        if(!enabled[a])return(0,0);
        one=maximum[a];day=daily[a];
        Brake storage b=brake[a];
        if(block.timestamp<b.until){
            if(one>b.one)one=b.one;
            if(day>b.day)day=b.day;
        }
    }
    function restrict(address a,${c.amountType} one,${c.amountType} day,uint256 until,bytes32 reason) external nonReentrant {
        require(msg.sender==guardian && enabled[a] && reason!=0 && one<=day);
        (uint256 m,uint256 d)=effective(a);
        require(one<=m && day<=d && until>block.timestamp && until<=block.timestamp+3 days && until>=brake[a].until);
        brake[a]=Brake(one,day,until);
        emit Restricted(a,one,day,until,reason);
    }
    ${c.rolling?`// Include every overlapping hour. The oldest bucket is conservative by < 1 hour.
    function rollingSpent(address a) public view returns(uint256 total){
        uint256 h=block.timestamp/1 hours;
        for(uint256 j=0;j<=24 && j<=h;j++)total+=spent[a][h-j];
    }`:''}
    function _charge(address a,uint256 n) private {
        (uint256 one,uint256 day)=effective(a);
        require(n>0 && n<=one && _read(a)>=recognized[a]);
        recognized[a]-=n;
        ${c.rolling?'require(rollingSpent(a)+n<=day);spent[a][block.timestamp/1 hours]+=n;':'require((spent[a][block.timestamp/1 days]+=n)<=day);'}
    }
    mapping(address=>bool) public depositSource;
    event SourcePermission(address indexed source,bool enabled);
    event DepositCredit(address indexed source,address indexed token,bytes32 indexed ref,uint256 amount);
    // Only new, exact inflows from the caller. No data path to recognize donations.
    function creditDeposits(address a,uint256[] calldata amounts,bytes32[] calldata refs) external payable nonReentrant {
        require(!paused && depositSource[msg.sender] && enabled[a]);
        require(refs.length>0 && refs.length<=64 && refs.length==amounts.length);
        uint256 total;
        for(uint256 i=0;i<refs.length;++i){
            bytes32 ref=refs[i];
            require(ref!=0 && amounts[i]>0 && !recognizedReference[ref]);
            recognizedReference[ref]=true;
            total+=amounts[i];
            emit DepositCredit(msg.sender,a,ref,amounts[i]);
            emit Recognized(a,amounts[i],ref);
        }
        if(a==address(0))require(msg.value==total);
        else{
            require(msg.value==0);
            uint256 beforeVault=_read(a);
            uint256 beforeSender=IERC20(a).balanceOf(msg.sender);
            IERC20(a).safeTransferFrom(msg.sender,address(this),total);
            require(_read(a)==beforeVault+total && IERC20(a).balanceOf(msg.sender)+total==beforeSender);
        }
        require((recognized[a]+=total)<=_read(a));
    }
    function _policy(Proposal memory p) private {
        address a=p.target;Action k=p.action;
        ${c.arc?'':`if(k==Action.PairVault){
            require(a.code.length!=0 && ITreasuryTarget(a).owner()==address(this));
            require(pairedVault==address(0) || ITreasuryTarget(pairedVault).owner()!=address(this));
            _direct(a);
            pairedVault=a;
            _checkRoster();
            emit Paired(a);
            return;
        }`}
        if(k==Action.DepositSource){
            require(a!=address(0) && a!=address(this) && p.value<=1 && (!paused || p.value==0));
            depositSource[a]=p.value==1;
            emit SourcePermission(a,p.value==1);
        }else if(k==Action.Register){
${c.unlimited?`            require(p.data.length==64);
            (uint8 decimals,uint256 day)=abi.decode(p.data,(uint8,uint256));
            require(decimals<=36);
            _asset(a,p.value,day,decimals);
`:`            (uint8 decimals,uint256 day,uint256 ceiling,uint256 period)=abi.decode(p.data,(uint8,uint256,uint256,uint256));
            require(decimals<=36 && period<=${c.newCap} * uint256(10)**decimals);
            _asset(a,p.value,day,decimals,ceiling,period);
        }else if(k==Action.Ceilings){
            uint256 day=abi.decode(p.data,(uint256));
            require(p.value<=day && p.value<=absoluteSingle[a] && day<=absoluteDay[a]);
            hardSingle[a]=p.value;
            hardDay[a]=day;
            _set(a,maximum[a],daily[a],enabled[a]);
`}        }else if(k==Action.Configure){
            ${c.unlimited?'require(p.data.length==32);\n            ':''}_set(a,p.value,abi.decode(p.data,(uint256)),enabled[a]);
        }else if(k==Action.Activate){
            require(p.value<=1 && enabled[a]!=(p.value==1));
            // No debts accrue here. Unexecuted payments expire with this epoch.
            _read(a);
            _set(a,maximum[a],daily[a],p.value==1);
        }else if(k==Action.Recognize){
            require(accepted[a] && p.value>0 && (recognized[a]+=p.value)<=_read(a) && p.data.length==32 && bytes32(p.data)!=0);
            require(!recognizedReference[bytes32(p.data)]);
            recognizedReference[bytes32(p.data)]=true;
            emit Recognized(a,p.value,bytes32(p.data));
        }else if(k==Action.FundingRoute){
            require(p.value<=1 && !accepted[a] && a!=address(this));
            if(p.value==1){
                _direct(a);
                require(ITreasuryTarget(a).owner()==address(this));
                fundingVault[a]=a.codehash;
            }else delete fundingVault[a];
            emit Destination(a,fundingVault[a]);
        }else revert();
    }
    function _recover(Proposal memory p) private {
        address a=p.target;
        require(!accepted[a] && a!=address(this) && a.code.length>0 && p.value!=0);
        ${c.arc?'require(a!=ARC_USDC);':''}
        require(ITokenDecimals(a).decimals()<=36);
        _transfer(a,p.replacement,p.value);
        emit Recovered(a,p.replacement,p.value);
    }
    function _fund(Proposal memory p) private {
        address a=p.target;address dest=p.replacement;
        require(fundingVault[dest]!=0 && dest.codehash==fundingVault[dest]);
        ITreasuryTarget vault=ITreasuryTarget(dest);
        require(vault.owner()==address(this));
        uint256 n=p.value;
        _charge(a,n);
        address token=a;
        uint256 credit=n;
        ${c.arc?'if(a==address(0)){require(n%1e12==0);token=ARC_USDC;credit=n/1e12;}':''}
        uint256 beforeVault=vault.accounted(token);
        uint256 beforeBalance=vault.getVaultBalance(token);
        uint256 beforeFrom=_read(a);
        uint256 nativeBefore=dest.balance;
        if(a==address(0))vault.fundCapital{value:n}(token,credit);
        else{
            IERC20 t=IERC20(a);
            require(t.allowance(address(this),dest)==0);
            t.forceApprove(dest,n);
            require(t.allowance(address(this),dest)==n);
            vault.fundCapital(token,n);
            t.forceApprove(dest,0);
            require(t.allowance(address(this),dest)==0);
        }
        require(_read(a)+n==beforeFrom && vault.getVaultBalance(token)==beforeBalance+credit);
        if(a==address(0))require(dest.balance==nativeBefore+n);
        require(vault.accounted(token)==beforeVault+credit && dest.codehash==fundingVault[dest]);
        emit Funding(dest,a,n,credit);
    }`;
}

return {governanceLimits};
})();
const m78=(()=>{
// governance.js
const {registry}=m76;
const {governanceLimits}=m77;
const {controlMethods}=m55;
// No arbitrary self-execution. Only named governance actions can mutate the policy.
function governance(c) {
  return `
${c.arc?registry(c):''}
interface ITokenDecimals {function decimals() external view returns(uint8);}
interface ITreasuryTarget {
    function evidence() external view returns(address);
    function independent(address account) external view returns(bool);
    function verifier(address account) external view returns(bool);
    function getVaultBalance(address a) external view returns(uint256);
    function accounted(address a) external view returns(uint256);
    function fundCapital(address a,uint256 n) external payable;
    function controlReceipt() external view returns(bytes32);
    function owner() external view returns(address);
    function pendingOwner() external view returns(address);
    function isOperator(address) external view returns(bool);
    function authorizedDepositors(address) external view returns(bool);
    function turboFeeBps() external view returns(uint256);
    function broadPause() external view returns(bool);
    function stops() external view returns(uint256);
}
contract ${c.name} is ReentrancyGuard {
    using SafeERC20 for IERC20;
    enum Action { Transfer, Call, AddSigner, RemoveSigner, ReplaceSigner, Threshold, Route, Guardian, Resume, Register, Configure, Activate, Recognize, Recover, FundingRoute, Fund, Ceilings, DepositSource${c.arc?'':', PairVault'} }
    struct Proposal {
        Action action;
        address target;
        address replacement;
        uint256 value;
        bytes data;
        uint256 epoch;
        uint256 votes;
        uint256 ready;
        uint256 expires;
        address proposer;
        bool closed;
    }
    mapping(uint256 => Proposal) private proposals;
    mapping(uint256 => mapping(address => bool)) public approved;
    mapping(address => bool) public signer;
    mapping(address => mapping(bytes4 => bool)) public route;
    mapping(address=>mapping(bytes4=>bytes32)) public pinned;
    mapping(uint256=>bytes32) public proposedCode;
    mapping(uint256=>bytes32) public proposedReceipt;
    mapping(address=>bytes32) private scanned;
    mapping(address=>bytes32) public tokenCode;
    function treasuryAuthority() external pure returns(bytes32){return keccak256("${c.authority}");}
    mapping(address => bool) public accepted;
    mapping(address => mapping(uint256 => uint256)) public spent;
    mapping(address => uint256) public maximum;
    mapping(address => uint256) public daily;
    uint256 public epoch = 1;
    uint256 public threshold = ${c.threshold};
    uint256 public count;
    uint256 public sequence;
    address public guardian = ${c.guardian};
    bool public paused;
${c.unlimited?'    bool public constant UNLIMITED_STRUCTURAL_CAPACITY=true;\n':''}    bool public constant ROLLING=${c.rolling};
    uint256 public constant DELAY = ${c.delay};
    uint256 public constant TTL = ${c.ttl};
    event Proposed(uint256 indexed id, address indexed proposer, Action action, address target, address replacement, uint256 value, bytes data, uint256 epoch, uint256 expires);
    event Vote(uint256 indexed id, address indexed signer, bool approved, uint256 ready);
    event Cancelled(uint256 indexed id, address indexed by);
    event Executed(uint256 indexed id, address indexed by);
    event Policy(uint256 indexed epoch, uint256 threshold, uint256 count);
    event Membership(address indexed account, bool active);
    event Route(address indexed target, bytes4 selector, bool enabled);
    event Emergency(address indexed guardian, bool paused);
    event Payment(address indexed token, address indexed recipient, uint256 amount);
    event Received(address indexed from, uint256 amount);

    ${c.arc?'address constant ARC_USDC=0x3600000000000000000000000000000000000000;':''}
    ${c.arc?'TreasuryRouteRegistry public directory;':''}
    constructor() {
        ${c.arc?'directory=new TreasuryRouteRegistry();':''}
        require(block.chainid == ${c.chain});
${c.signers.map(a=>'        _member('+a+', true);').join('\n')}
        require(threshold >= 2 && threshold <= count);
        _asset(address(0), ${c.max}, ${c.daily},18${c.unlimited?'':','+c.hardMax+','+c.hardDaily});
${c.tokens.map(t=>'        _asset('+(c.unlimited?t.slice(0,4):t).join(', ')+');').join('\n')}
${c.routes.map(t=>'        _route('+(c.unlimited?t.slice(0,4):t).join(', ')+', true);').join('\n')}
        emit Policy(epoch, threshold, count);
    }
    receive() external payable { emit Received(msg.sender, msg.value); }
    modifier member() { require(signer[msg.sender]); _; }
    // Bounded by the 32 signer limit. Check both directions at binding,
    // migration, and every privileged change to either roster.
    address[] private members;
    address public pairedVault;
    // The roster commitment remains stable during a selector approval.
    function governanceProfile() external view returns(bytes32) {
        return keccak256(abi.encode(block.chainid,members,guardian,threshold,DELAY,TTL));
    }
    ${c.arc?'':'event Paired(address indexed vault);'}
    function _separate(address who) private view {
        address b=pairedVault;
        if(b==address(0) || ITreasuryTarget(b).owner()!=address(this))return;
        require(ITreasuryTarget(b).independent(who));
        require(!ITreasuryTarget(ITreasuryTarget(b).evidence()).verifier(who));
    }
    function _checkRoster() private view {
        _separate(guardian);
        for(uint256 j=0;j<members.length;++j)_separate(members[j]);
    }
    function _track(address a,bool yes) private {
        if(yes){
            _separate(a);
            members.push(a);
        }else{
            for(uint256 i=0;i<members.length;++i)if(members[i]==a){
                members[i]=members[members.length-1];members.pop();return;
            }
            revert();
        }
    }
    function _member(address a,bool yes) private {
        require(a != address(0) && a != address(this) && signer[a] != yes && (!yes || a!=guardian));
        _track(a,yes);
        signer[a] = yes;
        if (yes) count++; else count--;
        emit Membership(a,yes);
    }
    ${governanceLimits(c)}
    // Reject delegation opcodes on enrollment. PUSH operands are data, not instructions.
    // solc can place a referenced constant between INVALID and the IPFS
    // trailer. Never interpret the digest bytes as executable instructions.
    function _trailer(bytes memory code,uint256 start) private pure returns(bool){
        uint256 tail=code.length-start;
        if(tail!=53 && tail!=85)return false;
        bytes32 first;
        assembly ("memory-safe") { first := mload(add(add(code,32),start)) }
        if(tail==85){
            if(first!=keccak256("Turbo Bridge"))return false;
            start+=32;
        }
        bytes10 prefix;
        bytes7 suffix;
        assembly ("memory-safe") {
            prefix := mload(add(add(code,32),start))
            suffix := mload(add(add(code,74),start))
        }
        return prefix==hex"a2646970667358221220" && suffix==hex"64736f6c634300"
            && code[start+51]==0 && code[start+52]==0x33;
    }
    function _direct(address a) private view {
        bytes memory code=a.code;
        for(uint256 j=0;j<code.length;++j){
            uint8 op=uint8(code[j]);
            if(op==0xfe && _trailer(code,j+1))break;
            require(op!=0xf4 && op!=0xf2);
            if(op>=0x60 && op<=0x7f)j+=op-0x5f;
        }
    }
    function _length(bytes4 k) private pure returns(uint256) {
        // Packed selector / argument count records. No caller-provided table or arbitrary selector.
        bytes memory table=hex"${Object.entries(controlMethods(c.unlimited)).map(([sig,n])=>ethers.utils.id(sig).slice(2,10)+n.toString(16).padStart(2,'0')).join('')}";
        for(uint256 i=0;i<table.length;i+=5){
            bytes4 key;
            assembly ("memory-safe") { key:=shl(224,mload(add(add(table,4),i))) }
            if(k==key)return 4+32*uint256(uint8(table[i+4]));
        }
        return 0;
    }
    function _route(address a,bytes4 selector,bool yes) private {
        require(a != address(this) && !accepted[a] && selector != bytes4(0));
        ${c.arc?'require(a != 0x3600000000000000000000000000000000000000);':''}
        if(yes){
            require(a.code.length>0 && _length(selector)!=0);
            if(scanned[a]!=a.codehash){_direct(a);scanned[a]=a.codehash;}
            ITreasuryTarget(a).controlReceipt();
            pinned[a][selector]=a.codehash;
        } else delete pinned[a][selector];
        require(selector != IERC20.transfer.selector && selector != IERC20.approve.selector && selector != IERC20.transferFrom.selector);
        route[a][selector]=yes;
        emit Route(a,selector,yes);
    }
    function proposal(uint256 id) external view returns(Proposal memory) { return proposals[id]; }
    function pending(uint256 id) public view returns(bool) {
        Proposal storage p=proposals[id];
        return !p.closed && p.epoch==epoch && block.timestamp < p.expires;
    }
    function propose(Action action,address target,address replacement,uint256 value,bytes calldata data) external member nonReentrant returns(uint256 id) {
        if(action==Action.Call){
            require(value==0 && replacement==address(0) && data.length>=4);
            bytes4 k=bytes4(data[:4]);
            require(route[target][k] && pinned[target][k]==target.codehash && data.length==_length(k));
        }
        if(action==Action.Route)require(data.length==4 && value<=1 && (value==0 || target.code.length>0));
        id=++sequence;
        if(action==Action.Call)proposedReceipt[id]=ITreasuryTarget(target).controlReceipt();
        if(action==Action.Fund)proposedCode[id]=replacement.codehash;
        if(${c.arc?'':'action==Action.PairVault || '}action==Action.Route || action==Action.Call || action==Action.Register || action==Action.FundingRoute || action==Action.Recover)proposedCode[id]=target.codehash;
        uint256 expiry=block.timestamp+TTL;
        proposals[id]=Proposal(action,target,replacement,value,data,epoch,0,0,expiry,msg.sender,false);
        emit Proposed(id,msg.sender,action,target,replacement,value,data,epoch,expiry);
    }
    function approve(uint256 id) external member nonReentrant {
        require(pending(id) && !approved[id][msg.sender]);
        Proposal storage p=proposals[id];
        approved[id][msg.sender]=true;
        if (++p.votes == threshold) p.ready=block.timestamp+DELAY;
        emit Vote(id,msg.sender,true,p.ready);
    }
    function revoke(uint256 id) external member nonReentrant {
        require(pending(id) && approved[id][msg.sender]);
        Proposal storage p=proposals[id];
        approved[id][msg.sender]=false;
        if (--p.votes < threshold) p.ready=0;
        emit Vote(id,msg.sender,false,p.ready);
    }
    function cancel(uint256 id) external nonReentrant {
        require(pending(id) && ((msg.sender==guardian && proposals[id].action==Action.Transfer) || msg.sender==proposals[id].proposer));
        proposals[id].closed=true;
        emit Cancelled(id,msg.sender);
    }
    function pause() external nonReentrant {
        require(msg.sender==guardian && !paused);
        paused=true;
        ++epoch;
        emit Emergency(guardian,true);
    }
    function _send(address a,address to,uint256 n) private {
        _charge(a,n);
        _transfer(a,to,n);
        emit Payment(a,to,n);
    }
    function _transfer(address a,address to,uint256 n) private {
        require(to!=address(0) && to!=address(this));
        if (a==address(0)) {
            (bool ok,)=to.call{value:n}("");
            require(ok);
        } else {

            IERC20 token=IERC20(a);
            uint256 beforeFrom=token.balanceOf(address(this));
            uint256 beforeTo=token.balanceOf(to);
            token.safeTransfer(to,n);
            require(token.balanceOf(to)==beforeTo+n && token.balanceOf(address(this))+n==beforeFrom);
        }
    }
    function _checkedCall(Proposal memory p) private {
        address a=p.target;
        ITreasuryTarget target=ITreasuryTarget(a);
        bytes4 k=bytes4(p.data);
        require(route[a][k] && a.codehash==pinned[a][k] && a.code.length!=0 && p.data.length==_length(k));
        bytes32 expected=keccak256(abi.encode(target.controlReceipt(),address(this),keccak256(p.data)));
        (bool ok,bytes memory result)=a.call(p.data);
        require(ok && result.length==0 && target.controlReceipt()==expected && a.codehash==pinned[a][k]);
        uint256 value;
        if(p.data.length>=36){
            bytes memory data=p.data;
            assembly ("memory-safe") { value := mload(add(data,36)) }
        }
        address user=address(uint160(value));
        ${c.arc?`if(k==bytes4(keccak256("bindVault(address)"))){
            require(a==address(directory) && pairedVault==address(0));
            pairedVault=user;
            _checkRoster();
        }else `:''}if(k==bytes4(keccak256("acceptOwnership()")) && pairedVault==address(0)){
            pairedVault=a;
            _checkRoster();
        }else if(k==bytes4(keccak256("acceptOwnership()"))){require(a==pairedVault);_checkRoster();}
        if(pairedVault!=address(0) && (k==bytes4(keccak256("setRole(uint8,address,bool)")) ||
            k==bytes4(keccak256("addOperator(address)")) || k==bytes4(keccak256("addAuthorizedDepositor(address)")) ||
            k==bytes4(keccak256("rotate(address,address,uint256)"))))_checkRoster();
        if(k==bytes4(keccak256("pause()")))require(target.stops()&63==63);
        if(k==bytes4(keccak256("unpause()")))require(!ITreasuryTarget(a).broadPause());
        if(k==bytes4(keccak256("transferOwnership(address)")))require(target.pendingOwner()==user);
        if(k==bytes4(keccak256("acceptOwnership()")))require(target.owner()==address(this));
        if(k==bytes4(keccak256("setTurboFeeBps(uint256)")))require(target.turboFeeBps()==value);
        if(k==bytes4(keccak256("addOperator(address)")))require(target.isOperator(user));
        if(k==bytes4(keccak256("removeOperator(address)")))require(!target.isOperator(user));
        if(k==bytes4(keccak256("addAuthorizedDepositor(address)")))require(target.authorizedDepositors(user));
        if(k==bytes4(keccak256("removeAuthorizedDepositor(address)")))require(!target.authorizedDepositors(user));
    }
    function execute(uint256 id) external nonReentrant {
        Proposal memory p=proposals[id];
        require(pending(id) && p.votes>=threshold && block.timestamp>=p.ready);
        proposals[id].closed=true;
        Action k=p.action;
        address a=p.target;
        if (k==Action.Transfer) {
            require(!paused);
            _send(a,p.replacement,p.value);
        } else if (k==Action.Call) {
            // Revocation alone may cross a changed control receipt. A compromised
            // guardian must not be able to veto removal by repeatedly pausing.
            bool revokeRole;
            if(bytes4(p.data)==bytes4(keccak256("setRole(uint8,address,bool)")) && p.data.length==100){
                bytes memory payload=p.data;
                assembly ("memory-safe") { revokeRole := iszero(mload(add(payload,100))) }
            }
            if(paused && !revokeRole){
                bytes4 selector=bytes4(p.data);
                require(selector==bytes4(keccak256("pause()")) ||
                    selector==bytes4(keccak256("removeOperator(address)")) ||
                    selector==bytes4(keccak256("removeAuthorizedDepositor(address)")) ||
                    selector==bytes4(keccak256("unlockLiquidity(address,uint256,bytes32)")) ||
                    selector==bytes4(keccak256("schedule(bytes32)")) ||
                    selector==bytes4(keccak256("review(bytes32,bytes32)")) ||
                    selector==bytes4(keccak256("approveRecovery(bytes32,address,uint256,bytes32)")) ||
                    selector==bytes4(keccak256("correctBinding(bytes32,bytes32,bytes32)")));
            }
            require(a.codehash==proposedCode[id]);
            require(revokeRole || ITreasuryTarget(a).controlReceipt()==proposedReceipt[id]);
            _checkedCall(p);
            emit Policy(++epoch,threshold,count);
        } else if(k==Action.Fund){
            require(!paused && proposedCode[id]==p.replacement.codehash);
            _fund(p);
        } else if(k==Action.Recover){
            require(!paused && proposedCode[id]==a.codehash);
            _recover(p);
        } else {
            if(k>=Action.Register){
                if(${c.arc?'':'k==Action.PairVault || '}k==Action.Register || (k==Action.FundingRoute && p.value==1))require(proposedCode[id]==a.codehash);
                _policy(p);
            }
            if (k==Action.AddSigner) _member(a,true);
            if (k==Action.RemoveSigner) _member(a,false);
            if (k==Action.ReplaceSigner) { _member(a,false); _member(p.replacement,true); }
            if (k==Action.Threshold) threshold=p.value;
            if (k==Action.Route) {
                require(p.value==0 || a.codehash==proposedCode[id]);
                _route(a,bytes4(p.data),p.value==1);
            }
            if (k==Action.Guardian) { require(a!=address(0) && a!=address(this) && !signer[a]); _separate(a); guardian=a; emit Emergency(a,paused); }
            if (k==Action.Resume) { require(paused); paused=false; emit Emergency(guardian,false); }
            require(threshold>=2 && threshold<=count && count<=32);
            emit Policy(++epoch,threshold,count);
        }
        emit Executed(id,msg.sender);
    }
}`;
}

return {governance};
})();
const m79=(()=>{
// evidence.js
const {sources}=m75;
const {ledger}=m69;
const {quorum}=m49;
// The evidence contract has no spending authority. Only the deploying vault can consume orders.
const {successor,candidateProfile,schema,orderType,registryInterface}=m76;

function evidence(c){
 return `
${orderType}
${c.cctp?registryInterface(c):''}
interface ICandidate {
    ${candidateProfile}
    function count() external view returns(uint256);
    function threshold() external view returns(uint256);
    function paused() external view returns(bool);
}
interface IReview {
    function closed(address a) external view returns(bool);
    function applyRisk(address a,uint256[10] calldata x) external;
    function owner() external view returns(address);
    function intentState(bytes32 id) external view returns(uint8);

    function register(bytes32,address,address,address,uint256,uint256,uint256) external returns(uint256,uint256);
    function roles(uint8,address) external view returns(bool);
    function permissionEpoch() external view returns(uint256);
    function feeBps(address,bytes32) external view returns(uint256);
    function feeLimit() external view returns(uint256);
    function feeVersion() external view returns(uint256);
    function depositLimit(address) external view returns(uint256);
    function stops() external view returns(uint256);
    function accounted(address a) external view returns(uint256);

    function consumeChange(address principal,bytes32 hash,bool rotation) external;
    function independent(address a) external view returns(bool);
}
contract TreasuryEvidence {
    ${c.cctp?'':sources(false,c.arc)}
    ${quorum(c)}
    ${ledger(c)}
    bytes32 public immutable separator;
    bytes32 public constant TYPEHASH=keccak256("${schema}");
    mapping(bytes32=>bool) public consumed;
    mapping(bytes32=>bool) public nonces;
    mapping(bytes32=>Order) private orders;
    ${c.cctp?'IRouteBook public registry; bytes32 private registryCode;':''}
    mapping(bytes32=>bytes32) public expected;
    mapping(bytes32=>bytes32) public assigned;
    event Bound(bytes32 indexed id,bytes32 indexed operation,bytes32 indexed digest,address signer);
    event Replaced(bytes32 indexed id,bytes32 indexed previous,bytes32 indexed next);
    event MessageBound(bytes32 indexed id,bytes32 indexed nonce);
    event RouteStatus(uint32 indexed domain,bool enabled);
    function _role(uint8 role,address account) private view returns(bool){
        return IReview(vault).roles(role,account);
    }
    function _sync(address a) private view {IReview(vault).accounted(a);}
    function _stops() private view returns(uint256){return IReview(vault).stops();}
    modifier onlyVault(){require(msg.sender==vault);_;}
    constructor(${c.cctp?'address initialOwner':''}){
        vault=msg.sender;
${c.verifiers.map(v=>'        verifier['+v+']=true;').join('\n')}
${c.emitters.map(([id,v])=>'        emitter['+id+']='+v+';').join('\n')}
        separator=keccak256(abi.encode(
            keccak256("EIP712Domain(string name,string version,uint256 chainId,address verifyingContract)"),
            keccak256("ContractForge Treasury"),keccak256("4"),block.chainid,msg.sender));
${c.cctp?`        address directory=IRouteAuthority(initialOwner).directory();
        registry=IRouteBook(directory);
        require(registry.governor()==initialOwner);
        require(registry.destinationChain()==block.chainid);
        registryCode=directory.codehash;
        registry.seed(${c.mask},${c.fastMask},${c.routeCap});`:''}
    }
    ${c.cctp?`
    function circleOrder(bytes32 id) external view returns(bool){return orders[id].routeVersion!=0;}
    function routes(uint32 d) external view returns(uint256,address,address,bool){return registry.legacy(d);}
    function setRoute(uint32 d,bool enabled) external {
        (uint32 version,)=registry.status(d,0x3600000000000000000000000000000000000000);
        configureRoute(d,0x3600000000000000000000000000000000000000,version,0,enabled?1:2,false);
        emit RouteStatus(d,enabled);
    }
    function configureRoute(uint32 d,address asset,uint32 version,${c.amountType} cap,uint8 action,bool fast) public {
        IReview v=IReview(vault);
        require(address(registry).codehash==registryCode);
        _sync(asset);
        if(msg.sender==v.owner()){
            v.consumeChange(msg.sender,(action==2||action==3)?bytes32(0):keccak256(msg.data),false);
        }else{
            require((action==2||action==3) && _role(1,msg.sender));
            // Invalidate delayed reactivation queued before the incident.
            v.consumeChange(v.owner(),bytes32(0),false);
        }
        controlReceipt=keccak256(abi.encode(controlReceipt,msg.sender,keccak256(msg.data)));
        registry.change(d,asset,version,cap,action,fast);
    }
`:''}
    // Evidence of independent review. The subject commits to a single purpose and state.
    // Constructor-only binding in a trailing storage slot. No setters or delegatecall.
    address public vault;
    mapping(bytes32=>bytes32) public reviews;
    mapping(bytes32=>uint256) private overridesBps;
    event ApplicationRate(bytes32 indexed scope,uint256 rate,bool enabled);
    function setAppFee(address a,bytes32 module,bytes32 app,uint256 bps,bool enabled) external policy {
        require(module!=0 && app!=0 && bps<=IReview(vault).feeLimit() && (enabled || bps==0));
        bytes32 key=keccak256(abi.encode(a,module,app));
        overridesBps[key]=enabled?bps+1:0;
        emit ApplicationRate(key,bps,enabled);
    }
    function quoteFee(address a,bytes32 module,bytes32 app,uint256 gross) public view returns(uint256){
        uint256 entry=overridesBps[keccak256(abi.encode(a,module,app))];
        return _price(a,module,gross,entry);
    }
    function _price(address a,bytes32 module,uint256 gross,uint256 entry) private view returns(uint256){
        uint256 rate=entry==0?IReview(vault).feeBps(a,module):entry-1;
        require(rate<=IReview(vault).feeLimit());
        return gross/10000*rate+(gross%10000)*rate/10000;
    }
    event Review(bytes32 indexed subject,bytes32 indexed report);
    function review(bytes32 subject,bytes32 report) external policy {
        require(subject!=0);
        reviews[subject]=report;
        emit Review(subject,report);
    }
    ${!c.cctp&&(c.linked||c.unlimited)?successor(false):''}
    ${c.cctp||c.linked||c.unlimited?`function checkSuccessor(address next,bool accept) external onlyVault {
        ${c.cctp?`require(address(registry).codehash==registryCode);
        bytes32 key=registry.checkSuccessor(vault,next,accept);`:
        `bytes32 key;
        address old=IReview(vault).owner();
        require(ICandidate(next).threshold()>=ICandidate(old).threshold() && !ICandidate(next).paused());
        if(next.codehash!=old.codehash)key=_approved(next,accept);`}
        if(accept && key!=0)delete reviews[key];
    }`:''}
    function order(bytes32 id) external view returns(Order memory){
        // 24 static fields. Copy with Solidity packing rules before returning ABI words.
        Order memory o=orders[id];
        assembly ("memory-safe") {return(o,768)}
    }
    function digest(Order calldata o) public view returns(bytes32){
        return keccak256(abi.encodePacked(hex"1901",separator,keccak256(abi.encode(TYPEHASH,o))));
    }
    function authorize(Order calldata o,bytes calldata signature) external {
        require(o.operator!=address(0) && _role(3,o.operator));
        bytes32 lane=keccak256(abi.encode(TURBO,o.sourceChain,o.source,o.routeVersion,o.emitter));
        uint256 entry=overridesBps[keccak256(abi.encode(o.asset,lane,o.application))];
        require(o.fee==(entry==0?quoteFee(o.asset,TURBO,o.application,o.gross):_price(o.asset,TURBO,o.gross,entry)));
        _accept(o,signature);
    }
    // An Order signed with operator zero is exclusively a recovery instruction.
    // Same canonical replay sets and independent quorum, no payment permission.
    function recoverOrder(Order calldata o,bytes calldata signature) external {
        require(o.operator==address(0) && o.fee==0);
        _accept(o,signature);
    }
    function _accept(Order calldata o,bytes calldata signature) private {
        IReview v=IReview(vault);
        require(o.id!=0 && o.beneficiary!=address(0) && o.beneficiary!=vault && o.deadline>block.timestamp);
        require(o.epoch==v.permissionEpoch());
        require(block.chainid==${c.chain});
        ${c.cctp?'':`require(o.sourceChain!=0 && o.sourceChain!=block.chainid && o.sourceTx!=0);
        require(o.application!=0 && o.emitter!=address(0));
        require(o.sourceSender!=address(0) && o.sourceToken!=address(0) && o.nonce!=0);`}
        require(o.net+o.fee==o.gross && o.net>0 && orders[o.id].id==0);
        bytes32 op=keccak256(abi.encode(o.sourceChain,o.sourceTx,o.logIndex));
        require(!consumed[op] && !nonces[o.nonce] && (o.operator==address(0) || !invoiced[op]));
        bytes32 d=digest(o);
        address signer=${c.cctp?'registry.verifyQuorum':'_verifyQuorum'}(d,signature);
        require(_role(0,signer));
        bool historical;
        consumed[op]=true;
        nonces[o.nonce]=true;
        orders[o.id]=o;
        ${c.cctp?`require(address(registry).codehash==registryCode);
        if(o.routeVersion!=0){
            _unused(o.circleNonce);
            require(reservedNonce[o.circleNonce]==0);
            reservedNonce[o.circleNonce]=o.id;
        }
        historical=registry.reserve(o.id);`:`
        require(o.routeVersion==0 && o.finality==0 && o.circleNonce==0 && o.maxFee==0 && o.burnAmount==0);
        historical=_source(o,true);`}
        if(o.operator==address(0)){
            if(historical || o.sourceSender!=o.beneficiary){
                require(reviews[d]!=0);
                delete reviews[d];
            }
        }else _claim(o.application,o.id);
        _register(o);
        emit Bound(o.id,op,d,signer);
    }
    function _register(Order calldata o) private {
        (uint256 cap,uint256 version)=IReview(vault).register(o.id,o.asset,o.beneficiary,o.operator,o.gross,o.fee,o.deadline);
        orderFeeVersion[o.id]=version;
        if(o.operator!=address(0))_reserve(o,cap,true);
    }
    ${c.cctp?`
    mapping(bytes32=>bool) public usedNonce;
    function _unused(bytes32 nonce) private view {
        require(nonce!=0 && !usedNonce[nonce] && ITransmitter(${c.transmitter}).usedNonces(nonce)==0);
    }
    function bindMessage(bytes32 id,bytes32 nonce) external {
        IReview v=IReview(vault);
        require(_role(0,msg.sender) && (_stops()&256)==0 && v.intentState(id)>=2);
        _unused(nonce);
        require(reservedNonce[nonce]==id && assigned[nonce]==0 && expected[id]==0 && orders[id].burnAmount!=0);
        assigned[nonce]=id;
        expected[id]=nonce;
        emit MessageBound(id,nonce);
    }
    // Keep the prior nonce assigned forever, even after correction.
    function correctBinding(bytes32 id,bytes32 oldNonce,bytes32 next) external policy {
        require(_stops()&256==0);
        _unused(oldNonce);
        _unused(next);
        require(oldNonce!=0 && expected[id]==oldNonce && next!=0 && assigned[next]==0 && reservedNonce[next]==0);
        reservedNonce[next]=id;
        expected[id]=next;
        assigned[next]=id;
        emit Replaced(id,oldNonce,next);
    }
    function recheck(bytes32 id,bytes calldata m) external view onlyVault {
        registry.validate(id,m,vault);
    }
    function verify(bytes32 id,bytes calldata m) external onlyVault returns(uint256 received,bytes32 nonce,bytes32 hook) {
        nonce=bytes32(m[12:44]);
        require(nonce!=0 && nonce==expected[id] && assigned[nonce]==id && address(registry).codehash==registryCode);
        _unused(nonce);
        usedNonce[nonce]=true;
        (received,hook)=registry.validate(id,m,vault);
    }`:''}
}
`;
}

return {evidence};
})();
const m80=(()=>{
// settlement.js
const {service}=m1;
function settlement(c) {
  return `
    enum Resolution { None, Due, Partial, Funded, Finalized }
    struct Reconciliation {uint256 paidAt; uint256 received; uint256 excess; Resolution status;}
    mapping(bytes32=>Reconciliation) private _progress;
    mapping(address=>uint256) public escrowed;
    mapping(address=>uint256) public surplus;
    event Credit(bytes32 indexed id,bytes32 indexed proof,uint256 amount,uint256 received,uint256 excess);
    function progress(bytes32 id) external view stable returns(Reconciliation memory){
        Reconciliation storage r=_resolution(id);
        assembly ("memory-safe") {
            let out:=mload(0x40)
            for {let j:=0} lt(j,4) {j:=add(j,1)} {mstore(add(out,mul(j,32)),sload(add(r.slot,j)))}
            return(out,128)
        }
    }
    function _credit(bytes32 id,bytes32 proof,uint256 n) private {
        Intent storage i=_intent(id);
        Reconciliation storage r=_resolution(id);
        require(n>0 && proof!=0 && !usedProof[proof]);
        usedProof[proof]=true;
        if(i.proof==0)i.proof=proof;
        uint256 due=i.gross-r.received;
        uint256 credited=n>due?due:n;
        r.received+=credited;
        r.excess+=n-credited;
        surplus[i.asset]+=n-credited;
        escrowed[i.asset]+=credited;
        if(credited>0)r.status=r.received==i.gross?Resolution.Funded:Resolution.Partial;
        emit Credit(id,proof,n,r.received,r.excess);
        if(r.status==Resolution.Funded && (stops&64)==0)_settle(id);
    }
    function finalize(bytes32 id) external open(64) nonReentrant {_settle(id);}
    function _settle(bytes32 id) private {
        Intent storage i=_intent(id);
        Reconciliation storage r=_resolution(id);
        require(_statusOf(id)==State.Fulfilled && r.status==Resolution.Funded && r.received==i.gross);
        require(_held(i.asset)>=_capital[i.asset]);
        r.status=Resolution.Finalized;
        _state[id]=State.Settled;
        escrowed[i.asset]-=i.gross;
        _release(id,i.asset,true);
        Book storage b=_book(i.asset);
        b.pending-=i.gross;
        b.retained-=i.fee;
        b.reimbursed+=i.gross;

        _earn(i.asset,TURBO,id,i.fee);
        emit Reimbursed(id,i.asset,i.proof,i.gross);
        emit IntentSettled(id);
    }
    event Restored(bytes32 indexed id,address indexed asset,address indexed from,uint256 amount,bytes32 provenance);
    function restore(bytes32 id,uint256 n,bytes32 provenance) external ${c.assets.some(a=>a.native)?'payable ':''}open(384) nonReentrant {
        evidence.recover(id,msg.sender,n,provenance);
        address a=_intent(id).asset;
        _fund(a,n,id);
        emit Restored(id,a,msg.sender,n,provenance);
    }
    function settleLiquidity(address asset,uint256 amount,bytes32 intentId) external only(Role.Settlement) open(128) nonReentrant {
        require(asset!=address(0));
        ${c.cctp?'if(_isCircle(intentId))require(_resolution(intentId).status==Resolution.Partial);':''}
        _fund(asset,amount,intentId);
    }
${c.assets.some(a=>a.native)?`    function settleNative(bytes32 id) external payable only(Role.Settlement) open(128) nonReentrant {
        _fund(address(0),msg.value,id);
    }`:''}
    function _fund(address a,uint256 n,bytes32 id) private {
        Intent storage i=_intent(id);
        require(i.asset==a);
        if(_statusOf(id)==State.Failed){
            ${c.cctp?'require(!_isCircle(id));':''}
        }else require(_statusOf(id)==State.Fulfilled);
        uint256 prior=_resolution(id).received;
        if(prior!=0)require((stops&256)==0);
        require(n<=i.gross-prior);
        _pull(a,n);
        _classify(id,a,n,keccak256(abi.encode("funded",address(this),block.chainid,id,a,n,msg.sender,prior)));
    }
${c.cctp?`
    function _isCircle(bytes32 id) private view returns(bool){return evidence.circleOrder(id);}
    address public constant TRANSMITTER=${c.transmitter};
    address public constant MESSENGER=${c.messenger};

    bytes32 private dependencies;
    bytes32 private pendingHook;
    address private constant SERVICE=${ethers.utils.getAddress(service(c.chain))};
    // Only the exact ABI-encoded executeWithCrossChainToken payload committed by
    // the registry is accepted. No forwarding or user-chosen target.
    fallback(bytes calldata input) external returns(bytes memory){
        require(msg.sender==SERVICE && pendingHook!=0 && pendingHook==keccak256(input));
        delete pendingHook;
        return abi.encode(keccak256("circle-cctpx-execute-success"));
    }
    event Mint(bytes32 indexed id,bytes32 indexed nonce,bytes32 indexed messageHash);
    function _dependencies() private view returns(bytes32){
        return keccak256(abi.encode(TRANSMITTER.codehash,MESSENGER.codehash,USDC.codehash,SERVICE.codehash));
    }
    function receiveCctp(bytes32 id,bytes calldata m,bytes calldata attestation) external only(Role.Settlement) open(128) nonReentrant {
        require(_statusOf(id)>=State.Fulfilled && attestation.length>0);
        require(dependencies==_dependencies());
        address asset=_intent(id).asset;
        (uint256 n,bytes32 nonce,bytes32 hook)=evidence.verify(id,m);
        pendingHook=hook;
        uint256 held=_held(asset);
        require(ITransmitter(TRANSMITTER).receiveMessage(m,attestation));
        require(ITransmitter(TRANSMITTER).usedNonces(nonce)==1);
        require(pendingHook==0 && dependencies==_dependencies() && _held(asset)==held+n);
        if(hook!=0)evidence.recheck(id,m);
        _capital[asset]+=n;
        bytes32 proof=keccak256(m);
        _classify(id,asset,n,proof);
        emit Mint(id,nonce,proof);
    }`:''}
    function _classify(bytes32 id,address asset,uint256 n,bytes32 proof) private {
        if(_statusOf(id)==State.Failed){
            _active(256);
            require(!usedProof[proof] && n!=0);
            usedProof[proof]=true;
            _intent(id).proof=proof;
            escrowed[asset]+=n;
            _resolution(id).received+=n;
            refundable[id]+=n;
            emit UserEscrow(id,_intent(id).beneficiary,refundable[id]);
        }else _credit(id,proof,n);
    }
    mapping(bytes32=>uint256) public refundable;
    event UserEscrow(bytes32 indexed id,address indexed beneficiary,uint256 remaining);
    // Anyone may relay. The verified beneficiary is immutable and cannot be redirected.
    function claimCancelled(bytes32 id,uint256 n) external open(272) nonReentrant {
        Intent storage i=_intent(id);
        address a=i.asset;
        _withdrawal(a,n);
        refundable[id]-=n;
        escrowed[a]-=n;
        _push(a,i.beneficiary,n);
        emit UserEscrow(id,i.beneficiary,refundable[id]);
    }`;
}

return {settlement};
})();
const m81=(()=>{
// vault.js
const {controls}=m68;
const {fees}=m69;
const {evidence}=m79;
const {settlement}=m80;

function vault(c) {
  // Emit each distinct rate table once. Calls are constructor-only, so the
  // optimizer can omit all initialization helpers from deployed bytecode.
  const rates=new Map();
  const init=c.assets.map(a=>{
    const key=JSON.stringify(a.fees.map(([module])=>module));
    // The fee ceiling is 2000 bps. Each of at most 16 rates fits in 12 bits.
    const packed=a.fees.reduce((word,[,bps],i)=>word|(BigInt(bps)<<BigInt(i*12)),0n);
    if(!rates.has(key))rates.set(key,{index:rates.size,entries:a.fees});
    const limits=[5,6,7,10,11,12,8,8,9].map(i=>a.values[i]);
    if(c.unlimited)limits[7]=a.withdrawal;
    return `        _register(${a.token},"${a.symbol}",Policy(${a.values.slice(0,4).join(',')},${c.unlimited?'true':a.structural},[uint256(${a.values[4]}),${limits.join(',')}]));
        _fees${rates.get(key).index}(${a.token},${packed});`;
  });
  const native=c.assets.some(a=>a.native);
  const legacy=c.assets.filter(a=>['USDC','EURC','cirBTC'].includes(a.symbol)&&!a.native);
  const turbo=legacy.find(a=>a.symbol==='USDC')?.token||c.assets[0].token;
  return `
${evidence(c)}
interface IMetadata { function decimals() external view returns(uint8); }
interface IAuthority {function treasuryAuthority() external view returns(bytes32);}
interface ITransmitter { function usedNonces(bytes32 nonce) external view returns(uint256); function receiveMessage(bytes calldata message, bytes calldata attestation) external returns(bool); }

contract ${c.name} is ReentrancyGuard {
    using SafeERC20 for IERC20;
    struct Policy {
        uint8 decimals;
        bool deposit;
        bool withdraw;
        bool fulfill;
        ${c.unlimited?'bool enrolled;':'uint256 single;'}
        uint256[10] limits;
    }
    struct Book {
        uint256 deposits;
        uint256 withdrawn;
        uint256 locked;
        uint256 pending;
        uint256 retained;
        uint256 payments;
        uint256 reimbursed;
        uint256 earned;
        uint256 revenue;
    }
    struct Intent {
        address asset;
        address beneficiary;
        uint256 gross;
        uint256 fee;
        uint256 net;
        uint256 deadline;

        bytes32 proof;
        bool locked;
        address operator;
        uint256 epoch;
    }
    enum State { None, Created, Fulfilled, Settled, Failed }
    enum Role { Admin, Guardian, Depositor, Operator, Settlement, Rebalancer }
    address public owner;
    address public pendingOwner;
    bytes32 private successorHash;
    TreasuryEvidence public evidence;
    mapping(address=>uint256) private _capital;
    function accounted(address a) external view stable returns(uint256){return _capital[a];}
    mapping(address=>bytes32) private tokenHash;

    ${controls(c)}
    ${fees(native)}
    uint256 public constant MAX_FEE = ${c.absoluteFee};
    uint256 private constant MAX_LIFETIME = ${c.life};
    bytes32 public constant TURBO = keccak256("Turbo Bridge");
    address private constant PRIMARY = ${turbo};
${legacy.map(a=>'    address public constant '+a.symbol.toUpperCase()+' = '+a.token+';').join('\n')}
    mapping(Role=>mapping(address=>bool)) public roles;
    mapping(address=>uint8) private occupied;
    mapping(address=>bool) public destinations;
    mapping(address=>Policy) private policies;
    mapping(address=>Book) private _books;
    mapping(address=>mapping(uint256=>uint256)) public dailyOut;
    mapping(address=>mapping(uint256=>uint256)) public dailyPaid;
${c.unlimited?'    bool public constant UNLIMITED_STRUCTURAL_CAPACITY=true;\n':''}    bool public constant ROLLING=${c.rolling};
    // Both ledgers use the same immutable clock. A policy change never erases buckets.
    function _consume(mapping(uint256=>uint256) storage ledger,uint256 n,uint256 cap) private {
        ${c.rolling?`uint256 h=block.timestamp/1 hours;
        uint256 total=n;
        for(uint256 j=0;j<=24 && j<=h;++j)total+=ledger[h-j];
        require(total<=cap);
        ledger[h]+=n;`:`require((ledger[block.timestamp/1 days]+=n)<=cap);`}
    }
    mapping(bytes32=>Intent) private intents;
    mapping(bytes32=>State) private _state;

    mapping(bytes32=>bool) public usedProof;
    mapping(address=>mapping(bytes32=>uint256)) public feeBps;

    event Deposited(address indexed asset,address indexed from,uint256 amount);
    event Withdrawn(address indexed asset,address indexed to,uint256 amount);
    event LiquidityLocked(address indexed asset,uint256 amount,bytes32 indexed intentId);
    event LiquidityUnlocked(address indexed asset,uint256 amount,bytes32 indexed intentId);
    event IntentCreated(bytes32 indexed intentId,address indexed user,address asset,uint256 amount);
    event IntentFulfilled(bytes32 indexed intentId,address indexed recipient,address asset,uint256 amount);
    event IntentSettled(bytes32 indexed intentId);
    event IntentFailed(bytes32 indexed intentId,string reason);
    event FeesCollected(address indexed asset,uint256 amount);
    event TurboFeeCollected(bytes32 indexed intentId,address indexed asset,uint256 feeAmount);
    event OperatorAdded(address indexed operator);
    event OperatorRemoved(address indexed operator);
    event TurboFeeUpdated(uint256 oldBps,uint256 newBps);
    event Ownership(address indexed current,address indexed proposed);
    event Permission(Role indexed role,address indexed account,bool enabled);
    event Destination(address indexed account,bool enabled);
    event Halt(address indexed actor,bool paused);
    event Rebalanced(address indexed asset,address indexed destination,uint256 amount);
    event Reimbursed(bytes32 indexed id,address indexed asset,bytes32 indexed proof,uint256 amount);
    event FeeRate(address indexed asset,bytes32 indexed module,uint256 bps);
    event Revenue(address indexed asset,bytes32 indexed module,bytes32 indexed referenceId,uint256 fee);
    event RevenuePaid(address indexed asset,uint256 amount);
    event Asset(address indexed asset,string symbol,uint8 decimals);

    // Share typed lookups across entry points without changing the public mapping getters or slots.
    function _policy(address a) private view returns(Policy storage p){return policies[a];}
    function _book(address a) private view returns(Book storage b){return _books[a];}
    function _resolution(bytes32 id) private view returns(Reconciliation storage r){return _progress[id];}
    function _intent(bytes32 id) private view returns(Intent storage i){return intents[id];}
    function _hasRole(Role r,address a) private view returns(bool){return roles[r][a];}
    function _closed(address a) private view returns(bool){return closed[a];}
    function _statusOf(bytes32 id) private view returns(State){return _state[id];}
    function _onlyEvidence() private view {require(msg.sender==address(evidence));}
    function _checkOwner() private view {require(msg.sender==owner && !_reentrancyGuardEntered());}
    modifier governance(){ _checkOwner(); _; _receipt(); }
    function _checkRole(Role role) private view {require(_hasRole(role,msg.sender));}
    modifier only(Role role){ _checkRole(role); _; }
    // These fixed-size tuples have no dynamic offsets. Read only the documented
    // slots, writing the ABI result directly to fresh memory. No storage writes.
    function books(address a) external view stable returns(Book memory){
        Book storage b=_book(a);
        assembly ("memory-safe") {
            let out:=mload(0x40)
            for {let j:=0} lt(j,9) {j:=add(j,1)} {mstore(add(out,mul(j,32)),sload(add(b.slot,j)))}
            return(out,288)
        }
    }
    function intentState(bytes32 id) external view stable returns(State){return _statusOf(id);}
    constructor(${c.linked?"address initialGovernance":""}) {
        require(block.chainid==${c.chain});
        ${c.linked?'require(initialGovernance!=address(0));':''}
        evidence=new TreasuryEvidence(${c.cctp?c.owner:''});
        owner=${c.owner};
        ${c.linked||c.cctp||c.unlimited?'require(IAuthority(owner).treasuryAuthority()==keccak256("'+c.authority+'"));':''}
        require(!evidence.verifier(owner) && owner!=address(this) ${c.contractOwner?'&& owner.code.length>0':''});
        emit Ownership(owner,address(0));
${c.roles.map(([k,v])=>'        _role(Role.'+k+','+v+',true);').join('\n')}
${c.destinations.map(v=>'        _destination('+v+',true);').join('\n')}
${init.join('\n')}
${c.cctp?'        require(TRANSMITTER.code.length>0 && MESSENGER.code.length>0);dependencies=_dependencies();':''}
    }
${Array.from(rates.values(),({index,entries})=>`    function _fees${index}(address asset,uint256 table) private {
${entries.map(([k],i)=>'        _rate(asset,keccak256("'+k+'"),(table>>'+(12*i)+')&4095);').join('\n')}
    }`).join('\n')}
    function _register(address a,string memory symbol,Policy memory p) private {
        require(${c.unlimited?'!_policy(a).enrolled && p.enrolled':'_policy(a).single==0 && p.single>0'});
        if(a!=address(0)) {
            require(a.code.length>0 && IMetadata(a).decimals()==p.decimals);
            _rawBalance(a,address(this));
        }
        policies[a]=p;
        tokenHash[a]=a.codehash;

        emit Asset(a,symbol,p.decimals);
    }
    function policy(address a) external view stable returns(Policy memory){
        Policy storage p=_policy(a);
        assembly ("memory-safe") {
            let out:=mload(0x40)
            let flags:=sload(p.slot)
${c.unlimited?`            // Five packed bytes including enrollment, followed by ten full limit slots.
            for {let j:=0} lt(j,5) {j:=add(j,1)} {mstore(add(out,mul(j,32)),byte(sub(31,j),flags))}
            for {let j:=1} lt(j,11) {j:=add(j,1)} {mstore(add(out,mul(add(j,4),32)),sload(add(p.slot,j)))}
`:`            // decimals, deposit, withdraw and fulfill occupy one byte each.
            for {let j:=0} lt(j,4) {j:=add(j,1)} {mstore(add(out,mul(j,32)),byte(sub(31,j),flags))}
            // structural single and ten uint256 limits
            for {let j:=1} lt(j,12) {j:=add(j,1)} {mstore(add(out,mul(add(j,3),32)),sload(add(p.slot,j)))}
`}            return(out,480)
        }
    }
    function _verifier(address a) private view returns(bool){return evidence.verifier(a);}
    function _eligible(address a) private view {
        require(a!=address(0) && a!=address(this) && a!=owner && occupied[a]==0 && !_verifier(a));
    }
    ${c.cctp||c.linked||c.unlimited?'function _successor(address next,bool accept) private {evidence.checkSuccessor(next,accept);}':''}
    function transferOwnership(address next) external governance {
        _eligible(next);
        ${c.contractOwner?"require(next.code.length>0);":""}
        ${c.cctp||c.linked||c.unlimited?'_successor(next,false);':'if(next.code.length>0)require(IAuthority(next).treasuryAuthority()==keccak256("'+c.authority+'"));'}
        successorHash=next.codehash;
        pendingOwner=next;
        emit Ownership(owner,next);
    }
    function acceptOwnership() external stable {
        require(msg.sender==pendingOwner && msg.sender.codehash==successorHash && !_verifier(msg.sender));
        ${c.cctp||c.linked||c.unlimited?'_successor(msg.sender,true);':''}
        owner=msg.sender;
        ++permissionEpoch;++policyVersion;_receipt();
        _clearPending();
    }
    function _clearPending() private {
        pendingOwner=address(0);
        emit Ownership(owner,address(0));
    }
    function cancelOwnershipTransfer() external governance {
        ++permissionEpoch;
        _clearPending();
    }
    function _role(Role r,address a,bool yes) private {
        require(_hasRole(r,a)!=yes);
        if(yes){
            require(a!=pendingOwner);
            _eligible(a);
        }
        occupied[a]=yes?1:0;
        if(!yes && (r==Role.Admin || r==Role.Operator))++generation;
        roles[r][a]=yes;
        ++permissionEpoch;
        emit Permission(r,a,yes);
        if(r==Role.Operator){
            if(yes) emit OperatorAdded(a); else emit OperatorRemoved(a);
        }
    }
    function setRole(Role r,address a,bool yes) external governance { _role(r,a,yes); }
    function addOperator(address a) external governance { _role(Role.Operator,a,true); }
    function removeOperator(address a) external governance { _role(Role.Operator,a,false); }
    function operators(address a) external view returns(bool){return _hasRole(Role.Operator,a);}
    function isOperator(address a) external view returns(bool){return _hasRole(Role.Operator,a);}
    function addAuthorizedDepositor(address a) external governance { _role(Role.Depositor,a,true); }
    function removeAuthorizedDepositor(address a) external governance { _role(Role.Depositor,a,false); }
    function authorizedDepositors(address a) external view returns(bool){return _hasRole(Role.Depositor,a);}
    function _destination(address to,bool yes) private {
        require(to!=address(0) && to!=address(this));
        destinations[to]=yes;
        emit Destination(to,yes);
    }
    function setDestination(address to,bool yes) external governance {_destination(to,yes);}
    function _rate(address a,bytes32 module,uint256 bps) private {
        require(${c.unlimited?'_policy(a).enrolled':'_policy(a).single!=0'} && bps<=feeLimit && module!=0);
        if(a==PRIMARY && module==TURBO) emit TurboFeeUpdated(feeBps[a][module],bps);
        ++feeVersion;
        feeBps[a][module]=bps;
        emit FeeRate(a,module,bps);
    }
    function setFee(address a,bytes32 module,uint256 bps) external governance {_rate(a,module,bps);}
    function setTurboFeeBps(uint256 bps) external governance {_rate(PRIMARY,TURBO,bps);}
    function turboFeeBps() external view returns(uint256){return feeBps[PRIMARY][TURBO];}
    function _earn(address a,bytes32 module,bytes32 id,uint256 fee) private {
        if(fee==0) return;
        _book(a).earned+=fee;${c.unlimited?'\n        require(_book(a).retained<=type(uint256).max-_book(a).earned);':''}
        _book(a).revenue+=fee;

        emit Revenue(a,module,id,fee);
        emit FeesCollected(a,fee);
        if(module==TURBO) emit TurboFeeCollected(id,a,fee);
    }
    function _rawBalance(address a,address who) private view returns(uint256){
        return IERC20(a).balanceOf(who);
    }
    function _checkToken(address a) private view {
        if(a!=address(0))require(a.codehash==tokenHash[a] && IMetadata(a).decimals()==_policy(a).decimals);
    }
    function _held(address a) private view returns(uint256){
        return _balance(a,address(this));
    }
    function _balance(address a,address who) private view returns(uint256) {
        _checkToken(a);
        return ${native?"a==address(0)?who.balance:":""}_rawBalance(a,who);
    }
    function getVaultBalance(address a) public view stable returns(uint256){
        require(${c.unlimited?'_policy(a).enrolled':'_policy(a).single>0'});
        return _held(a);
    }
    function _coverage(address a,uint256 floor) private view returns(bool,uint256){
        Book storage b=_book(a);
        uint256 held=_capital[a];
${c.unlimited?`        uint256 committed=b.locked+b.retained+b.revenue+escrowed[a]+surplus[a];
        if(_held(a)<held || held<committed || held-committed<floor)return(false,0);
        return(true,held-committed-floor);
`:`        uint256 committed=b.locked+b.retained+b.revenue+floor+escrowed[a]+surplus[a];
        if(_held(a)<held || held<committed)return(false,0);
        return(true,held-committed);
`}    }
    function _free(address a,uint256 floor) private view returns(uint256 free){
        (,free)=_coverage(a,floor);
    }
    function getAvailableLiquidity(address a) public view stable returns(uint256){return _free(a,_policy(a).limits[0]);}
    function getAssetData(address a) external view returns(uint256 totalDeposited,uint256 available,uint256 locked,uint256 pendingSettlement,uint256 feesEarned){
        Book storage b=_book(a);
        return (b.deposits,getAvailableLiquidity(a),b.locked,b.pending,b.earned);
    }
    function emergency(address a) external view stable returns(bool){return _free(a,0)<=_policy(a).limits[2];}
    function _pull(address a,uint256 n) private {
        require(n!=0${c.unlimited?'':' && n<=_policy(a).single'});
        _capital[a]+=n;
        ${native?`if(a==address(0)){require(msg.value==n);return;}
        require(msg.value==0);`:''}
        uint256 beforeBalance=_held(a);
        uint256 beforeUser=_balance(a,msg.sender);
        IERC20(a).safeTransferFrom(msg.sender,address(this),n);
        require(_held(a)==beforeBalance+n && _balance(a,msg.sender)+n==beforeUser);
    }
    function _push(address a,address to,uint256 n) private {
        Policy storage p=_policy(a);
        require(to!=address(this) && to!=address(0) && n>0${c.unlimited?'':' && n<=p.single'});
        _consume(dailyOut[a],n,p.limits[9]);
        uint256 beforeBalance=_held(a);
        require(beforeBalance>=_capital[a]);
        _capital[a]-=n;
        ${native?`if(a==address(0)){
            (bool ok,)=to.call{value:n}("");
            require(ok);
        }else`:''}{
            _tokenOut(a,to,n,beforeBalance);
        }
        ${native?'if(a==address(0))require(address(this).balance+n==beforeBalance);else ':''}_checkToken(a);
    }
    function _tokenOut(address a,address to,uint256 n,uint256 beforeFrom) private {
        IERC20 t=IERC20(a);
        uint256 beforeTo=_rawBalance(a,to);

        t.safeTransfer(to,n);
        require(_rawBalance(a,to)==beforeTo+n && _rawBalance(a,address(this))+n==beforeFrom);
    }
    function _deposit(address a,uint256 n) private open(8) nonReentrant {
        if(msg.sender!=owner)_checkRole(Role.Depositor);
        require(_policy(a).deposit && n<=_policy(a).limits[7]);
        ${c.arc?`if(msg.sender==owner && a==0x3600000000000000000000000000000000000000){
            require(n!=0 && msg.value==n*1e12);
            _capital[a]+=n;
        }else {require(msg.value==0);_pull(a,n);}`:native?'_pull(a,n);':'require(msg.value==0);_pull(a,n);'}
        _books[a].deposits+=n;
        emit Deposited(a,msg.sender,n);
    }
    function deposit(address a,uint256 n) external ${native?"payable ":""}{_deposit(a,n);}
    event Reconciled(address indexed asset,uint256 amount,bool fromSurplus);
    function reconcile(address a,uint256 n,bool excess) external governance open(264) {
        _delay();
        require((_policy(a).deposit || _closed(a)) && n>0 && n<=_policy(a).limits[7]);
        if(excess)surplus[a]-=n;else _capital[a]+=n;
        require(_held(a)>=_capital[a]);
        emit Reconciled(a,n,excess);
    }
    function recoverToken(address a,uint256 n) external governance open(272) nonReentrant {
        _delay();
        require(a.code.length>0 && ${c.unlimited?'!_policy(a).enrolled':'_policy(a).single==0'} && n>0${c.arc?' && a!=0x3600000000000000000000000000000000000000':''});
        _tokenOut(a,owner,n,_rawBalance(a,address(this)));
        emit Withdrawn(a,owner,n);
    }
    function fundCapital(address a,uint256 n) external payable {require(msg.sender==owner);_deposit(a,n);}
    function _withdrawal(address a,uint256 n) private view {
        require(_policy(a).withdraw && n<=_policy(a).limits[8]);
    }
    function _withdraw(address a,uint256 n) private governance open(16) nonReentrant {
        _withdrawal(a,n);require(n<=_free(a,_policy(a).limits[0]));
        _returnCapital(a,owner,n);
        emit Withdrawn(a,owner,n);
    }
    function withdraw(address a,uint256 n) external {_withdraw(a,n);}
${legacy.map(a=>['deposit','withdraw'].map(k=>'    function '+k+(a.symbol==='cirBTC'?'CirBTC':a.symbol)+'(uint256 amount) external { _'+k+'('+a.symbol.toUpperCase()+',amount); }').join('\n')).join('\n')}
    function rebalance(address a,address to,uint256 n) external only(Role.Rebalancer) open(32) nonReentrant {
        _withdrawal(a,n);require(!_closed(a) && destinations[to] && n<=_free(a,_policy(a).limits[1]));
        _returnCapital(a,to,n);
        emit Rebalanced(a,to,n);
    }
    function _returnCapital(address a,address to,uint256 n) private {
        _book(a).withdrawn+=n;
        _push(a,to,n);
    }
    function intent(bytes32 id) external view stable returns(Intent memory){
        Intent storage i=_intent(id);
        assembly ("memory-safe") {
            let out:=mload(0x40)
            // Two full address slots, four uints, proof, packed locked/operator, epoch.
            for {let j:=0} lt(j,7) {j:=add(j,1)} {mstore(add(out,mul(j,32)),sload(add(i.slot,j)))}
            let pair:=sload(add(i.slot,7))
            mstore(add(out,224),and(pair,1))
            mstore(add(out,256),and(shr(8,pair),sub(shl(160,1),1)))
            mstore(add(out,288),sload(add(i.slot,8)))
            return(out,320)
        }
    }
    function register(bytes32 id,address asset,address to,address operator,uint256 gross,uint256 fee,uint256 deadline)
        external stable returns(uint256 cap,uint256 version){
        _onlyEvidence();require( _statusOf(id)==State.None);
        Policy storage p=_policy(asset);
        Intent storage i=_intent(id);
        intents[id].asset=asset;i.beneficiary=to;i.gross=gross;i.fee=fee;
        i.net=gross-fee;i.deadline=deadline;i.operator=operator;i.epoch=generation;
        require(deadline<=block.timestamp+lifetime);
        if(operator==address(0)){
            _active(256);
            require(${c.unlimited?'p.enrolled':'p.single!=0'});
            _state[id]=State.Failed;
            emit IntentFailed(id,"recovery");
            return(0,0);
        }
        _active(1);
        require(p.fulfill && gross<=p.limits[5]);
        // Evidence validates exact application terms. Retain an independent upper bound here.
        require(fee<=${c.unlimited?'gross/10000*feeLimit+(gross%10000)*feeLimit/10000':'gross*feeLimit/10000'});
        outstanding[asset]++;
        _state[id]=State.Created;
        emit IntentCreated(id,to,asset,gross);
        return(p.limits[3],feeVersion);
    }
    function _release(bytes32 id,address a,bool paid) private {
        evidence.release(id,paid);
        outstanding[a]--;
    }
    function _created(bytes32 id,address asset,uint256 amount) private view returns(Intent storage i){
        i=_intent(id);
        require(_statusOf(id)==State.Created && i.asset==asset && i.gross==amount);
    }
    function _operator(Intent storage i) private view {
        require(i.operator==msg.sender && i.epoch==generation && block.timestamp<=i.deadline);
    }
    function lockLiquidity(address asset,uint256 amount,bytes32 intentId) external only(Role.Operator) open(2) nonReentrant {
        Intent storage i=_created(intentId,asset,amount);
        _operator(i);
        require(!i.locked && amount<=_free(asset,_policy(asset).limits[0]));
        Book storage b=_book(asset);
        require(b.locked+b.pending+amount<=_policy(asset).limits[3]);
        i.locked=true;
        b.locked+=amount;
        emit LiquidityLocked(asset,amount,intentId);
    }
    function unlockLiquidity(address asset,uint256 amount,bytes32 intentId) external open(256) nonReentrant {
        Intent storage i=_created(intentId,asset,amount);
        require(msg.sender==owner || _hasRole(Role.Admin,msg.sender) || block.timestamp>i.deadline || i.epoch!=generation);
        if(i.locked){
            _book(asset).locked-=amount;
            i.locked=false;
            emit LiquidityUnlocked(asset,amount,intentId);
        }
        if(msg.sender==owner)_receipt();
        _release(intentId,asset,false);
        _state[intentId]=State.Failed;
        emit IntentFailed(intentId,block.timestamp>i.deadline?"expired":"cancelled");
    }
    function fulfillAndPay(address asset,uint256 amount,bytes32 intentId,address recipient) external {
        _pay(asset,amount,0,intentId,recipient);
    }
    function fulfillAndPayWithFee(address asset,uint256 grossAmount,uint256 feeAmount,bytes32 intentId,address recipient) external {
        _pay(asset,grossAmount,feeAmount,intentId,recipient);
    }
    function _pay(address a,uint256 gross,uint256 fee,bytes32 id,address to) private only(Role.Operator) open(4) nonReentrant {
        Intent storage i=_created(id,a,gross);
        _operator(i);
        require(i.locked && i.fee==fee && i.beneficiary==to);
        Policy storage p=_policy(a);
        Book storage b=_book(a);
        (bool covered,)=_coverage(a,p.limits[0]);
        require(covered);
        _consume(dailyPaid[a],gross,p.limits[6]);
        require((b.pending+=gross)<=p.limits[4]);
        b.locked-=gross;
        b.payments+=i.net;
        b.retained+=fee;${c.unlimited?`
        // Reserve counter headroom for every pending reimbursement and fee.
        require(b.pending<=type(uint256).max-b.reimbursed && b.retained<=type(uint256).max-b.earned);`:''}
        _progress[id].paidAt=block.timestamp;
        _resolution(id).status=Resolution.Due;
        evidence.charge(id);
        _state[id]=State.Fulfilled;
        i.locked=false;
        _push(a,to,i.net);
        emit IntentFulfilled(id,to,a,i.net);
    }
${settlement(c)}
}`;
}

return {vault};
})();
const m82=(()=>{
// generator.js
const {capsule}=m74;
const {allowed}=m55;
const {routes,destination,pairs}=m1;
const {governance}=m78;
const {vault}=m81;

// Arc contract directory. Addresses are chain-scoped, including testnet.
const arc={
  5042:['0xbEf5f6d51CB62b58e6A8f77868681825C6fe21c1','0x171A4217b86A807A64eB94757Db6849fb4bDbAA0',
    '0x81D40F21F12A8F0E3252Bccb954D722d4c464B64','0x28b5a0e9C621a5BadaA536219b3a228C8168cf5d','0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48'],
  5042002:['0x89B50855Aa3bE2F677cD6303Cec089B5F319D72a','0xf0C4a4CE82A5746AbAAd9425360Ab04fbBA432BF',
    '0xE737e5cEBEEBa77EFE34D4aa090756590b1CE275','0x8FE6B999Dc680CcFDD5Bf7EB0974218be2542DAA','0x1c7d4b196cb0c7b01d743fbc6116a902379c7238']
};
const usdc='0x3600000000000000000000000000000000000000';
const modules=['Turbo Bridge','Settlement','Payment Links','Invoices','Send Assets','MultiSend','Crosschain'];
const risk=['minimum','target','emergency','exposure','single','daily','maxPending','maxPayment','dailyPayments'];
const permissions=['Admin','Guardian','Depositor','Operator','Settlement','Rebalancer'];
function profile(chain){
  if(!arc[chain])return [];
  return [usdc,...arc[chain].slice(0,2)].map((token,i)=>({
    symbol:['USDC','EURC','cirBTC'][i],token,decimals:[6,6,8][i],deposit:true,withdraw:true,fulfill:i===0,
    fees:Object.fromEntries(modules.map((k,j)=>[k,[100,5,200,200,20,20,10][j]]))
  }));
}
function check(ok,message){if(!ok)throw Error(message);}
function number(n,label,max=2n**128n-1n,min=0){
  check(/^(0|[1-9][0-9]{0,77})$/.test(String(n)) && (!Number.isInteger(n)||Number.isSafeInteger(n)) &&
    BigInt(n)>=min && BigInt(n)<=max,label+' must be an integer between '+min+' and '+max);
  return BigInt(n);
}
const UINT256=(1n<<256n)-1n;
function units(value,decimals,wide=false){
  const [whole,frac='']=String(value).split('.');
  check(typeof value==='string' && /^(0|[1-9][0-9]*)(\.[0-9]+)?$/.test(value) && frac.length<=decimals,'Enter a positive decimal amount with at most '+decimals+' decimal places, or 0');
  return number(BigInt(whole+frac.padEnd(decimals,'0')),'Token amount',wide?UINT256:undefined);
}
function arcUnits(native){
  const wei=number(native,'Native units',2n**256n-1n);
  return {units:wei/1000000000000n,dust:wei%1000000000000n};
}
function address(x){
  const v=String(x||'').trim();
  check(/^0x[0-9a-fA-F]{40}$/.test(v) && BigInt(v)>65535n && !/^0x(.)\1{39}$/i.test(v),'Enter a nonzero public address, without placeholders: '+v);
  return ethers.utils.getAddress(v);
}
function unique(items,label){check(items.length===new Set(items).size,'Duplicate '+label);return items;}
function lines(input){return String(input||'').trim().split(/\n/).map(s=>s.trim()).filter(Boolean);}
function dependencies(oz){
  const paths=['token/ERC20/IERC20','utils/introspection/IERC165','interfaces/IERC1363','token/ERC20/utils/SafeERC20','utils/ReentrancyGuard','utils/cryptography/ECDSA'];
  return paths.map(p=>oz['@openzeppelin/contracts/'+p+'.sol'].replace(/^(\/\/ SPDX-License-Identifier:|pragma solidity |import ).*$/gm,'').trim()).join('\n\n');
}
function policy(a,c){
  const s=a.symbol;
  check(/^[A-Za-z][A-Za-z0-9_]{0,15}$/.test(s),'Invalid asset symbol');
  const native=a.native===true;
  check(!native||!c.arc,'Arc uses only ERC-20 USDC for vault accounting');
  const token=native?'address(0)':address(a.token);
  const decimals=Number(number(a.decimals,s+' decimals',36));
  check(!native||decimals===18,'Native assets use 18 decimals');
  const weth=destination(c.chain)?.extra.WETH;
  for(const t of profile(c.chain).concat(weth?[{...weth,symbol:"WETH"}]:[])){
    if(s.toLowerCase()===t.symbol.toLowerCase()||t.token.toLowerCase()===token.toLowerCase())
      check(s===t.symbol && token===t.token && decimals===t.decimals,'Use the verified '+t.symbol+' on this network');
  }
  const flags=[a.deposit,a.withdraw,a.fulfill];
  check(flags.every(v=>typeof v==='boolean') && (a.withdraw||a.fulfill),'Enable an exit for '+s);
  const limits=risk.map(k=>limitAmount(a[k],decimals,s+' '+k,c.unlimited));
  const withdrawal=c.unlimited?limitAmount(a.withdrawal||a.single,decimals,s+' withdrawal',true):limits[4];
  const structural=c.unlimited?undefined:limitAmount(a.structural||a.single,decimals,s+' structural transaction ceiling');
  check(c.unlimited||structural>=limits[4],s+': structural ceiling must cover the operating single limit');
  const [min,target,emergency,exposure,single,daily,pending,payment,cap]=limits;
  check(emergency<=min && min<=target && single>0n && withdrawal>0n && daily>=withdrawal && (!c.unlimited||daily>=payment) && pending<=exposure &&
    payment<=pending && (c.unlimited||payment<=single) && cap>=payment && (!a.fulfill||payment>0n),s+': check reserve order, exposure, per-operation and daily caps');
  const fees=Object.entries(a.fees).sort(([a],[b])=>a<b?-1:a>b?1:0).map(([k,v])=>{
    check(/^[A-Za-z][A-Za-z0-9 _-]{0,31}$/.test(k),'Invalid fee module');
    return [k,number(v,k,c.cap)];
  });
  check(fees.length<=16,'At most 16 fee modules per asset');
  return {symbol:s,token,native,withdrawal,structural,values:[decimals,...flags,...limits],fees};
}
function limitAmount(value,decimals,label,wide=false){
  try{return units(value,decimals,wide);}
  catch{throw Error(label+': enter a non-negative token amount with at most '+decimals+' decimal places. Do not enter scaled units.');}
}
function tokenRows(input){
  const known=profile(Number(input.chain)),wide=input.capacity==='unlimited';
  return lines(input.tokens).map((line,i)=>{
    const label='Accepted Tokens row '+(i+1);
    const [a,...cols]=line.split(/\s+/);
    let v;
    try{v=address(a);}catch{throw Error(label+': invalid token address');}
    const token=known.find(t=>t.token===v);
    check(!known.length||v!==usdc,label+': Arc USDC uses the native limits only');
    const legacy=cols.length===2;
    check(!wide||cols.length!==5,label+': remove both fixed ceilings in Unlimited mode');
    check(legacy||cols.length===3||cols.length===5,label+': use address decimals single daily [hardSingle hardDaily]');
    const dec=legacy?(token?.decimals??255):Number(number(cols.shift(),label+' decimals',36));
    check(!token||dec===token.decimals,label+': '+token?.symbol+' requires '+token?.decimals+' decimals');
    const [one,day,upper=one,total=day]=cols.map((x,j)=>legacy?number(x,label+' legacy base units',wide?UINT256:undefined):limitAmount(x,dec,label+' '+['transaction','daily','hard transaction','hard daily'][j],wide));
    check(one>0n&&day>=one&&upper>=one&&total>=day&&total>=upper,label+': check transaction, daily and safety ceilings');
    return [v,one,day,dec,upper,total];
  });
}
function generate(input,oz){
  check(input.capacity===undefined || ['fixed','unlimited'].includes(input.capacity),'Choose a valid financial capacity mode');
  const c={unlimited:input.capacity==='unlimited',name:input.name,chain:Number(number(input.chain,'Chain ID',Number.MAX_SAFE_INTEGER,1))};
  c.arc=!!arc[c.chain];
  c.authority='ContractForge Governance V4.7 '+(c.unlimited?'Unlimited':'Fixed');
  c.amountType=c.unlimited?'uint256':'uint128';
  check(input.confirmed===true,'Review and confirm all public addresses');
  check(/^[A-Z][A-Za-z0-9_]{0,62}$/.test(c.name)&&!['ICandidate','IGovernanceProfile','IVaultLink','IEvidenceLink','ICircleTokens','IRouteBook','IRouteAuthority','TreasuryRouteRegistry','ISignedOrigin','Brake','IReview','ITokenDecimals','IAuthority','ITreasuryTarget','Order','TreasuryEvidence','ECDSA','Receipt','Domain','Resolution','Reconciliation','IERC20','IERC165','IERC1363','SafeERC20','ReentrancyGuard','IMetadata','ITransmitter','Policy','Intent','Book','State','Role','Action','Proposal'].includes(c.name),'Use a unique Solidity name starting with a capital letter');
  let body;
  if(input.kind==='governance'){
    c.signers=unique(lines(input.signers).map(address),'signer');
    check(c.signers.length<=32,'At most 32 signers');
    c.threshold=number(input.threshold,'Threshold',c.signers.length,2);
    c.guardian=address(input.guardian);
    check(!c.signers.includes(c.guardian),'Use a separate guardian');
    c.delay=number(input.delay,'Timelock',2592000,60);
    c.ttl=number(input.ttl,'Lifetime',31536000,c.delay+1n);
    c.max=limitAmount(input.max,18,'Native transaction cap',c.unlimited);
    c.daily=limitAmount(input.daily,18,'Native daily cap',c.unlimited);
    if(!c.unlimited){
      c.hardMax=limitAmount(input.hardMax||input.max,18,'Native transaction ceiling');
      c.hardDaily=limitAmount(input.hardDaily||input.daily,18,'Native daily ceiling');
      c.newCap=number(input.newCap||'1000000','Future token daily ceiling in whole tokens',10n**30n,1);
    }
    c.rolling=input.rolling===true;
    check(c.max>0n && c.daily>=c.max,'Native daily cap must cover the positive transaction cap');
    check(c.unlimited||(c.hardMax>=c.max && c.hardDaily>=c.daily && c.hardDaily>=c.hardMax),'Native safety ceilings must cover both limits');
    c.tokens=tokenRows(input);
    unique(c.tokens.map(t=>t[0]),'token');
    c.routes=lines(input.routes).map(line=>{
      const [t,k,...extra]=line.split(/\s+/), v=address(t);
      check(!extra.length && /^0x[a-fA-F0-9]{8}$/.test(k) && allowed(k,c.unlimited) &&
        !c.tokens.some(([a])=>v===a) && !(c.arc&&v===usdc),'Invalid route or reserved selector');
      return [v,k.toLowerCase()];
    });
    unique(c.routes.map(t=>t.join()),'route');
    check(c.tokens.length<=16 && c.routes.length<=64,'Too many tokens or routes');
    body=governance(c);
  }else{
    check(input.kind==='vault','Unknown treasury mode');
    c.linked=input.linked===true;
    c.contractOwner=c.unlimited||c.linked||input.contractOwner===true;
    c.owner=c.linked?'initialGovernance':address(input.owner);
    c.roles=permissions.flatMap(k=>lines(input[k]).map(v=>[k,address(v)]));
    for(const key of permissions.slice(0,5))check(c.roles.some(([k])=>k===key),'Enter '+key+' address');
    unique(c.roles.map(t=>t[1]),'role address');
    check(!c.roles.some(t=>t[1]===c.owner),'Owner must be separate from operational roles');
    c.verifiers=unique(lines(input.verifiers).map(address),'verifier');
    check(c.verifiers.length>=2 && c.verifiers.length<=8 && c.verifiers.every(a=>a!==c.owner && !c.roles.some(t=>t[1]===a)),'Use 2–8 independent financial verifiers, separate from operational roles');
    c.quorum=number(input.quorum,'Verifier quorum',c.verifiers.length,2);
    c.emitters=lines(input.emitters).map(line=>{
      const [id,emitter,...extra]=line.split(/\s+/);
      check(!extra.length,'Use source chain and event emitter per line');
      return [number(id,'Origin chain',Number.MAX_SAFE_INTEGER,1),address(emitter)];
    });
    check(c.emitters.length<=16,'At most 16 source emitters');
    unique(c.emitters.map(t=>t[0]),'source chain');
    c.destinations=unique(lines(input.destinations).map(address),'destination');
    check(c.roles.length<=32 && c.destinations.length<=32 && (!!c.destinations.length===c.roles.some(([k])=>k==='Rebalancer')),'Pair rebalancers with approved destinations (up to 32 entries)');
    c.cap=number(input.cap,'Initial operational fee limit',2000);
    c.absoluteFee=number(input.absoluteFee===''||input.absoluteFee==null?input.cap:input.absoluteFee,'Absolute structural fee ceiling',2000,c.cap);
    c.rolling=input.rolling===true;
    c.life=number(input.life,'Intent lifetime',2592000,1);
    check(input.assets.length>0 && input.assets.length<=8,'Choose 1–8 assets');
    c.assets=input.assets.map(a=>policy(a,c));
    unique(c.assets.map(a=>a.token),'asset');
    unique(c.assets.map(a=>a.symbol.toUpperCase()),'symbol');
    c.policyDelay=number(input.policyDelay??86400,'Policy delay',2592000,3600);
    c.cctp=input.cctp===true;
    if(c.cctp){
      c.contractOwner=true;
      check(c.arc && c.assets.some(a=>a.token===usdc),'CCTP requires the Arc USDC asset');
      [c.transmitter,c.messenger]=arc[c.chain].slice(2,4).map(address);
      const selected=unique(input.domains??[0],'CCTP domain');
      c.sources=routes(c.chain).filter(r=>selected.includes(r.domain));
      c.fast=unique(input.fastDomains??[],'Fast domain');
      check(c.fast.every(d=>c.sources.some(r=>r.domain===d&&r.fast)),'Fast requires an eligible selected source');
      c.routeCap=limitAmount(input.routeCap||input.assets.find(a=>a.symbol==='USDC').exposure,6,'USDC route exposure',c.unlimited);
      check(c.routeCap>0n,'USDC route exposure must be positive');
      c.mask=c.sources.reduce((mask,r)=>mask|(1n<<BigInt(r.domain)),0n);
      c.fastMask=c.fast.reduce((mask,d)=>mask|(1n<<BigInt(d)),0n);
      check(c.sources.length>0 && c.sources.length===selected.length,'Choose at least one listed EVM origin');
    }
    // A blank list denies ingress until a scoped policy is approved.
    body=vault(c);
  }
  const code='// SPDX-License-Identifier: MIT\n// ContractForge '+'T4.7'+' | maturity: experimental | NOT AUDITED\npragma solidity ^0.8.24;\n\n// OpenZeppelin Contracts 5.4.0 (MIT)\n'+capsule(input)+'\n'+dependencies(oz)+'\n'+body+'\n';
  const labTokens=c.tokens?.map(([a,,,d])=>[a,d])||c.assets?.filter(a=>!a.native).map(a=>[a.token,a.values[0]])||[];
  const labEndpoints=c.cctp?[c.messenger,c.transmitter]:[];
  const roles=c.signers?{signers:c.signers,guardian:c.guardian,threshold:String(c.threshold),delay:String(c.delay),ttl:String(c.ttl)}:undefined;
  const operations=c.roles?[...c.roles.map(x=>x[1]),...c.verifiers]:[];
  return {roles,operations,initialOwner:!c.linked&&(c.cctp||c.unlimited)&&c.owner||undefined,name:c.name,capacity:c.unlimited?'unlimited':'fixed',code,labTokens,labEndpoints,template:'treasury-'+input.kind,problems:[],chain:c.chain};
}

return {arc,modules,risk,permissions,profile,units,arcUnits,limitAmount,tokenRows,generate};
})();
const m83=(()=>{
// backup.js
// Only public constructor and policy fields belong in a portable Solidity file.
// Keep drafts, workspace state, live route responses and confirmations out.
function backup(input){
  const wide=input.capacity==='unlimited';
  const out={kind:input.kind,name:input.name,chain:Number(input.chain),
    capacity:wide?'unlimited':'fixed',rolling:!!input.rolling};
  const copy=(target,obj,keys)=>{
    for(const k of keys)target[k]=String(obj[k]??'');
  };
  if(input.kind==='governance'){
    copy(out,input,['threshold','delay','ttl','guardian','signers','tokens','routes','max','daily']);
    if(!wide)copy(out,input,['hardMax','hardDaily','newCap']);
  }else{
    copy(out,input,['life','cap','verifiers','quorum','emitters','destinations','Admin','Guardian','Depositor','Operator','Settlement','Rebalancer']);
    out.policyDelay=String(input.policyDelay??86400);
    out.absoluteFee=String(input.absoluteFee||input.cap);
    out.linked=input.linked===true;
    out.contractOwner=wide||input.contractOwner===true;
    if(!out.linked)out.owner=input.owner;
    out.cctp=input.cctp===true;
    if(out.cctp){
      out.domains=[...(input.domains??[0])].sort((a,b)=>a-b);
      out.fastDomains=[...(input.fastDomains??[])].sort((a,b)=>a-b);
      out.routeCap=String(input.routeCap||input.assets.find(a=>a.symbol==='USDC').exposure);
    }
    out.assets=input.assets.map(a=>{
      const b={symbol:a.symbol,token:a.native?'':a.token,native:a.native===true,
        deposit:a.deposit,withdraw:a.withdraw,fulfill:a.fulfill};
      copy(b,a,['decimals','minimum','target','emergency','exposure','single','daily','maxPending','maxPayment','dailyPayments']);
      if(wide)b.withdrawal=String(a.withdrawal||a.single);
      else b.structural=String(a.structural||a.single);
      b.fees=Object.fromEntries(Object.keys(a.fees).sort().map(k=>[k,String(a.fees[k])]));
      return b;
    });
  }
  return out;
}
function capsule(input){
  const text=JSON.stringify(backup(input));
  return '// CF-Treasury-4.8 '+ethers.utils.base64.encode(ethers.utils.toUtf8Bytes(text));
}

return {backup,capsule};
})();
const m84=(()=>{
// registry.js
const {sources}=m75;
const {routes,service,pairs,destination}=m1;

const schema='Order(bytes32 id,uint256 sourceChain,uint32 source,address sourceToken,address sourceSender,bytes32 sourceTx,uint256 logIndex,address asset,address beneficiary,uint256 gross,uint256 fee,uint256 net,uint256 deadline,bytes32 nonce,bytes32 application,uint256 burnAmount,uint256 maxFee,uint256 epoch,address emitter,address operator,bytes32 circleNonce,uint32 routeVersion,uint32 finality,bytes32 payloadHash)';
const orderType='struct Order {\n    '+schema.slice(6,-1).split(',').join(';\n    ')+';\n}';
const registryInterface=c=>`
interface IRouteAuthority { function directory() external view returns(address); }
interface IRouteBook {
    function governor() external view returns(address);
    function checkSuccessor(address vault,address next,bool accept) external returns(bytes32 reviewed);
    function destinationChain() external view returns(uint256);
    function verifyQuorum(bytes32 d,bytes calldata sig) external view returns(address);
    function seed(uint256 selected,uint256 fast,uint256 cap) external;
    function change(uint32 d,address a,uint32 version,${c.amountType} cap,uint8 action,bool fast) external;
    function legacy(uint32 d) external view returns(uint256,address,address,bool);
    function status(uint32 d,address a) external view returns(uint32,uint8);
    function reserve(bytes32 id) external returns(bool historical);
    function release(bytes32 id) external;
    function validate(bytes32 id,bytes calldata m,address vault) external view returns(uint256,bytes32);
    function historical(bytes32 id,bytes calldata m,address vault) external view returns(uint256,bytes32);
}`;

// Created by Governance on Arc. Each Evidence instance has a private namespace keyed by
// msg.sender. The directory has no call, approval, callback receiver or asset withdrawal API.
// Both directory and standalone profiles use this exact handover predicate.
function successor(directory){
 return `
    mapping(bytes32=>bool) private endorsed;
    event Endorsed(bytes32 indexed digest);
    function _subject(address next) private view returns(bytes32 key){
        address b=${directory?'authorityVault':'vault'};
        ${directory?'IVaultLink':'IReview'} v=${directory?'IVaultLink':'IReview'}(b);
        address old=v.owner();
        ${directory?'IGovernanceProfile':'ICandidate'} candidate=${directory?'IGovernanceProfile':'ICandidate'}(next);
        require(next.code.length>0 && v.stops()&63==63);
        require(candidate.DELAY()>=${directory?'IGovernanceProfile':'ICandidate'}(old).DELAY());
        require(candidate.treasuryAuthority()==${directory?'IGovernanceProfile':'ICandidate'}(old).treasuryAuthority());
        require(candidate.threshold()>=2 && candidate.threshold()<=candidate.count() && candidate.count()<=32 && !candidate.paused());
        return keccak256(abi.encode("handover",block.chainid,b,old,next,next.codehash,v.permissionEpoch(),candidate.governanceProfile()));
    }
    // The report is scheduled by the outgoing multisig. A separate financial
    // quorum and Admin attest its exact post-review digest before nomination.
    function endorsement(address next) public view returns(bytes32){
        bytes32 key=_subject(next);
        bytes32 report=${directory?'IEvidenceLink(IVaultLink(authorityVault).evidence()).reviews(key)':'reviews[key]'};
        require(report!=0);
        return keccak256(abi.encode("ContractForge handover 4.8",address(this),key,report));
    }
    function endorse(address next,bytes calldata signatures) external {
        bytes32 d=endorsement(next);
        ${directory?`IVaultLink v=IVaultLink(authorityVault);
        require(v.roles(0,_verify(v.evidence(),d,signatures)));`:'require(_role(0,_verifyQuorum(d,signatures)));'}
        endorsed[d]=true;
        emit Endorsed(d);
    }
    function _approved(address next,bool accept) private returns(bytes32) {
        bytes32 d=endorsement(next);
        require(endorsed[d]);
        if(accept)delete endorsed[d];
        return _subject(next);
    }`;
}
const candidateProfile=`
    function governanceProfile() external view returns(bytes32);
    function treasuryAuthority() external view returns(bytes32);
    function DELAY() external view returns(uint256);`;

function registry(c){
 const check=ethers.utils.getAddress;
 const usdc=destination(c.chain);
 return `
${orderType}
interface IGovernanceProfile {
    ${candidateProfile}
    function threshold() external view returns(uint256);
    function count() external view returns(uint256);
    function paused() external view returns(bool);
}
interface IVaultLink {
    function permissionEpoch() external view returns(uint256);
    function stops() external view returns(uint256);
    function roles(uint8,address) external view returns(bool);
    function owner() external view returns(address);
    function evidence() external view returns(address);
}
interface IEvidenceLink {
    function reviews(bytes32 key) external view returns(bytes32);
    function registry() external view returns(address);
    function vault() external view returns(address);
}
interface ICircleTokens {
    function resolveTokenAddress(bytes32 tokenId) external view returns(address);
    function resolveTokenManager(bytes32 tokenId) external view returns(address);
}
interface ISignedOrigin {function emitter(uint256 chain) external view returns(address);function threshold() external view returns(uint256);function verifier(address who) external view returns(bool);function order(bytes32 id) external view returns(Order memory);}
contract TreasuryRouteRegistry {
    ${sources(true,true)}
    uint256 public constant destinationChain=${c.chain};
    address private constant USD=0x3600000000000000000000000000000000000000;
    address private constant TM=${check(usdc.messenger)};
    address private constant SERVICE=${check(service(c.chain))};
    struct Network {uint256 chain;address token;address messenger;address transmitter;bool fast;}
    struct Pair {address token;bytes32 tokenId;uint8 decimals;}
    struct Revision {${c.amountType} cap;uint64 activated;bool fast;bytes32 identity;}
    struct Lane {uint32 version;uint8 state;bool isolated;uint256 gross;uint256 firstCircle;mapping(uint32=>Revision) revisions;mapping(uint32=>bytes32) managerPin;}
    mapping(uint32=>Network) public networks;
    mapping(uint256=>bool) private chainUsed;
    mapping(uint256=>uint32) private domainOf;
    address private founder;
    address public authorityVault;
    bytes32 private authorityCode;
    bytes32 private vaultCode;
    event AuthorityBound(address indexed vault, address indexed governance, bytes32 fingerprint);
    // Only a governed, one-time opt-in can anchor registry admission to a Vault.
    // Resolve the current owner on every admission, including after migration.
    ${successor(true)}
    function governor() public view returns(address current){
        if(authorityVault==address(0))return founder;
        require(authorityVault.codehash==vaultCode);
        current=IVaultLink(authorityVault).owner();
        require(current.codehash==authorityCode);
    }
    function bindVault(address vault) external {
        require(authorityVault==address(0) && msg.sender==founder && IVaultLink(vault).owner()==founder);
        address e=IVaultLink(vault).evidence();
        require(seeded[e] && IEvidenceLink(e).vault()==vault && IEvidenceLink(e).registry()==address(this));
        authorityVault=vault;
        vaultCode=vault.codehash;
        authorityCode=msg.sender.codehash;
        controlReceipt=keccak256(abi.encode(controlReceipt,msg.sender,keccak256(msg.data)));
        emit AuthorityBound(vault,msg.sender,authorityCode);
        delete founder;
    }
    function checkSuccessor(address vault,address next,bool accept) external returns(bytes32 reviewed) {
        require(vault==authorityVault && vault!=address(0) && next.code.length!=0);
        require(next!=governor() && IVaultLink(vault).evidence()==msg.sender);
        require(IGovernanceProfile(next).threshold()>=IGovernanceProfile(governor()).threshold() && IGovernanceProfile(next).count()>=IGovernanceProfile(next).threshold());
        require(!IGovernanceProfile(next).paused());
        if(next.codehash!=authorityCode)reviewed=_approved(next,accept);
        // Only this Vault's original Evidence can advance the pin during atomic acceptance.
        if(accept){
            authorityCode=next.codehash;
            emit AuthorityBound(vault,next,authorityCode);
        }
    }
    bytes32 public controlReceipt;
    event NetworkAdded(uint32 indexed domain,uint256 indexed chain,bytes32 indexed review,address token,address messenger,address transmitter);
    // The remote deployments cannot be introspected from Arc. Require an explicit
    // review record, a separate Lane approval, and quorum on every signed order.
    function admitDomain(uint32 domain,uint256 chain,address token,address messenger,address transmitter,bytes32 review) external {
        require(msg.sender==governor() && block.chainid==destinationChain && review!=0);
        // Explicit unsupported families, USYC-only BNB, Arc destination and CCTP broadcast domain.
        require(domain!=4 && domain!=5 && domain!=8 && domain!=9 && domain!=17 && domain!=25 && domain!=26 && domain!=27 && domain!=type(uint32).max);
        require(networks[domain].chain==0 && networks[domainOf[chain]].chain!=chain && !chainUsed[chain] && chain!=0 && chain!=56 && chain!=97);
        require(messenger==TM && transmitter==${check(usdc.transmitter)});
        require(uint160(token)>65535 && uint160(messenger)>65535 && uint160(transmitter)>65535);
        require(token!=messenger && messenger!=transmitter && transmitter!=token);
        networks[domain]=Network(chain,token,messenger,transmitter,false);
        domainOf[chain]=domain;
        controlReceipt=keccak256(abi.encode(controlReceipt,msg.sender,keccak256(msg.data)));
        emit NetworkAdded(domain,chain,review,token,messenger,transmitter);
    }
    mapping(uint32=>mapping(address=>Pair)) public assets;
    event PairAdded(uint32 indexed domain,address indexed asset,bytes32 indexed tokenId,address source,bytes32 review);
    // Token IDs are permissionless. Governance must independently establish issuer,
    // remote token, manager policy, precision, liquidity and service availability.
    function admitPair(uint32 d,address asset,address source,bytes32 tokenId,uint8 decimals,bytes32 review) external {
        require(msg.sender==governor() && block.chainid==destinationChain && review!=0);
        require(networks[d].chain!=0 && assets[d][asset].token==address(0));
        require(asset!=USD && source!=networks[d].token && uint160(source)>65535 && tokenId!=0 && decimals<=36);
        Pair memory p=Pair(source,tokenId,decimals);
        _resolve(asset,p);
        assets[d][asset]=p;
        controlReceipt=keccak256(abi.encode(controlReceipt,msg.sender,keccak256(msg.data)));
        emit PairAdded(d,asset,tokenId,source,review);
    }
    function _resolve(address asset,Pair memory p) private view returns(bytes32){
        require(ICircleTokens(SERVICE).resolveTokenAddress(p.tokenId)==asset);
        address manager=ICircleTokens(SERVICE).resolveTokenManager(p.tokenId);
        require(manager.code.length>0);
        require(ITokenDecimals(asset).decimals()==p.decimals);
        return keccak256(abi.encode(manager,manager.codehash,SERVICE.codehash));
    }
    mapping(address=>mapping(uint32=>mapping(address=>Lane))) private lanes;
    mapping(address=>bool) private seeded;
    event LateReceiptPolicy(address indexed evidence,uint32 indexed domain,address indexed asset,bool isolated);
    event RouteChange(address indexed evidence,uint32 indexed domain,address indexed asset,uint32 version,uint8 state,uint256 cap,bool fast,bytes32 identity);
    function _standard(uint32 d,uint256 chain,address token,bool fast) private {
        _network(d,chain,token,TM,${check(usdc.transmitter)},fast);
    }
    function _network(uint32 d,uint256 chain,address token,address messenger,address transmitter,bool fast) private {
        domainOf[chain]=d;
        networks[d]=Network(chain,token,messenger,transmitter,fast);
    }
    function _pair(uint32 d,address a,address source,bytes32 id,uint8 precision) private {
        assets[d][a]=Pair(source,id,precision);
    }
    constructor(){
        require(block.chainid==destinationChain);
        founder=msg.sender;
        uint256[${routes(c.chain===5042?5042002:5042).length+2}] memory known=[uint256(5042),5042002,${routes(c.chain===5042?5042002:5042).map(x=>x.chain).join(',')}];
        for(uint256 i=0;i<known.length;++i)chainUsed[known[i]]=true;
${routes(c.chain).map(r=>check(r.messenger)===check(usdc.messenger)&&check(r.transmitter)===check(usdc.transmitter)?'        _standard('+[r.domain,r.chain,check(r.token),r.fast].join(',')+');':'        _network('+[r.domain,r.chain,check(r.token),check(r.messenger),check(r.transmitter),r.fast].join(',')+');').join('\n')}
${pairs(c.chain).map(p=>'        _pair('+[p.domain,check(p.token),check(p.source),p.tokenId,p.decimals].join(',')+');').join('\n')}
    }
    function isolated(address evidence,uint32 d,address asset) external view returns(bool){return lanes[evidence][d][asset].isolated;}
    function route(address evidence,uint32 domain,address asset,uint32 version) external view returns(Revision memory,uint32,uint8,uint256){
        Lane storage l=lanes[evidence][domain][asset];
        return(l.revisions[version],l.version,l.state,l.gross);
    }
    function status(uint32 d,address a) external view returns(uint32,uint8){
        Lane storage l=lanes[msg.sender][d][a];return(l.version,l.state);
    }
    function legacy(uint32 d) external view returns(uint256,address,address,bool){
        Network storage r=networks[d];
        return(r.chain,r.token,r.messenger,lanes[msg.sender][d][USD].state==1);
    }
    function seed(uint256 selected,uint256 fast,uint256 cap) external {
        require(!seeded[msg.sender]${c.unlimited?'':' && cap<=type(uint128).max'} && (fast & ~selected)==0);
        seeded[msg.sender]=true;
        for(uint32 d=0;selected!=0;++d){
            if((selected&1)!=0){
                _change(d,USD,0,${c.unlimited?'cap':'uint128(cap)'},0,(fast&1)!=0);
                _change(d,USD,1,0,1,false);
            }
            selected>>=1; fast>>=1;
        }
    }
    // 0 stage new revision, 1 activate, 2 suspend starts, 3 isolate mints, 4 retire.
    function change(uint32 d,address a,uint32 version,${c.amountType} cap,uint8 action,bool fast) external {
        require(seeded[msg.sender]);
        _change(d,a,version,cap,action,fast);
    }
    function _change(uint32 d,address a,uint32 version,${c.amountType} cap,uint8 action,bool fast) private {
        Network storage n=networks[d];
        Lane storage l=lanes[msg.sender][d][a];
        require(n.chain!=0 && version==l.version && action<=5);
        // Retirement is terminal for starts. A separate delayed vote can restore
        // late receipt handling without ever reopening authorizations.
        if(l.state==4){
            require(cap==0 && !fast && (action==3 || (action==5 && l.isolated)));
            l.isolated=action==3;
            emit LateReceiptPolicy(msg.sender,d,a,l.isolated);
            return;
        }
        require(action!=5);
        if(action==0){
            require(cap>0 && (!fast || (a==USD && n.fast)));
            Pair storage p=assets[d][a];
            if(a!=USD){
                require(p.token!=address(0));
                if(version==0)l.firstCircle=++policySequence;
                l.managerPin[version+1]=_resolve(a,p);
            }
            bytes32 lane=keccak256(abi.encode(block.chainid,address(this),msg.sender,d,a));
            bytes32 identity=keccak256(abi.encode(lane,n,p,cap,fast,version+1));
            l.revisions[++l.version]=Revision(cap,0,fast,identity);
            if(l.state!=3)l.state=2;
        }else{
            require(version!=0 && cap==0 && !fast);
            if(action==1){
                if(l.revisions[version].activated==0)l.revisions[version].activated=uint64(block.timestamp);
            }else if(action==4)require(l.gross==0);
            else require(l.state!=3 || action==3);
            if(action==3 || action==1)l.isolated=action==3;
            l.state=action;
        }
        Revision storage v=l.revisions[l.version];
        emit RouteChange(msg.sender,d,a,l.version,l.state,v.cap,v.fast,v.identity);
    }
    function reserve(bytes32 id) external returns(bool historical) {
        Order memory o=ISignedOrigin(msg.sender).order(id);
        Lane storage l=lanes[msg.sender][o.source][o.asset];
        Network storage n=networks[o.source];
        require(o.sourceChain!=destinationChain && o.sourceChain!=0 && o.sourceTx!=0);
        require(o.application!=0 && o.emitter!=address(0) && o.nonce!=0);
        require(o.sourceToken!=address(0) && o.sourceSender!=address(0));
        if(o.routeVersion==0){
            // Independent funded settlement is never an alternative ingress to a Circle lane.
            require(o.asset!=USD && o.finality==0 && o.circleNonce==0 && o.maxFee==0 && o.burnAmount==0);
            historical=_source(o,true);
            uint32 known=domainOf[o.sourceChain];
            if(networks[known].chain==o.sourceChain){
                require(o.source==known);
                if(l.version!=0){
                    // Escrow only. No exposure and no authority to receive a Circle message.
                    // Source must predate the first lane. A legacy emitter is constructor-bound.
                    require(o.operator==address(0) && l.firstCircle!=0);
                    if(o.payloadHash!=0)require(sourceBirth[o.payloadHash]!=0 && sourceBirth[o.payloadHash]<l.firstCircle);
                    return true;
                }
            }
            return historical;
        }
        Revision storage v=l.revisions[o.routeVersion];
        require(o.sourceChain==n.chain && !l.isolated);
        if(o.operator==address(0))require(v.activated!=0);
        else {
            require(l.state==1 && l.version==o.routeVersion);
            require((l.gross+=o.gross)<=v.cap);
        }
        require(o.finality==2000 || (o.finality==1000 && v.fast));
        if(o.asset==USD){
            require(o.emitter==n.messenger && o.sourceToken==n.token && o.payloadHash==0);
            require(o.burnAmount>=o.gross && o.maxFee<o.burnAmount && o.maxFee<=o.gross/10 && o.burnAmount-o.gross<=o.maxFee);
        }else{
            Pair storage p=assets[o.source][o.asset];
            if(o.operator!=address(0))require(l.managerPin[o.routeVersion]==_resolve(o.asset,p));
            require(o.emitter==SERVICE && o.sourceToken==p.token && o.payloadHash!=0);
            require(o.burnAmount==o.gross && o.maxFee==0);
        }
    }
    function release(bytes32 id) external {
        Order memory o=ISignedOrigin(msg.sender).order(id);
        if(o.routeVersion==0)_source(o,false);
        else lanes[msg.sender][o.source][o.asset].gross-=o.gross;
    }
    function _word(address a) private pure returns(bytes32){return bytes32(uint256(uint160(a)));}
    function validate(bytes32 id,bytes calldata m,address vault) external view returns(uint256,bytes32){
        return _validate(id,m,vault,false);
    }
    function historical(bytes32 id,bytes calldata m,address vault) external view returns(uint256,bytes32){
        return _validate(id,m,vault,true);
    }
    function _validate(bytes32 id,bytes calldata m,address vault,bool past) private view returns(uint256,bytes32){
        Order memory o=ISignedOrigin(msg.sender).order(id);
        Lane storage l=lanes[msg.sender][o.source][o.asset];
        require(block.chainid==destinationChain && !l.isolated && l.revisions[o.routeVersion].identity!=0);
        require(uint32(bytes4(m[:4]))==1 && uint32(bytes4(m[4:8]))==o.source && uint32(bytes4(m[8:12]))==26);
        require(bytes32(m[44:76])==_word(o.emitter) && uint32(bytes4(m[140:144]))==o.finality);
        uint32 executed=uint32(bytes4(m[144:148]));
        require(executed==2000 || (o.finality==1000 && executed==1000));
        // Only a settled external mint can carry the legacy unbound caller.
        require(bytes32(m[108:140])==_word(vault) || (past && bytes32(m[108:140])==0));
        bytes32 pin;
        if(past)pin=keccak256(abi.encode(l.revisions[o.routeVersion].identity,l.version,l.state,
            TM.codehash,SERVICE.codehash,address(${check(usdc.transmitter)}).codehash));
        if(o.asset!=USD){
            bytes32 live=_resolve(o.asset,assets[o.source][o.asset]);
            if(past)pin=keccak256(abi.encode(pin,l.managerPin[o.routeVersion],live));
            else require(l.managerPin[o.routeVersion]==live);
            require(bytes32(m[76:108])==_word(SERVICE));
            require(m.length>148 && keccak256(m[148:])==o.payloadHash);
            return (o.gross,past?pin:_callback(o));
        }
        require(m.length==408 && bytes32(m[76:108])==_word(TM));
        require(uint32(bytes4(m[148:152]))==1 && bytes32(m[152:184])==_word(o.sourceToken));
        require(bytes32(m[184:216])==_word(vault) && bytes32(m[376:408])==id);
        require(bytes32(m[248:280])==_word(o.sourceSender));
        uint256 charged=uint256(bytes32(m[312:344]));
        require(charged<=o.maxFee && uint256(bytes32(m[280:312]))==o.maxFee && uint256(bytes32(m[216:248]))==o.burnAmount);
        uint256 expiry=uint256(bytes32(m[344:376]));
        require(past || expiry==0 || expiry>block.number);
        return (o.burnAmount-charged,pin);
    }
    function verifyQuorum(bytes32 d,bytes calldata sig) external view returns(address admin){
        return _verify(msg.sender,d,sig);
    }
    function _verify(address origin,bytes32 d,bytes calldata sig) private view returns(address admin){
        require(sig.length==65*(ISignedOrigin(origin).threshold()+1));
        admin=ECDSA.recover(d,sig[:65]);
        address previous=address(0);
        for(uint256 j=65;j<sig.length;j+=65){
            address current=ECDSA.recover(d,sig[j:j+65]);
            require(current>previous && current!=admin && ISignedOrigin(origin).verifier(current));
            previous=current;
        }
    }
    function _callback(Order memory o) private view returns(bytes32){
        return keccak256(abi.encodeWithSignature("executeWithCrossChainToken(uint32,bytes,bytes32,address,uint256,uint32,bytes)",
            o.source,abi.encodePacked(o.sourceSender),assets[o.source][o.asset].tokenId,o.asset,o.gross,uint32(2000),abi.encode(o.id)));
    }
}`;
}

return {schema,orderType,registryInterface,successor,candidateProfile,registry};
})();
const m85=(()=>{
// governance.js
const {registry}=m84;
const {governanceLimits}=m77;
const {controlMethods}=m55;
// No arbitrary self-execution. Only named governance actions can mutate the policy.
function governance(c) {
  return `
${c.arc?registry(c):''}
interface ITokenDecimals {function decimals() external view returns(uint8);}
interface ITreasuryTarget {
    function evidence() external view returns(address);
    function independent(address account) external view returns(bool);
    function verifier(address account) external view returns(bool);
    function getVaultBalance(address a) external view returns(uint256);
    function accounted(address a) external view returns(uint256);
    function fundCapital(address a,uint256 n) external payable;
    function controlReceipt() external view returns(bytes32);
    function owner() external view returns(address);
    function pendingOwner() external view returns(address);
    function isOperator(address) external view returns(bool);
    function authorizedDepositors(address) external view returns(bool);
    function turboFeeBps() external view returns(uint256);
    function broadPause() external view returns(bool);
    function stops() external view returns(uint256);
}
contract ${c.name} is ReentrancyGuard {
    using SafeERC20 for IERC20;
    enum Action { Transfer, Call, AddSigner, RemoveSigner, ReplaceSigner, Threshold, Route, Guardian, Resume, Register, Configure, Activate, Recognize, Recover, FundingRoute, Fund, Ceilings, DepositSource${c.arc?'':', PairVault'} }
    struct Proposal {
        Action action;
        address target;
        address replacement;
        uint256 value;
        bytes data;
        uint256 epoch;
        uint256 votes;
        uint256 ready;
        uint256 expires;
        address proposer;
        bool closed;
    }
    mapping(uint256 => Proposal) private proposals;
    mapping(uint256 => mapping(address => bool)) public approved;
    mapping(address => bool) public signer;
    mapping(address => mapping(bytes4 => bool)) public route;
    mapping(address=>mapping(bytes4=>bytes32)) public pinned;
    mapping(uint256=>bytes32) public proposedCode;
    mapping(uint256=>bytes32) public proposedReceipt;
    mapping(address=>bytes32) private scanned;
    mapping(address=>bytes32) public tokenCode;
    function treasuryAuthority() external pure returns(bytes32){return keccak256("${c.authority}");}
    mapping(address => bool) public accepted;
    mapping(address => mapping(uint256 => uint256)) public spent;
    mapping(address => uint256) public maximum;
    mapping(address => uint256) public daily;
    uint256 public epoch = 1;
    uint256 public threshold = ${c.threshold};
    uint256 public count;
    uint256 public sequence;
    address public guardian = ${c.guardian};
    bool public paused;
${c.unlimited?'    bool public constant UNLIMITED_STRUCTURAL_CAPACITY=true;\n':''}    bool public constant ROLLING=${c.rolling};
    uint256 public constant DELAY = ${c.delay};
    uint256 public constant TTL = ${c.ttl};
    event Proposed(uint256 indexed id, address indexed proposer, Action action, address target, address replacement, uint256 value, bytes data, uint256 epoch, uint256 expires);
    event Vote(uint256 indexed id, address indexed signer, bool approved, uint256 ready);
    event Cancelled(uint256 indexed id, address indexed by);
    event Executed(uint256 indexed id, address indexed by);
    event Policy(uint256 indexed epoch, uint256 threshold, uint256 count);
    event Membership(address indexed account, bool active);
    event Route(address indexed target, bytes4 selector, bool enabled);
    event Emergency(address indexed guardian, bool paused);
    event Payment(address indexed token, address indexed recipient, uint256 amount);
    event Received(address indexed from, uint256 amount);

    ${c.arc?'address constant ARC_USDC=0x3600000000000000000000000000000000000000;':''}
    ${c.arc?'TreasuryRouteRegistry public directory;':''}
    // Constructor has no paired Vault and cannot remove an existing member.
    // Avoid embedding the entire live roster / removal path in initcode.
    function _founder(address who) private {
        require(who!=address(0) && who!=address(this) && who!=guardian && !signer[who]);
        members.push(who);
        signer[who]=true;
        ++count;
        emit Membership(who,true);
    }
    constructor() {
        ${c.arc?'directory=new TreasuryRouteRegistry();':''}
        require(block.chainid == ${c.chain});
${c.signers.map(a=>'        _founder('+a+');').join('\n')}
        require(threshold >= 2 && threshold <= count);
        _asset(address(0), ${c.max}, ${c.daily},18${c.unlimited?'':','+c.hardMax+','+c.hardDaily});
${c.tokens.map(t=>'        _asset('+(c.unlimited?t.slice(0,4):t).join(', ')+');').join('\n')}
${c.routes.map(t=>'        _route('+(c.unlimited?t.slice(0,4):t).join(', ')+', true);').join('\n')}
        emit Policy(epoch, threshold, count);
    }
    receive() external payable { emit Received(msg.sender, msg.value); }
    modifier member() { require(signer[msg.sender]); _; }
    // Bounded by the 32 signer limit. Check both directions at binding,
    // migration, and every privileged change to either roster.
    address[] private members;
    address public pairedVault;
    // The roster commitment remains stable during a selector approval.
    function governanceProfile() external view returns(bytes32) {
        return keccak256(abi.encode(block.chainid,members,guardian,threshold,DELAY,TTL));
    }
    ${c.arc?'':'event Paired(address indexed vault);'}
    function _separate(address who) private view {
        address b=pairedVault;
        if(b==address(0) || ITreasuryTarget(b).owner()!=address(this))return;
        require(ITreasuryTarget(b).independent(who));
        require(!ITreasuryTarget(ITreasuryTarget(b).evidence()).verifier(who));
    }
    function _checkRoster() private view {
        _separate(guardian);
        for(uint256 j=0;j<members.length;++j)_separate(members[j]);
    }
    function _track(address a,bool yes) private {
        if(yes){
            _separate(a);
            members.push(a);
        }else{
            for(uint256 i=0;i<members.length;++i)if(members[i]==a){
                members[i]=members[members.length-1];members.pop();return;
            }
            revert();
        }
    }
    function _member(address a,bool yes) private {
        require(a != address(0) && a != address(this) && signer[a] != yes && (!yes || a!=guardian));
        _track(a,yes);
        signer[a] = yes;
        if (yes) count++; else count--;
        emit Membership(a,yes);
    }
    ${governanceLimits(c)}
    // Reject delegation opcodes on enrollment. PUSH operands are data, not instructions.
    // solc can place a referenced constant between INVALID and the IPFS
    // trailer. Never interpret the digest bytes as executable instructions.
    function _trailer(bytes memory code,uint256 start) private pure returns(bool){
        uint256 tail=code.length-start;
        if(tail!=53 && tail!=85)return false;
        bytes32 first;
        assembly ("memory-safe") { first := mload(add(add(code,32),start)) }
        if(tail==85){
            if(first!=keccak256("Turbo Bridge"))return false;
            start+=32;
        }
        bytes10 prefix;
        bytes7 suffix;
        assembly ("memory-safe") {
            prefix := mload(add(add(code,32),start))
            suffix := mload(add(add(code,74),start))
        }
        return prefix==hex"a2646970667358221220" && suffix==hex"64736f6c634300"
            && code[start+51]==0 && code[start+52]==0x33;
    }
    function _direct(address a) private view {
        bytes memory code=a.code;
        for(uint256 j=0;j<code.length;++j){
            uint8 op=uint8(code[j]);
            if(op==0xfe && _trailer(code,j+1))break;
            require(op!=0xf4 && op!=0xf2);
            if(op>=0x60 && op<=0x7f)j+=op-0x5f;
        }
    }
    function _length(bytes4 k) private pure returns(uint256) {
        // Packed selector / argument count records. No caller-provided table or arbitrary selector.
        bytes memory table=hex"${Object.entries(controlMethods(c.unlimited)).map(([sig,n])=>ethers.utils.id(sig).slice(2,10)+n.toString(16).padStart(2,'0')).join('')}";
        for(uint256 i=0;i<table.length;i+=5){
            bytes4 key;
            assembly ("memory-safe") { key:=shl(224,mload(add(add(table,4),i))) }
            if(k==key)return 4+32*uint256(uint8(table[i+4]));
        }
        return 0;
    }
    function _route(address a,bytes4 selector,bool yes) private {
        require(a != address(this) && !accepted[a] && selector != bytes4(0));
        ${c.arc?'require(a != 0x3600000000000000000000000000000000000000);':''}
        if(yes){
            require(a.code.length>0 && _length(selector)!=0);
            if(scanned[a]!=a.codehash){_direct(a);scanned[a]=a.codehash;}
            ITreasuryTarget(a).controlReceipt();
            pinned[a][selector]=a.codehash;
        } else delete pinned[a][selector];
        require(selector != IERC20.transfer.selector && selector != IERC20.approve.selector && selector != IERC20.transferFrom.selector);
        route[a][selector]=yes;
        emit Route(a,selector,yes);
    }
    function proposal(uint256 id) external view returns(Proposal memory) { return proposals[id]; }
    function pending(uint256 id) public view returns(bool) {
        Proposal storage p=proposals[id];
        return !p.closed && p.epoch==epoch && block.timestamp < p.expires;
    }
    function propose(Action action,address target,address replacement,uint256 value,bytes calldata data) external member nonReentrant returns(uint256 id) {
        if(action==Action.Call){
            require(value==0 && replacement==address(0) && data.length>=4);
            bytes4 k=bytes4(data[:4]);
            require(route[target][k] && pinned[target][k]==target.codehash && data.length==_length(k));
        }
        if(action==Action.Route)require(data.length==4 && value<=1 && (value==0 || target.code.length>0));
        id=++sequence;
        if(action==Action.Call)proposedReceipt[id]=ITreasuryTarget(target).controlReceipt();
        if(action==Action.Fund)proposedCode[id]=replacement.codehash;
        if(${c.arc?'':'action==Action.PairVault || '}action==Action.Route || action==Action.Call || action==Action.Register || action==Action.FundingRoute || action==Action.Recover)proposedCode[id]=target.codehash;
        uint256 expiry=block.timestamp+TTL;
        proposals[id]=Proposal(action,target,replacement,value,data,epoch,0,0,expiry,msg.sender,false);
        emit Proposed(id,msg.sender,action,target,replacement,value,data,epoch,expiry);
    }
    function approve(uint256 id) external member nonReentrant {
        require(pending(id) && !approved[id][msg.sender]);
        Proposal storage p=proposals[id];
        approved[id][msg.sender]=true;
        if (++p.votes == threshold) p.ready=block.timestamp+DELAY;
        emit Vote(id,msg.sender,true,p.ready);
    }
    function revoke(uint256 id) external member nonReentrant {
        require(pending(id) && approved[id][msg.sender]);
        Proposal storage p=proposals[id];
        approved[id][msg.sender]=false;
        if (--p.votes < threshold) p.ready=0;
        emit Vote(id,msg.sender,false,p.ready);
    }
    function cancel(uint256 id) external nonReentrant {
        require(pending(id) && ((msg.sender==guardian && proposals[id].action==Action.Transfer) || msg.sender==proposals[id].proposer));
        proposals[id].closed=true;
        emit Cancelled(id,msg.sender);
    }
    function pause() external nonReentrant {
        require(msg.sender==guardian && !paused);
        paused=true;
        ++epoch;
        emit Emergency(guardian,true);
    }
    function _send(address a,address to,uint256 n) private {
        _charge(a,n);
        _transfer(a,to,n);
        emit Payment(a,to,n);
    }
    function _transfer(address a,address to,uint256 n) private {
        require(to!=address(0) && to!=address(this));
        if (a==address(0)) {
            (bool ok,)=to.call{value:n}("");
            require(ok);
        } else {

            IERC20 token=IERC20(a);
            uint256 beforeFrom=token.balanceOf(address(this));
            uint256 beforeTo=token.balanceOf(to);
            token.safeTransfer(to,n);
            require(token.balanceOf(to)==beforeTo+n && token.balanceOf(address(this))+n==beforeFrom);
        }
    }
    function _checkedCall(Proposal memory p) private {
        address a=p.target;
        ITreasuryTarget target=ITreasuryTarget(a);
        bytes4 k=bytes4(p.data);
        require(route[a][k] && a.codehash==pinned[a][k] && a.code.length!=0 && p.data.length==_length(k));
        bytes32 expected=keccak256(abi.encode(target.controlReceipt(),address(this),keccak256(p.data)));
        (bool ok,bytes memory result)=a.call(p.data);
        require(ok && result.length==0 && target.controlReceipt()==expected && a.codehash==pinned[a][k]);
        uint256 value;
        if(p.data.length>=36){
            bytes memory data=p.data;
            assembly ("memory-safe") { value := mload(add(data,36)) }
        }
        address user=address(uint160(value));
        ${c.arc?`if(k==bytes4(keccak256("bindVault(address)"))){
            require(a==address(directory) && pairedVault==address(0));
            pairedVault=user;
            _checkRoster();
        }else `:''}if(k==bytes4(keccak256("acceptOwnership()")) && pairedVault==address(0)){
            pairedVault=a;
            _checkRoster();
        }else if(k==bytes4(keccak256("acceptOwnership()"))){require(a==pairedVault);_checkRoster();}
        if(pairedVault!=address(0) && (k==bytes4(keccak256("setRole(uint8,address,bool)")) ||
            k==bytes4(keccak256("addOperator(address)")) || k==bytes4(keccak256("addAuthorizedDepositor(address)")) ||
            k==bytes4(keccak256("rotate(address,address,uint256)"))))_checkRoster();
        if(k==bytes4(keccak256("pause()")))require(target.stops()&63==63);
        if(k==bytes4(keccak256("unpause()")))require(!ITreasuryTarget(a).broadPause());
        if(k==bytes4(keccak256("transferOwnership(address)")))require(target.pendingOwner()==user);
        if(k==bytes4(keccak256("acceptOwnership()")))require(target.owner()==address(this));
        if(k==bytes4(keccak256("setTurboFeeBps(uint256)")))require(target.turboFeeBps()==value);
        if(k==bytes4(keccak256("addOperator(address)")))require(target.isOperator(user));
        if(k==bytes4(keccak256("removeOperator(address)")))require(!target.isOperator(user));
        if(k==bytes4(keccak256("addAuthorizedDepositor(address)")))require(target.authorizedDepositors(user));
        if(k==bytes4(keccak256("removeAuthorizedDepositor(address)")))require(!target.authorizedDepositors(user));
    }
    function execute(uint256 id) external nonReentrant {
        Proposal memory p=proposals[id];
        require(pending(id) && p.votes>=threshold && block.timestamp>=p.ready);
        proposals[id].closed=true;
        Action k=p.action;
        address a=p.target;
        if (k==Action.Transfer) {
            require(!paused);
            _send(a,p.replacement,p.value);
        } else if (k==Action.Call) {
            // Revocation alone may cross a changed control receipt. A compromised
            // guardian must not be able to veto removal by repeatedly pausing.
            bool revokeRole;
            if(bytes4(p.data)==bytes4(keccak256("setRole(uint8,address,bool)")) && p.data.length==100){
                bytes memory payload=p.data;
                assembly ("memory-safe") { revokeRole := iszero(mload(add(payload,100))) }
            }
            if(paused && !revokeRole){
                bytes4 selector=bytes4(p.data);
                require(selector==bytes4(keccak256("pause()")) ||
                    selector==bytes4(keccak256("removeOperator(address)")) ||
                    selector==bytes4(keccak256("removeAuthorizedDepositor(address)")) ||
                    selector==bytes4(keccak256("unlockLiquidity(address,uint256,bytes32)")) ||
                    selector==bytes4(keccak256("schedule(bytes32)")) ||
                    selector==bytes4(keccak256("review(bytes32,bytes32)")) ||
                    selector==bytes4(keccak256("approveRecovery(bytes32,address,uint256,bytes32)")) ||
                    selector==bytes4(keccak256("correctBinding(bytes32,bytes32,bytes32)")));
            }
            require(a.codehash==proposedCode[id]);
            require(revokeRole || ITreasuryTarget(a).controlReceipt()==proposedReceipt[id]);
            _checkedCall(p);
            emit Policy(++epoch,threshold,count);
        } else if(k==Action.Fund){
            require(!paused && proposedCode[id]==p.replacement.codehash);
            _fund(p);
        } else if(k==Action.Recover){
            require(!paused && proposedCode[id]==a.codehash);
            _recover(p);
        } else {
            if(k>=Action.Register){
                if(${c.arc?'':'k==Action.PairVault || '}k==Action.Register || (k==Action.FundingRoute && p.value==1))require(proposedCode[id]==a.codehash);
                _policy(p);
            }
            if (k==Action.AddSigner) _member(a,true);
            if (k==Action.RemoveSigner) _member(a,false);
            if (k==Action.ReplaceSigner) { _member(a,false); _member(p.replacement,true); }
            if (k==Action.Threshold) threshold=p.value;
            if (k==Action.Route) {
                require(p.value==0 || a.codehash==proposedCode[id]);
                _route(a,bytes4(p.data),p.value==1);
            }
            if (k==Action.Guardian) { require(a!=address(0) && a!=address(this) && !signer[a]); _separate(a); guardian=a; emit Emergency(a,paused); }
            if (k==Action.Resume) { require(paused); paused=false; emit Emergency(guardian,false); }
            require(threshold>=2 && threshold<=count && count<=32);
            emit Policy(++epoch,threshold,count);
        }
        emit Executed(id,msg.sender);
    }
}`;
}

return {governance};
})();
const m86=(()=>{
// fees.js
function ledger(c){
 return `
    bytes32 private constant TURBO=keccak256("Turbo Bridge");
    mapping(address=>mapping(bytes32=>uint256)) public earnedByModule;
    struct Receipt {
        address asset;
        bytes32 module;
        bytes32 application;
        bytes32 operation;
        address payer;
        uint256 version;
        uint256 due;
        uint256 received;
        uint256 refunded;
        uint256 withdrawn;
    }
    mapping(bytes32=>Receipt) private receipts;
    // One economic operation per application, across all assets and modules.
    mapping(bytes32=>bool) private committed;
    // Service operation must be the canonical origin leg, not a relayer request ID.
    mapping(bytes32=>bool) private invoiced;
    function _claim(bytes32 application,bytes32 operation) private returns(bytes32 key){
        key=keccak256(abi.encode(application,operation));
        require(!committed[key]);
        committed[key]=true;
    }
    mapping(address=>uint256) public withdrawnRevenue;
    mapping(address=>uint256) public refundedRevenue;
    event Billed(bytes32 indexed key,bytes32 indexed app,bytes32 indexed operation,address asset,bytes32 module,address payer,uint256 due,uint256 version);
    event Disbursed(bytes32 indexed key,uint256 amount,bool refund);
    function receipt(bytes32 key) external view returns(Receipt memory){_sync(address(0));
        Receipt memory r=receipts[key];
        // Ten static words. No dynamic offsets.
        assembly ("memory-safe") {return(r,320)}
    }
    function _bill(bytes32 key,Receipt memory r) private {
        require(r.payer!=address(0) && r.operation!=0 && receipts[key].payer==address(0));
        receipts[key]=r;
        emit Billed(key,r.application,r.operation,r.asset,r.module,r.payer,r.due,r.version);
    }
    function bill(address a,bytes32 module,bytes32 application,bytes32 operation,address payer,uint256 gross)
      external returns(bytes32 key) {
        IReview v=IReview(vault);
        _sync(a);
        require(_role(0,msg.sender) && _stops()&8==0);
        require(module!=TURBO && application!=0${c.unlimited?'':' && gross<=type(uint128).max'});
        require(!invoiced[operation] && !consumed[operation]);
        invoiced[operation]=true;
        key=_claim(application,operation);
        uint256 due=quoteFee(a,module,application,gross);
        require(due>0 && due<=v.depositLimit(a));
        _bill(key,Receipt(a,module,application,operation,payer,v.feeVersion(),due,0,0,0));
    }
    function charge(bytes32 id) external onlyVault {
        Order memory o=_readOrder(id);
        ${c.cctp?`if(o.routeVersion!=0){
            (,uint8 state)=registry.status(o.source,o.asset);
            require(state!=3 && address(registry).codehash==registryCode);
        }`:''}
        _bill(keccak256(abi.encode(TURBO,id,vault)),Receipt(o.asset,TURBO,o.application,id,o.sourceSender,orderFeeVersion[id],o.fee,0,0,0));
    }
    function collect(address a,bytes32 m,bytes32 key,uint256 n,address payer) external onlyVault {
        Receipt storage r=receipts[key];
        require(m!=TURBO && r.module==m && r.asset==a && r.payer==payer);
        require((r.received+=n)<=r.due);
        earnedByModule[a][m]+=n;
    }
    function debit(bytes32 key,uint256 n,bool refund) external onlyVault returns(address a,address payer){
        Receipt storage r=receipts[key];
        a=r.asset;
        require(r.refunded+r.withdrawn+n<=r.received);
        if(refund){
            require(r.module!=TURBO);
            r.refunded+=n;refundedRevenue[a]+=n;
            payer=r.payer;
        }else{
            r.withdrawn+=n;withdrawnRevenue[a]+=n;
        }
        emit Disbursed(key,n,refund);
    }`;
}
function fees(native){
 return `
    function collectFee(address a,bytes32 module,bytes32 key,uint256 amount) external ${native?'payable ':''}open(8) nonReentrant {
        require(_policy(a).deposit && amount<=_policy(a).limits[7]);
        evidence.collect(a,module,key,amount,msg.sender);
        _pull(a,amount);
        _earn(a,module,key,amount);
    }
    function disburse(bytes32 key,uint256 n,bool refund) external governance open(16) nonReentrant {
        (address a,address payer)=evidence.debit(key,n,refund);
        _withdrawal(a,n);
        if(!refund)emit RevenuePaid(a,n);
        _book(a).revenue-=n;
        _push(a,refund?payer:owner,n);
    }`;
}

return {ledger,fees};
})();
const m87=(()=>{
// quorum.js
// A non-custodial verifier. There is no path from this component to an asset transfer.
function quorum(c){
 return `
    mapping(address=>bool) public verifier;
    mapping(uint256=>address) public emitter;
    uint256 public threshold=${c.quorum};
    uint256 public count=${c.verifiers.length};
    mapping(bytes32=>uint256) public limit;${c.unlimited?'\n    mapping(bytes32=>bool) public hasLimit;':''}
    mapping(bytes32=>uint256) public exposure;
    mapping(bytes32=>uint256) private orderFeeVersion;
    mapping(bytes32=>bytes32) public reservedNonce;
    mapping(bytes32=>bytes32) public approval;
    bytes32 public controlReceipt;
    event Verifiers(address indexed oldKey,address indexed newKey,uint256 quorum);
    event ScopeLimit(bytes32 indexed scope,uint256 previous,uint256 current);
    event RecoveryApproved(bytes32 indexed id,address indexed from,uint256 amount,bytes32 provenance);
    function _policy() private {
        IReview(vault).consumeChange(msg.sender,keccak256(msg.data),msg.sig==this.rotate.selector);
    }
    function _record() private {
        controlReceipt=keccak256(abi.encode(controlReceipt,msg.sender,keccak256(msg.data)));
    }
    modifier policy(){_policy();_;_record();}
    function updateRisk(address a,uint256[10] calldata x) external policy {
${c.unlimited?'':'        for(uint256 j=0;j<10;j++)require(x[j]<=type(uint128).max);'}
        require(x[7]>0 && x[8]>0 && x[9]>=x[8]);
        if(!IReview(vault).closed(a)){
            require(x[2]<=x[0] && x[0]<=x[1]);
            require(x[3]>=x[4] && x[4]>=x[5] && x[6]>=x[5] && x[9]>=x[5]);
        }
        IReview(vault).applyRisk(a,x);
    }
    function rotate(address previous,address next,uint256 quorum) external policy {
        if(previous!=address(0)){require(verifier[previous]);verifier[previous]=false;--count;}
        if(next!=address(0)){
            require(!verifier[next] && next!=previous && IReview(vault).independent(next));
            verifier[next]=true;++count;
        }

        require(quorum>=2 && quorum<=count && count<=8);
        threshold=quorum;
        emit Verifiers(previous,next,quorum);
    }
    function setScope(address asset,uint8 kind,bytes32 key,uint256 cap) external policy {
${c.unlimited?`        require(kind<3 && key!=0);
        bytes32 scope=keccak256(abi.encode(asset,kind,key));
        emit ScopeLimit(scope,limit[scope],cap);
        hasLimit[scope]=true;
        limit[scope]=cap;
`:`        require(kind<3 && cap<=type(uint128).max);
        bytes32 scope=keccak256(abi.encode(asset,kind,key));
        emit ScopeLimit(scope,limit[scope]==0?type(uint256).max:limit[scope]-1,cap);
        limit[scope]=cap+1;
`}    }
    function approveRecovery(bytes32 id,address from,uint256 amount,bytes32 provenance) external policy {
        require(from!=address(0) && amount!=0 && provenance!=0 && orders[id][0]!=0);
        approval[id]=keccak256(abi.encode(from,amount,provenance));
        emit RecoveryApproved(id,from,amount,provenance);
    }
    function recover(bytes32 id,address from,uint256 n,bytes32 provenance) external onlyVault {
        require(approval[id]==keccak256(abi.encode(from,n,provenance)));
        delete approval[id];
    }
    function _reserve(Order memory o,uint256 cap,bool add) private {
        bytes32[3] memory keys=[o.application,bytes32(o.sourceChain),bytes32(uint256(uint160(o.operator)))];
        for(uint8 i=0;i<3;i++){
            bytes32 scope=keccak256(abi.encode(o.asset,i,keys[i]));
            if(add){
                uint256 ceiling=limit[scope];
                require((exposure[scope]+=o.gross)<=(${c.unlimited?'hasLimit[scope]?ceiling:cap':'ceiling==0?cap:ceiling-1'}));
            }else exposure[scope]-=o.gross;
        }
    }
    function release(bytes32 id,bool paid) external onlyVault {
        Order memory o=_readOrder(id);
        _reserve(o,0,false);
        ${c.cctp?'registry.release(id);':'_source(o,false);'}
        if(paid){
            receipts[keccak256(abi.encode(TURBO,id,vault))].received=o.fee;
            earnedByModule[o.asset][TURBO]+=o.fee;
        }
    }
${c.cctp?'':`    function _verifyQuorum(bytes32 d,bytes calldata sig) private view returns(address admin){
        require(sig.length==65*(threshold+1));
        admin=ECDSA.recover(d,sig[:65]);
        address previous;
        for(uint256 j=65;j<sig.length;j+=65){
            address current=ECDSA.recover(d,sig[j:j+65]);
            require(current>previous && current!=admin && verifier[current]);
            previous=current;
        }
    }`}`;
}

return {quorum};
})();
const m88=(()=>{
// evidence.js
const {sources}=m75;
const {ledger}=m86;
const {quorum}=m87;
// The evidence contract has no spending authority. Only the deploying vault can consume orders.
const {successor,candidateProfile,schema,orderType,registryInterface}=m84;

function evidence(c){
 return `
${orderType}
${c.cctp?registryInterface(c):''}
interface ICandidate {
    ${candidateProfile}
    function count() external view returns(uint256);
    function threshold() external view returns(uint256);
    function paused() external view returns(bool);
}
interface IReview {
    ${c.cctp?'function bookMint(bytes32 id,uint256 amount,bytes32 logKey) external;':''}
    function closed(address a) external view returns(bool);
    function applyRisk(address a,uint256[10] calldata x) external;
    function owner() external view returns(address);
    function intentState(bytes32 id) external view returns(uint8);

    function register(bytes32,address,address,address,uint256,uint256,uint256) external returns(uint256,uint256);
    function roles(uint8,address) external view returns(bool);
    function permissionEpoch() external view returns(uint256);
    function feeBps(address,bytes32) external view returns(uint256);
    function feeLimit() external view returns(uint256);
    function feeVersion() external view returns(uint256);
    function depositLimit(address) external view returns(uint256);
    function stops() external view returns(uint256);
    function accounted(address a) external view returns(uint256);

    function consumeChange(address principal,bytes32 hash,bool rotation) external;
    function independent(address a) external view returns(bool);
}
contract TreasuryEvidence {
    ${c.cctp?'':sources(false,c.arc)}
    ${quorum(c)}
    ${ledger(c)}
    bytes32 public immutable separator;
    bytes32 public constant TYPEHASH=keccak256("${schema}");
    mapping(bytes32=>bool) public consumed;
    mapping(bytes32=>bool) public nonces;
    // Canonical Order ABI columns, independent of Solidity struct packing.
    mapping(bytes32=>bytes32[24]) private orders;
    function _readOrder(bytes32 id) private view returns(Order memory o){
        bytes32[24] memory columns=orders[id];
        assembly ("memory-safe") {o:=columns}
    }
    function _store(Order calldata o) private {
        // Solidity validates each narrow field during digest calculation.
        bytes32[24] storage columns=orders[o.id];
        assembly ("memory-safe") {
            for {let j:=0} lt(j,24) {j:=add(j,1)} {
                sstore(add(columns.slot,j),calldataload(add(o,mul(j,32))))
            }
        }
    }
    ${c.cctp?'IRouteBook public registry; bytes32 private registryCode;':''}
    mapping(bytes32=>bytes32) public expected;
    mapping(bytes32=>bytes32) public assigned;
    event Bound(bytes32 indexed id,bytes32 indexed operation,bytes32 indexed digest,address signer);
    event Replaced(bytes32 indexed id,bytes32 indexed previous,bytes32 indexed next);
    event MessageBound(bytes32 indexed id,bytes32 indexed nonce);
    event RouteStatus(uint32 indexed domain,bool enabled);
    function _role(uint8 role,address account) private view returns(bool){
        return IReview(vault).roles(role,account);
    }
    function _sync(address a) private view {IReview(vault).accounted(a);}
    function _stops() private view returns(uint256){return IReview(vault).stops();}
    modifier onlyVault(){require(msg.sender==vault);_;}
    constructor(${c.cctp?'address initialOwner':''}){
        vault=msg.sender;
${c.verifiers.map(v=>'        verifier['+v+']=true;').join('\n')}
${c.emitters.map(([id,v])=>'        emitter['+id+']='+v+';').join('\n')}
        separator=keccak256(abi.encode(
            keccak256("EIP712Domain(string name,string version,uint256 chainId,address verifyingContract)"),
            keccak256("ContractForge Treasury"),keccak256("4"),block.chainid,msg.sender));
${c.cctp?`        address directory=IRouteAuthority(initialOwner).directory();
        registry=IRouteBook(directory);
        require(registry.governor()==initialOwner);
        require(registry.destinationChain()==block.chainid);
        registryCode=directory.codehash;
        registry.seed(${c.mask},${c.fastMask},${c.routeCap});`:''}
    }
    ${c.cctp?`
    function circleOrder(bytes32 id) external view returns(bool){return uint256(orders[id][21])!=0;}
    function routes(uint32 d) external view returns(uint256,address,address,bool){return registry.legacy(d);}
    function setRoute(uint32 d,bool enabled) external {
        (uint32 version,)=registry.status(d,0x3600000000000000000000000000000000000000);
        configureRoute(d,0x3600000000000000000000000000000000000000,version,0,enabled?1:2,false);
        emit RouteStatus(d,enabled);
    }
    function configureRoute(uint32 d,address asset,uint32 version,${c.amountType} cap,uint8 action,bool fast) public {
        IReview v=IReview(vault);
        require(address(registry).codehash==registryCode);
        _sync(asset);
        if(msg.sender==v.owner()){
            v.consumeChange(msg.sender,(action==2||action==3)?bytes32(0):keccak256(msg.data),false);
        }else{
            require((action==2||action==3) && _role(1,msg.sender));
            // Invalidate delayed reactivation queued before the incident.
            v.consumeChange(v.owner(),bytes32(0),false);
        }
        controlReceipt=keccak256(abi.encode(controlReceipt,msg.sender,keccak256(msg.data)));
        registry.change(d,asset,version,cap,action,fast);
    }
`:''}
    // Evidence of independent review. The subject commits to a single purpose and state.
    // Constructor-only binding in a trailing storage slot. No setters or delegatecall.
    address public vault;
    mapping(bytes32=>bytes32) public reviews;
    mapping(bytes32=>uint256) private overridesBps;
    event ApplicationRate(bytes32 indexed scope,uint256 rate,bool enabled);
    function setAppFee(address a,bytes32 module,bytes32 app,uint256 bps,bool enabled) external policy {
        require(module!=0 && app!=0 && bps<=IReview(vault).feeLimit() && (enabled || bps==0));
        bytes32 key=keccak256(abi.encode(a,module,app));
        overridesBps[key]=enabled?bps+1:0;
        emit ApplicationRate(key,bps,enabled);
    }
    function quoteFee(address a,bytes32 module,bytes32 app,uint256 gross) public view returns(uint256){
        uint256 entry=overridesBps[keccak256(abi.encode(a,module,app))];
        return _price(a,module,gross,entry);
    }
    function _price(address a,bytes32 module,uint256 gross,uint256 entry) private view returns(uint256){
        uint256 rate=entry==0?IReview(vault).feeBps(a,module):entry-1;
        require(rate<=IReview(vault).feeLimit());
        return gross/10000*rate+(gross%10000)*rate/10000;
    }
    event Review(bytes32 indexed subject,bytes32 indexed report);
    function review(bytes32 subject,bytes32 report) external policy {
        require(subject!=0);
        reviews[subject]=report;
        emit Review(subject,report);
    }
    ${!c.cctp&&(c.linked||c.unlimited)?successor(false):''}
    ${c.cctp||c.linked||c.unlimited?`function checkSuccessor(address next,bool accept) external onlyVault {
        ${c.cctp?`require(address(registry).codehash==registryCode);
        bytes32 key=registry.checkSuccessor(vault,next,accept);`:
        `bytes32 key;
        address old=IReview(vault).owner();
        require(ICandidate(next).threshold()>=ICandidate(old).threshold() && !ICandidate(next).paused());
        if(next.codehash!=old.codehash)key=_approved(next,accept);`}
        if(accept && key!=0)delete reviews[key];
    }`:''}
    function order(bytes32 id) external view returns(Order memory){
        // 24 static fields. Return ABI words in schema order.
        Order memory o=_readOrder(id);
        assembly ("memory-safe") {return(o,768)}
    }
    function digest(Order calldata o) public view returns(bytes32){
        return keccak256(abi.encodePacked(hex"1901",separator,keccak256(abi.encode(TYPEHASH,o))));
    }
    function authorize(Order calldata o,bytes calldata signature) external {
        require(o.operator!=address(0) && _role(3,o.operator));
        bytes32 lane=keccak256(abi.encode(TURBO,o.sourceChain,o.source,o.routeVersion,o.emitter));
        uint256 entry=overridesBps[keccak256(abi.encode(o.asset,lane,o.application))];
        require(o.fee==(entry==0?quoteFee(o.asset,TURBO,o.application,o.gross):_price(o.asset,TURBO,o.gross,entry)));
        _accept(o,signature);
    }
    // An Order signed with operator zero is exclusively a recovery instruction.
    // Same canonical replay sets and independent quorum, no payment permission.
    function recoverOrder(Order calldata o,bytes calldata signature) external {
        require(o.operator==address(0) && o.fee==0);
        _accept(o,signature);
    }
    function _accept(Order calldata o,bytes calldata signature) private {
        IReview v=IReview(vault);
        require(o.id!=0 && o.beneficiary!=address(0) && o.beneficiary!=vault && o.deadline>block.timestamp);
        require(o.epoch==v.permissionEpoch());
        require(block.chainid==${c.chain});
        ${c.cctp?'':`require(o.sourceChain!=0 && o.sourceChain!=block.chainid && o.sourceTx!=0);
        require(o.application!=0 && o.emitter!=address(0));
        require(o.sourceSender!=address(0) && o.sourceToken!=address(0) && o.nonce!=0);`}
        require(o.net+o.fee==o.gross && o.net>0 && orders[o.id][0]==0);
        bytes32 op=keccak256(abi.encode(o.sourceChain,o.sourceTx,o.logIndex));
        require(!consumed[op] && !nonces[o.nonce] && (o.operator==address(0) || !invoiced[op]));
        bytes32 d=digest(o);
        address signer=${c.cctp?'registry.verifyQuorum':'_verifyQuorum'}(d,signature);
        require(_role(0,signer));
        bool historical;
        consumed[op]=true;
        nonces[o.nonce]=true;
        _store(o);
        ${c.cctp?`require(address(registry).codehash==registryCode);
        if(o.routeVersion!=0){
            if(o.operator!=address(0))_unused(o.circleNonce);
            else require(o.circleNonce!=0 && !usedNonce[o.circleNonce]);
            require(reservedNonce[o.circleNonce]==0);
            reservedNonce[o.circleNonce]=o.id;
        }
        historical=registry.reserve(o.id);
        if(o.operator==address(0) && o.routeVersion!=0 && ITransmitter(${c.transmitter}).usedNonces(o.circleNonce)!=0)
            historical=true;`:`
        require(o.routeVersion==0 && o.finality==0 && o.circleNonce==0 && o.maxFee==0 && o.burnAmount==0);
        historical=_source(o,true);`}
        if(o.operator==address(0)){
            if(historical || o.sourceSender!=o.beneficiary){
                require(reviews[d]!=0);
                delete reviews[d];
            }
        }else _claim(o.application,o.id);
        _register(o);
        emit Bound(o.id,op,d,signer);
    }
    function _register(Order calldata o) private {
        (uint256 cap,uint256 version)=IReview(vault).register(o.id,o.asset,o.beneficiary,o.operator,o.gross,o.fee,o.deadline);
        orderFeeVersion[o.id]=version;
        if(o.operator!=address(0))_reserve(o,cap,true);
    }
    ${c.cctp?`
    mapping(bytes32=>bool) public usedNonce;
    function _unused(bytes32 nonce) private view {
        require(nonce!=0 && !usedNonce[nonce] && ITransmitter(${c.transmitter}).usedNonces(nonce)==0);
    }
    function bindMessage(bytes32 id,bytes32 nonce) external {
        IReview v=IReview(vault);
        require(_role(0,msg.sender) && (_stops()&256)==0 && v.intentState(id)>=2);
        _unused(nonce);
        require(reservedNonce[nonce]==id && assigned[nonce]==0 && expected[id]==0 && uint256(orders[id][15])!=0);
        assigned[nonce]=id;
        expected[id]=nonce;
        emit MessageBound(id,nonce);
    }
    // Keep the prior nonce assigned forever, even after correction.
    function correctBinding(bytes32 id,bytes32 oldNonce,bytes32 next) external policy {
        require(_stops()&256==0);
        _unused(oldNonce);
        _unused(next);
        require(oldNonce!=0 && expected[id]==oldNonce && next!=0 && assigned[next]==0 && reservedNonce[next]==0);
        reservedNonce[next]=id;
        expected[id]=next;
        assigned[next]=id;
        emit Replaced(id,oldNonce,next);
    }
    // No mint, delegation or external issuer call. Order and receipt have distinct approvals.
    // Proof prefix: destination tx, log index, finalized block hash, evidence root, expiry.
    event HistoricalMint(bytes32 indexed id,bytes32 indexed key,bytes32 indexed nonce,bytes32 digest,uint256 amount);
    function recoverMint(bytes32 id,bytes calldata m,bytes calldata proof) external {
        require(_role(4,msg.sender) && address(registry).codehash==registryCode);
        bytes32 nonce=bytes32(m[12:44]);
        require(id!=0 && nonce!=0 && reservedNonce[nonce]==id && !usedNonce[nonce]);
        require(expected[id]==0 || expected[id]==nonce);
        require(ITransmitter(${c.transmitter}).usedNonces(nonce)==1);
        (uint256 n,bytes32 pin)=registry.historical(id,m,vault);
        bytes32 key=keccak256(abi.encode(block.chainid,proof[:64]));
        require(bytes32(proof[:32])!=0 && bytes32(proof[64:96])!=0 && bytes32(proof[96:128])!=0);
        require(uint256(bytes32(proof[128:160]))>=block.timestamp);
        bytes32 d=keccak256(abi.encode(separator,address(this),IReview(vault).permissionEpoch(),orders[id],keccak256(m),pin,keccak256(proof[:160])));
        require(reviews[d]==bytes32(proof[96:128]) && _role(0,registry.verifyQuorum(d,proof[160:])));
        delete reviews[d];
        usedNonce[nonce]=true;
        assigned[nonce]=id;
        expected[id]=nonce;
        IReview(vault).bookMint(id,n,key);
        emit HistoricalMint(id,key,nonce,d,n);
    }
    function recheck(bytes32 id,bytes calldata m) external view onlyVault {
        registry.validate(id,m,vault);
    }
    function verify(bytes32 id,bytes calldata m) external onlyVault returns(uint256 received,bytes32 nonce,bytes32 hook) {
        nonce=bytes32(m[12:44]);
        require(nonce!=0 && nonce==expected[id] && assigned[nonce]==id && address(registry).codehash==registryCode);
        _unused(nonce);
        usedNonce[nonce]=true;
        (received,hook)=registry.validate(id,m,vault);
    }`:''}
}
`;
}

return {evidence};
})();
const m89=(()=>{
// settlement.js
const {service}=m1;
function settlement(c) {
  return `
    enum Resolution { None, Due, Partial, Funded, Finalized }
    struct Reconciliation {uint256 paidAt; uint256 received; uint256 excess; Resolution status;}
    mapping(bytes32=>Reconciliation) private _progress;
    mapping(address=>uint256) public escrowed;
    mapping(address=>uint256) public surplus;
    event Credit(bytes32 indexed id,bytes32 indexed proof,uint256 amount,uint256 received,uint256 excess);
    function progress(bytes32 id) external view stable returns(Reconciliation memory){
        Reconciliation storage r=_resolution(id);
        assembly ("memory-safe") {
            let out:=mload(0x40)
            for {let j:=0} lt(j,4) {j:=add(j,1)} {mstore(add(out,mul(j,32)),sload(add(r.slot,j)))}
            return(out,128)
        }
    }
    function _classify(bytes32 id,uint256 n,bytes32 proof) private {
        Intent storage i=_intent(id);
        Reconciliation storage r=_resolution(id);
        require(n>0 && proof!=0 && !usedProof[proof]);
        usedProof[proof]=true;
        if(i.proof==0)i.proof=proof;
        uint256 due=i.gross-r.received;
        uint256 credited=n>due?due:n;
        r.received+=credited;
        r.excess+=n-credited;
        surplus[i.asset]+=n-credited;
        escrowed[i.asset]+=credited;
        if(_statusOf(id)==State.Failed){
            _active(256);
            refundable[id]+=credited;
            emit UserEscrow(id,i.beneficiary,refundable[id]);
            return;
        }
        if(credited>0)r.status=r.received==i.gross?Resolution.Funded:Resolution.Partial;
        emit Credit(id,proof,n,r.received,r.excess);
        if(r.status==Resolution.Funded && (stops&64)==0)_settle(id);
    }
    function finalize(bytes32 id) external open(64) nonReentrant {_settle(id);}
    function _settle(bytes32 id) private {
        Intent storage i=_intent(id);
        Reconciliation storage r=_resolution(id);
        require(_statusOf(id)==State.Fulfilled && r.status==Resolution.Funded && r.received==i.gross);
        require(_held(i.asset)>=_capital[i.asset]);
        r.status=Resolution.Finalized;
        _state[id]=State.Settled;
        escrowed[i.asset]-=i.gross;
        _release(id,i.asset,true);
        Book storage b=_book(i.asset);
        b.pending-=i.gross;
        b.retained-=i.fee;
        b.reimbursed+=i.gross;

        _earn(i.asset,TURBO,id,i.fee);
        emit Reimbursed(id,i.asset,i.proof,i.gross);
        emit IntentSettled(id);
    }
    event Restored(bytes32 indexed id,address indexed asset,address indexed from,uint256 amount,bytes32 provenance);
    function restore(bytes32 id,uint256 n,bytes32 provenance) external ${c.assets.some(a=>a.native)?'payable ':''}open(384) nonReentrant {
        evidence.recover(id,msg.sender,n,provenance);
        address a=_intent(id).asset;
        _fund(a,n,id);
        emit Restored(id,a,msg.sender,n,provenance);
    }
    function settleLiquidity(address asset,uint256 amount,bytes32 intentId) external only(Role.Settlement) open(128) nonReentrant {
        require(asset!=address(0));
        ${c.cctp?'if(_isCircle(intentId))require(_resolution(intentId).status==Resolution.Partial);':''}
        _fund(asset,amount,intentId);
    }
${c.assets.some(a=>a.native)?`    function settleNative(bytes32 id) external payable only(Role.Settlement) open(128) nonReentrant {
        _fund(address(0),msg.value,id);
    }`:''}
    function _fund(address a,uint256 n,bytes32 id) private {
        Intent storage i=_intent(id);
        require(i.asset==a);
        if(_statusOf(id)==State.Failed){
            ${c.cctp?'require(!_isCircle(id));':''}
        }else require(_statusOf(id)==State.Fulfilled);
        uint256 prior=_resolution(id).received;
        if(prior!=0)require((stops&256)==0);
        require(n<=i.gross-prior);
        _pull(a,n);
        _classify(id,n,keccak256(abi.encode("funded",address(this),block.chainid,id,a,n,msg.sender,prior)));
    }
${c.cctp?`
    function _isCircle(bytes32 id) private view returns(bool){return evidence.circleOrder(id);}
    address public constant TRANSMITTER=${c.transmitter};
    address public constant MESSENGER=${c.messenger};

    bytes32 private dependencies;
    bytes32 private pendingHook;
    address private constant SERVICE=${ethers.utils.getAddress(service(c.chain))};
    // Only the exact ABI-encoded executeWithCrossChainToken payload committed by
    // the registry is accepted. No forwarding or user-chosen target.
    fallback(bytes calldata input) external returns(bytes memory){
        require(msg.sender==SERVICE && pendingHook!=0 && pendingHook==keccak256(input));
        delete pendingHook;
        return abi.encode(keccak256("circle-cctpx-execute-success"));
    }
    function bookMint(bytes32 id,uint256 n,bytes32 key) external open(384) nonReentrant {
        _onlyEvidence();
        require(_statusOf(id)>=State.Fulfilled);
        address a=_intent(id).asset;
        _capital[a]+=n;
        require(_held(a)>=_capital[a]);
        _classify(id,n,key);
    }
    event Mint(bytes32 indexed id,bytes32 indexed nonce,bytes32 indexed messageHash);
    function _dependencies() private view returns(bytes32){
        return keccak256(abi.encode(TRANSMITTER.codehash,MESSENGER.codehash,USDC.codehash,SERVICE.codehash));
    }
    function receiveCctp(bytes32 id,bytes calldata m,bytes calldata attestation) external only(Role.Settlement) open(128) nonReentrant {
        require(_statusOf(id)>=State.Fulfilled && attestation.length>0);
        require(dependencies==_dependencies());
        address asset=_intent(id).asset;
        (uint256 n,bytes32 nonce,bytes32 hook)=evidence.verify(id,m);
        pendingHook=hook;
        uint256 held=_held(asset);
        require(ITransmitter(TRANSMITTER).receiveMessage(m,attestation));
        require(ITransmitter(TRANSMITTER).usedNonces(nonce)==1);
        require(pendingHook==0 && dependencies==_dependencies() && _held(asset)==held+n);
        if(hook!=0)evidence.recheck(id,m);
        _capital[asset]+=n;
        bytes32 proof=keccak256(m);
        _classify(id,n,proof);
        emit Mint(id,nonce,proof);
    }`:''}
    mapping(bytes32=>uint256) public refundable;
    event UserEscrow(bytes32 indexed id,address indexed beneficiary,uint256 remaining);
    // Anyone may relay. The verified beneficiary is immutable and cannot be redirected.
    function claimCancelled(bytes32 id,uint256 n) external open(272) nonReentrant {
        Intent storage i=_intent(id);
        address a=i.asset;
        _withdrawal(a,n);
        refundable[id]-=n;
        escrowed[a]-=n;
        _push(a,i.beneficiary,n);
        emit UserEscrow(id,i.beneficiary,refundable[id]);
    }`;
}

return {settlement};
})();
const m90=(()=>{
// vault.js
const {controls}=m68;
const {fees}=m86;
const {evidence}=m88;
const {settlement}=m89;

function vault(c) {
  // Emit each distinct rate table once. Calls are constructor-only, so the
  // optimizer can omit all initialization helpers from deployed bytecode.
  const rates=new Map();
  const init=c.assets.map(a=>{
    const key=JSON.stringify(a.fees.map(([module])=>module));
    // The fee ceiling is 2000 bps. Each of at most 16 rates fits in 12 bits.
    const packed=a.fees.reduce((word,[,bps],i)=>word|(BigInt(bps)<<BigInt(i*12)),0n);
    if(!rates.has(key))rates.set(key,{index:rates.size,entries:a.fees});
    const limits=[5,6,7,10,11,12,8,8,9].map(i=>a.values[i]);
    if(c.unlimited)limits[7]=a.withdrawal;
    const flags=a.values.slice(0,4).reduce((n,x,i)=>n+(Number(x)*256**i),0);
    const words=[a.values[4],...limits].map(n=>BigInt(n).toString(16));
    const width=Math.ceil(Math.max(...words.map(x=>x.length))/2);
    const bytes=words.map(x=>x.padStart(width*2,'0')).join('');
    return `        _register(${a.token},"${a.symbol}",${flags},${c.unlimited?'':a.structural+','}hex"${bytes}");
        _fees${rates.get(key).index}(${a.token},${packed});`;
  });
  const native=c.assets.some(a=>a.native);
  const legacy=c.assets.filter(a=>['USDC','EURC','cirBTC'].includes(a.symbol)&&!a.native);
  const turbo=legacy.find(a=>a.symbol==='USDC')?.token||c.assets[0].token;
  return `
${evidence(c)}
interface IMetadata { function decimals() external view returns(uint8); }
interface IAuthority {function treasuryAuthority() external view returns(bytes32);}
interface ITransmitter { function usedNonces(bytes32 nonce) external view returns(uint256); function receiveMessage(bytes calldata message, bytes calldata attestation) external returns(bool); }

contract ${c.name} is ReentrancyGuard {
    using SafeERC20 for IERC20;
    struct Policy {
        uint8 decimals;
        bool deposit;
        bool withdraw;
        bool fulfill;
        ${c.unlimited?'bool enrolled;':'uint256 single;'}
        uint256[10] limits;
    }
    struct Book {
        uint256 deposits;
        uint256 withdrawn;
        uint256 locked;
        uint256 pending;
        uint256 retained;
        uint256 payments;
        uint256 reimbursed;
        uint256 earned;
        uint256 revenue;
    }
    struct Intent {
        address asset;
        address beneficiary;
        uint256 gross;
        uint256 fee;
        uint256 net;
        uint256 deadline;

        bytes32 proof;
        bool locked;
        address operator;
        uint256 epoch;
    }
    enum State { None, Created, Fulfilled, Settled, Failed }
    enum Role { Admin, Guardian, Depositor, Operator, Settlement, Rebalancer }
    address public owner;
    address public pendingOwner;
    bytes32 private successorHash;
    TreasuryEvidence public evidence;
    mapping(address=>uint256) private _capital;
    function accounted(address a) external view stable returns(uint256){return _capital[a];}
    mapping(address=>bytes32) private tokenHash;

    ${controls(c)}
    ${fees(native)}
    uint256 public constant MAX_FEE = ${c.absoluteFee};
    uint256 private constant MAX_LIFETIME = ${c.life};
    bytes32 public constant TURBO = keccak256("Turbo Bridge");
    address private constant PRIMARY = ${turbo};
${legacy.map(a=>'    address public constant '+a.symbol.toUpperCase()+' = '+a.token+';').join('\n')}
    mapping(Role=>mapping(address=>bool)) public roles;
    mapping(address=>uint8) private occupied;
    mapping(address=>bool) public destinations;
    mapping(address=>Policy) private policies;
    mapping(address=>Book) private _books;
    mapping(address=>mapping(uint256=>uint256)) public dailyOut;
    mapping(address=>mapping(uint256=>uint256)) public dailyPaid;
${c.unlimited?'    bool public constant UNLIMITED_STRUCTURAL_CAPACITY=true;\n':''}    bool public constant ROLLING=${c.rolling};
    // Both ledgers use the same immutable clock. A policy change never erases buckets.
    function _consume(mapping(uint256=>uint256) storage ledger,uint256 n,uint256 cap) private {
        ${c.rolling?`uint256 h=block.timestamp/1 hours;
        uint256 total=n;
        for(uint256 j=0;j<=24 && j<=h;++j)total+=ledger[h-j];
        require(total<=cap);
        ledger[h]+=n;`:`require((ledger[block.timestamp/1 days]+=n)<=cap);`}
    }
    mapping(bytes32=>Intent) private intents;
    mapping(bytes32=>State) private _state;

    mapping(bytes32=>bool) public usedProof;
    mapping(address=>mapping(bytes32=>uint256)) public feeBps;

    event Deposited(address indexed asset,address indexed from,uint256 amount);
    event Withdrawn(address indexed asset,address indexed to,uint256 amount);
    event LiquidityLocked(address indexed asset,uint256 amount,bytes32 indexed intentId);
    event LiquidityUnlocked(address indexed asset,uint256 amount,bytes32 indexed intentId);
    event IntentCreated(bytes32 indexed intentId,address indexed user,address asset,uint256 amount);
    event IntentFulfilled(bytes32 indexed intentId,address indexed recipient,address asset,uint256 amount);
    event IntentSettled(bytes32 indexed intentId);
    event IntentFailed(bytes32 indexed intentId,string reason);
    event FeesCollected(address indexed asset,uint256 amount);
    event TurboFeeCollected(bytes32 indexed intentId,address indexed asset,uint256 feeAmount);
    event OperatorAdded(address indexed operator);
    event OperatorRemoved(address indexed operator);
    event TurboFeeUpdated(uint256 oldBps,uint256 newBps);
    event Ownership(address indexed current,address indexed proposed);
    event Permission(Role indexed role,address indexed account,bool enabled);
    event Destination(address indexed account,bool enabled);
    event Halt(address indexed actor,bool paused);
    event Rebalanced(address indexed asset,address indexed destination,uint256 amount);
    event Reimbursed(bytes32 indexed id,address indexed asset,bytes32 indexed proof,uint256 amount);
    event FeeRate(address indexed asset,bytes32 indexed module,uint256 bps);
    event Revenue(address indexed asset,bytes32 indexed module,bytes32 indexed referenceId,uint256 fee);
    event RevenuePaid(address indexed asset,uint256 amount);
    event Asset(address indexed asset,string symbol,uint8 decimals);

    // Share typed lookups across entry points without changing the public mapping getters or slots.
    function _policy(address a) private view returns(Policy storage p){return policies[a];}
    function _book(address a) private view returns(Book storage b){return _books[a];}
    function _resolution(bytes32 id) private view returns(Reconciliation storage r){return _progress[id];}
    function _intent(bytes32 id) private view returns(Intent storage i){return intents[id];}
    function _hasRole(Role r,address a) private view returns(bool){return roles[r][a];}
    function _closed(address a) private view returns(bool){return closed[a];}
    function _statusOf(bytes32 id) private view returns(State){return _state[id];}
    function _onlyEvidence() private view {require(msg.sender==address(evidence));}
    function _checkOwner() private view {require(msg.sender==owner && !_reentrancyGuardEntered());}
    modifier governance(){ _checkOwner(); _; _receipt(); }
    function _checkRole(Role role) private view {require(_hasRole(role,msg.sender));}
    modifier only(Role role){ _checkRole(role); _; }
    // These fixed-size tuples have no dynamic offsets. Read only the documented
    // slots, writing the ABI result directly to fresh memory. No storage writes.
    function books(address a) external view stable returns(Book memory){
        Book storage b=_book(a);
        assembly ("memory-safe") {
            let out:=mload(0x40)
            for {let j:=0} lt(j,9) {j:=add(j,1)} {mstore(add(out,mul(j,32)),sload(add(b.slot,j)))}
            return(out,288)
        }
    }
    function intentState(bytes32 id) external view stable returns(State){return _statusOf(id);}
    // Constructor admits distinct members only. Live rotation retains epoch invalidation.
    function _initialRole(Role r,address a) private {
        _eligible(a);
        occupied[a]=1;
        roles[r][a]=true;
        ++permissionEpoch;
        emit Permission(r,a,true);
        if(r==Role.Operator)emit OperatorAdded(a);
    }
    constructor(${c.linked?"address initialGovernance":""}) {
        require(block.chainid==${c.chain});
        ${c.linked?'require(initialGovernance!=address(0));':''}
        evidence=new TreasuryEvidence(${c.cctp?c.owner:''});
        owner=${c.owner};
        ${c.linked||c.cctp||c.unlimited?'require(IAuthority(owner).treasuryAuthority()==keccak256("'+c.authority+'"));':''}
        require(!evidence.verifier(owner) && owner!=address(this) ${c.contractOwner?'&& owner.code.length>0':''});
        emit Ownership(owner,address(0));
${c.roles.map(([k,v])=>'        _initialRole(Role.'+k+','+v+');').join('\n')}
${c.destinations.map(v=>'        _destination('+v+',true);').join('\n')}
${init.join('\n')}
${c.cctp?'        require(TRANSMITTER.code.length>0 && MESSENGER.code.length>0);dependencies=_dependencies();':''}
    }
${Array.from(rates.values(),({index,entries})=>`    function _fees${index}(address asset,uint256 table) private {
${entries.map(([k],i)=>'        _rate(asset,keccak256("'+k+'"),(table>>'+(12*i)+')&4095);').join('\n')}
    }`).join('\n')}
    // Each of the ten limits occupies the same minimal width within this asset.
    function _register(address a,string memory symbol,uint32 flags,${c.unlimited?'':'uint256 ceiling,'}bytes memory encoded) private {
        Policy storage p=policies[a];
        require(${c.unlimited?'!p.enrolled':'p.single==0 && ceiling>0'});
        ${c.unlimited?'p.enrolled=true;':'p.single=ceiling;'}
        p.decimals=uint8(flags);
        p.deposit=uint8(flags>>8)!=0;
        p.withdraw=uint8(flags>>16)!=0;
        p.fulfill=uint8(flags>>24)!=0;
        uint256 width=encoded.length/10;
        require(width!=0 && width<=32 && width*10==encoded.length);
        for(uint256 i=0;i<10;++i){
            uint256 value;
            // Load a word ending at the final byte of this element. The first
            // load overlaps only the array length. No read past the payload.
            assembly ("memory-safe") {
                value:=and(mload(add(encoded,mul(add(i,1),width))),sub(shl(mul(8,width),1),1))
            }
            p.limits[i]=value;
        }
        if(a!=address(0)) {
            require(a.code.length>0 && IMetadata(a).decimals()==p.decimals);
            _rawBalance(a,address(this));
        }

        tokenHash[a]=a.codehash;

        emit Asset(a,symbol,p.decimals);
    }
    function policy(address a) external view stable returns(Policy memory){
        Policy storage p=_policy(a);
        assembly ("memory-safe") {
            let out:=mload(0x40)
            let flags:=sload(p.slot)
${c.unlimited?`            // Five packed bytes including enrollment, followed by ten full limit slots.
            for {let j:=0} lt(j,5) {j:=add(j,1)} {mstore(add(out,mul(j,32)),byte(sub(31,j),flags))}
            for {let j:=1} lt(j,11) {j:=add(j,1)} {mstore(add(out,mul(add(j,4),32)),sload(add(p.slot,j)))}
`:`            // decimals, deposit, withdraw and fulfill occupy one byte each.
            for {let j:=0} lt(j,4) {j:=add(j,1)} {mstore(add(out,mul(j,32)),byte(sub(31,j),flags))}
            // structural single and ten uint256 limits
            for {let j:=1} lt(j,12) {j:=add(j,1)} {mstore(add(out,mul(add(j,3),32)),sload(add(p.slot,j)))}
`}            return(out,480)
        }
    }
    function _verifier(address a) private view returns(bool){return evidence.verifier(a);}
    function _eligible(address a) private view {
        require(a!=address(0) && a!=address(this) && a!=owner && occupied[a]==0 && !_verifier(a));
    }
    ${c.cctp||c.linked||c.unlimited?'function _successor(address next,bool accept) private {evidence.checkSuccessor(next,accept);}':''}
    function transferOwnership(address next) external governance {
        _eligible(next);
        ${c.contractOwner?"require(next.code.length>0);":""}
        ${c.cctp||c.linked||c.unlimited?'_successor(next,false);':'if(next.code.length>0)require(IAuthority(next).treasuryAuthority()==keccak256("'+c.authority+'"));'}
        successorHash=next.codehash;
        pendingOwner=next;
        emit Ownership(owner,next);
    }
    function acceptOwnership() external stable {
        require(msg.sender==pendingOwner && msg.sender.codehash==successorHash && !_verifier(msg.sender));
        ${c.cctp||c.linked||c.unlimited?'_successor(msg.sender,true);':''}
        owner=msg.sender;
        ++permissionEpoch;++policyVersion;_receipt();
        _clearPending();
    }
    function _clearPending() private {
        pendingOwner=address(0);
        emit Ownership(owner,address(0));
    }
    function cancelOwnershipTransfer() external governance {
        ++permissionEpoch;
        _clearPending();
    }
    function _role(Role r,address a,bool yes) private {
        require(_hasRole(r,a)!=yes);
        if(yes){
            require(a!=pendingOwner);
            _eligible(a);
        }
        occupied[a]=yes?1:0;
        if(!yes && (r==Role.Admin || r==Role.Operator))++generation;
        roles[r][a]=yes;
        ++permissionEpoch;
        emit Permission(r,a,yes);
        if(r==Role.Operator){
            if(yes) emit OperatorAdded(a); else emit OperatorRemoved(a);
        }
    }
    function setRole(Role r,address a,bool yes) external governance { _role(r,a,yes); }
    function addOperator(address a) external governance { _role(Role.Operator,a,true); }
    function removeOperator(address a) external governance { _role(Role.Operator,a,false); }
    function operators(address a) external view returns(bool){return _hasRole(Role.Operator,a);}
    function isOperator(address a) external view returns(bool){return _hasRole(Role.Operator,a);}
    function addAuthorizedDepositor(address a) external governance { _role(Role.Depositor,a,true); }
    function removeAuthorizedDepositor(address a) external governance { _role(Role.Depositor,a,false); }
    function authorizedDepositors(address a) external view returns(bool){return _hasRole(Role.Depositor,a);}
    function _destination(address to,bool yes) private {
        require(to!=address(0) && to!=address(this));
        destinations[to]=yes;
        emit Destination(to,yes);
    }
    function setDestination(address to,bool yes) external governance {_destination(to,yes);}
    function _rate(address a,bytes32 module,uint256 bps) private {
        require(${c.unlimited?'_policy(a).enrolled':'_policy(a).single!=0'} && bps<=feeLimit && module!=0);
        if(a==PRIMARY && module==TURBO) emit TurboFeeUpdated(feeBps[a][module],bps);
        ++feeVersion;
        feeBps[a][module]=bps;
        emit FeeRate(a,module,bps);
    }
    function setFee(address a,bytes32 module,uint256 bps) external governance {_rate(a,module,bps);}
    function setTurboFeeBps(uint256 bps) external governance {_rate(PRIMARY,TURBO,bps);}
    function turboFeeBps() external view returns(uint256){return feeBps[PRIMARY][TURBO];}
    function _earn(address a,bytes32 module,bytes32 id,uint256 fee) private {
        if(fee==0) return;
        _book(a).earned+=fee;${c.unlimited?'\n        require(_book(a).retained<=type(uint256).max-_book(a).earned);':''}
        _book(a).revenue+=fee;

        emit Revenue(a,module,id,fee);
        emit FeesCollected(a,fee);
        if(module==TURBO) emit TurboFeeCollected(id,a,fee);
    }
    function _rawBalance(address a,address who) private view returns(uint256){
        return IERC20(a).balanceOf(who);
    }
    function _checkToken(address a) private view {
        if(a!=address(0))require(a.codehash==tokenHash[a] && IMetadata(a).decimals()==_policy(a).decimals);
    }
    function _held(address a) private view returns(uint256){
        return _balance(a,address(this));
    }
    function _balance(address a,address who) private view returns(uint256) {
        _checkToken(a);
        return ${native?"a==address(0)?who.balance:":""}_rawBalance(a,who);
    }
    function getVaultBalance(address a) public view stable returns(uint256){
        require(${c.unlimited?'_policy(a).enrolled':'_policy(a).single>0'});
        return _held(a);
    }
    function _coverage(address a,uint256 floor) private view returns(bool,uint256){
        Book storage b=_book(a);
        uint256 held=_capital[a];
${c.unlimited?`        uint256 committed=b.locked+b.retained+b.revenue+escrowed[a]+surplus[a];
        if(_held(a)<held || held<committed || held-committed<floor)return(false,0);
        return(true,held-committed-floor);
`:`        uint256 committed=b.locked+b.retained+b.revenue+floor+escrowed[a]+surplus[a];
        if(_held(a)<held || held<committed)return(false,0);
        return(true,held-committed);
`}    }
    function _free(address a,uint256 floor) private view returns(uint256 free){
        (,free)=_coverage(a,floor);
    }
    function getAvailableLiquidity(address a) public view stable returns(uint256){return _free(a,_policy(a).limits[0]);}
    function getAssetData(address a) external view returns(uint256 totalDeposited,uint256 available,uint256 locked,uint256 pendingSettlement,uint256 feesEarned){
        Book storage b=_book(a);
        return (b.deposits,getAvailableLiquidity(a),b.locked,b.pending,b.earned);
    }
    function emergency(address a) external view stable returns(bool){return _free(a,0)<=_policy(a).limits[2];}
    function _pull(address a,uint256 n) private {
        require(n!=0${c.unlimited?'':' && n<=_policy(a).single'});
        _capital[a]+=n;
        ${native?`if(a==address(0)){require(msg.value==n);return;}
        require(msg.value==0);`:''}
        uint256 beforeBalance=_held(a);
        uint256 beforeUser=_balance(a,msg.sender);
        IERC20(a).safeTransferFrom(msg.sender,address(this),n);
        require(_held(a)==beforeBalance+n && _balance(a,msg.sender)+n==beforeUser);
    }
    function _push(address a,address to,uint256 n) private {
        Policy storage p=_policy(a);
        require(to!=address(this) && to!=address(0) && n>0${c.unlimited?'':' && n<=p.single'});
        _consume(dailyOut[a],n,p.limits[9]);
        uint256 beforeBalance=_held(a);
        require(beforeBalance>=_capital[a]);
        _capital[a]-=n;
        ${native?`if(a==address(0)){
            (bool ok,)=to.call{value:n}("");
            require(ok);
        }else`:''}{
            _tokenOut(a,to,n,beforeBalance);
        }
        ${native?'if(a==address(0))require(address(this).balance+n==beforeBalance);else ':''}_checkToken(a);
    }
    function _tokenOut(address a,address to,uint256 n,uint256 beforeFrom) private {
        IERC20 t=IERC20(a);
        uint256 beforeTo=_rawBalance(a,to);

        t.safeTransfer(to,n);
        require(_rawBalance(a,to)==beforeTo+n && _rawBalance(a,address(this))+n==beforeFrom);
    }
    function _deposit(address a,uint256 n) private open(8) nonReentrant {
        if(msg.sender!=owner)_checkRole(Role.Depositor);
        require(_policy(a).deposit && n<=_policy(a).limits[7]);
        ${c.arc?`if(msg.sender==owner && a==0x3600000000000000000000000000000000000000){
            require(n!=0 && msg.value==n*1e12);
            _capital[a]+=n;
        }else {require(msg.value==0);_pull(a,n);}`:native?'_pull(a,n);':'require(msg.value==0);_pull(a,n);'}
        _books[a].deposits+=n;
        emit Deposited(a,msg.sender,n);
    }
    function deposit(address a,uint256 n) external ${native?"payable ":""}{_deposit(a,n);}
    event Reconciled(address indexed asset,uint256 amount,bool fromSurplus);
    function reconcile(address a,uint256 n,bool excess) external governance open(264) {
        _delay();
        require((_policy(a).deposit || _closed(a)) && n>0 && n<=_policy(a).limits[7]);
        if(excess)surplus[a]-=n;else _capital[a]+=n;
        require(_held(a)>=_capital[a]);
        emit Reconciled(a,n,excess);
    }
    function recoverToken(address a,uint256 n) external governance open(272) nonReentrant {
        _delay();
        require(a.code.length>0 && ${c.unlimited?'!_policy(a).enrolled':'_policy(a).single==0'} && n>0${c.arc?' && a!=0x3600000000000000000000000000000000000000':''});
        _tokenOut(a,owner,n,_rawBalance(a,address(this)));
        emit Withdrawn(a,owner,n);
    }
    function fundCapital(address a,uint256 n) external payable {require(msg.sender==owner);_deposit(a,n);}
    function _withdrawal(address a,uint256 n) private view {
        require(_policy(a).withdraw && n<=_policy(a).limits[8]);
    }
    function _withdraw(address a,uint256 n) private governance open(16) nonReentrant {
        _withdrawal(a,n);require(n<=_free(a,_policy(a).limits[0]));
        _returnCapital(a,owner,n);
        emit Withdrawn(a,owner,n);
    }
    function withdraw(address a,uint256 n) external {_withdraw(a,n);}
${legacy.map(a=>['deposit','withdraw'].map(k=>'    function '+k+(a.symbol==='cirBTC'?'CirBTC':a.symbol)+'(uint256 amount) external { _'+k+'('+a.symbol.toUpperCase()+',amount); }').join('\n')).join('\n')}
    function rebalance(address a,address to,uint256 n) external only(Role.Rebalancer) open(32) nonReentrant {
        _withdrawal(a,n);require(!_closed(a) && destinations[to] && n<=_free(a,_policy(a).limits[1]));
        _returnCapital(a,to,n);
        emit Rebalanced(a,to,n);
    }
    function _returnCapital(address a,address to,uint256 n) private {
        _book(a).withdrawn+=n;
        _push(a,to,n);
    }
    function intent(bytes32 id) external view stable returns(Intent memory){
        Intent storage i=_intent(id);
        assembly ("memory-safe") {
            let out:=mload(0x40)
            // Two full address slots, four uints, proof, packed locked/operator, epoch.
            for {let j:=0} lt(j,7) {j:=add(j,1)} {mstore(add(out,mul(j,32)),sload(add(i.slot,j)))}
            let pair:=sload(add(i.slot,7))
            mstore(add(out,224),and(pair,1))
            mstore(add(out,256),and(shr(8,pair),sub(shl(160,1),1)))
            mstore(add(out,288),sload(add(i.slot,8)))
            return(out,320)
        }
    }
    function register(bytes32 id,address asset,address to,address operator,uint256 gross,uint256 fee,uint256 deadline)
        external stable returns(uint256 cap,uint256 version){
        _onlyEvidence();require( _statusOf(id)==State.None);
        Policy storage p=_policy(asset);
        Intent storage i=_intent(id);
        intents[id].asset=asset;i.beneficiary=to;i.gross=gross;i.fee=fee;
        i.net=gross-fee;i.deadline=deadline;i.operator=operator;i.epoch=generation;
        require(deadline<=block.timestamp+lifetime);
        if(operator==address(0)){
            _active(256);
            require(${c.unlimited?'p.enrolled':'p.single!=0'});
            _state[id]=State.Failed;
            emit IntentFailed(id,"recovery");
            return(0,0);
        }
        _active(1);
        require(p.fulfill && gross<=p.limits[5]);
        // Evidence validates exact application terms. Retain an independent upper bound here.
        require(fee<=${c.unlimited?'gross/10000*feeLimit+(gross%10000)*feeLimit/10000':'gross*feeLimit/10000'});
        outstanding[asset]++;
        _state[id]=State.Created;
        emit IntentCreated(id,to,asset,gross);
        return(p.limits[3],feeVersion);
    }
    function _release(bytes32 id,address a,bool paid) private {
        evidence.release(id,paid);
        outstanding[a]--;
    }
    function _created(bytes32 id,address asset,uint256 amount) private view returns(Intent storage i){
        i=_intent(id);
        require(_statusOf(id)==State.Created && i.asset==asset && i.gross==amount);
    }
    function _operator(Intent storage i) private view {
        require(i.operator==msg.sender && i.epoch==generation && block.timestamp<=i.deadline);
    }
    function lockLiquidity(address asset,uint256 amount,bytes32 intentId) external only(Role.Operator) open(2) nonReentrant {
        Intent storage i=_created(intentId,asset,amount);
        _operator(i);
        require(!i.locked && amount<=_free(asset,_policy(asset).limits[0]));
        Book storage b=_book(asset);
        require(b.locked+b.pending+amount<=_policy(asset).limits[3]);
        i.locked=true;
        b.locked+=amount;
        emit LiquidityLocked(asset,amount,intentId);
    }
    function unlockLiquidity(address asset,uint256 amount,bytes32 intentId) external open(256) nonReentrant {
        Intent storage i=_created(intentId,asset,amount);
        require(msg.sender==owner || _hasRole(Role.Admin,msg.sender) || block.timestamp>i.deadline || i.epoch!=generation);
        if(i.locked){
            _book(asset).locked-=amount;
            i.locked=false;
            emit LiquidityUnlocked(asset,amount,intentId);
        }
        if(msg.sender==owner)_receipt();
        _release(intentId,asset,false);
        _state[intentId]=State.Failed;
        emit IntentFailed(intentId,block.timestamp>i.deadline?"expired":"cancelled");
    }
    function fulfillAndPay(address asset,uint256 amount,bytes32 intentId,address recipient) external {
        _pay(asset,amount,0,intentId,recipient);
    }
    function fulfillAndPayWithFee(address asset,uint256 grossAmount,uint256 feeAmount,bytes32 intentId,address recipient) external {
        _pay(asset,grossAmount,feeAmount,intentId,recipient);
    }
    function _pay(address a,uint256 gross,uint256 fee,bytes32 id,address to) private only(Role.Operator) open(4) nonReentrant {
        Intent storage i=_created(id,a,gross);
        _operator(i);
        require(i.locked && i.fee==fee && i.beneficiary==to);
        Policy storage p=_policy(a);
        Book storage b=_book(a);
        (bool covered,)=_coverage(a,p.limits[0]);
        require(covered);
        _consume(dailyPaid[a],gross,p.limits[6]);
        require((b.pending+=gross)<=p.limits[4]);
        b.locked-=gross;
        b.payments+=i.net;
        b.retained+=fee;${c.unlimited?`
        // Reserve counter headroom for every pending reimbursement and fee.
        require(b.pending<=type(uint256).max-b.reimbursed && b.retained<=type(uint256).max-b.earned);`:''}
        _progress[id].paidAt=block.timestamp;
        _resolution(id).status=Resolution.Due;
        evidence.charge(id);
        _state[id]=State.Fulfilled;
        i.locked=false;
        _push(a,to,i.net);
        emit IntentFulfilled(id,to,a,i.net);
    }
${settlement(c)}
}`;
}

return {vault};
})();
const m91=(()=>{
// generator.js
const {capsule}=m83;
const {allowed}=m55;
const {routes,destination,pairs}=m1;
const {governance}=m85;
const {vault}=m90;

// Arc contract directory. Addresses are chain-scoped, including testnet.
const arc={
  5042:['0xbEf5f6d51CB62b58e6A8f77868681825C6fe21c1','0x171A4217b86A807A64eB94757Db6849fb4bDbAA0',
    '0x81D40F21F12A8F0E3252Bccb954D722d4c464B64','0x28b5a0e9C621a5BadaA536219b3a228C8168cf5d','0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48'],
  5042002:['0x89B50855Aa3bE2F677cD6303Cec089B5F319D72a','0xf0C4a4CE82A5746AbAAd9425360Ab04fbBA432BF',
    '0xE737e5cEBEEBa77EFE34D4aa090756590b1CE275','0x8FE6B999Dc680CcFDD5Bf7EB0974218be2542DAA','0x1c7d4b196cb0c7b01d743fbc6116a902379c7238']
};
const usdc='0x3600000000000000000000000000000000000000';
const modules=['Turbo Bridge','Settlement','Payment Links','Invoices','Send Assets','MultiSend','Crosschain'];
const risk=['minimum','target','emergency','exposure','single','daily','maxPending','maxPayment','dailyPayments'];
const permissions=['Admin','Guardian','Depositor','Operator','Settlement','Rebalancer'];
function profile(chain){
  if(!arc[chain])return [];
  return [usdc,...arc[chain].slice(0,2)].map((token,i)=>({
    symbol:['USDC','EURC','cirBTC'][i],token,decimals:[6,6,8][i],deposit:true,withdraw:true,fulfill:i===0,
    fees:Object.fromEntries(modules.map((k,j)=>[k,[100,5,200,200,20,20,10][j]]))
  }));
}
function check(ok,message){if(!ok)throw Error(message);}
function number(n,label,max=2n**128n-1n,min=0){
  check(/^(0|[1-9][0-9]{0,77})$/.test(String(n)) && (!Number.isInteger(n)||Number.isSafeInteger(n)) &&
    BigInt(n)>=min && BigInt(n)<=max,label+' must be an integer between '+min+' and '+max);
  return BigInt(n);
}
const UINT256=(1n<<256n)-1n;
function units(value,decimals,wide=false){
  const [whole,frac='']=String(value).split('.');
  check(typeof value==='string' && /^(0|[1-9][0-9]*)(\.[0-9]+)?$/.test(value) && frac.length<=decimals,'Enter a positive decimal amount with at most '+decimals+' decimal places, or 0');
  return number(BigInt(whole+frac.padEnd(decimals,'0')),'Token amount',wide?UINT256:undefined);
}
function arcUnits(native){
  const wei=number(native,'Native units',2n**256n-1n);
  return {units:wei/1000000000000n,dust:wei%1000000000000n};
}
function address(x){
  const v=String(x||'').trim();
  check(/^0x[0-9a-fA-F]{40}$/.test(v) && BigInt(v)>65535n && !/^0x(.)\1{39}$/i.test(v),'Enter a nonzero public address, without placeholders: '+v);
  return ethers.utils.getAddress(v);
}
function unique(items,label){check(items.length===new Set(items).size,'Duplicate '+label);return items;}
function lines(input){return String(input||'').trim().split(/\n/).map(s=>s.trim()).filter(Boolean);}
function dependencies(oz){
  const paths=['token/ERC20/IERC20','utils/introspection/IERC165','interfaces/IERC1363','token/ERC20/utils/SafeERC20','utils/ReentrancyGuard','utils/cryptography/ECDSA'];
  return paths.map(p=>oz['@openzeppelin/contracts/'+p+'.sol'].replace(/^(\/\/ SPDX-License-Identifier:|pragma solidity |import ).*$/gm,'').trim()).join('\n\n');
}
function policy(a,c){
  const s=a.symbol;
  check(/^[A-Za-z][A-Za-z0-9_]{0,15}$/.test(s),'Invalid asset symbol');
  const native=a.native===true;
  check(!native||!c.arc,'Arc uses only ERC-20 USDC for vault accounting');
  const token=native?'address(0)':address(a.token);
  const decimals=Number(number(a.decimals,s+' decimals',36));
  check(!native||decimals===18,'Native assets use 18 decimals');
  const weth=destination(c.chain)?.extra.WETH;
  for(const t of profile(c.chain).concat(weth?[{...weth,symbol:"WETH"}]:[])){
    if(s.toLowerCase()===t.symbol.toLowerCase()||t.token.toLowerCase()===token.toLowerCase())
      check(s===t.symbol && token===t.token && decimals===t.decimals,'Use the verified '+t.symbol+' on this network');
  }
  const flags=[a.deposit,a.withdraw,a.fulfill];
  check(flags.every(v=>typeof v==='boolean') && (a.withdraw||a.fulfill),'Enable an exit for '+s);
  const limits=risk.map(k=>limitAmount(a[k],decimals,s+' '+k,c.unlimited));
  const withdrawal=c.unlimited?limitAmount(a.withdrawal||a.single,decimals,s+' withdrawal',true):limits[4];
  const structural=c.unlimited?undefined:limitAmount(a.structural||a.single,decimals,s+' structural transaction ceiling');
  check(c.unlimited||structural>=limits[4],s+': structural ceiling must cover the operating single limit');
  const [min,target,emergency,exposure,single,daily,pending,payment,cap]=limits;
  check(emergency<=min && min<=target && single>0n && withdrawal>0n && daily>=withdrawal && (!c.unlimited||daily>=payment) && pending<=exposure &&
    payment<=pending && (c.unlimited||payment<=single) && cap>=payment && (!a.fulfill||payment>0n),s+': check reserve order, exposure, per-operation and daily caps');
  const fees=Object.entries(a.fees).sort(([a],[b])=>a<b?-1:a>b?1:0).map(([k,v])=>{
    check(/^[A-Za-z][A-Za-z0-9 _-]{0,31}$/.test(k),'Invalid fee module');
    return [k,number(v,k,c.cap)];
  });
  check(fees.length<=16,'At most 16 fee modules per asset');
  return {symbol:s,token,native,withdrawal,structural,values:[decimals,...flags,...limits],fees};
}
function limitAmount(value,decimals,label,wide=false){
  try{return units(value,decimals,wide);}
  catch{throw Error(label+': enter a non-negative token amount with at most '+decimals+' decimal places. Do not enter scaled units.');}
}
function tokenRows(input){
  const known=profile(Number(input.chain)),wide=input.capacity==='unlimited';
  return lines(input.tokens).map((line,i)=>{
    const label='Accepted Tokens row '+(i+1);
    const [a,...cols]=line.split(/\s+/);
    let v;
    try{v=address(a);}catch{throw Error(label+': invalid token address');}
    const token=known.find(t=>t.token===v);
    check(!known.length||v!==usdc,label+': Arc USDC uses the native limits only');
    const legacy=cols.length===2;
    check(!wide||cols.length!==5,label+': remove both fixed ceilings in Unlimited mode');
    check(legacy||cols.length===3||cols.length===5,label+': use address decimals single daily [hardSingle hardDaily]');
    const dec=legacy?(token?.decimals??255):Number(number(cols.shift(),label+' decimals',36));
    check(!token||dec===token.decimals,label+': '+token?.symbol+' requires '+token?.decimals+' decimals');
    const [one,day,upper=one,total=day]=cols.map((x,j)=>legacy?number(x,label+' legacy base units',wide?UINT256:undefined):limitAmount(x,dec,label+' '+['transaction','daily','hard transaction','hard daily'][j],wide));
    check(one>0n&&day>=one&&upper>=one&&total>=day&&total>=upper,label+': check transaction, daily and safety ceilings');
    return [v,one,day,dec,upper,total];
  });
}
function generate(input,oz){
  check(input.capacity===undefined || ['fixed','unlimited'].includes(input.capacity),'Choose a valid financial capacity mode');
  const c={unlimited:input.capacity==='unlimited',name:input.name,chain:Number(number(input.chain,'Chain ID',Number.MAX_SAFE_INTEGER,1))};
  c.arc=!!arc[c.chain];
  c.authority='ContractForge Governance V4.8 '+(c.unlimited?'Unlimited':'Fixed');
  c.amountType=c.unlimited?'uint256':'uint128';
  check(input.confirmed===true,'Review and confirm all public addresses');
  check(/^[A-Z][A-Za-z0-9_]{0,62}$/.test(c.name)&&!['ICandidate','IGovernanceProfile','IVaultLink','IEvidenceLink','ICircleTokens','IRouteBook','IRouteAuthority','TreasuryRouteRegistry','ISignedOrigin','Brake','IReview','ITokenDecimals','IAuthority','ITreasuryTarget','Order','TreasuryEvidence','ECDSA','Receipt','Domain','Resolution','Reconciliation','IERC20','IERC165','IERC1363','SafeERC20','ReentrancyGuard','IMetadata','ITransmitter','Policy','Intent','Book','State','Role','Action','Proposal'].includes(c.name),'Use a unique Solidity name starting with a capital letter');
  let body;
  if(input.kind==='governance'){
    c.signers=unique(lines(input.signers).map(address),'signer');
    check(c.signers.length<=32,'At most 32 signers');
    c.threshold=number(input.threshold,'Threshold',c.signers.length,2);
    c.guardian=address(input.guardian);
    check(!c.signers.includes(c.guardian),'Use a separate guardian');
    c.delay=number(input.delay,'Timelock',2592000,60);
    c.ttl=number(input.ttl,'Lifetime',31536000,c.delay+1n);
    c.max=limitAmount(input.max,18,'Native transaction cap',c.unlimited);
    c.daily=limitAmount(input.daily,18,'Native daily cap',c.unlimited);
    if(!c.unlimited){
      c.hardMax=limitAmount(input.hardMax||input.max,18,'Native transaction ceiling');
      c.hardDaily=limitAmount(input.hardDaily||input.daily,18,'Native daily ceiling');
      c.newCap=number(input.newCap||'1000000','Future token daily ceiling in whole tokens',10n**30n,1);
    }
    c.rolling=input.rolling===true;
    check(c.max>0n && c.daily>=c.max,'Native daily cap must cover the positive transaction cap');
    check(c.unlimited||(c.hardMax>=c.max && c.hardDaily>=c.daily && c.hardDaily>=c.hardMax),'Native safety ceilings must cover both limits');
    c.tokens=tokenRows(input);
    unique(c.tokens.map(t=>t[0]),'token');
    c.routes=lines(input.routes).map(line=>{
      const [t,k,...extra]=line.split(/\s+/), v=address(t);
      check(!extra.length && /^0x[a-fA-F0-9]{8}$/.test(k) && allowed(k,c.unlimited) &&
        !c.tokens.some(([a])=>v===a) && !(c.arc&&v===usdc),'Invalid route or reserved selector');
      return [v,k.toLowerCase()];
    });
    unique(c.routes.map(t=>t.join()),'route');
    check(c.tokens.length<=16 && c.routes.length<=64,'Too many tokens or routes');
    body=governance(c);
  }else{
    check(input.kind==='vault','Unknown treasury mode');
    c.linked=input.linked===true;
    c.contractOwner=c.unlimited||c.linked||input.contractOwner===true;
    c.owner=c.linked?'initialGovernance':address(input.owner);
    c.roles=permissions.flatMap(k=>lines(input[k]).map(v=>[k,address(v)]));
    for(const key of permissions.slice(0,5))check(c.roles.some(([k])=>k===key),'Enter '+key+' address');
    unique(c.roles.map(t=>t[1]),'role address');
    check(!c.roles.some(t=>t[1]===c.owner),'Owner must be separate from operational roles');
    c.verifiers=unique(lines(input.verifiers).map(address),'verifier');
    check(c.verifiers.length>=2 && c.verifiers.length<=8 && c.verifiers.every(a=>a!==c.owner && !c.roles.some(t=>t[1]===a)),'Use 2–8 independent financial verifiers, separate from operational roles');
    c.quorum=number(input.quorum,'Verifier quorum',c.verifiers.length,2);
    c.emitters=lines(input.emitters).map(line=>{
      const [id,emitter,...extra]=line.split(/\s+/);
      check(!extra.length,'Use source chain and event emitter per line');
      return [number(id,'Origin chain',Number.MAX_SAFE_INTEGER,1),address(emitter)];
    });
    check(c.emitters.length<=16,'At most 16 source emitters');
    unique(c.emitters.map(t=>t[0]),'source chain');
    c.destinations=unique(lines(input.destinations).map(address),'destination');
    check(c.roles.length<=32 && c.destinations.length<=32 && (!!c.destinations.length===c.roles.some(([k])=>k==='Rebalancer')),'Pair rebalancers with approved destinations (up to 32 entries)');
    c.cap=number(input.cap,'Initial operational fee limit',2000);
    c.absoluteFee=number(input.absoluteFee===''||input.absoluteFee==null?input.cap:input.absoluteFee,'Absolute structural fee ceiling',2000,c.cap);
    c.rolling=input.rolling===true;
    c.life=number(input.life,'Intent lifetime',2592000,1);
    check(input.assets.length>0 && input.assets.length<=8,'Choose 1–8 assets');
    c.assets=input.assets.map(a=>policy(a,c));
    unique(c.assets.map(a=>a.token),'asset');
    unique(c.assets.map(a=>a.symbol.toUpperCase()),'symbol');
    c.policyDelay=number(input.policyDelay??86400,'Policy delay',2592000,3600);
    c.cctp=input.cctp===true;
    if(c.cctp){
      c.contractOwner=true;
      check(c.arc && c.assets.some(a=>a.token===usdc),'CCTP requires the Arc USDC asset');
      [c.transmitter,c.messenger]=arc[c.chain].slice(2,4).map(address);
      const selected=unique(input.domains??[0],'CCTP domain');
      c.sources=routes(c.chain).filter(r=>selected.includes(r.domain));
      c.fast=unique(input.fastDomains??[],'Fast domain');
      check(c.fast.every(d=>c.sources.some(r=>r.domain===d&&r.fast)),'Fast requires an eligible selected source');
      c.routeCap=limitAmount(input.routeCap||input.assets.find(a=>a.symbol==='USDC').exposure,6,'USDC route exposure',c.unlimited);
      check(c.routeCap>0n,'USDC route exposure must be positive');
      c.mask=c.sources.reduce((mask,r)=>mask|(1n<<BigInt(r.domain)),0n);
      c.fastMask=c.fast.reduce((mask,d)=>mask|(1n<<BigInt(d)),0n);
      check(c.sources.length>0 && c.sources.length===selected.length,'Choose at least one listed EVM origin');
    }
    // A blank list denies ingress until a scoped policy is approved.
    body=vault(c);
  }
  const code='// SPDX-License-Identifier: MIT\n// ContractForge '+'T4.8'+' | maturity: experimental | NOT AUDITED\npragma solidity ^0.8.24;\n\n// OpenZeppelin Contracts 5.4.0 (MIT)\n'+capsule(input)+'\n'+dependencies(oz)+'\n'+body+'\n';
  const labTokens=c.tokens?.map(([a,,,d])=>[a,d])||c.assets?.filter(a=>!a.native).map(a=>[a.token,a.values[0]])||[];
  const labEndpoints=c.cctp?[c.messenger,c.transmitter]:[];
  const roles=c.signers?{signers:c.signers,guardian:c.guardian,threshold:String(c.threshold),delay:String(c.delay),ttl:String(c.ttl)}:undefined;
  const operations=c.roles?[...c.roles.map(x=>x[1]),...c.verifiers]:[];
  return {roles,operations,initialOwner:!c.linked&&(c.cctp||c.unlimited)&&c.owner||undefined,name:c.name,capacity:c.unlimited?'unlimited':'fixed',code,labTokens,labEndpoints,template:'treasury-'+input.kind,problems:[],chain:c.chain};
}

return {arc,modules,risk,permissions,profile,units,arcUnits,limitAmount,tokenRows,generate};
})();
export const archived={'4':m11.generate,'4.1':m21.generate,'4.2':m31.generate,'4.3':m42.generate,'4.4':m53.generate,'4.5':m63.generate,'4.6':m73.generate,'4.7':m82.generate,'4.8':m91.generate};
