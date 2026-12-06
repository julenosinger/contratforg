// GenLayer probe (Phase 15): read-only, no key, no spend. For each GenLayer network it asks eth_chainId,
// net_version, eth_blockNumber, the genesis hash, and an eth_call of a minimal contract's CREATION bytecode
// (no `to`) compiled by the vendored soljson at evmVersion paris / shanghai / cancun, reporting which execute and
// what error each network returns. When there is no network (offline), it prints "NÃO rodei a sonda" and exits 0.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const repo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

/* ---- load the vendored soljson exactly as solc-worker.js does ---- */
const manifest = JSON.parse(fs.readFileSync(path.join(repo, 'contractforge-deploy/vendor/MANIFEST.json'), 'utf8'));
const soljson = fs.readFileSync(path.join(repo, 'contractforge-deploy/vendor', manifest.solc.file), 'utf8');
const workerSrc = fs.readFileSync(path.join(repo, 'contractforge-deploy/solc-worker.js'), 'utf8');
const toArrayBuffer = (buf) => buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength);

function makeCompiler() {
  const out = [];
  const soljsonBuffer = toArrayBuffer(fs.readFileSync(path.join(repo, 'contractforge-deploy/vendor', manifest.solc.file)));
  const ctx = vm.createContext({
    self: null, postMessage: (m) => out.push(m), location: { href: 'http://x/solc-worker.js' },
    importScripts: () => vm.runInContext(soljson, ctx),
    fetch: async (u) => {
      const s = String(u);
      if (s.includes('MANIFEST.json')) return { json: async () => manifest };
      if (s.includes(manifest.solc.file.split('/').pop())) return { ok: true, arrayBuffer: async () => soljsonBuffer };
      throw new Error('unexpected fetch: ' + s);
    },
    crypto: { subtle: { digest: async (_a, buf) => toArrayBuffer(crypto.createHash('sha256').update(new Uint8Array(buf)).digest()) } },
    WebAssembly, TextDecoder, TextEncoder, atob, btoa, setTimeout, clearTimeout, console, URL,
    URLSearchParams, Uint8Array, ArrayBuffer, Math, Date, Promise, Error,
  });
  ctx.self = ctx; ctx.global = ctx;
  vm.runInContext(workerSrc, ctx);
  return {
    send: (m) => ctx.onmessage({ data: m }),
    wait: async (id) => { for (let i = 0; i < 8000 && !out.find((o) => o.id === id); i++) await new Promise((r) => setTimeout(r, 5)); return out.find((o) => o.id === id); },
  };
}

async function compileBytecode(compiler, evmVersion) {
  const src = '// SPDX-License-Identifier: MIT\npragma solidity ^0.8.24;\ncontract Probe { uint256 public x; function set(uint256 y) external { x = y; } }';
  const input = { language: 'Solidity', sources: { 'Probe.sol': { content: src } }, settings: { evmVersion, optimizer: { enabled: true, runs: 200 }, outputSelection: { '*': { '*': ['evm.bytecode.object'] } } } };
  const id = 2;
  await compiler.send({ id, type: 'compile', input: JSON.stringify(input) });
  const r = await compiler.wait(id);
  if (!r || !r.ok) throw new Error('compile failed at ' + evmVersion + ': ' + (r && r.error));
  const out = JSON.parse(r.output);
  const bc = out.contracts && out.contracts['Probe.sol'] && out.contracts['Probe.sol'].Probe && out.contracts['Probe.sol'].Probe.evm && out.contracts['Probe.sol'].Probe.evm.bytecode.object;
  return bc || '';
}

const NETS = [
  ['genlayerStudio', 61999, 'https://studio.genlayer.com/api'],
  ['genlayerStudioDev', 61997, 'https://studio-dev.genlayer.com/api'],
  ['genlayerClarke', 4221, 'https://rpc.testnet-chain.genlayer.com'],
];

async function rpc(rpcUrl, method, params) {
  const resp = await fetch(rpcUrl, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ jsonrpc: '2.0', id: 1, method, params }) });
  if (!resp.ok) throw new Error('HTTP ' + resp.status);
  const j = await resp.json();
  if (j.error) throw new Error(j.error.message || JSON.stringify(j.error));
  return j.result;
}

/* A single RPC call with a short timeout; returns { ok, value } or { ok:false, error }. */
async function tryRpc(rpcUrl, method, params) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), 15000);
  try {
    const resp = await fetch(rpcUrl, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ jsonrpc: '2.0', id: 1, method, params }), signal: ctrl.signal });
    const j = await resp.json();
    if (j.error) return { ok: false, error: j.error.message || JSON.stringify(j.error) };
    return { ok: true, value: j.result };
  } catch (e) {
    return { ok: false, error: e.name === 'AbortError' ? 'timeout' : String(e.message || e) };
  } finally {
    clearTimeout(t);
  }
}

async function main() {
  // Compile once per evmVersion; if compilation itself fails, report it and stop.
  let bytecodes = {};
  try {
    const compiler = makeCompiler();
    await compiler.send({ id: 1, type: 'load' });
    const loaded = await compiler.wait(1);
    if (!loaded || !loaded.ok) throw new Error('solc load failed: ' + (loaded && loaded.error));
    for (const ev of ['paris', 'shanghai', 'cancun']) bytecodes[ev] = await compileBytecode(compiler, ev);
  } catch (e) {
    console.log('NÃO rodei a sonda (o soljson vendido não compilou):', String(e.message || e));
    return;
  }

  const started = new Date().toISOString();
  console.log('GenLayer probe — ' + started + '\n');
  let any = false;
  for (const [key, chainId, rpcUrl] of NETS) {
    console.log('== ' + key + ' (chainId ' + chainId + ', ' + rpcUrl + ') ==');
    const chain = await tryRpc(rpcUrl, 'eth_chainId', []);
    if (!chain.ok) { console.log('  eth_chainId: unreachable (' + chain.error + ')\n'); continue; }
    any = true;
    const chainHex = typeof chain.value === 'string' ? chain.value : chain.value;
    console.log('  eth_chainId: ' + chainHex + ' (expected 0x' + chainId.toString(16).toUpperCase() + ')');
    const ver = await tryRpc(rpcUrl, 'net_version', []);
    console.log('  net_version: ' + (ver.ok ? ver.value : 'err ' + ver.error));
    const bn = await tryRpc(rpcUrl, 'eth_blockNumber', []);
    console.log('  eth_blockNumber: ' + (bn.ok ? bn.value : 'err ' + bn.error));
    const g = await tryRpc(rpcUrl, 'eth_getBlockByNumber', ['0x0', false]);
    console.log('  genesis hash: ' + (g.ok ? (g.value && g.value.hash) : 'err ' + g.error));
    for (const ev of ['paris', 'shanghai', 'cancun']) {
      const data = bytecodes[ev].startsWith('0x') ? bytecodes[ev] : '0x' + bytecodes[ev];
      const call = await tryRpc(rpcUrl, 'eth_call', [{ data }, 'latest']);
      if (call.ok) console.log('  eth_call (creation, ' + ev + '): EXECUTED (' + (typeof call.value === 'string' ? call.value.slice(0, 18) + '…' : 'ok') + ')');
      else console.log('  eth_call (creation, ' + ev + '): ERROR ' + call.error);
    }
    console.log('');
  }
  if (!any) console.log('NÃO rodei a sonda (nenhuma rede GenLayer respondeu).');
}

main().catch((e) => { console.log('NÃO rodei a sonda (' + String(e && e.message || e) + ')'); process.exit(0); });
