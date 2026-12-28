# T4 native source preparation

[origins.js](contractforge-deploy/treasury-t1/origins.js) accepts decoded events and independently supplied expected terms. Environment selects the Circle USDC identifier. The normalizer returns executable=false. It has no relayer or signer. The route selector only exports planning notes for these domains. No native identifier is shortened to address.

| Domain | Transaction and account checks | Event position | Required reported finality | Gap |
|---|---|---|---|---|
| Solana 5 | Base58 signature 64 bytes and keys 32 bytes | Instruction path, up to eight components | finalized | Verify network genesis, program, inner instructions and Circle message account |
| Sui 8 | Base58 digest 32 bytes, Move object IDs and full coin type | Event sequence | checkpoint | V1 only in reviewed support. No V2 path into Arc |
| Aptos 9 | Normalized Move addresses, hash and fungible asset ID | Receipt event index | committed | V1 only in reviewed support. No V2 path into Arc |
| Starknet 25 | Felt range, canonical 32-byte hex | Receipt event index | ACCEPTED_ON_L1 | Verify chain, execution status and event keys |
| Stellar 27 | Account or contract StrKey with version and CRC, contract emitter, hex transaction | Operation and event indexes | closed ledger | Verify ledger, issuer, Soroban contract and authorization tree |

Solana Devnet and Starknet Sepolia have separate mint IDs. For [Stellar](https://developers.circle.com/cctp/references/stellar), require exact conversion from 7 to 6 decimals. Reject any remainder. All other listed native amounts are treated as six-decimal USDC. Operation keys include the environment, domain, canonical transaction and position, independent of the application or amount.

The adapter checks success, reported finality, source identifier, payer, emitter, gross amount, intent and beneficiary against the supplied records. These are format and correlation checks. The caller could fabricate both records. Independent native RPC decoders, canonical inclusion checks, Circle message binding, new typed authorization and positive delivery tests remain prerequisites. The ten local fixture combinations in [routes.test.mjs](tests/treasury/routes.test.mjs) exercise normalization and refusal. None verifies live origin funds.
