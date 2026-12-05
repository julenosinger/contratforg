// Phase 14 (G): anti-regression runner. Runs each step of tests/package.json "test" in order, prints the name,
// its "N passed" count and the elapsed time, and fails on the first error. When tests/baseline.json exists it also
// enforces the ratchet: a suite's check count may rise, never fall, unless the baseline is changed with a written
// justification in docs/phase14.md. `node run-all.mjs --update` rewrites baseline.json after a run.
//
// `npm run test:ratchet` is this file.
//
// The ratchet tracks the TOTAL check count ("passed + failed"), not "passed" alone: the total is the number of
// assertions a suite makes, which is independent of the host locale. A few UI suites assert en-US-formatted numbers
// ("500,000") and, on a non-en-US host, those assertions flip from passed to failed without changing the total;
// tracking the total keeps the baseline stable everywhere while the exit code still catches the actual failure.
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const dir = path.dirname(fileURLToPath(import.meta.url));
const pkg = JSON.parse(fs.readFileSync(path.join(dir, 'package.json'), 'utf8'));
const steps = pkg.scripts.test.split(' && ').map((s) => s.trim()).filter(Boolean);
const baselinePath = path.join(dir, 'baseline.json');
const baseline = fs.existsSync(baselinePath) ? JSON.parse(fs.readFileSync(baselinePath, 'utf8')) : {};
const update = process.argv.includes('--update');
const keepGoing = process.argv.includes('--continue');
const timeoutMs = parseInt(process.env.RUN_ALL_TIMEOUT_MS, 10) || 600000;

/* `--list` prints the suite file names in order (one per line) and exits; run-all-coverage.mjs uses it to prove
   these are exactly the steps of scripts.test. */
if (process.argv.includes('--list')) {
  console.log(steps.map((s) => s.split(/\s+/)[1]).join('\n'));
  process.exit(0);
}

/* Return { passed, failed, total, golden } for a suite's output. The total (passed + failed) is the stable,
   locale-independent check count. golden.mjs prints "N outputs identical to golden". */
function countsOf(out) {
  let passed = null, failed = null;
  const re = /(\d+)\s+passed,\s*(\d+)\s+failed/g;
  let m;
  while ((m = re.exec(out)) !== null) { passed = parseInt(m[1], 10); failed = parseInt(m[2], 10); }
  if (passed !== null) return { passed, failed, total: passed + failed, golden: null };
  const g = /(\d+)\s+outputs identical to golden\b/.exec(out);
  if (g) { const n = parseInt(g[1], 10); return { passed: n, failed: 0, total: n, golden: n }; }
  return { passed: null, failed: null, total: null, golden: null };
}

const counts = {};
const started = Date.now();
let firstError = null;
for (const step of steps) {
  const name = step.split(/\s+/)[1];                      // "node <file>"
  const t0 = Date.now();
  const r = spawnSync(process.execPath, [name], { cwd: dir, encoding: 'utf8', timeout: timeoutMs });
  const dt = Date.now() - t0;
  const out = (r.stdout || '') + (r.stderr || '');
  const c = countsOf(out);
  counts[name] = c.total;

  const timedOut = r.error && r.error.code === 'ETIMEDOUT';
  if (r.status !== 0 || timedOut) {
    console.log(`FAIL  ${name}  ${timedOut ? '(timeout)' : 'exit ' + r.status}  ${dt}ms  (${c.passed === null ? 'no-count' : c.passed + ' passed, ' + c.failed + ' failed'})`);
    if (!keepGoing) {
      if (timedOut) console.log('  killed after ' + timeoutMs + 'ms (set RUN_ALL_TIMEOUT_MS to raise it)');
      if (out.trim()) console.log('  ' + out.trim().split('\n').slice(-8).join('\n  '));
      firstError = name;
      break;                                               // fail on the first error
    }
    if (!firstError) firstError = name;
  } else {
    const label = c.golden !== null ? c.golden + ' outputs' : (c.passed === null ? 'no-count' : c.passed + ' passed');
    console.log(`ok    ${name}: ${label}  ${dt}ms`);
  }

  const ratchet = baseline[name];
  if (ratchet !== undefined && c.total !== null && c.total < ratchet) {
    console.log(`       RATCHET FAIL: ${name} total ${c.total} < baseline ${ratchet} (change baseline.json only with a justification in docs/phase14.md)`);
    if (!firstError) firstError = name + ' (ratchet)';
  }
}

const total = Date.now() - started;
console.log(`\n${firstError ? (keepGoing ? 'errors in: ' + firstError : 'STOPPED at ' + firstError) : 'all ' + steps.length + ' suites green'}  ${total}ms`);

let bad = firstError !== null;
if (update) {
  fs.writeFileSync(baselinePath, JSON.stringify(counts, null, 2) + '\n');
  console.log('baseline.json written (' + Object.keys(counts).length + ' suites).');
}
process.exit(bad ? 1 : 0);
