# GenLayer networks — truth and verification

Status: 2026-12-06. This is the single source of truth for how ContractForge treats the three GenLayer networks.
The capability model lives in `NETWORKS` in `contractforge-deploy/app.js` (`vm`, `solidityDeploy`, `chainIdAmbiguous`,
`solidityVerifiedEvidence`, `note`).

## The correction

The original commit (`a2d415c`) and the README called all three networks "Arbitrum Orbit L2". That is **wrong for the
two Studio networks**. The official docs (`docs.genlayer.com/developers/networks`, consulted 2026-12) and the
`genlayer-py` SDK describe:

- **GenLayer Studionet** (61999) and **GenLayer Studio Dev** (61997) — **simulators** that execute *Intelligent
  Contracts* in Python on the GenVM, **not** EVM L2s. There is no source saying they accept Solidity bytecode deploys.
- **GenLayer Clarke** (4221) — a real **Arbitrum Orbit L2 (EVM)**; Bradbury shares chain 4221, RPC and GEN balances.
  A wallet may have 4221 pointing at the legacy zkSync entry.

## Table per network

| Network | Chain ID | RPC | Explorer | VM | Solidity deploy | Source (URL, date) |
|---|---|---|---|---|---|---|
| GenLayer Studionet | 61999 | `https://studio.genlayer.com/api` | `https://explorer-studio.genlayer.com` | `genvm-sim` | não | docs.genlayer.com/developers/networks, 2026-12 |
| GenLayer Studio Dev | 61997 | `https://studio-dev.genlayer.com/api` | `https://explorer-studio-dev.genlayer.com` | `genvm-sim` | não | docs.genlayer.com/developers/networks, 2026-12 |
| GenLayer Clarke (Testnet) | 4221 | `https://rpc.testnet-chain.genlayer.com` | `https://scan.testnet-chain.genlayer.com` | `evm` | sim (não verificado) | docs.genlayer.com/developers/networks, 2026-12 |

- **Solidity deploy**: Studionet/Studio Dev = **não** (GenVM simulator, no EVM). Clarke = **sim, não verificado** — é
  EVM, mas ainda não há um deploy real registrado (ver `docs/genlayer-clarke-validation.md`).
- **Não verificado** (achados abertos): os explorers das redes Studio (`explorer-studio*.genlayer.com`), e o nome
  "Studio Dev" vs "Studio Next".

## Resultado da sonda (`scripts/genlayer-probe.mjs`, sem chave, só leitura)

Rodada em 2026-12-06T01:13:15Z (soljson vendido, evmVersion paris/shanghai/cancun):

```
genlayerStudio    (61999) chainId 0xf22f ✓ · genesis 0x0000…0000 · eth_call(criação) EXECUTED
genlayerStudioDev (61997) chainId 0xf22d ✓ · genesis 0x0000…0000 · eth_call(criação) EXECUTED
genlayerClarke    (4221)  chainId 0x107d ✓ · genesis 0x17d89764… · eth_call(criação) EXECUTED (devolve 0x6080…)
```

- Os dois Studio têm **hash de gênese = zeros** (típico de simulador) e aceitam `eth_call` de bytecode de criação
  (o GenVM repassa chamadas `eth_*`), mas não são EVMs.
- Clarke tem **hash de gênese real** e devolve o bytecode implantado (`0x6080…`) — comportamento de EVM.

## Runbook

- Nas redes Studio, compilar/auditar/testar/copiar/baixar funcionam; **deploy** é bloqueado pela guarda
  `netSolidityDeployOk` com o motivo em inglês no painel de deploy.
- Em Clarke, o deploy é permitido mas o app **compara o hash do gênese** da carteira com o do RPC (chain 4221
  ambígua) e bloqueia se divergir (entrada zkSync antiga) — corrigir o RPC na carteira resolve.

## Como abrir a guarda com evidência

1. Faça um deploy real em Clarke (ver `docs/genlayer-clarke-validation.md`) e registre o **hash da transação**.
2. Em `contractforge-deploy/app.js`, preencha `solidityVerifiedEvidence` da rede `genlayerClarke` com esse hash.
3. Registre o mesmo hash nesta página (abaixo) e rode `tests/genlayer-networks.mjs` (que exige o registro).

- `genlayerClarke.solidityVerifiedEvidence`: `''` (ainda não verificado).
