# Release decision for Treasury T4.2

**Experimental. Deployment ready — No.** This is an audit candidate. No merge, replacement of Elligentt's live Vault, public deployment, burn, mint, payment, wallet signature or transfer of funds was performed in this work.

| Gate | Evidence or remaining action |
|---|---|
| Source and configuration | Fixed remains the default. Match exported source and review hashes. Compare chain, operating limits, units, selected mode, fee ceiling, window and all four ABIs |
| Compiler and layout | Two solc releases, static tuple layout and local regression matrix. Size remains above the engineering target. Check the exact release with constructor arguments |
| Governance | Verify threshold, wallet control, actual independence, guardian escalation and monitoring before pairing. Account separation inside B does not rule out overlap with A |
| Liquidity | Start with restrictive budgets, zero or reviewed reserves and stopped exposure. Confirm actual token semantics and the consumed budget on A and B separately |
| Financial verification | Obtain independent attestors for finalized source logs and compare with the signed destination and actual message. No light client or trustless source proof |
| External protocols | Positive CCTP and CCTPx homologation with the required hooks remains pending for every relevant asset, route and environment |
| Recovery | Resolve or formally contain the cancellation and post-closure surplus gaps. No automatic write-off or arbitrary emergency payout |
| Application | Update the relayer, nonce checks, integration ABI, event reconciliation, rounding and charge ownership in a separately authorized phase |
| Independent review | Resolve or explicitly accept all outstanding High and Medium findings, key overlap and headroom concerns with independent reviewers |
| Authorization | Obtain explicit user approval before any public signing or release |

## Procedure for the next reviewer

1. Open each Elligentt preset, import the appropriate previous source or review locally and check public addresses. Switch explicitly to Unlimited on both if desired. Use different keys controlled by independent people or systems. Preserve original files.
2. Generate A and B. Compile locally. Export source, creation code, ABIs and review manifests. Check the actual compiler SHA, artifact hashes, deployment size including constructor arguments and [comparison](TREASURY_T42_BYTECODE_REPORT.md).
3. On a private fork verify chain ID 5042, Circle domain 26 and current issuer metadata. Simulate A, verify the runtime, then simulate B with that address. Validate the directory, Evidence, policy tuple, signer set, role overlap, verifier quorum and initial pause mask. Never reuse a previous deployment address as an assumed new owner.
4. Rehearse exact selector approvals, one-time binding, delay and cancellation, credit recognition, funding in exact units, deposits, exits, quorum rotation and a funded recovery under partial pause. Compare independent accounting before and after each step. Stop on any mismatched receipt or unresolved transaction hash.
5. For future homologation use a separately approved environment, issuer contracts and authorized funds. Verify the finalized origin transaction, log, emitter, nonce, application and beneficiary. Record authorization signatures, policy epoch, route version, finality, expiry, hook and exact gross, fee and net. Exercise authorization, reserve, payment, nonce binding, attestation verification, mint through the Vault, escrow, reconciliation, exposure release and revenue. Repeat with duplicate, partial, delayed, reattested and isolated messages. Check every supported asset separately. Historical unrelated receipts cannot pass this gate.
6. Obtain a migration and incident plan, independent approval of evidence and separate financial authorization. Keep the live address unchanged until an explicit migration decision.

Official references for revalidation include [Arc documentation](https://docs.arc.network/), [Circle supported networks](https://developers.circle.com/crosschain-transfers/supported-blockchains), [Circle contract addresses](https://developers.circle.com/cctp/references/contract-addresses) and the [Circle technical guide](https://developers.circle.com/cctp/references/technical-guide). A catalog entry alone does not authorize an operation.
