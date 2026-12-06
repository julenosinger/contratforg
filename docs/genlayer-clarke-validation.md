# GenLayer Clarke — validação de deploy (passo a passo, executado por um humano)

Status: a fazer. Este documento descreve como validar um deploy real de Solidity na **GenLayer Clarke** (chain 4221,
Arbitrum Orbit L2 / EVM). O deploy é feito por **você**, não por um script automático: nada aqui publica ou assina
sem a sua carteira.

> O script `scripts/clarke-smoke.mjs` existe como auxílio, mas **não foi executado** (ver "Script de apoio" no fim).

## 0. Pré-requisitos

- Uma carteira **descartável** (nunca a carteira principal), com MetaMask ou similar.
- Um navegador com a app ContractForge aberta.

## 1. Adicionar a rede Clarke na carteira

- Chain ID: **4221**
- RPC: `https://rpc.testnet-chain.genlayer.com`
- Currency: **GEN** (18 decimais)
- Explorer: `https://scan.testnet-chain.genlayer.com`

> Cuidado: 4221 já foi usado pela antiga chain zkSync. Se a sua carteira já tem uma rede 4221, **confira o RPC**
> (a app compara o hash do gênese e bloqueia o deploy se divergir — corrigir o RPC para o de Clarke resolve).

## 2. Obter GEN de teste

- Faucet oficial: `https://testnet-faucet.genlayer.foundation`
- Cole o endereço da carteira descartável e receba GEN de teste.

## 3. Deploy pela app

1. Abra a ContractForge e selecione **GenLayer Clarke (Testnet)** no seletor de redes.
2. Conecte a carteira descartável (confirme que ela está na chain 4221 de Clarke).
3. Gere um contrato mínimo (ex.: ERC-20) e clique em **Compile and deploy**.
4. Confirme a transação na carteira.

## 4. O que registrar (para abrir a guarda com evidência)

| Campo | Valor |
|---|---|
| Hash da transação | `0x…` (copie do log da app ou da carteira) |
| Endereço do contrato | `0x…` |
| Link do explorer | `https://scan.testnet-chain.genlayer.com/tx/0x…` e `/address/0x…` |
| evmVersion | `paris` (padrão do solc 0.8.24 da app) |
| Data | `AAAA-MM-DD` |

Registre o **hash da transação** em `contractforge-deploy/app.js` no campo `solidityVerifiedEvidence` da rede
`genlayerClarke`, e registre-o também na tabela de `docs/genlayer-networks.md`. O teste `tests/genlayer-networks.mjs`
exige esse registro antes de se considerar a rede "verificada".

## Script de apoio (`scripts/clarke-smoke.mjs`)

- Lê a chave **só** de `GENLAYER_PRIVATE_KEY` (variável de ambiente, nunca de arquivo, nunca em log).
- Recusa qualquer rede com `isMainnet` ou chainId diferente de 4221.
- Confere o saldo e o RPC esperados antes de enviar.
- **Não foi executado** por este agente.
