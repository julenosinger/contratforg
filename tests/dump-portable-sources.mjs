// Generates the portable (constructor-argument) contracts with the app's generators
// into solidity/src/portable for the Foundry tests in solidity/test/Portable.t.sol.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadApp, fillAddresses } from './harness.mjs';

const out = path.join(path.dirname(fileURLToPath(import.meta.url)), 'solidity/src/portable');
fs.mkdirSync(out, { recursive: true });
const app = loadApp();
const { ev, set, w } = app;
ev("setMultichainMode('portable')");
ev("activeNetwork = 'arcMain'");
const clearTokens = () => { for (const id of ['s_token', 's_reward', 'swap_tokenA', 'swap_tokenB', 'vault_asset']) { const el = w.document.getElementById(id); if (el) el.value = ''; } };
const save = (file, rename) => {
  let { code } = JSON.parse(ev('JSON.stringify(pendingSource)'));
  if (rename) code = code.replace(rename[0], rename[1]);
  // forge runs offline with the solc that is installed (0.8.28), so an exact `pragma solidity 0.8.24` is relaxed here.
  // The exact 0.8.24 build is checked by compile-generators.mjs with the real 0.8.24 compiler.
  code = code.replace(/^pragma solidity 0\.8\.24;/m, 'pragma solidity ^0.8.24;');
  fs.writeFileSync(path.join(out, file + '.sol'), code);
  console.log(file, JSON.stringify(JSON.parse(ev('JSON.stringify(pendingCtorArgs.map(a => a.param))'))));
};
for (const [id, file] of [['erc20', 'Erc20'], ['erc721', 'Nft'], ['escrow', 'Escrow'], ['vesting', 'Vesting'], ['paywall', 'Paywall'], ['dao', 'Dao'], ['smartwallet', 'Wallet'], ['staking', 'Staking']]) {
  ev(`renderSimpleForm('${id}')`); fillAddresses(app, 'arcMain'); clearTokens();
  if (id === 'erc20') set('s_supply', '0');   // the Erc20 tests assume zero initial supply (mint/cap/burn/renounce start from 0)
  if (id === 'erc721') set('s_price', '10');
  if (id === 'staking') set('s_reward', '');
  if (id === 'dao') set('s_token', '0x' + '5'.repeat(40));
  if (id === 'smartwallet') set('s_session', '720');   // the longest allowed: 30 days
  ev(`genSimple('${id}')`); save(file);
}
// A burn-enabled ERC-20 (the default build has no burn function): the burn path and the renounce supply-fix are tested.
ev("renderSimpleForm('erc20')"); fillAddresses(app, 'arcMain'); clearTokens(); set('s_supply', '0'); set('s_burn', 'yes'); ev("genSimple('erc20')"); save('Erc20Burn');
// A capped ERC-20 with a small cap, so the supply invariants reach the cap.
ev("renderSimpleForm('erc20')"); fillAddresses(app, 'arcMain'); clearTokens(); set('s_supply', '0'); set('s_cap', '1000'); ev("genSimple('erc20')"); save('Erc20Cap');
// A collection that can hold exactly one token: the supply limit is the property under test for a hostile payment token.
ev("renderSimpleForm('erc721')"); fillAddresses(app, 'arcMain'); clearTokens(); set('s_price', '10'); set('s_supply', '1'); ev("genSimple('erc721')"); save('NftOne');
// five tokens at most: small enough for the supply invariants to reach the limit
ev("renderSimpleForm('erc721')"); fillAddresses(app, 'arcMain'); clearTokens(); set('s_price', '10'); set('s_supply', '5'); ev("genSimple('erc721')"); save('NftFive');
fillAddresses(app, 'arcMain'); clearTokens(); ev('genVault()'); save('Vault');
// Vault variants for the constructor cap runtime tests. Each cap produces a different constructor, but the contract is
// kept named ArcYieldVault so the identical _deposit/_call findings stay covered by the existing Slither triage (the
// test imports each file under its own namespace). The cap is written exactly as the user typed it.
for (const [file, cap] of [
  ['VaultCap500', '500'],
  ['VaultCap15', '1.5'],
  ['VaultCapSubUnit', '0.000001'],
  ['VaultCapSubSubUnit', '0.0000001'],
  ['VaultCap1p0000001', '1.0000001'],
  ['VaultCapTrailingZeros', '1000.250000'],
]) {
  set('vault_cap', cap); ev('genVault()'); save(file);
}
fillAddresses(app, 'arcMain'); set('tre_streaming', 'yes'); ev('genTreasury()'); save('Treasury');
set('swap_kind', 'amm'); set('swap_multi', 'single'); ev('genSwap()'); save('Amm');
set('swap_kind', 'orderbook'); ev('genSwap()'); save('Book', [/^contract ArcSwapAMM \{/m, 'contract Orderbook {']);
set('swap_kind', 'mixed'); ev('genSwap()'); save('MixedBook');
ev('genCrosschain()'); save('Bridge');
set('ms_mode', 'both'); ev('genMultisend()'); save('Multisend');

/* Smart wallet in single-network mode (limit in whole native units, scaled by the network's decimals),
   plus a variant whose guardian is the zero address (the constructor must refuse it). */
{
  const single = path.join(path.dirname(fileURLToPath(import.meta.url)), 'solidity/src/single');
  fs.mkdirSync(single, { recursive: true });
  const a2 = loadApp();
  const e2 = a2.ev;
  e2("setMultichainMode('single')"); e2("activeNetwork = 'arcMain'");
  const dump = (file, mutate) => {
    e2("renderSimpleForm('smartwallet')"); fillAddresses(a2, 'arcMain');
    a2.set('s_session', '720');   // the longest allowed: 30 days
    if (mutate) mutate();
    e2("genSimple('smartwallet')");
    let { code } = JSON.parse(e2('JSON.stringify(pendingSource)'));
    code = code.replace(/^pragma solidity 0\.8\.24;/m, 'pragma solidity ^0.8.24;');
    fs.writeFileSync(path.join(single, file + '.sol'), code);
    console.log('single/' + file);
  };
  dump('Wallet');
  // The CCTP V1 form (single mode): the owner is used in markResolved. Its CCTP addresses are hard-coded in the
  // source (not constructor args), so the tests mock the messenger/transmitter behind them.
  {
    e2("genCrosschain()");
    let { code } = JSON.parse(e2('JSON.stringify(pendingSource)'));
    code = code.replace(/^pragma solidity 0\.8\.24;/m, 'pragma solidity ^0.8.24;');
    fs.writeFileSync(path.join(single, 'Crosschain.sol'), code);
    console.log('single/Crosschain');
  }
  // The resume variant stores pending burns and lets the owner mark them resolved.
  {
    e2("document.getElementById('cc_resume').value = 'yes'");
    e2("genCrosschain()");
    let { code } = JSON.parse(e2('JSON.stringify(pendingSource)'));
    code = code.replace(/^pragma solidity 0\.8\.24;/m, 'pragma solidity ^0.8.24;');
    fs.writeFileSync(path.join(single, 'CrosschainResume.sol'), code);
    console.log('single/CrosschainResume');
    e2("document.getElementById('cc_resume').value = 'no'");
  }
  // The generator now refuses a zero guardian, so this variant is made from the valid source: it exists only to
  // prove that the contract's own constructor also rejects a zero guardian.
  {
    const src = fs.readFileSync(path.join(single, 'Wallet.sol'), 'utf8');
    const zero = src.replace(/(address public guardian\s*=\s*)0x[0-9a-fA-F]{40}(\s*;)/, '$10x0000000000000000000000000000000000000000$2');
    if (zero === src) throw new Error('could not build the zero-guardian variant');
    fs.writeFileSync(path.join(single, 'WalletZeroGuardian.sol'), zero.replace(/\bArcSmartWallet\b/g, 'ArcSmartWallet'));
    console.log('single/WalletZeroGuardian');
  }
  // Single Vault with cap 500 (asset hardcoded) for the Single/Portable equivalence test. The asset address is fixed
  // (0x…Beef) so the test can etch a mock token at it and deploy the single and portable vaults against the same asset.
  {
    e2("document.getElementById('vault_asset').value = '0x000000000000000000000000000000000000bEEF'");
    e2("document.getElementById('vault_cap').value = '500'");
    e2("genVault()");
    let { code } = JSON.parse(e2('JSON.stringify(pendingSource)'));
    code = code.replace(/^pragma solidity 0\.8\.24;/m, 'pragma solidity ^0.8.24;');
    fs.writeFileSync(path.join(single, 'VaultCap500.sol'), code);
    console.log('single/VaultCap500');
  }
}
