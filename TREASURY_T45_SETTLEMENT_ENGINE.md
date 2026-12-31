# Settlement qualification

Use the network matrix for technical compatibility. No production or public testnet settlement was authorized. Circle contract presence, directory lookups and synthetic tests do not demonstrate financial delivery.

|Path|Evidence|Boundary|
|---|---|---|
|CCTP V2 USDC|Local Standard and Fast tests, wrong fields, expiry, hook, nonce, balance differences and reentry. Historical Base to Arc transmitter read.|Requires Vault caller, mint recipient and exact intent hook. Fast is opt-in only on eligible routes.|
|CCTPx|Mock service callback, committed payload, service identity, token and manager resolution, gross delta and single callback consumption.|No positive real service callback. Pair and lane need explicit approval.|
|Funded|Local signed order, scope caps, accounting, partial and full replacement funding and native recovery.|Trust the source verifier quorum and require actual capital. No issuer mint.|
|Gateway or Forwarding|Separate products.|Balances, routing status and delivery notifications are not Vault settlement proofs.|

The historical transaction `0x3aa6048ac448a369af7ce12c7f2548c185f14eeeea7c24c80dfce6b0063eed56` has no matching Vault hook. The observed issuer nonce changes state. The generated Vault correctly rejects it. No attestation was consumed publicly.

## Required qualification per asset, environment, origin and transfer mode

Capture a canonical source event and final block, emitter, source payer and token, amount, destination Vault and beneficiary. Independently establish the issuer message, nonce, finality and operation identity. Obtain the admin and verifier attestations, authorize, reserve and pay the signed net once. Match the pending gross and retained fee. Bind the nonce, verify source and destination domains, authorized sender, caller, recipient, hook, fee bounds, expiry and executed finality. Submit through the designated operator only after separate authorization. Confirm the global nonce transition and the exact asset delta. Match principal, escrow or surplus, proof, fee receipt, order state and release of exposure. Exercise retries, an outage, isolation and recovery before release.

Review [supported domains](https://developers.circle.com/crosschain-transfers/supported-blockchains), [messaging](https://developers.circle.com/cctp/references/technical-guide), [USDC contracts](https://developers.circle.com/cctp/references/contract-addresses) and [expanded assets](https://developers.circle.com/cctp/expanded-assets/references/contract-addresses) at the time of each approval. The directory snapshot does not grant activation rights.
