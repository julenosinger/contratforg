# Implantação em Testnet · posição absoluta v4

**Validação pelo proprietário pendente.** O Test Lab e os forks são isolados. Não foi implantado contrato público, autorizada transferência nem registrada reserva fictícia no D1. A revisão técnica não é uma auditoria independente.

## Identidade e compatibilidade

A branch `feature/position-reconciliation-testnet` parte de [3842c83](https://github.com/julenosinger/contratforg/commit/3842c83f5c31f312fc09cde94866357793f50c3c). Os contratos vêm da [revisão 23623ce](https://github.com/julenosinger/BalancaProtocol/commit/23623ce7edf5c54ebf2587c28bdf163dfdbbb2ba) do Balança. O [leitor publicado](https://github.com/julenosinger/BalancaProtocol/commit/8ecbdc770fe7e714c1b63972bbb3fa4c768c8cb7) reconhece as versões v1 a v4. A v3 permanece disponível por **Load Balança v3**. A troca do preset não atualiza instâncias implantadas nem migra saldos.

| Componente | Valor verificado |
|---|---|
| Solidity | 0.8.30+commit.73712a01, Paris, via IR, optimizer 200, metadata IPFS |
| SHA-256 do compilador JS | `81475c98b6d2094a821fd9d7b6278556d8095ccc23e0b8a1029b1c08a89cd4b2` |
| Pacote OpenZeppelin | 5.4.0, SHA-256 do JSON `ccafba6ec76f9d612d8244a119e63349d5bf731bbf287c4bd5f6b87b51d4ee63` |
| SHA-256 do JSON do Balança | `4ef55f93cb6b4db4c41430ebf105c1a70512dbc5919ef09b25efcf6e3e6e98fc` |
| Project ID | `efcfe2e4f5f9589e6ba399f12fb674d53fc30c8477075cea0cb5259bce07ade3` |
| Criação BalancaAMM | 18.184 bytes, Keccak-256 `0xc6868d3e2f403e7ca34045b1b0425bfef2e4272e068da9a411ac16b621fdbac6` |
| Criação HedgeMandate | 17.903 bytes, Keccak-256 `0x46655993e440fbacccc5c6183fd08ee4d36ae39876d955448c4cf39b01145c22` |

Os hashes de criação acima excluem os argumentos. O envelope `contractforge.deployment/v1` continua compatível. Cada novo registro desse preset declara `version=4` e `protocolRevision`. O mandato inclui `positionMaxAge=300`. O leitor verifica os campos, o bloco, a criação, os argumentos, o código implantado, o vínculo permanente, a identidade do mercado e a constante de validade. O manifesto não contém uma posição financeira. Essa informação vem de leituras novas.

## Sequência para o proprietário

1. Abra **Deployment Wizard** em uma origem de preview e mantenha o mesmo navegador e endereço até concluir. Rascunhos e recuperação de envios são locais à origem. Use um rascunho e uma conta de hedge dedicada para cada rede e mercado. Nunca contabilize a mesma posição em dois cofres.
2. Selecione **Elysium Testnet** ou **HyperEVM Testnet**. Use **Apply network** e **Validate pair**. Confirme os endereços abaixo, a rede da carteira e os decimais. Em HyperEVM use **Check HyperEVM block mode** e **Check HYPE prices**. A implantação pode exigir blocos grandes. Apenas o proprietário deve mudar a preferência de bloco e voltar ao modo rápido após as criações.
3. Informe os endereços públicos distintos de Treasury, Guardian, Reporter, Verifier, Recovery admin, conta de hedge, Reconciler e Operator. Entre com WHYPE em unidades humanas e margem em USD com até seis casas. Defina limites de estoque, exposição, residual, ordem, volume diário e vencimento UTC. Revise a margem livre na conta dedicada. Salvar um rascunho não assina nada.
4. Carregue o preset, compile e rode o Test Lab. Confira a identidade acima. Use **Simulate and estimate**. Revise cada transação na carteira. Crie AMM e mandato separadamente, mantendo a AMM pausada. Se houver interrupção, confira a criação já finalizada e use **Operation recovery** antes de submeter novamente. Uma transação sem hash pode continuar pendente.
5. Verifique os dois contratos. Aplique, nesta ordem, **Set guardians**, **Inventory limits**, **Hedge limits**, **Bind hedge mandate** e **Authorize operator**. Confirme cada recibo. O vínculo é permanente. Exporte **Export verified deployment** antes de retomar o mercado.
6. No [Balança de preview](https://balanca-propamm-integration-preview.julenosinger.workers.dev/), abra o monitor, selecione a mesma Testnet, importe o JSON e use **Verify & refresh**. Confira o par e o mandato. **Register public market** publica metadados públicos no D1 de preview, com confirmação. Em **Risk → Hyperliquid → Absolute position and margin**, use **Compare sources**. Resolva ordens abertas. O Guardian inicial lê a conta e assina **Witness**. O Reconciler consulta outra observação posterior e assina **Reconciler**. O prazo de cinco minutos começa na primeira leitura. Faça isso inclusive para posição zero.
7. Volte ao Wizard. Use **Check position and margin** e confira novamente a diferença entre oráculo e marca. Se exceder 1%, aguarde e repita a leitura antes de testar a capitalização e a negociação. Com os pré-requisitos atendidos, revise **Resume market**, aprove o valor exato e deposite cada ativo separadamente. Confira o recibo e o saldo do cofre após cada assinatura. Evite repetir um depósito incerto.
8. O Verifier atesta uma referência independente. O Reporter publica a observação de mercado. A validade de preço é de 30 segundos. Solicite uma cotação em **Trading**. Revise aprovação, mínimo de saída e prazo antes de assinar o swap. Confira os eventos e o novo estoque.
9. O Operator propõe um hedge que reduz o risco dentro dos limites. Na HyperEVM a carteira da conta dedicada revisa o IOC. Na Elysium o painel prepara o pedido externo sem assinatura. Não há envio nativo Elysium verificado. O recibo de envio não comprova execução. Use o [roteiro de conciliação e recuperação](https://github.com/julenosinger/BalancaProtocol/blob/feature/position-reconciliation-testnet/POSITION-TESTNET.md). Confira Risk e Activity, atualize o índice e reabra o mercado por endereço antes de aprovar a validação.

| Testnet | WHYPE · 18 | USDC · 6 |
|---|---|---|
| Elysium 99801 | `0xCD57F65c2B0e5881CFC2E609F7CD53b746E1F234` | `0x7D29d8047B905000459c0E80c34a26CeedcB47b2` |
| HyperEVM 998 | `0x5555555555555555555555555555555555555555` | `0x2B3370eE501B4a559b57D449569354196457D8Ab` |

## Verificação reproduzível e limites

A execução comparou duas compilações em solc-js com a nativa. O programa de integração verifica bytecode divergente, alterações da validade no manifesto, tentativa interrompida, depósitos intencionais repetidos, soma de reservas, swap, hedge parcial e indexação SQLite local. Os seis forks mantêm chain ID local 31337 e usam os blocos de referência testados, com modelo de bloco grande na HyperEVM. A validação do ramo nativo usa dois nós isolados adicionais com chain IDs 998 e 999. O ensaio de navegador lê contratos locais reais, simula as duas fontes de mercado e verifica o resultado de v3 e v4 sem acesso financeiro externo.

Mantenha Node 24, Chromium compatível com Playwright, Anvil, Forge, Slither, solc 0.8.24, 0.8.28 e 0.8.30 disponíveis. Partindo de `tests`, use as dependências dos dois arquivos de lock.

```sh
npm ci --ignore-scripts
export BALANCA_ROOT="$(cd ../../BalancaProtocol && pwd)"
npm ci --prefix "$BALANCA_ROOT/vault" --ignore-scripts
export SOLC30="$(command -v solc-0.8.30)" CHROME="$(command -v chromium)"
REQUIRE_NATIVE_SOLC=1 REQUIRE_BROWSER=1 REQUIRE_ANVIL=1 npm run test:ratchet
npm run test:studio
node position-lab.mjs
npm run test:swap
npm run test:portable
node slither-check.mjs
node slither-pin.mjs
for f in *-browser.mjs
do
  REQUIRE_BROWSER=1 node "$f"
done
for n in 99801 998 99901 999 5042002 5042
do
  node studio-integration.mjs --fork-chain="$n" --registered
done
```

Os geradores antigos mantêm [28 alertas altos e 34 médios triados](live-slither.md), inclusive dois riscos de arredondamento em modelos legados. Estes resultados não dão autorização financeira nem certificam produção. A primeira tentativa local de medição de contraste usou Chromium 143 e divergiu em duas cores do modal histórico. O Chromium 158.0.8127.18 fixado pelo projeto aprovou as 461 verificações nas duas revisões. A descrição de residual foi corrigida para manter a terminologia testada. Nenhuma referência de cor ou asserção antiga foi relaxada.

## Leitura pública e limites da evidência

Em 19/12/2026, às 14h38min57s de Brasília, no bloco 72687975 da HyperEVM Testnet, o Wizard obteve oráculo de 111,9965 USD e marca de 70,951 USD para HYPE. O desvio de 36,6489% ultrapassou 1%. O RPC direto e o proxy do preview repetiram os dois valores após a finalização. Aguarde uma leitura compatível antes de financiar o teste. A validação de par e decimais pode ser feita enquanto isso.

Na verificação suplementar da HyperEVM Mainnet, o mesmo bloco 54335458 e o mesmo hash retornaram valores diferentes em consultas sucessivas às precompiles. O par oráculo e marca passou de 65,4075 e 65,3667 USD para 65,353 e 65,313 USD, depois para 65,4638 e 65,426 USD. A consulta simultânea via proxy e RPC direto concordou no terceiro par. A origem da variação não foi estabelecida. O número do bloco por si só não reproduziu os preços históricos. Guarde os retornos e hashes originais das observações, consulte de novo antes de cada assinatura e suspenda o crédito se houver discrepância de posição. A concordância de duas rotas para o mesmo RPC não constitui uma segunda atestação.

Foram exercitados também os perfis prolongados de fuzz e invariantes do Foundry. Seis casos de mutação da base não encontravam mais os trechos de teste para prompts no servidor e escala de depósitos do Vault. Os alvos foram atualizados para as implementações existentes, com verificação adicional de campo aninhado nas duas plataformas. Para reproduzir as 90 mutações em cópias descartáveis, execute `python3 tests/mutation-check.py` a partir da raiz. As alterações nesses testes não modificam os geradores nem os serviços publicados.
