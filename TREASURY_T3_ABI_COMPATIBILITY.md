# T3 ABI and migration boundary

The read-only reference is julenosinger/Eligentt at ee96454ebd468e069599d18f81333554e78b96ec. No Elligentt files or addresses changed. Existing Vault 0xbfC9E8F79bd30b912081ae88F9ad0A515F08c2F1 remains separate. The [consumer inventory](TREASURY_ABI_COMPATIBILITY.md) and [43-entry fixture](tests/fixtures/treasury-abi.json) are the comparison base. All 43 match in the generated three-asset ABI, including canonical arguments, outputs, mutability and indexed flags. The matrix below updates the behavioral contract. Matching entries alone do not establish application compatibility.

## T3 changes

The two public addresses are A and B. Read B.evidence() and verify Evidence.vault() before consuming helper data. The generated ABI of each component is authoritative. The reference comparison in tests/treasury-t1.mjs checks 30 functions and 13 events, repeated across 11 three-asset compilations. Numeric intent states remain None 0, Created 1, Fulfilled 2, Settled 3 and Failed 4. Resolution is separate, with None 0, Due 1, Partial 2, Funded 3 and Finalized 4. Compare for equality.

| Component | Integration delta |
| --- | --- |
| A | treasuryAuthority now returns the hash of ContractForge Governance V3. Proposal enum 0–8 remains in order. New values 9–16 and events are described in the [action table](TREASURY_T3_ARCHITECTURE.md). |
| B | Linked constructor expects a verified T3 address. fundCapital, restore, reconcile, recoverToken, broadPause and respond are new. Intent includes operator and execution generation. The policy getter contains the ten limits array. Use the generated ABI to decode the new tuples. |
| Evidence | Submit authorize(Order,bytes) here. The order adds emitter, operator and circleNonce and the signing domain changes. Route management, binding and correction, verifier rotation, scope caps, approval of recovery and updateRisk target this address. B.schedule takes the calldata hash. |
| Fees | bill, receipt, earnedByModule, withdrawnRevenue and refundedRevenue reside on Evidence. B handles collectFee and disburse. Billed and Disbursed now originate on Evidence. |
| Indexing | Include Verifiers, ScopeLimit, Bound, MessageBound, Replaced and RecoveryApproved from Evidence. Join Incident, Breaker, Restored, Reconciled, Mint, Credit and IntentSettled from B. A emits Limits, Restricted, Recognized, Recovered, Destination and Funding. |

The 43 matching entries do not allow a drop-in replacement. Historical T2 signatures are invalid. Pending bills, orders and refunds have to be drained or migrated explicitly under separate authority. No live Elligentt service consumed the new ABI in this phase.

## Compiled interface comparison

The test fixture preserves the 43 fragments in their original order. Comparison covers canonical input types, mutability, return types and indexed flags. Names of positional Solidity arguments can differ. Selectors and full topics are derived from canonical signatures. The matrix applies to a three-token Elligentt build. Generic builds omit absent token wrappers.

| Reference signature | Selector or topic | Returns | T3 behavior |
| --- | --- | --- | --- |
| `owner()` | `0x8da5cb5b` | address | Current governance |
| `USDC()` | `0x89a30271` | address | Read current setting |
| `EURC()` | `0xaabfa37d` | address | Read current setting |
| `CIRBTC()` | `0x80406d8a` | address | Read current setting |
| `depositUSDC(uint256)` | `0xf688bcfb` | void | Depositor ERC-20 pull. Owner uses fundCapital for Arc USDC |
| `depositEURC(uint256)` | `0x9820fa58` | void | Depositor ERC-20 pull. Owner uses fundCapital for Arc USDC |
| `depositCirBTC(uint256)` | `0x7150ea44` | void | Depositor ERC-20 pull. Owner uses fundCapital for Arc USDC |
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
| `unlockLiquidity(address,uint256,bytes32)` | `0xc8f02f34` | void | Cancel exact intent by admin or owner, anyone after expiry or generation invalidation |
| `fulfillAndPay(address,uint256,bytes32,address)` | `0x6e46e63d` | void | Only zero-fee locked authorization |
| `fulfillAndPayWithFee(address,uint256,uint256,bytes32,address)` | `0x11e6ffbd` | void | Exact locked terms, net payment |
| `settleLiquidity(address,uint256,bytes32)` | `0xf449f24d` | void | Funded pull. CCTP USDC allows only partial-mint top-ups |
| `getAvailableLiquidity(address)` | `0x266e2bd8` | uint256 | Spendable after reservations and floor |
| `getAssetData(address)` | `0x1652e7b7` | uint256, uint256, uint256, uint256, uint256 | Lifetime deposits, free, locked, gross pending, lifetime earned |
| `getVaultBalance(address)` | `0xd3d7c002` | uint256 | Custody |
| `pause()` | `0x8456cb59` | void | Guardian or owner, first six domains |
| `unpause()` | `0x3f4ba83a` | void | Owner clears broad freeze and preserves independent stops |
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
