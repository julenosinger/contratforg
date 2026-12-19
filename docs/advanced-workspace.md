# ContractForge · Workspace Solidity e integração Balança

Entrega de 19 de dezembro de 2026 em Preview. [Abrir o workspace](https://feature-advanced-solidity-pr.contractv4.pages.dev/swap#workspace) · [Ver segurança e riscos](advanced-security.md) · [Ver execuções em JSON](advanced-evidence.json)

A branch `feature/advanced-solidity-propamm-builder` parte de [9dc80ad5](https://github.com/julenosinger/contratforg/commit/9dc80ad55ae63f88f5ebb93fc4956a76f5526960), em `feature/swap-token-units`. O novo painel fica em **Swap / AMM**. Os atalhos para o painel em Deploy, Lab e Auditor usam a mesma área de trabalho. Os geradores antigos, seus controles e as redes anteriores permanecem disponíveis. O livro misto para novas ordens agora usa v2. Consulte as diferenças de versão no relatório de segurança.

A [fonte Solidity do Balança](https://github.com/julenosinger/BalancaProtocol/tree/b51fb87113ed13d7b7dcb60736928090258f3d67/vault) vem da branch `feature/protocol-reserve-vault-autonomous-hedge`. A integração foi publicada em [outra branch do Balança](https://github.com/julenosinger/BalancaProtocol/tree/feature/advanced-solidity-propamm-builder), no commit [2b6f5371](https://github.com/julenosinger/BalancaProtocol/commit/2b6f53719d6533bd2c023fb80f26ef45874732df). Os quatro arquivos Solidity permanecem idênticos. Nenhuma das branches principais foi atualizada.

## Como importar e conferir a compilação

1. Em **Project**, salve qualquer edição. Use **Load Balança · PropAMM** para carregar a cópia verificada. Para importar diretamente, abra **Import files, ZIP or public GitHub**, informe `julenosinger/BalancaProtocol`, a revisão `b51fb87113ed13d7b7dcb60736928090258f3d67` e a pasta `vault`. Também é possível usar o nome da branch. Confira o SHA resolvido antes de prosseguir. A revisão fixada evita mudanças entre execuções.
2. Clique em **Resolve commit & import**. Selecione Solidity 0.8.30, Paris, optimizer ligado, 200 execuções, Via IR ligado, metadata IPFS e nenhum remapping adicional. Use **Compile project**. A mensagem esperada inclui `Balança b51fb871 matched`. O preset faz as duas etapas automaticamente. A API pública do GitHub retornou HTTP 403 intermitente. A leitura primária do arquivo oficial do GitHub com o SHA do ZIP foi validada no Preview.
3. **Export Standard JSON** salva as fontes inline, inclusive as dependências resolvidas. **Export project** preserva também a escolha de compilador. Ao reimportar Standard JSON, selecione a versão correta do compilador e mantenha a EVM explícita. O painel mostra pragmas e diagnósticos por arquivo e linha. **Save version** mantém até 12 revisões no navegador, sujeito à quota local.
4. Em **PropAMM & Deploy**, selecione `BalancaAMM.sol:BalancaAMM` e preencha os dois tokens, Owner / Treasury, Guardian, Reporter, Verifier, inventário-alvo e limite por swap. Os valores são inteiros nas menores unidades do token. **Use registered tokens** confere a rede, o código e os decimais no mesmo bloco. Em Arc e HyperEVM informe um token base válido. Em Elysium existe um par registrado.
5. Para montar um plano, use **Append step** com o apelido `amm`. Para `HedgeMandate`, referencie `$amm` e informe a conta dedicada e o reconciliador. **Test locally** abre o laboratório. A demonstração pronta dispensa carteira e usa dados próprios.

O projeto admite vários arquivos .sol, ZIP, caminhos de diretório, remappings locais e parte de `[profile.default]` do Foundry. **Apply Foundry defaults** lê solc, optimizer, runs, EVM, via IR, bytecode hash e remappings. Não há execução de scripts ou instalação de pacotes. `@openzeppelin/contracts` 5.4.0 vem do lockfile de origem. O [script de fixação](../scripts/pin-workspace.mjs) confere o commit e o conteúdo dos arquivos. Novas versões exigem revisão do upstream, do registro local de hashes, do manifesto e dos testes de reprodução.

## Reprodução e evidências

O [Worker](../contractforge-deploy/solc-worker.js) compara a versão, o caminho, o tamanho e o SHA-256 com o [manifesto](../contractforge-deploy/vendor/MANIFEST.json). O catálogo de referência é o [índice oficial do Solidity](https://binaries.soliditylang.org/wasm/list.json).

| Compilador WASM | SHA-256 |
|---|---|
| 0.8.24+commit.e11b9ed9, padrão dos templates | `fb59b825b7d57f9de89cd9de2415b12aab1fcc7eb2573fd2bf5c9b969eacf4d9` |
| 0.8.30+commit.73712a01, Balança | `81475c98b6d2094a821fd9d7b6278556d8095ccc23e0b8a1029b1c08a89cd4b2` |

Duas compilações WASM do mesmo Standard JSON, o compilador nativo 0.8.30 e a compilação original do Balança produziram o mesmo bytecode de criação. O identificador de projeto foi `9d0ff05705bb20fae812eed3e1e6051e03f501ce4d5b5ef7a45afd676c278691`.

| Contrato | Bytes | Keccak-256 sem argumentos |
|---|---:|---|
| BalancaAMM | 12.703 | `0x90c0b584ed1197fbbda8b74014a32a212e89fe1dd3e3dcd5689036b9045d4f37` |
| HedgeMandate | 3.300 | `0xc6fd002eb3f37e5d48f2cc471d2a7d1010583f4c87a0242bba0041ac7b4962c7` |
| ReserveVault | 0 | Abstrato e herdado pelo AMM |
| Mock | 3.775 | `0x1602520c74689bda0020b1157a6ede6a1ad585c41e4248c65b1eed8a21e4e91b` · somente laboratório |

O projeto usa SHA-256 das fontes, configurações e identificação do compilador. Cada implantação incorpora contrato, cadeia, carteira, argumentos, hash do bytecode e hash do código de inicialização. O hash do runtime observado é separado porque depende de imutáveis.

## Demonstração local

Em **Test Lab → Run Balança cycle**, a EVM cria nove contas, dois tokens de teste com 18 e 6 casas, o AMM e seu mandato. A sequência confere rejeição de acesso indevido, depósito, atestação, observação, cotação, reentrada rejeitada, swap, tentativa de repetição, conciliação das reservas, proposta e relatório simulado de hedge. A pausa é revertida por snapshot. **Build a local call from the ABI** permite adicionar chamadas como `observe` e `configure`. Escolha a conta, os argumentos e o resultado esperado. **Run sequence** executa as chamadas. Eventos, gas, posição, armazenamento e saldos ficam no painel de resultados.

O segundo teste usa Anvil em loopback, cadeia 31337. Ele interrompe a consulta do primeiro recibo. A retomada verifica o AMM já criado, resolve `$amm` e cria o mandato. Repetir o plano mantém dois envios no total, além da criação dos dois mocks. O leitor independente valida o manifesto, observa o evento Capital e prepara um swap sem assinatura. O Anvil simula essa chamada com `eth_call`. O teste adicional de fork usa o bloco 37.081.156 da Elysium Testnet e os ERC-20 existentes apenas para leitura. As criações são locais. Os endereços e hashes nos registros de demonstração não representam contratos publicados.

Com Node 24, Foundry 1.7.1, Chromium, solc nativo 0.8.30 e os dois checkouts irmãos nas branches de integração, execute o seguinte a partir da raiz do ContractForge. Use o caminho real do binário no lugar do exemplo.

```sh
npm ci --ignore-scripts --prefix ../BalancaProtocol/vault
cd tests
npm ci --ignore-scripts
export BALANCA_ROOT="$(cd ../../BalancaProtocol && pwd)"
export SOLC30=/opt/solidity/solc-0.8.30
export CHROME=/usr/bin/chromium
npm run test:studio
npm run test:studio:fork
```

Sem `BALANCA_ROOT` o teste não carrega o leitor independente. Sem `SOLC30` a comparação nativa fica de fora. A execução de entrega incluiu ambos. O fork requer acesso ao histórico do RPC de teste. Use `npm run test:ratchet` para a sequência Node original e `npm run test:swap` para os testes Solidity com solc 0.8.28.

## Matriz de redes e leituras

O seletor passou de 21 para 23 redes. A tabela registra as seis redes solicitadas. As observações de código e decimais foram feitas por RPC de leitura, com a cadeia conferida e um bloco fixo por rede. São evidências daquele bloco. Preços, liquidez, autenticidade econômica ou capacidade de executar um hedge em bolsa exigem verificações adicionais.

| Rede | Chain ID | RPC | Gas, 18 casas | Bloco consultado | Tokens verificados |
|---|---:|---|---|---:|---|
| Arc Testnet | 5042002 | [RPC](https://rpc.testnet.arc.io) | USDC | 78153319 | USDC ERC-20, 6 |
| Arc Mainnet | 5042 | [RPC](https://rpc.mainnet.arc.io) | USDC | 37182860 | USDC ERC-20, 6 |
| Elysium Testnet | 99801 | [RPC](https://testnet-rpc.elysium.kinetiq.xyz) | HYPE | 37081156 | USDC, 6 e WHYPE, 18 |
| Elysium Mainnet | 99901 | [RPC](https://rpc.elysium.kinetiq.xyz) | HYPE | 27777078 | USDC, 6 e WHYPE, 18 |
| HyperEVM Testnet | 998 | [RPC](https://rpc.hyperliquid-testnet.xyz/evm) | HYPE | 72670332 | USDC, 6 |
| HyperEVM Mainnet | 999 | [RPC](https://rpc.hyperliquid.xyz/evm) | HYPE | 54317810 | USDC, 6 |

Os endereços e resultados estão nas [evidências](advanced-evidence.json). A origem foi o [registro de redes do Balança](https://github.com/julenosinger/BalancaProtocol/blob/b51fb87113ed13d7b7dcb60736928090258f3d67/multi/registry.js). O workspace usa o mesmo caminho de construção, validação e inspeção nos dois ambientes. Ao trocar a rede, o plano é limpo e o registro muda de escopo. A verificação adicional de maturidade em Mainnet permanece. Não houve teste de assinatura nem envio em redes públicas.

A [documentação da HyperEVM](https://hyperliquid.gitbook.io/hyperliquid-docs/for-developers/hyperevm) e a [referência do HyperCore](https://hyperliquid.gitbook.io/hyperliquid-docs/for-developers/hyperevm/interacting-with-hypercore) orientam as leituras de oracle e mark e a consulta de código de CoreWriter. A disponibilidade de preços depende do mercado, da idade do bloco e do RPC. Não há escrita em CoreWriter. Não foram fornecidas ABIs autorizadas de EL1Read e ElysiumCoreWriter. A revisão do Balança contém a lógica de risco no AMM, a custódia no ReserveVault e as permissões no HedgeMandate. Não há contratos Solidity independentes de Risk Engine, Governance ou Oracle Adapter, nem Recovery Admin ou um teto de exposição editável no construtor. O painel só apresenta parâmetros reais. O mandato permite configurar operador, validade e limite por ordem por meio de `configure`.

## Registro, retomada e manifesto

Cada linha do plano inclui um apelido único, o contrato e a lista de argumentos. Referências começam por `$` e dependem de etapas anteriores. A estimativa e a simulação precedem a confirmação na carteira. Cada criação pode falhar ou confirmar separadamente. O sistema exige blocos canônicos e bytecode compatível. O histórico de implantação é local ao navegador e à origem. Use o mesmo endereço de Preview, perfil e carteira durante toda a operação.

- **Registry** exibe registros públicos separados dos locais. **Existing contract** aceita endereço e ABI para leitura com indicação de código observado. Havendo o projeto exato, forneça os argumentos e o hash de criação para verificar a identidade completa sem reimplantar.
- Se um recibo atrasar, restaure o projeto e o plano da mesma rede, compile e use **Review & deploy / resume**. Se faltar o hash, vincule a transação original em **Resolve interrupted submission**. Uma implantação pendente não autoriza outro envio. Cada confirmação em rede pública pode consumir gas real.
- Em **Export manifest**, informe o endereço do AMM caso existam vários mercados. O arquivo `contractforge.deployment/v1` reúne registros com criação verificada naquela rede e projeto. Cada um inclui nome, versão, rede, ABI, endereços, argumentos, identidade, compilador, hashes, transação, bloco, explorer e situação de verificação. Os hashes e a ABI vinculam a fonte e a configuração a um build confiável. Dados de carteira privada não são solicitados.
- Na [integração Balança](https://github.com/julenosinger/BalancaProtocol/blob/2b6f53719d6533bd2c023fb80f26ef45874732df/CONTRACTFORGE.md), selecione a rede real correspondente e abra **ContractForge · Verify deployed reserves** no monitor. Importe o JSON de um mercado com um AMM e, opcionalmente, um mandato. Clique em **Verify & refresh**. O leitor confere os dados contra a compilação fixada e a cadeia, lê as reservas, os papéis e até 20 eventos dos últimos 100 blocos. **Prepare unsigned swap** requer mercado ativo e cotação válida. A saída é uma chamada sem assinatura. A troca de rede limpa o painel.

## Testes antes e depois

| Verificação | Base | Branch de integração |
|---|---|---|
| Node, sequência original | 63 de 64 na primeira execução. Oracle de ambiente passou isolado | 64 de 64, com o binário nativo em execução separada |
| Arquivos golden | 72 correspondências | 72 correspondências, sem alterar os arquivos |
| Solc 0.8.24 nativo | 69 verificações | 69 verificações, 144 bytecodes idênticos e zero diferenças de metadata |
| Foundry | 370 aprovados em 37 suítes | 375 aprovados em 37 suítes, zero falhas ou pulos |
| Slither de geradores | 2 altos e 2 médios sem triagem | 0 sem triagem. Permanecem 28 altos e 34 médios brutos |
| Chromium, scripts anteriores | 19 de 28 | 22 de 28 após repetir individualmente os builders corrigidos |
| Chromium, workspace | Inexistente | Compiladores, PropAMM, sequência, ABI, storage, Security Center e larguras de 1280 e 390 px passaram |
| Balança | 184 aprovados | 184 aprovados, bundle gerado, painel aberto e limpeza de contexto verificada |
| Integração e fork | Inexistentes | Testes de build, ZIP e GitHub, Anvil local, recuperação, manifesto, divergência de código, swap simulado e fork aprovados |

O teste de ausência de solc nativo falhou inicialmente porque o executável estava no PATH. A repetição isolada passou nas 9 verificações. A comparação com o compilador instalado foi executada separadamente. A suíte original inclui maturidade, multichain, CSP, integridade e concorrência de implantação, temas, navegação e geradores. As contagens de rede dos testes foram atualizadas para as duas novas entradas. Os cinco testes de navegador de CSP, estabilidade do cabeçalho, seletor de redes, rotas e recuperação Pages passaram. Os testes adicionais ficam nos comandos `test:studio` e `test:studio:fork`.

### Seis suítes de navegador ainda falham

Os casos abaixo já falhavam na base. As três suítes que se recuperaram foram Deploy overview, Treasury e Cross-chain. O resultado não certifica ausência de regressões visuais.

| Script | Problema reproduzido |
|---|---|
| ai-chat-browser.mjs | Geometria, foco e clique interceptado pelo cabeçalho no chat |
| deploy-mode-browser.mjs | O servidor local do teste retorna 404 ao recarregar a rota do Wizard |
| light-contrast-browser.mjs | 68 comparações com o snapshot histórico do modo escuro diferem em ambas as revisões. O arquivo de referência foi preservado |
| playground-tab-browser.mjs | A asserção espera uma etapa final de revisão, mas o último indicador da página é Calls |
| sidebar-browser.mjs | Verificação do cabeçalho na área de IA e sequência de recolhimento, foco e recarga |
| simple-builder-browser.mjs | O estado de geração após trocar a rede difere do esperado |

O Preview é adequado para testes de integração. A validação de produção depende de resolver as pendências visuais e revisar individualmente os riscos financeiros e os alertas de análise estática. Consulte o [relatório de segurança](advanced-security.md).
