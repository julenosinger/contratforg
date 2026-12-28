// Circle USDC and TokenMessengerV2 deployments, verified separately for both environments.
// Record both sides explicitly. A matching address across domains is not a lookup rule.
const main='0x28b5a0e9C621a5BadaA536219b3a228C8168cf5d';
const test='0x8FE6B999Dc680CcFDD5Bf7EB0974218be2542DAA';
const directory=[
 ['Ethereum',0,1,'0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48',main,'Ethereum Sepolia',11155111,'0x1c7D4B196Cb0C7B01d743Fbc6116a902379C7238',test],
 ['Avalanche',1,43114,'0xB97EF9Ef8734C71904D8002F8b6Bc66Dd9c48a6E',main,'Fuji',43113,'0x5425890298aed601595a70AB815c96711a31Bc65',test],
 ['Optimism',2,10,'0x0b2C639c533813f4Aa9D7837CAf62653d097Ff85',main,'OP Sepolia',11155420,'0x5fd84259d66Cd46123540766Be93DFE6D43130D7',test],
 ['Arbitrum',3,42161,'0xaf88d065e77c8cC2239327C5EDb3A432268e5831',main,'Arbitrum Sepolia',421614,'0x75faf114eafb1BDbe2F0316DF893fd58CE46AA4d',test],
 ['Base',6,8453,'0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913',main,'Base Sepolia',84532,'0x036CbD53842c5426634e7929541eC2318f3dCF7e',test],
 ['Polygon PoS',7,137,'0x3c499c542cEF5E3811e1192ce70d8cC03d5c3359',main,'Polygon Amoy',80002,'0x41E94Eb019C0762f9Bfcf9Fb1E58725BfB0e7582',test]
];
export function routes(chain){
  if(![5042,5042002].includes(chain))return [];
  const i=chain===5042?2:6;
  return directory.map(row=>({name:row[i===2?0:5],domain:row[1],chain:row[i],token:row[i+1],messenger:row[i+2]}));
}
