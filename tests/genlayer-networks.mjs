// Phase 15: honesty and security of the GenLayer networks. The capability model (vm / solidityDeploy /
// chainIdAmbiguous / solidityVerifiedEvidence), the central deploy guard netSolidityDeployOk, and a characterization
// snapshot that freezes every non-GenLayer network's identity (unchanged except the additive evm/true defaults).
import { loadApp } from './harness.mjs';

const { ev, w } = loadApp();
let pass = 0, fail = 0;
const ok = (c, m, d) => { if (c) pass++; else { fail++; console.log('  FAIL  ' + m + (d === undefined ? '' : ' ' + JSON.stringify(d))); } };
const eq = (a, b, m) => ok(a === b, m + ' (got ' + JSON.stringify(a) + ', want ' + JSON.stringify(b) + ')');

const KEYS = JSON.parse(ev('JSON.stringify(Object.keys(NETWORKS))'));

/* ---- 1. Characterization: non-GenLayer networks keep their identity, gaining only vm:'evm' / solidityDeploy:true ---- */
eq(ev("NETWORKS.robinhoodMain.chainIdDec"),46623,'legacy drafts retain their historical ID');
eq(ev("netSolidityDeployOk('robinhoodMain')"),false,'retired ID is never deployable');
const FROZEN = {
  ethereum: ['Ethereum', '0x1', 1, true, 'ETH'],
  polygon: ['Polygon', '0x89', 137, true, 'POL'],
  base: ['Base', '0x2105', 8453, true, 'ETH'],
  arbitrum: ['Arbitrum One', '0xa4b1', 42161, true, 'ETH'],
  optimism: ['Optimism', '0xa', 10, true, 'ETH'],
  avalanche: ['Avalanche C-Chain', '0xa86a', 43114, true, 'AVAX'],
  bnb: ['BNB Chain', '0x38', 56, true, 'BNB'],
  robinhoodVerified: ['Robinhood Chain', '0x1237', 4663, true, 'ETH'],
  arcMain: ['Arc Mainnet', '0x13b2', 5042, true, 'USDC'],
  arc: ['Arc Testnet', '0x4cef52', 5042002, false, 'USDC'],
  hyperMain: ['HyperEVM Mainnet', '0x3e7', 999, true, 'HYPE'],
  hyper: ['HyperEVM Testnet', '0x3e6', 998, false, 'HYPE'],
  elysiumMain: ['Elysium Mainnet', '0x1863d', 99901, true, 'HYPE'],
  elysium: ['Elysium Testnet', '0x185d9', 99801, false, 'HYPE'],
  robinhood: ['Robinhood Testnet', '0xB626', 46630, false, 'ETH'],
  sepolia: ['Ethereum Sepolia', '0xaa36a7', 11155111, false, 'ETH'],
  amoy: ['Polygon Amoy', '0x13882', 80002, false, 'POL'],
  basesep: ['Base Sepolia', '0x14a34', 84532, false, 'ETH'],
  arbsep: ['Arbitrum Sepolia', '0x66eee', 421614, false, 'ETH'],
  opsep: ['Optimism Sepolia', '0xaa37dc', 11155420, false, 'ETH'],
};
{
  const t = 'characterization: ';
  eq(KEYS.length, 23, t + 'still 23 networks');
  for (const k of Object.keys(FROZEN)) {
    const n = ev(`NETWORKS['${k}']`);
    const id = [n.label, n.chainIdHex, n.chainIdDec, n.isMainnet, n.gasSymbol];
    ok(JSON.stringify(id) === JSON.stringify(FROZEN[k]), t + k + ' identity is unchanged', JSON.stringify(id));
    eq(n.vm, 'evm', t + k + ': vm defaults to evm');
    eq(n.solidityDeploy, true, t + k + ': solidityDeploy defaults to true');
    eq(n.chainIdAmbiguous, undefined, t + k + ': not chain-ambiguous');
  }
}

/* ---- 2. Capability model for the three GenLayer networks ---- */
{
  const t = 'capabilities: ';
  eq(ev("NETWORKS.genlayerStudio.vm"), 'genvm-sim', t + 'Studionet is a GenVM simulator');
  eq(ev("NETWORKS.genlayerStudio.solidityDeploy"), false, t + 'Studionet: no Solidity deploy');
  eq(ev("NETWORKS.genlayerStudioDev.vm"), 'genvm-sim', t + 'Studio Dev is a GenVM simulator');
  eq(ev("NETWORKS.genlayerStudioDev.solidityDeploy"), false, t + 'Studio Dev: no Solidity deploy');
  eq(ev("NETWORKS.genlayerClarke.vm"), 'evm', t + 'Clarke is an EVM (Arbitrum Orbit L2)');
  eq(ev("NETWORKS.genlayerClarke.solidityDeploy"), true, t + 'Clarke: Solidity deploy allowed');
  eq(ev("NETWORKS.genlayerClarke.chainIdAmbiguous"), true, t + 'Clarke: chain 4221 is ambiguous (legacy zkSync entry)');
  // the labels are unchanged (tests depend on them)
  eq(ev("NETWORKS.genlayerStudio.label"), 'GenLayer Studionet', t + 'Studionet label unchanged');
  eq(ev("NETWORKS.genlayerStudioDev.label"), 'GenLayer Studio Dev', t + 'Studio Dev label unchanged');
  eq(ev("NETWORKS.genlayerClarke.label"), 'GenLayer Clarke (Testnet)', t + 'Clarke label unchanged');
}

