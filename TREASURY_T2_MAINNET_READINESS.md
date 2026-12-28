# Mainnet readiness decision

**Deployment Ready — No.** The preview is for review. No public deployment, transfer, wallet authorization or Elligentt change occurred.

| Stage | Evidence for fixtures | Required for a specific artifact |
| --- | --- | --- |
| Generated | Both Elligentt templates and generic variants generated | Freeze signed-off public inputs and confirm 5042 |
| Compiled | Solidity 0.8.24 with optimization at 200 runs | Reproduce exact artifact with matching source path, ABI, settings and compiler |
| Locally Tested | Foundry and Chromium test configurations | Run the final configuration with its actual limits and parties |
| Fork Tested | Arc 38643979 creation simulations | Exercise the final configuration and current implementations on a fresh pinned fork |
| Security Reviewed | Internal source review, Slither and adversarial tests | Resolve findings with evidence for each selected target and asset |
| Independently Audited | No | Independent review of final code, configuration and integration |
| Deployment Ready | No | Obtain operational, incident, integration and financial approvals |

## Review workflow

Use Treasury, select a mode and network, fill public addresses and limits, then Review & Generate. Compile locally. Export review alongside source, ABI and creation bytecode. The JSON includes the reviewed configuration, constructor fields, route details, compiler, optimizer, byte counts, warnings, source hash, ABI hash, bytecode hash, artifact hash and conservative evidence flags. Contract-specific validation of initialGovernance is pending until its deployed address is supplied. The final deployment dialog separately binds ABI-encoded arguments and init code. The review does not certify browser memory or saved JSON. Rebuild in a clean environment.

The artifact identifier is Keccak-256 over the ordered JSON descriptor in [artifacts.js](contractforge-deploy/treasury-t1/artifacts.js), before adding status and review fields. Source and ABI are hashed over UTF-8 source and JSON respectively. Bytecode is hashed as bytes. The artifact excludes constructor values. The signing check includes them separately. Workspace import is an independent project copy with its own inputs and hashes. Its selected Treasury entry and embedded chain are checked separately. Any changes require a new project build. The UI never promotes a build to tested or audited based on these reports.

Editing or switching Treasury modes clears active Treasury code, ABI, bytecode, arguments and publication selection. Up to twelve earlier sources are retained in a browser-local read-only download list subject to storage limits. Export important sources before clearing browser data. Previous projects and deployment records are independent. An archived source must be reviewed afresh.

## Monetary and implementation evidence

[Arc directory](https://docs.arc.io/arc/references/contract-addresses) and RPC checks on 5042 at block 38648065 and 5042002 at 79615976 showed code, symbols and 6 / 6 / 8 decimals for USDC, EURC and cirBTC. Native and ERC-20 views of the same nonzero account agreed after division by 10^12 on both chains. Neither sample had residual dust. Integer residuals were exercised locally.

| Asset | Arc Mainnet | Arc Testnet |
| --- | --- | --- |
| USDC | 0x3600000000000000000000000000000000000000 | 0x3600000000000000000000000000000000000000 |
| EURC | 0xbEf5f6d51CB62b58e6A8f77868681825C6fe21c1 | 0x89B50855Aa3bE2F677cD6303Cec089B5F319D72a |
| cirBTC | 0x171A4217b86A807A64eB94757Db6849fb4bDbAA0 | 0xf0C4a4CE82A5746AbAAd9425360Ab04fbBA432BF |

The six-route Vault fixture is 23990 runtime bytes. Only 586 bytes remain below 24576. Check every combination and compiler separately. Do not assume all possible eight-asset configurations fit init code or network gas limits. Existing endpoint code is insufficient evidence of upgrade safety. Pending gates include a production source verifier, security review of Admin trust, Circle positive-path certification, code monitoring, independent audit, rehearsed recovery and application migration.
