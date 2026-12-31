# Network identity and release controls

The active destination list contains 23 environments. Both advanced modes target 21 EVM entries in two capacity profiles. Two GenVM simulators remain planning-only. The retired Robinhood ID is an additional hidden, review-only key. See the matrix and `appRPC`, `publicCircleChecks` and `forks` in the results file.

## Changes from T4.4

- [Robinhood](https://docs.robinhood.com/chain/connecting/) now documents 4663. The new mainnet RPC returned 0x1237 and a genesis beginning 0xaad15f3d. A pinned local fork completed four creations. The historical robinhoodMain key stays at 46623. Explicit links can retrieve those drafts, with signing disabled. Never transfer a project between these identities automatically.
- Ethereum, Polygon, Sepolia and Amoy default endpoints returned HTTP errors. Alternate PublicNode identities, genesis and latest gas were observed. A fallback is restricted to public metadata in the Treasury preflight. It cannot replace the signer provider's estimate. The previous Robinhood endpoint also failed.
- The browser compares the wallet chain and 18 observed genesis hashes. Where the configured endpoint could not supply genesis (HyperEVM twice and Base Sepolia), a matching header 256 heights back is required through the wallet and configured RPC. A shared provider is not a second independent witness. Providers can prune, fail CORS checks or return divergent data. Failure prevents signing, not local generation.
- [HyperEVM](https://hyperliquid.gitbook.io/hyperliquid-docs/for-developers/hyperevm/dual-block-architecture) uses separate gas envelopes. Both sampled endpoints returned 3M. The local 30M request exceeded that envelope and the 3M trial reverted. The preflight checks eth_usingBigBlocks and applies 30M only on an affirmative response. No account setting was changed. Actual big-block submission is unqualified.

## Evidence boundary

Latest-block gas is not a transaction limit. The preflight adds identity and constructor checks to normal wallet and finality controls. Chain-specific code size, transaction caps, upgrade schedules, consensus and provider integrity still require independent confirmation. Native Anvil is not an L2 fee model. The fresh-state fork retry resolved BNB, Amoy and Sepolia. Polygon Mainnet required archival access and remains pending. No policy was relaxed on that basis.

The public Circle probe returned 44 of 50 rows before the review boundary. Omitted rows are listed by domain. Do not contact unverified endpoints to fill gaps. Updating the catalog requires comparing environment, domain, deployment, token precision, service and manager with current issuer records. Re-read both ends through independent providers, capture code and implementation hashes, test the exact compatible payload on an authorized environment and require a separate route approval. No continuous discovery job runs in this preview.
