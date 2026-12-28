# Treasury architecture

## Governance

Governance A is a self-governed account. There is no unilateral owner or arbitrary delegatecall. Signers propose and explicitly approve. Approval is bound to a monotonically increasing proposal ID and the current configuration epoch. A quorum sets ready to the current timestamp plus DELAY. Dropping below quorum clears ready. A successful policy change, emergency pause or resume advances the epoch. Old proposals remain inspectable but cannot execute. A revert rolls the entire execution back so it can be retried before expiry. Expiry is evaluated by pending(id), without a keeper or a synthetic event.

| Action value | Meaning of target, replacement, value, data |
| --- | --- |
| 0 Transfer | Asset (zero for native), recipient, raw amount, empty |
| 1 Call | Registered target, unused, native units, ABI calldata |
| 2 AddSigner | New signer |
| 3 RemoveSigner | Existing signer |
| 4 ReplaceSigner | Old and new signer |
| 5 Threshold | Set value to new quorum, at least 2 |
| 6 Route | Contract, unused, 1 enable or 0 disable, exactly four selector bytes |
| 7 Guardian | New guardian |
| 8 Resume | No arguments beyond action and unused fields |

Use zero or empty bytes for unused fields. Every action requires quorum. Only the proposer can cancel policy changes. The guardian can cancel financial proposals and pause locally. Pause blocks transfers and calls. The vault has its own guardian. Tokens cannot be call targets. The standard transfer, transferFrom and approval selectors are denied. Approved target methods must return empty bytes or true. Native value is charged even on an administrative call. Daily buckets are UTC days. External protocols must independently restrict what approved methods can do.

## Asset accounting

Only registered tokens are spendable. The Arc vault excludes native registration. Both Arc interfaces represent the same USDC. One six-decimal unit equals 10^12 native units. arcUnits returns quotient and dust separately using BigInt. No amount is obtained by summing native and token balances. The sender's native gas cost never enters the vault fee ledger. Generic native assets on other chains use 18 decimals.

| getAssetData position | Meaning in that asset's smallest units |
| --- | --- |
| 1 totalDeposited | Lifetime exact authorized deposits. Excludes donations, fees and reimbursement. Withdrawals do not reduce this history. |
| 2 available | max(0, current balance minus gross locks, unearned retained fees, unwithdrawn revenue and minimum floor). Excludes day and single operation caps. |
| 3 locked | Gross reserved for created intents, still held on chain. |
| 4 pendingSettlement | Gross receivable for fulfilled intents. Already-paid principal is absent from the current balance. |
| 5 feesEarned | Cumulative funded fee income, including revenue already withdrawn. |

books also reports withdrawn principal including outbound rebalancing, paid net, reimbursed gross, retained fees and unwithdrawn revenue. getVaultBalance returns actual custody. An unsolicited transfer changes custody, never the settlement state. No sum across different tokens has financial meaning.

For an asset with custody C, reserved L, unearned hold H, revenue R, minimum M and pending P, free liquidity is max(0,C-L-H-R-M). With supported exact-transfer tokens and no external balance loss, L+H+R ≤ C. Before a lock, gross G must fit free and L+P+G ≤ exposure. Each lock belongs to one intent. P ≤ maxPending. Net N = G − F, F = floor(G × bps / 10000). A payout changes (C,L,H,P) by (−N,−G,+F,+G). Free is unchanged at payout. Reimbursement changes (C,H,R,P) by (+G,−F,+F,−G). A paid intent cannot be cancelled or refunded by a generic unlock. Sweeping revenue reduces C and R equally. A rebalancer can only send surplus above target to approved destinations. The emergency threshold provides a read-only alert, with separate guardian pause. There is no autonomous keeper.

## Lifecycle and proof

1. Admin verifies the external source operation, authorizes a globally unique origin and ID, beneficiary, asset, gross, source domain and deadline. Fee, net and destination chain are snapshotted. Created (1) can lock exactly once. An unfulfilled authorization may become Failed (4) by admin/owner cancellation or permissionless cleanup after expiry.
2. An Operator submits matching parameters before expiry for a locked intent. The net is paid atomically and the state becomes Fulfilled (2). The zero-fee entry point only accepts a zero-fee authorization. A later change to rates cannot change this authorization.
3. Settlement submits a full CCTP message and attestation to receiveCctp. Supported CCTP route is Ethereum domain 0 to Arc domain 26, including the respective testnets. V2 header and burn body version 1, known messengers, source USDC, destination caller, mint recipient, nonce, finality at least 2000, fee cap, exact gross after Circle fee and a 32-byte intent hook are checked. Only the pinned transmitter authenticates the attestation. The USDC balance must increase by the exact expected amount in that call. The nonce, message hash and state prevent duplicate use. The hook binds the ID. The Admin must separately verify the original transaction and sender before authorization. The origin reference itself is not a Circle proof.
4. On other routes the settlement account must actually pay the gross via transferFrom, or via settleNative where supported. The proof key identifies that funded operation. No external bridge finality is inferred. Successful reconciliation earns the retained fee once and closes the intent as Settled (3).
5. collectFee pulls a non-Turbo fee from its caller. The receipt key includes asset, module, payer and ID. Integrators must use stable IDs and authenticated invoices. A payer can contribute its own funds but cannot create a claim or mark an intent paid. Settlement rebate, invoices, links, send, multisend and crosschain rates are independent. They need explicit funded calls, including the 5 bps rebate. Ordinary transfers never create attributed module income.

Sources checked on 2026-12-27 include the [Arc integration guide](https://docs.arc.io/integrate), [Arc contract directory](https://docs.arc.io/arc/references/contract-addresses), [Circle V2 format](https://developers.circle.com/cctp/references/technical-guide) and [Circle domains](https://developers.circle.com/crosschain-transfers/supported-blockchains).
