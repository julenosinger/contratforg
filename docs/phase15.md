# Phase 15 — Honestidade e segurança das redes GenLayer

Status: in progress. Additive, surgical and tested; no test is removed or weakened (`tests/baseline.json` cannot fall);
golden identical; no new CSP host; nothing changes for non-GenLayer networks.

## A. Modelo de capacidades

| Achado | Correção | Teste | Evidência |
|---|---|---|---|
| `a2d415c` e o README chamavam as três redes de "Arbitrum Orbit L2"; a doc oficial e o SDK genlayer-py mostram que Studionet (61999) e Studio Dev (61997) são **simuladores** que executam Intelligent Contracts em Python no GenVM, não L2s EVM — não há fonte dizendo que aceitam deploy de bytecode Solidity. Só Clarke (4221) é uma L2 Arbitrum Orbit (EVM). | Campos aditivos por rede: `vm` (`'evm'`/`'genvm-sim'`), `solidityDeploy` (bool), `chainIdAmbiguous`, `solidityVerifiedEvidence` e `note`; `netSolidityDeployOk(key)` é a guarda central em `deployCompiled` e `compileAndDeploy`, e desabilita o botão de deploy no painel (`dplRender`) com o motivo em inglês. Studionet/Studio Dev: `genvm-sim`/`false`; Clarke: `evm`/`true`/`chainIdAmbiguous` | `tests/genlayer-networks.mjs` (95): caracterização que congela as redes não-GenLayer; capacidades; `netSolidityDeployOk`; evidência; a guarda em `deployCompiled`/`compileAndDeploy`; o botão desabilitado com o motivo, com copy/download continuando | `genlayer-networks` 95; `deploy-batch` 23, `deploy-integrity` 27 intactos |

- **Padrão `evm`/`true`** para as 16 redes existentes (o teste de caracterização congela a identidade delas, mudando só
  os padrões aditivos).
- **Guarda central por evidência:** a guarda só pode ser aberta com `solidityVerifiedEvidence` (hash da transação)
  registrado em `docs/genlayer-networks.md`; um teste exige que nenhuma rede `genvm-sim` declare `solidityDeploy:true`.
- Compilar, auditar, testar, copiar e baixar continuam funcionando nas redes Studio; só a **ação de deploy** é bloqueada.
- Os campos `label` não mudaram (os testes dependem deles); o motivo aparece só no painel de deploy (`note`).
- 4 guardas novas no `mutation-check.py` (permitir deploy na Studionet, abrir a guarda sem evidência, remover a guarda
  de `deployCompiled`, remover a guarda de `compileAndDeploy`).

## B. Carteira e chain 4221

| Achado | Correção | Teste | Evidência |
|---|---|---|---|
| Clarke e Bradbury compartilham chain 4221, RPC e saldos GEN; uma carteira pode ter 4221 apontando para a antiga chain zkSync | Para redes `chainIdAmbiguous`, depois de trocar/adicionar a rede (`chainChanged`/`switchWalletNetwork`) o app compara o hash do bloco gênese (`eth_getBlockByNumber 0x0`) lido pelo provider da carteira com o lido pelo RPC do app; divergente → bloqueia o deploy com instrução para corrigir o RPC na carteira; se o RPC do app falhar → avisa sem bloquear. Só redes marcadas; nada muda nas outras | `tests/genlayer-networks.mjs` §8/§9 (102 no total): gênese igual, divergente, falha do RPC, bloqueio no `deployCompiled`, rede não-ambígua nunca checada, 4902 (adiciona a chain) e troca recusada (4001) | `genlayer-networks` 95 → 102; mutação "gênese divergente aceita" detectada |

## C. Sonda sem chave e sem gasto

| Achado | Correção | Teste | Evidência |
|---|---|---|---|
| Faltava verificar, de forma independente e sem chave, o que cada rede GenLayer realmente responde | `scripts/genlayer-probe.mjs` (só leitura, sem chave): para cada rede faz `eth_chainId`, `net_version`, `eth_blockNumber`, o hash do gênese e um `eth_call` de criação (sem `to`) com o bytecode de um contrato mínimo compilado pelo soljson vendido em `paris`/`shanghai`/`cancun`; sem rede imprime "NÃO rodei a sonda" e sai 0 | rodada com rede disponível | Studionet/Studio Dev: gênese `0x0000…0000` (simulador) e `eth_call` aceito; Clarke: gênese real `0x17d89764…` e devolve o bytecode implantado `0x6080…` — resultado colado em `docs/genlayer-networks.md` |

## D. Deploy real na Clarke (manual)

| Achado | Correção | Teste | Evidência |
|---|---|---|---|
| A claim de que Clarke é EVM ainda não tinha validação real | `docs/genlayer-clarke-validation.md` (passo a passo com faucet, carteira descartável e o que registrar) + `scripts/clarke-smoke.mjs` (lê a chave só de `GENLAYER_PRIVATE_KEY`, recusa mainnet/chainId ≠ 4221, confere saldo e RPC) | **NÃO rodei** o deploy real (executado por você) nem o smoke | o smoke recusa chave fora do ambiente e não é executado por este agente |

## E. Verdade na documentação

| Achado | Correção | Teste | Evidência |
|---|---|---|---|
| README/multichain/descrições chamavam as três de "Arbitrum Orbit L2" | `README.md` corrigido (Studionet/Studio Dev são simuladores GenVM; só Clarke/Bradbury é EVM); `docs/genlayer-networks.md` criado (tabela, fontes com URL/data, o que ficou não verificado, resultado da sonda, runbook, como abrir a guarda); `docs/README.md` indexa os novos docs | `docs-links.mjs` | 108 links, 0 quebrados |

- `docs/multichain.md` **não tem** menção a GenLayer (nada a corrigir).

## F. Header (pendência da 14.1)

| Achado | Correção | Teste | Evidência |
|---|---|---|---|
| `header-layout-stability.mjs` testava só 320/390/640 em mobile; 360, 375 e 412 ficavam de fora | Adicionados `mobile-412`, `mobile-375` e `mobile-360` aos viewports do teste; a correção CSS da 14.1 (`@media (max-width:360px)` no `#balanceBadge`) cobre 360, e 375/412 passam sem CSS extra | `header-layout-stability` com Chromium | 156 → **186** (0 falhas), sem afrouxar o teste |

## Fora do escopo / achados novos

- **A sonda confirmou a correção:** os dois Studio têm gênese `0x0000…0000` (simulador) e Clarke tem gênese real
  `0x17d89764…`; os três aceitam `eth_call` de criação, mas só Clarke devolve o bytecode implantado (`0x6080…`).
- **Não verificado:** explorers das redes Studio (`explorer-studio*.genlayer.com`) e o nome "Studio Dev" vs
  "Studio Next".
- **NÃO rodei:** o deploy real na Clarke (item D, executado por você); `scripts/clarke-smoke.mjs`; as mutações de
  Foundry e Slither (sem `forge`/`slither`); o `mutation-check.py` completo (máquina lenta — as guardas de GenLayer
  foram verificadas por mutação manual e pelo `genlayer-networks.mjs`).
