# Revisão dos achados do Slither

Escopo de 97 fontes Solidity dos geradores. O script analisou 46 fontes distintas e eliminou 51 duplicatas. Os 28 registros altos e 34 médios se distribuem por 27 combinações de função e detector. Uma classificação de risco aceito descreve a hipótese técnica do template. A decisão de usar o contrato com capital pertence ao proprietário.

49 falso positivo · 11 risco aceito · 2 risco efetivo

| Severidade | Casos | Função | Detector | Revisão | Evidência e condição |
| --- | ---: | --- | --- | --- | --- |
| High | 2 | `ArcEscrow.fund` | arbitrary-send-erc20 | Falso positivo | A função exige o comprador como remetente antes de puxar os tokens dessa mesma conta. |
| High | 2 | `ArcMultiSend.multiSendNative` | arbitrary-send-eth | Risco aceito | Destinos livres do chamador e soma limitada ao valor enviado. Conferir destinatários antes da assinatura. |
| High | 3 | `ArcSmartWallet._call` | arbitrary-send-eth | Risco aceito | Execução arbitrária é a função da carteira. Chaves de sessão exigem permissão por destino e seletor. Manter escopos mínimos. |
| High | 2 | `ArcSwapAMM._move` | reentrancy-balance | Falso positivo | As leituras antes e depois medem a transferência. Os caminhos externos adquirem o bloqueio nonReentrant. Tokens maliciosos que mentem sobre o próprio saldo permanecem fora do modelo. |
| High | 2 | `ArcSwapAMM._pull` | reentrancy-balance | Falso positivo | As leituras antes e depois medem a transferência. Os caminhos externos adquirem o bloqueio nonReentrant. Tokens maliciosos que mentem sobre o próprio saldo permanecem fora do modelo. |
| High | 4 | `ArcSwapAMM._push` | reentrancy-balance | Falso positivo | As leituras antes e depois medem a transferência. Os caminhos externos adquirem o bloqueio nonReentrant. Tokens maliciosos que mentem sobre o próprio saldo permanecem fora do modelo. |
| High | 1 | `ArcSwapAMM.createOrder` | reentrancy-balance | Falso positivo | As leituras antes e depois medem a transferência. Os caminhos externos adquirem o bloqueio nonReentrant. Tokens maliciosos que mentem sobre o próprio saldo permanecem fora do modelo. |
| High | 1 | `ArcSwapAMMPair._pull` | reentrancy-balance | Falso positivo | As leituras antes e depois medem a transferência. Os caminhos externos adquirem o bloqueio nonReentrant. Tokens maliciosos que mentem sobre o próprio saldo permanecem fora do modelo. |
| High | 2 | `ArcSwapAMMPair._push` | reentrancy-balance | Falso positivo | As leituras antes e depois medem a transferência. Os caminhos externos adquirem o bloqueio nonReentrant. Tokens maliciosos que mentem sobre o próprio saldo permanecem fora do modelo. |
| High | 8 | `ArcYieldVault._deposit` | reentrancy-balance | Falso positivo | As leituras antes e depois medem a transferência. Os caminhos externos adquirem o bloqueio nonReentrant. Tokens maliciosos que mentem sobre o próprio saldo permanecem fora do modelo. |
| High | 1 | `Orderbook.createOrder` | reentrancy-balance | Falso positivo | As leituras antes e depois medem a transferência. Os caminhos externos adquirem o bloqueio nonReentrant. Tokens maliciosos que mentem sobre o próprio saldo permanecem fora do modelo. |
| Medium | 3 | `ArcSmartWallet._checkSession` | uninitialized-local | Falso positivo | O seletor zero representa chamada sem dados e ainda precisa de permissão. |
| Medium | 2 | `ArcStaking.stake` | reentrancy-no-eth | Falso positivo | O caminho que atualiza o stake após transferir entra com nonReentrant. |
| Medium | 1 | `ArcSwapAMM._move` | incorrect-equality | Falso positivo | A igualdade de deltas rejeita entrega parcial ou token deflacionário. Doações anteriores entram nas duas leituras. |
| Medium | 1 | `ArcSwapAMM._prefix` | divide-before-multiply | Falso positivo | Quociente e resto recompõem o cálculo da taxa cumulativa. A fração restante entra no teto. |
| Medium | 2 | `ArcSwapAMM._pull` | incorrect-equality | Falso positivo | A igualdade de deltas rejeita entrega parcial ou token deflacionário. Doações anteriores entram nas duas leituras. |
| Medium | 2 | `ArcSwapAMM._push` | incorrect-equality | Falso positivo | A igualdade de deltas rejeita entrega parcial ou token deflacionário. Doações anteriores entram nas duas leituras. |
| Medium | 4 | `ArcSwapAMM.addLiquidity` | divide-before-multiply | Risco aceito | A quantidade ótima e as cotas arredondam para baixo em favor do pool. Revisar mínimos e perda de precisão em aportes pequenos. |
| Medium | 1 | `ArcSwapAMM.createOrder` | incorrect-equality | Falso positivo | A igualdade de deltas rejeita entrega parcial ou token deflacionário. Doações anteriores entram nas duas leituras. |
| Medium | 1 | `ArcSwapAMM.fillOrder` | divide-before-multiply | Risco efetivo | Na versão legada, arredondar a cada execução permite taxa igual ao pagamento e líquido zero. Ver a reprodução abaixo. |
| Medium | 1 | `ArcSwapAMMPair._pull` | incorrect-equality | Falso positivo | A igualdade de deltas rejeita entrega parcial ou token deflacionário. Doações anteriores entram nas duas leituras. |
| Medium | 1 | `ArcSwapAMMPair._push` | incorrect-equality | Falso positivo | A igualdade de deltas rejeita entrega parcial ou token deflacionário. Doações anteriores entram nas duas leituras. |
| Medium | 2 | `ArcSwapAMMPair.addLiquidity` | divide-before-multiply | Risco aceito | A quantidade ótima e as cotas arredondam para baixo em favor do pool. Revisar mínimos e perda de precisão em aportes pequenos. |
| Medium | 3 | `ArcTreasury._callToken` | incorrect-equality | Falso positivo | A comparação aceita retorno ERC-20 vazio. Saldo transferido não decide essa condição. |
| Medium | 8 | `ArcYieldVault._call` | incorrect-equality | Falso positivo | A comparação aceita retorno ERC-20 vazio. Saldo transferido não decide essa condição. |
| Medium | 1 | `Orderbook.createOrder` | incorrect-equality | Falso positivo | A igualdade de deltas rejeita entrega parcial ou token deflacionário. Doações anteriores entram nas duas leituras. |
| Medium | 1 | `Orderbook.fillOrder` | divide-before-multiply | Risco efetivo | Na versão legada, arredondar a cada execução permite taxa igual ao pagamento e líquido zero. Ver a reprodução abaixo. |

