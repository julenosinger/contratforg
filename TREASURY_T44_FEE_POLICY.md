# Service fees and economic identity

T4.4 retains the immutable absolute bps ceiling, governed operational bps limit, rates per asset and module, signed gross, fee and net, and fee version. Preserve Turbo Bridge, Settlement, Payment Links, Invoices, Send Assets, MultiSend, Crosschain and reviewed custom modules. No change to commercial rates. Historical T4 Vault imports use the configured operational cap as the new absolute ceiling because the historical 2000 bps fallback was not an explicit business authorization.

Solidity `_claim` commits (application, operation) once within a single Evidence instance across assets and modules. Turbo uses intent ID as operation. Neither one contract nor one application can prove absence of a duplicate elsewhere.

The executable reference `tests/treasury/integration44.mjs` hashes a common namespace, authenticated issuer ID, original chain, original event hash, event index and immutable economic leg. Use that same ID as the operation in every collector. An issuer must assign legs before any payment attempt, never let a relayer invent a leg on retry. Identical invoice labels from distinct issuers or events stay independent.

Use one authoritative database writer for backend and on-chain collections. Insert a unique reservation before collection. A conflicting insert or uncertain timeout stops execution. Resolve by querying the original provider or receipt at finality. Save the verified receipt in a compare-and-set transaction against the original terms. Never release a reservation solely because of timeout, refund, recovery or network change. Refuse charging during recovery. No charge for a Failed order. Commit normal Turbo revenue once, after proof-backed completion. Track other service due, received, withdrawn and refunded balances independently per receipt.

Calculate integer floor(grossBaseUnits × bps / 10000). For 1000050 units and 100 bps the result is 10000. Never sum units across assets. The SQLite reference tests six duplicate paths, three distinct operations and the rounding boundary. Production identity assignment, durable writer, ledger reconciliation and backend rollout remain external blockers.
