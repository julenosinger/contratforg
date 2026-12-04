// Phase 14 (C3): lock tests. Verifies the two deliberate brakes stay on: billing remains in shadow mode (no
// production path reaches 'authorized' or beyond) and the agent tool-execution FLAG stays false with no URL,
// storage or window override. If the FLAG is flipped on, docs/phase14-enable.md (the enable checklist) must exist.
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { loadApp } from './harness.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(import.meta.url);
let pass = 0, fail = 0;
const ok = (c, m, d) => { if (c) pass++; else { fail++; console.log('  FAIL  ' + m + (d === undefined ? '' : ' ' + JSON.stringify(d))); } };
const eq = (a, b, m) => ok(a === b, m + ' (got ' + JSON.stringify(a) + ', want ' + JSON.stringify(b) + ')');

const A = require(path.join(root, 'api/ai.js')).__aiTest;

/* ---- billing stays in shadow mode ---- */
{
  const q = A.aiQuote('anthropic', 'claude-sonnet-4-6', 'review', { nowMs: 1700000000000 });
  eq(q.ok, true, 'a quote is produced (simulation)');
  ok(!('state' in q), 'a quote carries no billing state — it never reaches authorized/reserved/settled');
  eq(q.providerCostMicro, null, 'provider cost is unknown (null), never a fabricated zero or a charge');
  ok(A.AI_BILLING_STATES.indexOf('authorized') >= 0, 'the billing state machine exists (design only)');

  // the production handlers (everything after the shared core, minus the test-only __aiTest export) never call billing
  const vcTail = fs.readFileSync(path.join(root, 'api/ai.js'), 'utf8').split('// ===== SHARED CORE END =====')[1] || '';
  const vcHandler = vcTail.split('module.exports.__aiTest')[0];
  const cfTail = fs.readFileSync(path.join(root, 'functions/api/ai.js'), 'utf8').split('// ===== SHARED CORE END =====')[1] || '';
  const cfHandler = cfTail.split('export const __aiTest')[0];
  ok(!/aiQuote|aiCanTransition|AI_BILLING_STATES|AI_BILLING_TRANSITIONS/.test(vcHandler), 'the Vercel handler never calls the billing engine');
  ok(!/aiQuote|aiCanTransition|AI_BILLING_STATES|AI_BILLING_TRANSITIONS/.test(cfHandler), 'the Cloudflare handler never calls the billing engine');
}

/* ---- agent tool-execution FLAG: false, no override, enable requires the checklist ---- */
{
  const agentSrc = fs.readFileSync(path.join(root, 'contractforge-deploy/agent-exec.js'), 'utf8');
  const enabled = /const FLAG = true\b/.test(agentSrc);
  const checklist = fs.existsSync(path.join(root, 'docs/phase14-enable.md'));

  ok(/const FLAG = false\b/.test(agentSrc), 'the agent FLAG is a trusted constant set to false');
  ok(!/localStorage|sessionStorage|location\.search|URLSearchParams/.test(agentSrc), 'no URL or storage override of the FLAG');
  ok(!enabled || checklist, 'enabling the agent FLAG requires the docs/phase14-enable.md checklist');

  // browser-side behaviour
  const app = loadApp();
  const { ev } = app;
  eq(await ev('agentExec.flagEnabled'), false, 'the agent flag is false in the browser');
  eq((await ev(`agentExec.run(['compile_contract'], { name: 'C', code: 'contract C {}' })`)).status, 'disabled', 'the agent workflow is disabled');
  eq(await ev("typeof window.__agentExecEnabled"), 'undefined', 'there is no window.__agentExecEnabled override');
}

/* ---- server-side agent constants stay off ---- */
{
  eq(A.AGENT_TOOL_EXECUTION_ENABLED, false, 'server tool execution is disabled');
  eq(A.AGENT_WALLET_DEPLOY_ENABLED, false, 'server wallet deployment is disabled');
  eq(A.agentToolExecutionEnabled(() => undefined), false, 'agentToolExecutionEnabled defaults to false');
  eq(A.agentWalletDeployEnabled(() => undefined), false, 'agentWalletDeployEnabled defaults to false');
}

console.log('\n' + pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