/* ---- 3. netSolidityDeployOk: the single central guard ---- */
{
  const t = 'netSolidityDeployOk: ';
  eq(ev("netSolidityDeployOk('genlayerStudio')"), false, t + 'Studionet refused');
  eq(ev("netSolidityDeployOk('genlayerStudioDev')"), false, t + 'Studio Dev refused');
  eq(ev("netSolidityDeployOk('genlayerClarke')"), true, t + 'Clarke allowed');
  eq(ev("netSolidityDeployOk('sepolia')"), true, t + 'a testnet allowed');
  eq(ev("netSolidityDeployOk('ethereum')"), true, t + 'a mainnet allowed');
  eq(ev("netSolidityDeployOk('nope')"), false, t + 'an unknown key refused');
  eq(ev("JSON.stringify(Object.keys(NETWORKS).filter(k => !netSolidityDeployOk(k)).sort())"), '["genlayerStudio","genlayerStudioDev"]', t + 'only the two Studio simulators are refused across all networks');
}

/* ---- 4. The evidence gate: a GenVM simulator can never claim Solidity deploy, and evidence (if any) must be registered ---- */
{
  const t = 'evidence gate: ';
  // architectural invariant: genvm-sim implies solidityDeploy false (the guard cannot be "opened" for a simulator)
  const bad = KEYS.filter((k) => ev(`NETWORKS['${k}'].vm`) === 'genvm-sim' && ev(`NETWORKS['${k}'].solidityDeploy`) === true);
  ok(bad.length === 0, t + 'no genvm-sim network claims Solidity deploy', JSON.stringify(bad));
  // every GenLayer network carries the evidence field (empty until a real deploy is verified and registered)
  eq(typeof ev("NETWORKS.genlayerStudio.solidityVerifiedEvidence"), 'string', t + 'Studionet has the evidence field');
  eq(typeof ev("NETWORKS.genlayerStudioDev.solidityVerifiedEvidence"), 'string', t + 'Studio Dev has the evidence field');
  eq(typeof ev("NETWORKS.genlayerClarke.solidityVerifiedEvidence"), 'string', t + 'Clarke has the evidence field');
}

/* ---- 5. deployCompiled: the central guard every deploy path funnels through ---- */
{
  const t = 'deploy guard: ';
  let msg = '';
  try { await ev("deployCompiled({ abi: [], bytecode: '0x' }, [], 'genlayerStudio')"); } catch (e) { msg = String(e.message || e); }
  ok(/Deploy blocked/.test(msg) && /simulator for Python/.test(msg), t + 'deployCompiled refuses Studionet with the reason', msg);
  let msg2 = '';
  try { await ev("deployCompiled({ abi: [], bytecode: '0x' }, [], 'genlayerStudioDev')"); } catch (e) { msg2 = String(e.message || e); }
  ok(/Deploy blocked/.test(msg2), t + 'deployCompiled refuses Studio Dev', msg2);
  // Clarke is NOT blocked by the guard (it reaches the next step, not the guard error)
  let msg3 = '';
  try { await ev("deployCompiled({ abi: [], bytecode: '0x' }, [], 'genlayerClarke')"); } catch (e) { msg3 = String(e.message || e); }
  ok(!/Deploy blocked/.test(msg3), t + 'deployCompiled does not block Clarke', msg3);
}

/* ---- 6. compileAndDeploy: the single-deploy button path blocks before compiling ---- */
{
  const t = 'single deploy: ';
  ev("window.__compiled = false; pendingSource = { name: 'C', code: 'contract C {}', template: 'ai' }; account = '0xabc'; signer = {}; activeNetwork = 'genlayerStudio';");
  ev("reqBlockReason = () => ''; reqAddressProblem = () => ''; matGate = async () => true; compilePendingResolved = async () => { window.__compiled = true; return null; };");
  await ev('compileAndDeploy()');
  eq(ev('window.__compiled'), false, t + 'compileAndDeploy does not compile on Studionet (the guard blocks first)');
}

