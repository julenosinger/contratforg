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

_(a preencher)_

## D. Deploy real na Clarke (manual)

_(a preencher)_

## E. Verdade na documentação

_(a preencher)_

## F. Header (pendência da 14.1)

_(a preencher)_

## Fora do escopo / achados novos

_(a preencher)_
