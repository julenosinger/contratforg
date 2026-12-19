# ContractForge · validação de implantação e segurança

**19 de dezembro de 2026 · preview para validação do proprietário.** Sem implantação em rede pública, mudança de produção, migração de reservas ou assinatura durante os ensaios. O aplicativo continua experimental. Este relatório documenta testes de engenharia e uma revisão interna.

## Origem e acesso

- A base é `565dc8f71ce92face5eddb7ba6c0307cdc3ca15d`. O [commit funcional inicial](https://github.com/julenosinger/contratforg/commit/807073a6a1d41822f59ef69ffb07850fdc4d9278) pertence à branch isolada `feature/final-deployment-readiness`. As referências `main` e `feature/live-propamm-integration` permaneceram iguais.
- [Workspace](https://1e6b13da.contractv4.pages.dev/solidity-workspace), [PropAMM Builder](https://1e6b13da.contractv4.pages.dev/propamm-builder), [Deployment Wizard](https://1e6b13da.contractv4.pages.dev/deployment-wizard) e [Contract Registry](https://1e6b13da.contractv4.pages.dev/contract-registry) compartilham a mesma sessão do editor. O [diagnóstico de preços](https://github.com/julenosinger/contratforg/commit/81524b877c717a69530c4992b3221aa89b9b448b) usa somente leituras. Os atalhos de Swap, o assistente de modelos e as 23 redes continuam disponíveis.
- O [Balança](https://balanca-propamm-integration-preview.julenosinger.workers.dev/) valida a identidade da compilação e o vínculo AMM–mandato. Consulte o [procedimento operacional do Balança](https://github.com/julenosinger/BalancaProtocol/blob/feature/final-deployment-readiness/READINESS.md).

## Caminho de validação

1. Abra PropAMM Builder e use **Compile & simulate Balança**. O Test Lab executa o cenário de teste isolado com saldos e contas descartáveis. Confira os resultados antes de trabalhar com endereços públicos.
2. Para importar diretamente, abra Solidity Workspace → Import files, ZIP or public GitHub. Use `julenosinger/BalancaProtocol`, pasta `vault`, revisão `4af7813430bcc9413463030f21e81d4b379d7a01`. Resolva o commit, importe e compile. O teste no preview também resolveu diretamente o commit de integração `0ab24b4259105a62bd90855368875b7c43aed1ad`, com as mesmas fontes Solidity. A tela indicou `Balança 4af78134 matched`. As variantes v1 e v2 permanecem acessíveis.
3. Selecione **HyperEVM Testnet 998**, aplique a rede e valide WHYPE/USDC. A seleção global prévia pode ser Mainnet. Confira o cabeçalho e a carteira. O assistente usa o saldo ERC-20 para a cotação. Use **Check HYPE prices** antes de financiar. Se a diferença entre marca e oráculo exceder 1%, aguarde outra leitura. Durante os testes houve divergência em HyperEVM Testnet. As verificações de preço continuam ativas. Salve rascunhos incompletos por rede e informe apenas dados públicos. A simulação vinculada à configuração exige endereços completos, distintos e limites coerentes.
4. Preencha os papéis e valores em tokens, por exemplo `0.25` WHYPE. O assistente usa BigInt, valida a precisão por RPC e converte para unidades atômicas. Confira a expiração UTC e os limites de inventário, exposição residual, posição, margem, tamanho e volume diário.
5. Compile, rode o teste isolado, simule e estime. A primeira simulação cobre a criação da AMM. A segunda depende do endereço confirmado e ocorre separadamente. O proprietário deve verificar o modo de blocos e a taxa na HyperEVM. A implantação da AMM passou de 3 milhões de unidades de gás nos forks. O teste modelou localmente um bloco de 30 milhões. Nenhuma preferência de conta foi alterada.
6. Para o teste público, o proprietário revisa e assina cada operação na carteira. Aguarde a finalidade e use **Review and sign deployment / resume** para retomar. Verifique os dois contratos. Com o mercado pausado, configure guardiões, limites de inventário, limites de hedge, vincule o mandato uma única vez e autorize o operador. Confira os endereços antes de retomar o mercado.
7. Para cada ativo, simule e revise a aprovação exata e o depósito em separado. Confira o recibo e as reservas. Exporte o manifesto após confirmar a vinculação e valide-o na mesma rede no Balança. O registro D1 exige o mandato vinculado para um manifesto duplo desta versão.

## Segurança e recuperação

O journal vincula a chamada ao proprietário, rede, destino, valor e calldata. Cada envio intencional guarda identificador próprio, nonce, hora, bloco e hash de referência antes da solicitação à carteira. O bloqueio é compartilhado com as criações. Após adquirir a trava, a aplicação relê o estado e verifica novamente o contexto. Repetir um clique normal consulta a tentativa existente. Para um novo depósito do mesmo valor, use **Repeat finalized operation**, confira o novo nonce e confirme explicitamente.

Em caso de interrupção, mantenha o mesmo navegador, origem e carteira. Abra Contract Registry → Recover a post-deployment operation. Informe o hash original ou substituto, ou deixe vazio para localizar o nonce por leitura de blocos. A pesquisa exige um RPC com histórico. Para uma criação, retome o plano ou anexe o hash em Resolve interrupted submission. Confira o bloco canônico e aguarde `finalized`. O sinal `safe` marca confirmação intermediária. Recibos antigos, ausência de hash, mudança do bloco de referência e tempo decorrido não autorizam novo envio. Cancelamentos exigem prova de substituição pelo mesmo nonce. Efeitos diferentes exigem revisão. Registros legados sem hash e nonce permanecem inconclusivos.

O armazenamento e as travas são locais à origem do site. Outra URL de preview, outro aparelho ou a limpeza do navegador podem perder essa proteção. Use uma única sessão de assinatura e confira a carteira antes de retomar. O manifesto público recupera instalações verificadas, sem reconstruir pedidos de carteira ainda desconhecidos. A carteira e os RPCs continuam no perímetro de confiança.

## Evidências de execução

| Verificação | Base | Commit funcional |
|---|---:|---:|
| Scripts Node do conjunto principal | 64/64 | 64/64 |
| Execuções de navegador, rotas e estabilidade | 29/29 | 29/29 |
| Saídas de referência idênticas | 72 | 72 |
| Contratos idênticos ao compilador nativo | 144 | 144 |
| Foundry por comando, 37 suítes | 375/375 | 375/375 |
| Slither dos geradores, altos e médios | 28 e 34 | 28 e 34 |
| Balança, testes Node | 188/188 | 194/194 |
| Balança, navegador e ambiente local | 9/9 | 9/9 |

As contagens se sobrepõem. Os comandos Foundry de swap e portabilidade exercitam a mesma coleção. O teste adicional de recuperação está em `npm run test:studio`. Testes de interface incluem os seis fluxos anteriormente pendentes, temas, CSP, navegadores móvel e desktop, restauração de rascunho e acesso direto. A primeira asserção de preenchimento consultava o catálogo genérico, que deixa USDC vazio em algumas redes. A versão executada compara os dois endereços com o registro PropAMM e confere também o catálogo geral onde preenchido.

A [triagem de segurança](live-slither.md) mantém 49 falsos positivos, 11 riscos aceitos e dois riscos efetivos de arredondamento nos modelos legados ArcSwapAMM e Orderbook. Nenhum contrato antigo foi modificado. Os alertas da PropAMM estão discriminados no relatório do Balança. A aprovação dos testes não constitui auditoria independente.

## Matriz verificada em 19/12/2026

| Rede | Chain ID | Base / USDC | Bloco do fork | Bloco da validação do par no preview |
|---|---:|---|---:|---:|
| HyperEVM Testnet | 998 | WHYPE 18 / 6 | 72673130 | 72677939 |
| HyperEVM Mainnet | 999 | WHYPE 18 / 6 | 54320613 | 54325419 |
| Elysium Testnet | 99801 | WHYPE 18 / 6 | 37081156 | 37097620 |
| Elysium Mainnet | 99901 | WHYPE 18 / 6 | 27797114 | 27831324 |
| Arc Testnet | 5042002 | EURC 6 / 6 | 78158823 | 78168318 |
| Arc Mainnet | 5042 | EURC 6 / 6 | 37188375 | 37197864 |

Os RPCs responderam a `eth_chainId`, `safe`, `latest` e `finalized`. O hash do bloco finalizado foi confirmado pelo número nas seis redes. Os forks executaram criação e recuperação no Anvil com chain ID local 31337. Os dois forks Arc também foram repetidos com o par registrado. O ciclo com swap, hedge e persistência usa tokens locais. No navegador, o teste de acesso aos RPCs externos exigiu validar os certificados individuais do proxy de execução. A política de segurança do app foi preservada.

## Reprodução

Use Node 24, Chromium, Foundry, Slither e os compiladores nativos 0.8.24, 0.8.28 e 0.8.30. Com os dois repositórios lado a lado e as dependências dos respectivos arquivos de lock instaladas, execute a partir de `tests`.

```sh
export BALANCA_ROOT="$(cd ../../BalancaProtocol && pwd)"
export SOLC30="$(command -v solc-0.8.30)"
REQUIRE_NATIVE_SOLC=1 REQUIRE_ANVIL=1 npm run test:ratchet
npm run test:studio
npm run test:swap
npm run test:portable
node slither-check.mjs
for n in 998 999 99801 99901 5042002 5042
do
  node studio-integration.mjs --fork-chain="$n" --registered
done
```

O teste de classificação isola o cenário com apenas solc-js no subprocesso. O restante da suíte mantém Anvil e o compilador nativo disponíveis. Na primeira repetição agregada, retirar solc do PATH global também ocultou Anvil. A correção mantém as verificações obrigatórias no processo principal e cobre a recusa do cenário sem compilador nativo.

O preset usa Solidity 0.8.30, OpenZeppelin 5.4.0, Paris, via IR e otimização de 200 execuções. O SHA-256 do compilador é `81475c98b6d2094a821fd9d7b6278556d8095ccc23e0b8a1029b1c08a89cd4b2`. A compilação em duplicata e a comparação com o nativo produziram o projeto `251343c262c74b1384ac1567ac9af702e58b256c1cf69ffd6b3b0fba861ddd14`. O solc-js 0.8.24 corresponde byte a byte ao pacote npm travado, conforme a [nota sobre origens](supply-chain.md). O script legado não resolvia o executável pelo PATH e usava o catálogo de solc-js para a verificação nativa. O teste agora identifica o arquivo e o catálogo da plataforma. Os três executáveis nativos foram conferidos separadamente contra a lista oficial linux-amd64.

| Criação sem argumentos | Bytes | Keccak-256 |
|---|---:|---|
| BalancaAMM | 18184 | `0xc6868d3e2f403e7ca34045b1b0425bfef2e4272e068da9a411ac16b621fdbac6` |
| HedgeMandate | 10218 | `0x48bcce7dbbe9f682de143c88f5a796fdd73c540d35cc5aec07e1e5fae57fb557` |

As provas do Anvil incluem uma interrupção após envio, duas criações únicas, verificação de manifesto e runtime divergente, dois depósitos intencionais de 25, supressão de clique duplicado, swap de 1, proposta de −2 e preenchimento atestado de −1. O indexador local registrou 49 em reserva, 48 de residual e zero pendente. O preview permanece sem mercado público registrado até a validação do proprietário.
