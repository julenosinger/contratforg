// Phase 14 (F): documentation hygiene. Every relative markdown link in docs/*.md and the root README/CONTRIBUTING/
// SECURITY must resolve to an existing file. Code fences and inline code are ignored so examples cannot trip it.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
let total = 0, broken = 0;

const mdFiles = [];
for (const f of fs.readdirSync(path.join(root, 'docs'))) if (f.endsWith('.md')) mdFiles.push(path.join('docs', f));
for (const f of ['README.md', 'CONTRIBUTING.md', 'SECURITY.md']) if (fs.existsSync(path.join(root, f))) mdFiles.push(f);

for (const rel of mdFiles) {
  const abs = path.join(root, rel);
  let text = fs.readFileSync(abs, 'utf8');
  text = text.replace(/```[\s\S]*?```/g, '').replace(/`[^`\n]*`/g, '');   // ignore code
  const re = /\[[^\]]*\]\(([^)\s]+)\)/g;
  let m;
  while ((m = re.exec(text)) !== null) {
    const target = m[1].trim();
    if (/^(https?:|mailto:|data:)/i.test(target)) continue;               // external
    if (target.startsWith('#')) continue;                                 // same-page anchor
    const clean = target.split('#')[0];
    if (!clean) continue;
    total++;
    if (!fs.existsSync(path.resolve(path.dirname(abs), clean))) {
      broken++;
      console.log('  BROKEN  ' + rel + ' -> ' + target);
    }
  }
}

console.log('\n' + total + ' passed, ' + broken + ' failed');
process.exit(broken ? 1 : 0);
