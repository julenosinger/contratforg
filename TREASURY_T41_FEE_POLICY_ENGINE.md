# Fee policy V2

T4 showed 500 bps yet updateGlobal permitted 2,000. T4.1 emits a public compile-time MAX_FEE. The generator enforces 0 ≤ initial ≤ ceiling ≤ 2,000. A blank ceiling takes the initial value including old drafts. The reference fixes both to 500. Increasing the structural maximum requires a new generation.

updateGlobal(cap,life) consumes a delayed commitment and advances feeVersion. Governance uses setFee(asset,keccak256(bytes(name)),bps) for existing or new modules. Require a registered asset, nonzero module and rate within the current limit. A enforces quorum and delay for each linked call. A standalone owner does not provide this guarantee. Index FeeRate, GlobalPolicy, TurboFeeUpdated, Billed, Revenue and Disbursed in log order.

| Service | Initial bps | Collection |
|---|---:|---|
| Turbo Bridge | 100 | Signed gross and net. Retain once and earn on funded settlement. |
| Settlement | 5 | Separate eligible service only. Never stack automatically. |
| Payment Links | 200 | Bill one canonical operation. |
| Invoices | 200 | Reuse the operation when paid via a link. |
| Send Assets and MultiSend | 20 each | Choose batch or item identity before quoting. |
| Crosschain | 10 | Distinguish platform rate, gas and protocol charges. |
| Custom | Explicit | Authorize a stable case-sensitive name and terms. |

Compute floor(gross × bps / 10,000) in each token. After a reduction stored rates above the cap fail on new bills and orders. Existing authorized rates and partial receipts survive. Turbo cannot be billed separately. E consumes keccak256(abi.encode(application,operation)) across assets and modules using intent ID for Turbo. Cancelled IDs stay spent. Turbo receipt key is keccak256(abi.encode(keccak256("Turbo Bridge"),id,B)). Other collections require the recorded payer, asset, module, remaining due and exact receipt. A zero service fee creates no bill.

The [adapter tests](tests/treasury/adapter.test.mjs) cover rounding, large amounts, key collisions and prior billing. The backend must atomically reserve the canonical key. A separate deployment, different ID or off-chain charge is invisible to B. No customer pricing was changed.
