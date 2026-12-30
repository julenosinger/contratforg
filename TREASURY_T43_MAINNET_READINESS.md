# Financial release decision

**Hold. Experimental, unaudited and not ready for live funds.**

| Gate | Evidence or decision |
| --- | --- |
| Original configuration | Private normalized reference sources imported and regenerated against the T4.2 checkout. All 12 public addresses distinct. Key custody unproven |
| Compilation and local linkage | Both Solidity versions and four components exercised. Runtime headroom remains narrow |
| Read-only forks | Local constructors and remote dependency reads. No live financial qualification |
| Financial recovery | Mocked positive and negative paths for registered orders and delayed surplus. Unregistered or unprovable burns require escalation |
| Circle settlement | Historical transmitter-only replay. Real Vault-bound positive USDC and CCTPx attestations still required |
| Elligentt | Reference ABI preserved. Production relayer, quote, billing, sync and guard integration pending |
| Security | Five High detector occurrences remain in each representative profile set. Independent disposition and remediation review pending |
| Production | No permission to merge, upgrade an existing Vault, sign or move funds |

Do not activate a lane based only on its presence in an export. Obtain source decoder assurance, tested verifier independence, legal approval of the failure beneficiary, operational key recovery tests, independent implementation review, evidence for each route and explicit owner approval. See [runbook](TREASURY_T43_DEPLOYMENT_RUNBOOK.md) and [security review](TREASURY_T43_SECURITY_AUDIT.md).