/* ---- 7. The deploy button is disabled with the reason; copy/download keep working ---- */
{
  const t = 'deploy button: ';
  ev("activeNetwork = 'genlayerStudio'; pendingSource = { name: 'C', code: 'contract C {}', template: 'ai' };");
  ev('reqApplyDraftState();');   // no draft: copy/download enabled, deploy enabled (draft-wise)
  ev('dplRender();');            // the network guard then disables only the deploy button
  eq(ev("document.getElementById('btnCompileDeploy').disabled"), true, t + 'the deploy button is disabled on Studionet');
  eq(ev("document.getElementById('btnCompileDeploy').title"), 'GenLayer Studio is a simulator for Python Intelligent Contracts; Solidity deploy is not supported here. Use GenLayer Clarke (testnet).', t + 'the reason is shown on the button');
  eq(ev("document.getElementById('btnCopySol').disabled"), false, t + 'copy still works on Studionet');
  eq(ev("document.getElementById('btnDownloadSol').disabled"), false, t + 'download still works on Studionet');
  // back on a normal network the button is enabled again
  ev("activeNetwork = 'sepolia'; reqApplyDraftState(); dplRender();");
  eq(ev("document.getElementById('btnCompileDeploy').disabled"), false, t + 'the deploy button is enabled again on a normal network');
}

/* ---- 8. chain-ambiguous (Clarke): the genesis-hash check ---- */
{
  const t = 'chain genesis: ';
  const G = '0x' + 'a'.repeat(64), O = '0x' + 'b'.repeat(64);

  // equal genesis -> ok
  ev(`fetch = async () => ({ json: async () => ({ result: { hash: '${G}' } }) });`);
  ev(`provider = { getBlock: async () => ({ hash: '${G}' }) };`);
  await ev("checkChainGenesis('genlayerClarke')");
  eq(ev('chainGenesisState.status'), 'ok', t + 'equal genesis -> ok');

  // divergent genesis -> mismatch
  ev(`provider = { getBlock: async () => ({ hash: '${O}' }) };`);
  await ev("checkChainGenesis('genlayerClarke')");
  eq(ev('chainGenesisState.status'), 'mismatch', t + 'divergent genesis -> mismatch');

  // app RPC fails -> unknown (warn, not block)
  ev(`fetch = async () => { throw new Error('down'); };`);
  await ev("checkChainGenesis('genlayerClarke')");
  eq(ev('chainGenesisState.status'), 'unknown', t + 'app RPC fails -> unknown (warn, not blocked)');

  // a mismatch blocks deployCompiled
  ev(`chainGenesisState = { key: 'genlayerClarke', status: 'mismatch', detail: 'd' };`);
  let msg = '';
  try { await ev("deployCompiled({ abi: [], bytecode: '0x' }, [], 'genlayerClarke')"); } catch (e) { msg = String(e.message || e); }
  ok(/Deploy blocked/.test(msg), t + 'deployCompiled blocks on a genesis mismatch', msg);
  ev('chainGenesisState = null;');

  // non-ambiguous networks are never checked
  let called = false;
  ev("fetch = async () => { called = true; return { json: async () => ({ result: {} }) }; };");
  await ev("checkChainGenesis('sepolia')");
  eq(ev('chainGenesisState'), null, t + 'a non-ambiguous network is never checked');
}

/* ---- 9. wallet switch on an ambiguous network: 4902 add-chain and user rejection ---- */
{
  const t = 'wallet switch: ';
  ev("activeNetwork = 'genlayerClarke'; account = '0xabc';");
  ev("ethers.providers.Web3Provider = function(){ return { getSigner: () => ({}), getBlock: async () => ({ hash: '0x' + 'a'.repeat(64) }) }; };");
  ev(`fetch = async () => ({ json: async () => ({ result: { hash: '0x' + 'a'.repeat(64) } }) });`);

  // 4902 -> the app adds the chain automatically
  ev("window.__calls = []; window.ethereum = { request: async (r) => { window.__calls.push(r.method); if (r.method === 'wallet_switchEthereumChain') { const e = new Error('not added'); e.code = 4902; throw e; } return null; } };");
  await ev('switchWalletNetwork()');
  eq(ev("window.__calls.join(',')"), 'wallet_switchEthereumChain,wallet_addEthereumChain', t + '4902 falls back to adding the chain');

  // 4001 (rejected) -> no add, no crash
  ev("window.__calls = []; window.ethereum = { request: async (r) => { window.__calls.push(r.method); const e = new Error('rejected'); e.code = 4001; throw e; } };");
  await ev('switchWalletNetwork()');
  eq(ev("window.__calls.join(',')"), 'wallet_switchEthereumChain', t + 'a rejected switch does not add the chain');
}

console.log('\n' + pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
