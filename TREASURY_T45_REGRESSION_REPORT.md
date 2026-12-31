# Change and regression log

The parent is `e8f5c0a541d0164b9c322b067ab41e698d1ba234`. Baseline and final output are preserved in `tests/treasury/t45-results.json`. All legacy functional assertions in Treasury were retained. Network snapshot fixtures now explicitly exercise the new live Robinhood key and assert that the legacy identifier cannot sign.

|Intermediate issue|Disposition|
|---|---|
|Unverified staging endpoint during the first directory pass|Automatic review interrupted the command. Repeated local baseline separately. A public directory-only attempt also stopped at an unverified host. Six rows remain pending.|
|Five new cases failed on T4.4|Both consumed-nonce cases, stale schedule, broad mask precedence and unauthorized third-party recovery now pass in both compilers.|
|New monitoring and migration logic increased init size|Initial stress failure. Consolidated typed storage access and shared code. Both final stress suites fit the local bounds.|
|Three Wide governance tests reverted on code screening|An extra literal for an ownership event followed executable code. Shared the pending-owner clearing path. Did not relax opcode validation. All three reran successfully.|
|Duplicate Robinhood catalog row affected 20 Node suites|Retired entry excluded from enumeration, original key preserved, live snapshots updated. Aligned CSP in both hosts and extended the source check to the metadata module. Full 64-suite rerun passed.|
|Private reference test compared a serialized quorum string with a number|Both initial attempts failed. Re-ran with numeric equality and added assertions on delay, lifetime, cap and fulfillment roles. Four tests passed.|
|Private measurement and fork batch stopped by automatic review|Kept private tests offline. Forks only used synthetic configurations. No private fork result claimed.|
|Non-Arc fork startup, archive and block-budget failures|First and retry exit codes recorded. Retried fresh states after checking chain and genesis. Three network environments remain unqualified for fork creation.|
|Compiler diagnostics|A funded-source parameter named review shadows the new function name. Solidity resolves the parameter in that scope. The warning remains visible.|

The last local app runs reported identical 72 golden outputs and 144 bytecode comparisons for the established builder corpus. Treasury sources intentionally change version, selector set and executable logic. An older review is validated with the pinned earlier generator, not against a new build. Some existing browser and Elysium suites use cached input. Acceptance of a fixture is not an RPC attestation.
