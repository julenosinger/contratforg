# Capacity and financial windows

| Component | Fixed at generation or enrollment | Governed |
|---|---|---|
| A | Window, absolute single and day, new token registration bound | Operational single/day and current ceilings within absolutes. Guardian reductions last up to three days. |
| B | Window, asset structural single, policy delay, fee ceiling | Risk, lifetime, fee limits, enrollment and fulfillment |
| E | Three scopes per asset | setScope kind 0 application ID, 1 padded source chain, 2 padded operator. Stored cap+1 distinguishes explicit zero from inheriting asset exposure. |
| R | Network and pair identities | New reviewed entries and versioned per-source per-asset caps sharing outstanding gross |

The ten E.updateRisk fields are minimum, target, emergency, exposure, pending, single fulfillment, daily fulfillment, deposit, withdrawal and daily outflow. All fit uint128. Deposit, withdrawal and single fulfillment fit the structural single. Initial single sets deposit and withdrawal. New assets start at zero operating limits. Require emergency ≤ minimum ≤ target and payment ≤ pending ≤ exposure. Target restricts rebalancing. Emergency is an indicator. All three liquidity thresholds can be zero. Commitments, retained amounts, revenue, escrow and quarantine remain protected. Outstanding operations constrain risk reductions. Lower scope limits restrict future exposure without deleting old obligations.

Both generators offer UTC days or the current and 24 preceding hourly buckets. Rolling costs at most 25 reads per ledger and can retain spending for almost an extra hour. UTC allows two budgets near midnight. Use rolling on both to limit that concentration. Cap changes preserve usage. The clock is fixed to prevent resets. T4 reference import deliberately preserves A rolling and B UTC with a mismatch warning.

Funding charges A once and credits B deposits. B separately limits gross fulfillment and actual debits. Do not sum these ledgers as volume. Returning funds consumes B outflow. Arc A uses 18 native decimals for USDC. B uses 6. Funding requires a multiple of 10^12 native base units. Never add the two balances.

A starts at 1,000 / 5,000 USDC and EURC, 0.01 / 0.05 cirBTC. Absolute pairs are 1,000,000 / 10,000,000 and 10 / 100. Future A tokens have a 1,000,000 whole token daily registration bound in the reference. B structural singles are 1,000,000 per stablecoin and 10 cirBTC. B USDC exposure and pending are 10,000, maximum payment 1,000 and daily payments 5,000. Each lane has 10,000 constrained by the common budget. EURC and cirBTC start in custody only. Compare funding with A single, remaining daily and B deposit. Capacity beyond immutable ceilings needs redesign.
