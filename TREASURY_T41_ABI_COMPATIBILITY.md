# ABI contract and behavioral compatibility

The 43 declarations extracted from index.html in Elligentt `ee96454ebd468e069599d18f81333554e78b96ec` matched [the fixture](tests/fixtures/treasury-abi.json) entry by entry. [Compilation checks](tests/treasury-t1.mjs) compare each of 30 functions and 13 events in eleven relevant builds. See [full legacy selector matrix](TREASURY_T3_ABI_COMPATIBILITY.md). Wire compatibility does not enable old sequencing.

| Interface | Change or constraint |
|---|---|
| A | Appended DepositSource action 17. Existing action numbers preserved. creditDeposits(address,uint256[],bytes32[]), depositSource, ROLLING, SourcePermission and DepositCredit. Linked authority marker is ContractForge Governance V4.1. |
| R | bindVault, authorityVault, governor, checkSuccessor, isolated, AuthorityBound and LateReceiptPolicy. Action 5 only restores late receipt processing after retirement. |
| B | MAX_FEE and ROLLING getters. dailyPaid and dailyOut use hours on rolling builds and days otherwise. The four static tuple return schemas remain unchanged. transferOwnership/acceptOwnership on Circle builds require R binding and a byte-identical governance runtime. |
| E | Linked constructor receives A to resolve R. checkSuccessor is Vault-only and circleOrder identifies real Circle obligations. EIP-712 version stays 4 with destination B as verifying contract. Regenerate all signatures for the new address. |
| Legacy payouts | Authorize via E first. Require assigned operator, exact signed fields and lock. settleLiquidity cannot replace the first mint on any Circle order. Funded replacement requires explicit approval and actual funds. |
| Indexing | None 0, Created 1, Fulfilled 2, Settled 3, Failed 4. Separate progress states None, Due, Partial, Funded, Finalized. getAssetData returns cumulative deposits, currently available, locked, gross pending and gross fees earned. |

Use the generated ABIs for auxiliary calls and verify all four addresses. The governance address argument is required for a linked B and must refer to the matching T4.1 generation. A prior instance cannot gain the new behavior by exchanging its ABI.
