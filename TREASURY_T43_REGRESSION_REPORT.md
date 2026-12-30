# Regression record against T4.2

| Suite | T4.2 reference | T4.3 |
| --- | ---: | ---: |
| Node suites | 64 | 64 passed |
| Golden outputs | 72 | 72 identical |
| Reproducible bytecode | 144 | 144 identical |
| Existing Foundry | 376 | 376 passed in each overlapping portable and swap command |
| Treasury Foundry per compiler | 67 | 72 passed |
| Original compilation profiles | 34 | 34 passed |
| Original size cases | 12 | 12 passed |
| Legacy ABI entries | 43 | 43 matched |
| Browser suites | 30 | 30 passed after reruns. Sidebar ended at 327/327 |
| Fuzz examples per compiler | 1536 | 1536 |
| Invariant calls per compiler | 16384 | 16384 |

Historical figures are the supplied T4.2 references. The two known-gap tests previously asserted rejection of legitimate recovery. They now assert positive recovery plus rejection of invalid attempts. No old financial safety assertion was waived to meet the size target.

## Execution history

An intermediate malformed JavaScript import raised console syntax errors during concurrent UI editing. Vault builder, Verify, Wizard builder, sidebar and app routing flagged it. The import was corrected. The first additional sidebar run also missed two Escape and focus checks under parallel load. The expanded Treasury browser test initially reused a local constant name and could not start. The duplicate was renamed. Both Fixed and Unlimited subsequently passed generation, compilation, reviewed exports, scoped policy proposal export, stale build invalidation, linked Test Lab, workspace selection, mobile layout and Basic checks. The contrast suite recorded 461 passing checks.

The execution environment interrupted the first broad run. Remaining commands were rerun to completion and final Treasury results were recorded separately from intermediate runs. The Wizard recovery harness used replayed Elysium read data and synthetic failure cases. The two Arc fork environments and 50 directory observations used remote reads. No result here certifies third-party uptime or proves absence of all regressions.
