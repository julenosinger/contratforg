"""Rebuild the read-only, lazy legacy export verifier from pinned Git trees."""
import re
import subprocess
from pathlib import Path

root = Path(__file__).resolve().parents[2]
folder = 'contractforge-deploy/treasury-t1/'
versions = {
    '4': '1abb3e5f1d28614f9eac3ec0d1a9b01bd8707bf7',
    '4.1': '61c19f89de2a2bbb52e8f63182a473c7d93ff8ba',
    '4.2': '5fd0589bad4456dd36338ec22ec730e4e8fed97e',
    '4.3': '6f1fddcccd2b09d2125a38d197f554a0812bd60b',
    '4.4': 'e8f5c0a541d0164b9c322b067ab41e698d1ba234',
    '4.5': 'b33ca7c0efa6e3ac7b93666f21e5de54bc598d78',
    '4.6': 'a69d781bf926ebdec083be3f41040b21a898e0f4',
    '4.7': '56276d037674aa28161c18c2dcf9848ece0b4e4d',
    '4.8': '8f9a39d774337cc36e4569d1ef9db408ee389cbc'
}
modules = {}


def bundle(commit, path):
    def link(match):
        return 'const {%s}=%s;' % (match[1], bundle(commit, match[2]))

    src = subprocess.check_output(['git', 'show', commit + ':' + folder + path],
                                  cwd=root, text=True)
    src = src.replace('from "./backup.js";', "from './backup.js';")
    src = re.sub(r"^import \{([^}]+)\} from '\./([^']+)';", link, src, flags=re.M)
    names = re.findall(r'^export (?:function|const) (\w+)', src, re.M)
    src = re.sub(r'^export \{schema\};', '', src, flags=re.M)
    src = re.sub('^export ', '', src, flags=re.M)
    unit = '// ' + path + '\n' + src + '\nreturn {' + ','.join(names) + '};'
    return modules.setdefault(unit, 'm' + str(len(modules)))


entries = ["'%s':%s.generate" % (v, bundle(rev, 'generator.js')) for v, rev in versions.items()]
output = '// Generated with tests/treasury/archive.py. Hash verification only.\n'
for block, name in modules.items():
    output += 'const ' + name + '=(()=>{\n' + block + '\n})();\n'
output += 'export const archived={' + ','.join(entries) + '};\n'
(root / folder / 'archived.js').write_text('\n'.join(line.rstrip() for line in output.splitlines())+'\n')
