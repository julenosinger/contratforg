// Phase 14.1 (E): prove that tests/run-all.mjs runs exactly the steps of tests/package.json "test", in the same order.
// It reads the step list straight from scripts.test and compares it to `node run-all.mjs --list`, which prints the
// suite files run-all would execute. If someone edits run-all.mjs so it skips or reorders a step, this fails.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const dir = path.dirname(fileURLToPath(import.meta.url));
const pkg = JSON.parse(fs.readFileSync(path.join(dir, 'package.json'), 'utf8'));
const expected = pkg.scripts.test.split(' && ').map((s) => s.trim()).filter(Boolean).map((s) => s.split(/\s+/)[1]);

const actual = execFileSync(process.execPath, ['run-all.mjs', '--list'], { cwd: dir, encoding: 'utf8' }).trim().split('\n').filter(Boolean);

let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.log('  FAIL  ' + m); } };
const eq = (a, b, m) => ok(JSON.stringify(a) === JSON.stringify(b), m + (JSON.stringify(a) === JSON.stringify(b) ? '' : ' (got ' + JSON.stringify(a) + ', want ' + JSON.stringify(b) + ')'));

eq(actual, expected, 'run-all.mjs runs exactly the steps of scripts.test, in the same order');
ok(expected.length >= 60, 'the chain has the expected number of suites (' + expected.length + ')');
for (const f of expected) ok(fs.existsSync(path.join(dir, f)), f + ' exists');

console.log('\n' + pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