## Precisão no legado

As variantes StableFX v1, isolada e de fábrica, arredondam para cima o preço de cada fração e novamente a taxa. Para 30 bps, preço 1.000.000 e duas unidades atômicas, a liquidação única paga duas unidades brutas, uma de taxa e uma líquida. Em duas parcelas unitárias, cada parcela paga uma unidade de taxa. O vendedor recebe zero no total. O risco se agrava se o comprador também é o coletor. A fórmula pode ser conferida em `portable__Book.sol` e `golden-arcMain__swap-orderbook-factory.sol` gerados pelo Slither.

```sh
node -e 'const net=n=>n-(n*30n+9999n)/10000n; console.log(net(2n),net(1n)+net(1n))'
```

A interface exibe o aviso no modelo legado. Para uma nova criação, usar o livro de liquidação cumulativa `mixed-v2`. O aviso conserva o ABI, os goldens e as implantações em uso. Não corrige financeiramente ordens antigas. O relatório desta fase prevalece sobre a classificação de risco intencional para esses dois casos. Os 108 achados baixos, 60 informativos e 131 de otimização não foram reclassificados individualmente.

## Reprodução

Com Slither e solc nativo instalados, executar `node slither-check.mjs` na pasta tests. O arquivo gerado `slither-out/summary.json` associa cada ocorrência ao trecho e hash. A relação de 62 ocorrências desta execução está em [live-findings.json](live-findings.json). A revisão de Balança está no [relatório do protocolo](https://github.com/julenosinger/BalancaProtocol/blob/feature/live-propamm-integration/LIVE.md).
