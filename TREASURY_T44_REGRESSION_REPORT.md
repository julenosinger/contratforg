# Regression comparison

Baseline was launched from a detached T4.3 checkout before implementation. Source work was isolated from those tests. Final runs used the T4.4 branch. The archived T4.3 generator remains available only for local import verification. Basic generation and unrelated builders retain their templates. The shared deployment check recognizes the new authority marker. Workspace maturity detection includes the new experimental version.

|Observed issue|Investigation and disposition|
|---|---|
|Baseline Injective 1776 decimals read returned NaN|Targeted rerun read 6. Full T4.4 directory runs also succeeded. This remains an example of RPC instability.|
|First recovery helper compile|Wrong argument count after factoring the shared receipt path. Removed the extra argument and recompiled.|
|Four cancelled-claim failures in development|A refactor passed remaining balance instead of requested amount to the transfer. Restored exact claim amount. Prior partial, full, late and expired scenarios now pass.|
|Local network harness returned a null receipt|Added bounded polling for mining on loopback Anvil. Both complete matrices passed.|
|Private browser harness expected Fixed by default|Reran with the correct WIDE flag for the original Unlimited profile. No application defaults changed.|
|Size trial|viaIR exceeded reference size limits. Excluded from release pipeline.|
|RPC and network differences|Separate endpoint failures, Robinhood ID mismatch and HyperEVM block budget recorded in the matrix. No automatic substitution.|
|Slither High findings|Five per representative set, three on the real pair. No global suppression. See the security review.|

Existing Foundry scenarios were kept. Mock authority markers were synchronized with the new generated ABI profile. Browser tests recognize the new header and now require a working in-app decision instead of a native dialog. The intermediate suite passed with 77 Treasury cases before the additional non-Arc pairing test. The final runs passed 78 on each compiler. Additional browser runs cover private imports, deep links and invalid input.

These results apply to the exercised combinations. Hardware wallets, live payments, all possible token implementations, maximum combinations of every optional field, independent security audit and per-network protocol qualification remain outside this evidence.
