# Elligentt interface and migration specification

The read-only reference is julenosinger/Eligentt at ee96454ebd468e069599d18f81333554e78b96ec. No Elligentt files or addresses changed. Existing Vault 0xbfC9E8F79bd30b912081ae88F9ad0A515F08c2F1 remains separate. The [consumer inventory](TREASURY_ABI_COMPATIBILITY.md) and [43-entry fixture](tests/fixtures/treasury-abi.json) are the comparison base. All 43 match in the generated three-asset ABI, including canonical arguments, outputs, mutability and indexed flags. The matrix below updates the behavioral contract. Matching entries alone do not establish application compatibility.

## Changes since T1

- Replace unverified authorize with authorize(Order,bytes). Use the exact [ordered schema](contractforge-deploy/treasury-t1/evidence.js) exported in the review. EIP-712 domain name ContractForge Treasury, version 2, actual destination chain ID and deployed Vault as verifyingContract. Use the evidence() address for order, digest, expected and routes reads. Cross-check the computed digest before relay. No EIP-1271 or quorum adapter is included.
- State values remain None 0, Created 1, Fulfilled 2, Settled 3, Failed 4. Reconciliation has a separate status None 0, Due 1, Partial 2, Funded 3, Finalized 4. Never treat a numeric comparison such as state ≥ 2 as paid and settled.
- bindMessage precedes receiveCctp. Preserve the original message and attestation. A valid credit may leave state 2. settleLiquidity pulls real replacement funds, including a remaining USDC shortfall only after a partial authenticated mint.
- collectFee(address,bytes32,bytes32,uint256) now accepts the bill key and actual incremental fee payment. Never pass a gross invoice amount. Replace aggregate withdrawRevenue with disburse(key,amount,refund). Read receipt and the payment events together. Non-Turbo key = keccak256(abi.encode(application,operation)). Turbo key = keccak256(abi.encode(TURBO,id,vault)).
- The generated ABI is authoritative for updated structs and additional views. Events from TreasuryEvidence have a different emitter. Subscribe to both verified addresses.

## Required integration work

| Consumer | Future change |
| --- | --- |
| Treasury Overview | Display chain, Vault, owner, policy version, stops and custody by asset. Show receivables separately. |
| Vault | Use exact integer allowances, role checks and token decimals. Route withdrawals through governance. |
| Liquidity | Show locked, floor, escrow, retained revenue and reconciled free capital. Never add native USDC. |
| Fast Bridge | Verify log inclusion and finality independently. Reserve canonical operation IDs globally. Sign Order, authorize, lock and fulfill with the exact beneficiary and net. |
| Rebalancing | Require current Rebalancer, approved endpoint and excess above target. Wait for confirmed Rebalanced. |
| Analytics | Track deposits, net payments, earned, refunds, withdrawals and aging by token and module. Avoid counting duplicate fee events. |
| Settlements | Match every Credit and progress to source and pending principal. Finalize held receipts separately. |
| Mint Console | Verify the configured domain, standard finality, restricted caller, recipient and 32-byte hook. Surface mismatched nonce or partial mint. |
| Fee Revenue | For Payment Links and Invoices use finalized invoice IDs. For Send Assets, MultiSend and Crosschain use one stable transfer or batch ID. Settlement requires a documented rebate obligation. Custom modules need an agreed namespace. Require Admin billing and payer funding. Turbo accrues only on settlement. |
| Relayer | Replace optional authorization with signature validation and state checks. Separate Operator and Settlement credentials. Never send a second payment on timeout. |
| Settlement Orchestrator | Retrieve attestations, bind with Admin, submit as Settlement, verify canonical finalized receipts and state 3 before closing records. |
| Treasury Indexer | Index both emitters by chain, address, transaction, log and block hash. Roll back reorgs. Drop memo-based reconciliation. |
| Treasury Guard | Compare custody to accounted using integers, exact deltas and stop domains. Monitor code and proxy implementations separately. |
| Treasury Sync | Version config/contracts.js, shared-config.mjs and caches together. Reconcile existing obligations under the original Vault. |

These integrations, invoice verification and verifiable origin service are pending. No live relayer or existing Vault migration was tested. Migration requires a separate release, per-operation reconciliation and application approval.

## Compiled interface comparison

The test fixture preserves the 43 fragments in their original order. Comparison covers canonical input types, mutability, return types and indexed flags. Names of positional Solidity arguments can differ. Selectors and full topics are derived from canonical signatures. The matrix applies to a three-token Elligentt build. Generic builds omit absent token wrappers.

