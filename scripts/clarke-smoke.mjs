// Clarke deploy smoke test (Phase 15): deploys a minimal contract on GenLayer Clarke (chain 4221) and prints the
// tx hash, the address and the explorer link. Run by a human, never by CI:
//   GENLAYER_PRIVATE_KEY=0x… node scripts/clarke-smoke.mjs
// The key is read ONLY from the environment (never from a file, never logged). It refuses any network that is a
// mainnet or whose chain id is not 4221, and checks the RPC and the balance before sending.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const repo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

function fail(msg) { console.error('REFUSED: ' + msg); process.exit(1); }

const key = process.env.GENLAYER_PRIVATE_KEY;
if (!key) fail('GENLAYER_PRIVATE_KEY is not set in the environment (it is never read from a file).');

// Hard-coded Clarke facts (never from user input): chain id 4221, the public testnet RPC and explorer.
const CHAIN_ID = 4221;
const RPC = 'https://rpc.testnet-chain.genlayer.com';
const EXPLORER = 'https://scan.testnet-chain.genlayer.com';

let ethers;
try {
  ethers = (await import(pathToFileUrl(path.join(repo, 'contractforge-deploy/vendor/ethers/ethers-5.7.2.umd.min.js')))).default || globalThis.ethers;
} catch (_) {
  try { const m = await import(path.join(repo, 'contractforge-deploy/vendor/ethers/ethers-5.7.2.umd.min.js')); ethers = m.default || m; } catch (e) { fail('could not load the vendored ethers: ' + e.message); }
}

function pathToFileUrl(p) { return 'file://' + p.replace(/\\/g, '/'); }

const provider = new ethers.providers.JsonRpcProvider(RPC);
const wallet = new ethers.Wallet(key, provider);

const net = await provider.getNetwork();
if (net.chainId !== CHAIN_ID) fail('the RPC answered chainId ' + net.chainId + ', not ' + CHAIN_ID + '.');

const bal = await provider.getBalance(wallet.address);
console.log('chainId:', net.chainId, '· address:', wallet.address, '· balance:', ethers.utils.formatEther(bal), 'GEN');

const src = '// SPDX-License-Identifier: MIT\npragma solidity ^0.8.24;\ncontract Smoke { uint256 public value; function set(uint256 v) external { value = v; } }';
const { abi, bytecode } = await compile(src);

if (!bytecode) fail('the vendored compiler produced no creation bytecode.');

const factory = new ethers.ContractFactory(abi, bytecode, wallet);
console.log('deploying Smoke on Clarke…');
const contract = await factory.deploy();
await contract.deployed();
console.log('deployed at:', contract.address);
console.log('tx hash:', contract.deployTransaction.hash);
console.log('explorer:', EXPLORER + '/tx/' + contract.deployTransaction.hash);
console.log('evmVersion: paris (default for solc 0.8.24) · date:', new Date().toISOString());

async function compile(source) {
  const manifest = JSON.parse(fs.readFileSync(path.join(repo, 'contractforge-deploy/vendor/MANIFEST.json'), 'utf8'));
  const soljson = fs.readFileSync(path.join(repo, 'contractforge-deploy/vendor', manifest.solc.file), 'utf8');
  const workerSrc = fs.readFileSync(path.join(repo, 'contractforge-deploy/solc-worker.js'), 'utf8');
  const vm = await import('node:vm');
  const crypto = await import('node:crypto');
  const toAB = (b) => b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength);
  const out = [];
  const ctx = vm.createContext({
    self: null, postMessage: (m) => out.push(m), location: { href: 'http://x/solc-worker.js' },
    importScripts: () => vm.runInContext(soljson, ctx),
    fetch: async (u) => {
      const s = String(u);
      if (s.includes('MANIFEST.json')) return { json: async () => manifest };
      if (s.includes(manifest.solc.file.split('/').pop())) return { ok: true, arrayBuffer: async () => toAB(fs.readFileSync(path.join(repo, 'contractforge-deploy/vendor', manifest.solc.file))) };
      throw new Error('unexpected fetch: ' + s);
    },
    crypto: { subtle: { digest: async (_a, b) => toAB(crypto.createHash('sha256').update(new Uint8Array(b)).digest()) } },
    WebAssembly, TextDecoder, TextEncoder, atob, btoa, setTimeout, clearTimeout, console, URL, URLSearchParams, Uint8Array, ArrayBuffer, Math, Date, Promise, Error,
  });
  ctx.self = ctx; ctx.global = ctx;
  vm.runInContext(workerSrc, ctx);
  ctx.onmessage({ data: { id: 1, type: 'load' } });
  await wait(out, 1);
  ctx.onmessage({ data: { id: 2, type: 'compile', input: JSON.stringify({ language: 'Solidity', sources: { 'Smoke.sol': { content: source } }, settings: { outputSelection: { '*': { '*': ['abi', 'evm.bytecode.object'] } } } }) } });
  const c = await wait(out, 2);
  if (!c.ok) throw new Error('compile failed: ' + c.error);
  const o = JSON.parse(c.output);
  const art = o.contracts['Smoke.sol'].Smoke;
  return { abi: art.abi, bytecode: '0x' + art.evm.bytecode.object };
}

async function wait(out, id) {
  for (let i = 0; i < 8000 && !out.find((o) => o.id === id); i++) await new Promise((r) => setTimeout(r, 5));
  return out.find((o) => o.id === id);
}
