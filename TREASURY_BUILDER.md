# Treasury Builder T1

Experimental, unaudited. Base d0ef98bef5347b504af653e61d92208ef246d7d0. The preview builds Solidity in the browser. Publishing the app does not deploy either contract.

## Using the builder

1. Open /treasury. Select the chain in the existing network menu. Basic retains the existing builder, optional streams, portable modes and draft behavior. Its new opt-in Accepted tokens filter is single-chain. Use comma-separated ERC-20 addresses or USDC/EURC from that chain's registry. Native remains allowed. The Arc USDC alias is excluded. Without the checkbox the old text field remains informational.
2. Choose /treasury?mode=governance or /treasury?mode=vault. Advanced builds are deliberately chain-bound. Select another EVM network and regenerate for it. Existing crosschain and portable builders are independent. Switching modes retains unsaved advanced form values in this page per chain, mode and preset. Reload clears those drafts. Export before leaving.
3. On Arc choose **Elligentt Protocol Treasury** or /treasury?mode=governance&preset=elligentt. Enter three separate public signers for the intended 2-of-3 policy. The generator also supports other thresholds. Supply a guardian, timelock, lifetime and positive native limits. ERC-20 governance lines use address, single limit and daily limit in raw integer units. Call routes use one target address and selector per line. Both start empty. Approve routes for future contracts after verifying their code.
4. Confirm public addresses, generate A and compile locally. Export the source, ABI and creation bytecode. Choose **B · Configure Vault**. For a linked vault the final owner is a constructor argument. The alternative embeds a confirmed address, optionally requiring code. Admin, Guardian, Depositor, Operator and Settlement are mandatory. Rebalancer and destinations must be supplied together. One address per line, distinct operational roles.
5. Add/remove assets. Enter amounts as decimal strings in each token's own units. Choose minimum, target, emergency floor, maximum outstanding exposure, single transaction, daily outflow, maximum pending, single fulfillment and daily fulfillment. Custody-only assets can set the fulfillment-related limits to zero. A transaction cap applies to deposits and funded reimbursement too. Daily outflow includes withdrawals, rebalances, revenue and net payouts. Fees use integer bps. Financial limits are intentionally left for the operator to decide.
6. Review B and repeat generation, compilation and export. The code panel contains the actual source. The last generated source is a snapshot in the shared buffer. Editing inputs requires regeneration. Retain exports of both sources. Exported .bin does not include constructor arguments.

## Integration

The Contract Wizard organization/Treasury choice opens the common selector. Generation updates pendingSource, constructor UI and the existing experimental maturity gate. Compile & Deploy, gas estimation, ABI Playground, Verify, history and registry use the existing buffers or imported artifacts. No synthetic deployment or history entry is created. Gas estimation and verification can require a provider, constructor arguments and a deployed address. Test these externally before activation.

In Solidity Workspace save existing edits, choose Import current builder and Compile project. Security Center reports on the compiled project. To review both at once import separately named .sol files, selecting each concrete contract rather than the bundled library. The standalone Test Lab uses the current network ID and local token mocks. Generate A before B on the same page for a local initialGovernance. The linked vault uses the most recent governance build for that chain. Initial routes and custom tokens with missing code can prevent local construction. The Lab does not issue Circle attestations. The separate Studio local scenario runner uses chain 31337 and is not the Arc fork.

Open Deployment sequence from either advanced mode or /deployment-wizard?treasury=1. This is a read-only sequence with selector references. The existing Balança wizard below it remains separate.

## Source and tests

- contractforge-deploy/treasury-t1 contains JS generation, Solidity templates, UI and styles. The verified OpenZeppelin 5.4.0 bundle is flattened deterministically for single-file compiler compatibility.
- app.js, index.html, required.js and lab.js integrate Basic enforcement, mode selection, chain checks and local dependencies.
- tests/treasury-t1.mjs compares the Elligentt fixture, validates configurations and compiles representative sources. tests/treasury-forge.mjs generates an isolated Foundry project from the same generator. tests/treasury-t1-browser.mjs exercises the browser.
- See [architecture](TREASURY_ARCHITECTURE.md), [security](TREASURY_SECURITY.md), [compatibility](TREASURY_ABI_COMPATIBILITY.md), [test evidence](TREASURY_TEST_REPORT.md) and [runbook](TREASURY_DEPLOYMENT_RUNBOOK.md).