| Reference signature | Selector or topic | Returns | V2 behavior |
| --- | --- | --- | --- |
| `owner()` | `0x8da5cb5b` | address | Current governance |
| `USDC()` | `0x89a30271` | address | Read current setting |
| `EURC()` | `0xaabfa37d` | address | Read current setting |
| `CIRBTC()` | `0x80406d8a` | address | Read current setting |
| `depositUSDC(uint256)` | `0xf688bcfb` | void | Depositor, exact ERC-20 pull |
| `depositEURC(uint256)` | `0x9820fa58` | void | Depositor, exact ERC-20 pull |
| `depositCirBTC(uint256)` | `0x7150ea44` | void | Depositor, exact ERC-20 pull |
| `withdrawUSDC(uint256)` | `0xdb81f99b` | void | Governance, free capital only |
| `withdrawEURC(uint256)` | `0xd8de4d01` | void | Governance, free capital only |
| `withdrawCirBTC(uint256)` | `0xace5be45` | void | Governance, free capital only |
| `authorizedDepositors(address)` | `0x72402e00` | bool | Read current setting |
| `addAuthorizedDepositor(address)` | `0x644ac5eb` | void | Owner role management |
| `removeAuthorizedDepositor(address)` | `0x4293b05d` | void | Owner role management |
| `addOperator(address)` | `0x9870d7fe` | void | Owner role management |
| `removeOperator(address)` | `0xac8a584a` | void | Owner role management |
| `isOperator(address)` | `0x6d70f7ae` | bool | Read current setting |
| `operators(address)` | `0x13e7c9d8` | bool | Read current setting |
| `setTurboFeeBps(uint256)` | `0x3f9a5f1e` | void | Owner, primary asset only |
| `turboFeeBps()` | `0x7a44418c` | uint256 | USDC primary rate |
| `intentState(bytes32)` | `0x556626fb` | uint8 | Stable 0–4 |
| `lockLiquidity(address,uint256,bytes32)` | `0x9978f62d` | void | Operator, prior authorization, exact gross |
| `unlockLiquidity(address,uint256,bytes32)` | `0xc8f02f34` | void | Cancel exact intent by admin or owner, anyone after expiry |
| `fulfillAndPay(address,uint256,bytes32,address)` | `0x6e46e63d` | void | Only zero-fee locked authorization |
| `fulfillAndPayWithFee(address,uint256,uint256,bytes32,address)` | `0x11e6ffbd` | void | Exact locked terms, net payment |
| `settleLiquidity(address,uint256,bytes32)` | `0xf449f24d` | void | Funded pull. CCTP USDC allows only partial-mint top-ups |
| `getAvailableLiquidity(address)` | `0x266e2bd8` | uint256 | Spendable after reservations and floor |
| `getAssetData(address)` | `0x1652e7b7` | uint256, uint256, uint256, uint256, uint256 | Lifetime deposits, free, locked, gross pending, lifetime earned |
| `getVaultBalance(address)` | `0xd3d7c002` | uint256 | Custody |
| `pause()` | `0x8456cb59` | void | Guardian or owner, first six domains |
| `unpause()` | `0x3f4ba83a` | void | Owner clears all domains |
| `event Deposited(address indexed asset, address indexed from, uint256 amount)` | `0x8752a472e571a816aea92eec8dae9baf628e840f4929fbcc2d155e6233ff68a7` | event | Matching indexed layout |
| `event Withdrawn(address indexed asset, address indexed to, uint256 amount)` | `0xd1c19fbcd4551a5edfb66d43d2e337c04837afda3482b42bdf569a8fccdae5fb` | event | Owner principal withdrawal |
| `event LiquidityLocked(address indexed asset, uint256 amount, bytes32 indexed intentId)` | `0x50cb5dbc1cf7cb5f9cc12847b60fcf82c037f28eb557452b135e940002ea4f0a` | event | Matching indexed layout |
| `event LiquidityUnlocked(address indexed asset, uint256 amount, bytes32 indexed intentId)` | `0x41255d13792ccfb536b2fc1ee5bc38f3c8fcc88cab058d4de28d9ce26636a479` | event | Cancellation of reserved gross |
| `event IntentCreated(bytes32 indexed intentId, address indexed user, address asset, uint256 amount)` | `0xc43ada509914e1b0ee75830b6d3e24a926ddcbd528b6f2f8765e0144cf269655` | event | Gross authorized |
| `event IntentFulfilled(bytes32 indexed intentId, address indexed recipient, address asset, uint256 amount)` | `0x731a6644cdc2cd3437e7587fa6348395d0fe1faeae134ca966a979ed800bba57` | event | Net paid |
| `event IntentSettled(bytes32 indexed intentId)` | `0x3d59f7aa41c3b6ea14d68eb6d4fb841f9160a9b21ef5dca3b617d1d34eb712d4` | event | Reimbursement reconciled |
| `event IntentFailed(bytes32 indexed intentId, string reason)` | `0x185f7925e0ee1fcabac5a12db6e9c0876905cfbee09f4a77113dd06943b6d5fe` | event | Expiry or cancellation |
| `event FeesCollected(address indexed asset, uint256 amount)` | `0x9dc46f23cfb5ddcad0ae7ea2be38d47fec07bb9382ec7e564efc69e036dd66ce` | event | Funded income |
| `event TurboFeeCollected(bytes32 indexed intentId, address indexed asset, uint256 feeAmount)` | `0x171f45db3acf6e2e2506784aae3cbbc6655bc78e29477b6ef217678302f251d1` | event | At settlement only |
| `event OperatorAdded(address indexed operator)` | `0xac6fa858e9350a46cec16539926e0fde25b7629f84b5a72bffaae4df888ae86d` | event | Matching indexed layout |
| `event OperatorRemoved(address indexed operator)` | `0x80c0b871b97b595b16a7741c1b06fed0c6f6f558639f18ccbce50724325dc40d` | event | Matching indexed layout |
| `event TurboFeeUpdated(uint256 oldBps, uint256 newBps)` | `0x60939fe8dcd1ccf9c6b234bd7eb4417b8aaae865bf71c3ff3d8d840beb39ed13` | event | Matching indexed layout |
