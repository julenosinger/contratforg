# Integration plan for Elligentt

Read-only comparison at `julenosinger/Eligentt@ee96454ebd468e069599d18f81333554e78b96ec`. The 14 integration file digests are recorded in `elliFiles`. Existing Vault `0xbfC9E8F79bd30b912081ae88F9ad0A515F08c2F1` was not changed. This is a targeted compatibility review of those consumers, not certification of the entire external application.

The three-asset ABI tests retain 30 functions and 13 events, including return types, mutability and indexed fields. Both solc versions reproduced 39 original controlled selectors and 41 in T4.5. The new governed methods are E.review(bytes32,bytes32) and E.setAppFee(address,bytes32,bytes32,uint256,bool). Query E.quoteFee for effective rates. Internal successor checks now include an acceptance flag. Never call them as a general relayer. New and old owners cannot be assumed compatible from a function name.

|Consumer|Changes required before a future cutover|
|---|---|
|Contracts, shared configuration and Treasury UI|Store network, capacity, linked A/B and verified E/R addresses, hashes and versioned ABIs. Preserve existing instances and history as read-only during a parallel trial.|
|Guard, Sync, Indexer and Analytics|Index by chain, vault, canonical block hash, transaction and log position. Handle reorgs. Reconcile signed orders, permissions, custody, receivables, fees, surplus, user escrow and claims independently.|
|Turbo Bridge and relayer|Verify the finalized source emitter, receipt and financial terms. Read route version, lane and permission epoch, quote once, collect admin and sorted verifier signatures, authorize, reserve and pay the signed net exactly once. Treat cancellation and refund liability separately.|
|Mint worker and CCTP inbound engine|The current mint worker calls usedNonces(msgHash). Decode the actual bytes32 at offsets 12–43 and check global status, expected assignment, original order, hook, destination, caller and finality before advancing. Do not submit a Vault-bound message directly to the transmitter.|
|Settlement and retries|Use the Vault receiver, verify mint delta, progress, binding, escrow, fee and exposure release. Resume partial and delayed settlement without replaying payout. Use funded settlement only for the appropriate authenticated source or approved top-up.|
|Payment Links, Invoices, Send Assets, MultiSend, Settlement, Crosschain and custom services|Replace floating point calculations in quote-engine with integer floor. Reserve the shared economic root before backend or Vault billing. Make one collector authoritative. Reconcile every receipt, refund and withdrawal by proof. Do not use public payment metadata as source verification.|
|Risk, rebalancing and unified balances|Use per-asset units, segregate Arc aliases, enforce approved destinations and live budgets. Never credit a Gateway or provider balance as Treasury custody.|

The EIP-712 domain retains version 4 and the destination Vault. The typed order has 24 fields. States remain None 0, Created 1, Fulfilled 2, Settled 3, Failed 4. Failed may still have a payable escrow claim. Existing backends cannot safely switch by address substitution alone.

First implement an isolated read-only index and historical replay. Then run shadow quotes, economic deduplication, order and nonce comparison and emergency drills. Require approved service credentials, independent infrastructure, end-to-end financial qualification and a separate migration decision. Reference adapters are in `tests/treasury`. No consumer deployment was performed.
