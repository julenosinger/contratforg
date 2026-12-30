# Builder UI verification

Treasury uses an application-styled modal dialog. File parsing and version reproduction complete before confirmation. Initial focus is Cancel. Escape and Cancel do not replace the draft. Confirm Import disables itself before closing. The handler checks the revision again after closing. Content is rendered as text. Invalid input reports an inline alert. Capacity changes requiring row replacement and the build review use the same interaction. Wallet confirmations remain independent.

|Local Chromium exercise|Evidence|
|---|---|
|Direct Vault preset, A/B, reload and stored name|`dialogs.mjs` opens /treasury?mode=vault&preset=elligentt|
|Ethereum and Arc Testnet imports|Malformed file, cancel unchanged, Tab, Enter, fresh acknowledgement and persistence|
|Fixed / Unlimited|`treasury-t1-browser.mjs` in both modes, theme toggle, copy, file export, compilation, stale publication, Workspace, linked Test Lab, responsive width and Basic|
|Private inputs|Both owner profiles imported in Chromium. Exported source matched offline generation and compiled on 0.8.24.|
|Negative destinations|Legacy Robinhood warning and GenVM exclusion|

Use `?mode=governance&chain=1` or `?mode=vault&chain=5042002` on /treasury. The requested chain does not switch a connected wallet. For a conflicting network, select it explicitly. A preset is only meaningful on Arc. A valid existing local draft takes precedence within its own mode, chain and preset key. No private wallet is inserted into a generic draft.

Remaining coverage includes other browser engines, hardware-wallet interaction, assistive technology beyond the keyboard checks and device-specific network changes. No signing was attempted.
