# Treasury T3 architecture and review index

Experimental, unreviewed for financial deployment. Base commit 3fab58632c28e006ed09cbc95917c64e85935e37. Only the two advanced templates change financial behavior. Basic keeps its original generation path.

## Responsibilities

* A, ElligenttTreasury, holds separately recognized capital. Every spending action requires quorum and a delay starting at quorum. The constructor takes no arguments. The reference fixture has the three specified public signers, two votes, 86400 seconds of delay, 604800 seconds of life and zero call permissions. The public addresses live only in the tests.
* B, ElligenttTreasuryVaultV2, holds operational capital and checks every debit, liquidity transition and reimbursement. In linked mode it accepts one address, initialGovernance. In fixed mode the owner is generated into the source. B creates a single TreasuryEvidence in its constructor. Verify the two-way getters and both runtimes.
* Evidence has no custody, approval, arbitrary call or payment API. It stores orders, scope usage, route bindings, bill detail and verifier membership. Its policy methods ask B to consume the exact scheduled change from the owner. Only B can apply receipt credits or debit entries. There is no implementation upgrade or module replacement switch.

The [generator](contractforge-deploy/treasury-t1/generator.js) emits flattened source including pinned OpenZeppelin dependencies. Review the two different ABIs exported for B. Builder drafts use browser storage partitioned by kind, chain and preset. Confirmation and compiled authority are transient. Switching a draft invalidates publication, with previous source available separately. Importing into Workspace creates an editable project with its own provenance.

## Governance action encoding

Use propose(action,target,replacement,value,data). Fields omitted below should be zero or empty. Amounts are Solidity integers. Include the unique chain and contract in off-chain approval records. A proposal does not count as a vote.

| Action | Target | Replacement | Value | Data |
| --- | --- | --- | --- | --- |
| 0 Transfer | asset | recipient | amount | empty |
| 1 Call | approved contract | zero | zero | complete approved calldata |
| 2–5 | add, remove, replace signer or change threshold | new signer for replacement | threshold for 5 | empty |
| 6 Route | direct target | zero | 1 enable or 0 revoke | packed four-byte selector |
| 7 Guardian, 8 Resume | new guardian for 7 | zero | zero | empty |
| 9 Register | new ERC-20 | zero | single | ABI encode uint8 decimals, uint256 day, hardSingle, hardDay |
| 10 Configure | registered asset | zero | single | ABI encode uint256 day |
| 11 Activate | registered asset | zero | 1 active or 0 inactive | empty |
| 12 Recognize | registered asset | zero | amount | unique bytes32 accounting reference |
| 13 Recover | never registered ERC-20 | recipient | amount | empty |
| 14 FundingRoute | verified B | zero | 1 enable or 0 revoke | empty |
| 15 Fund | asset | enrolled B | amount | empty |
| 16 Ceilings | registered asset | zero | hardSingle | ABI encode uint256 hardDay |

The immutable absolute pair originates at generation or registration. The governance ceiling pair may move inside that pair and above or equal to the live limits. A new asset also has a deployment-wide whole-token cap scaled using checked decimals. Record the initial pair separately. Guardian restrict can only tighten for up to three days per action, with a reason. A compromised guardian could renew restrictions until replaced. No policy update deletes consumed buckets.

UTC mode uses integer timestamp divided by 86400. Spending immediately before and after midnight can reach two caps in a short interval. The generated rolling variant sums the current and previous 24 hourly buckets including the entire oldest overlapping hour. It can delay capacity for less than one extra hour. There are at most 25 reads. The mode cannot be switched to reset usage. B retains independent UTC outflow and gross payment counters.

## Review material

- [Security review and Slither](TREASURY_T3_SECURITY_AUDIT.md)
- [Recovery, funding and emergency policy](TREASURY_T3_RECOVERY_ENGINE.md)
- [Verifier model](TREASURY_T3_INTENT_VERIFICATION.md)
- [CCTP evidence](TREASURY_T3_CCTP_HOMOLOGATION.md)
- [Bytecode and resource budget](TREASURY_T3_BYTECODE_OPTIMIZATION.md)
- [Financial properties](TREASURY_T3_FINANCIAL_INVARIANTS.md)
- [ABI comparison](TREASURY_T3_ABI_COMPATIBILITY.md)
- [Application changes](TREASURY_T3_ELLIGENTT_INTEGRATION.md)
- [Tests and limitations](TREASURY_T3_TEST_REPORT.md)
- [Future deployment procedure](TREASURY_T3_DEPLOYMENT_RUNBOOK.md)
- [Release decision](TREASURY_T3_MAINNET_READINESS.md)

Local tests exercise both custody paths and governed configuration. Real signers did not participate. A successful fixture build cannot establish key independence, destination integrity, role availability or production-sized liquidity requirements.
