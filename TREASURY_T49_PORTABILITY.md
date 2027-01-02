# T4.9 · Private configuration portability

1. Open Governance with the Elligentt preset on Arc Mainnet. Use Import source for the matching Solidity or fenced Markdown, or Import review for the matching JSON. Do not upload it to a public repository. The old T4 reference option uses the same local file flow.
2. Compare the original and regenerated source hashes, version, role sets, capacity, rolling policy, limits and fees in the dialog. Cancel preserves the old draft. Confirm Import applies the selected file and requires renewed address confirmation.
3. Generate contract, Compile locally, then Export source and Export review. Keep the ABI and bytecode with the exact source and compiler settings. Save both files privately.
4. Use B · Configure Vault in the same tab. Import the Vault file and repeat. Check the verifier quorum, linked owner, asset precision, route count, finality and service settings. Regenerate B after changing A. A page reload can restore drafts but requires fresh compilation for publication.

The importer selects the archived generator before checking the historical hash. T4.4 through T4.9 reviews also require the correct seal. The seal detects unintended modification and does not authenticate the author. Legacy sources must match a recognized format. A hash mismatch, incompatible network, edited body or unsafe configuration is a rejection.

72 source/review scenarios passed including wrong-network and tamper tests. The two private inputs were compared with regenerated capsules, 14 and 26 top-level fields respectively with all nested values equal. The distinct address count, quorums, fee ceiling, roles, timing, capacity, asset flags and selected origins were checked locally. The offline Chromium test blocked non-loopback requests, imported both originals, compiled each, and compared exported source with expected regeneration. The actual inputs, role graph, generated private contracts and local browser storage are excluded from the release.

The archived 4.8 renderer preserves the original source hash separately from the regenerated hash. Never reuse a signed authorization, dependency observation or approval from a previous build. Keep regenerated sources and reviews private until shared via an approved audit channel.

The owner supplied two historical Solidity texts. The two original review JSON files were unavailable. Synthetic review round trips cover version-specific seals and are distinct evidence. A new review contains a sealed deploymentPlan V5, constructor argument count reflected in creation length, child names, dependency checks and an ordered checklist. Export A and B separately. Never copy private builder backups into a shared Git repository.

## T4.9 review check

The offline dialogs test exported and reimported each new review as JSON and compared regenerated Solidity bytes with the expected migration. A modified source, incompatible chain, changed configuration or review seal fails validation. Source equality is tested within a generator version. New source and artifact hashes are expected after migration. Save both generations. A seal is an integrity check, not a signature of the owner or an endorsement of the compiler.

[Structured evidence](tests/treasury/t49-results.json) · [Release gates](TREASURY_T49_MAINNET_READINESS.md)
