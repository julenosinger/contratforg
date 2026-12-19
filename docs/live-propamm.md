# ContractForge · Implantação assistida da PropAMM

Entrega de Preview para o proprietário, 19 de dezembro de 2026. [Abrir workspace](https://feature-live-propamm-integra.contractv4.pages.dev/swap#workspace) · [Abrir Balança](https://balanca-propamm-integration-preview.julenosinger.workers.dev/) · [Integração e segurança Balança](https://github.com/julenosinger/BalancaProtocol/blob/feature/live-propamm-integration/LIVE.md) · [Revisão de segurança dos geradores](live-slither.md)

## Versões

| Componente | Identidade |
| --- | --- |
| Base ContractForge | `45233b07a38a3e5369ce71f39cc04c224a16c4b2` |
| Base Balança | `2b6f53719d6533bd2c023fb80f26ef45874732df` |
| Branch criada nos dois projetos | `feature/live-propamm-integration` |
| Contratos originais atualizados no Balança | [9aaba131267ef8c6dd2ab2a25eb0438cf19d53c8](https://github.com/julenosinger/BalancaProtocol/commit/9aaba131267ef8c6dd2ab2a25eb0438cf19d53c8) |
| Project ID | `1dbcddc045890c5ee5688a5332b3d1ba229f1db17df72bbfa031d0293671f5e2` |
| Solidity | `0.8.30+commit.73712a01`, Paris, via IR, optimizer 200, OpenZeppelin 5.4.0 |
| Keccak de criação BalancaAMM sem argumentos | `0x407859263461db5ec204ec279aa8e42958c3adfbc1dda5b406d9169b1bd8535a` |
| Keccak de criação HedgeMandate sem argumentos | `0xf309f0ae73bc3503714bfeec9e1c8812d4cd4c07dbbae1a306a89d0f139ea7d2` |

O repositório Balança continua como origem dos contratos. O assistente usa uma cópia fixada e verificada. O botão **Load original Balança v1** mantém a versão anterior acessível. Os demais templates continuam no compilador original. Nenhuma carteira externa foi usada para implantar ou capitalizar. As branches main e os ambientes de produção ficaram fora da entrega.

## Roteiro do proprietário

1. Em **Solidity Workspace → Deployment Wizard**, selecione o ambiente e aplique a rede. Preencha a base e confirme o USDC. Valide contratos, chain ID e precisão. Na Arc, escolha explicitamente o ERC-20 base. Valores são digitados como `0.5` WHYPE e `100.25` USDC. A conversão usa BigInt e rejeita precisão excessiva.
2. Preencha endereços públicos distintos, limites e validade UTC. **Save public draft** aceita campos ainda vazios e separa rascunhos pelo ID de rede neste navegador. Use o mesmo endereço de Preview enquanto houver uma tentativa pendente, pois o armazenamento depende da origem. Não coloque segredos no rascunho.
3. Execute **6 · Compile Balança** e **7 · Run isolated tests**. A demonstração usa contas descartáveis e tokens locais. Para importar via GitHub escolha o repositório julenosinger/BalancaProtocol, pasta vault e o commit dos contratos da tabela. Em **Compile project** verifique o sufixo matched. Uma versão que divergir precisa de revisão antes de ganhar identidade de build confiável.
4. Em **8–9 · Simulate and estimate** confira o proprietário, inventário, limites, par, código e gas. O AMM será criado primeiro. A segunda estimativa e a simulação do mandato dependem do endereço confirmado do AMM. Uma aprovação de carteira nunca assina o conjunto inteiro. O passo 10 verifica a conta e oferece envio ou retomada. O 11 exige as duas criações finalizadas. Se um hash se perder, use a recuperação em **PropAMM & Deploy** com o hash que a carteira efetivamente enviou.
5. No passo 12, ainda pausado, simule e revise individualmente **Set guardians**, **Inventory limits**, **Hedge limits** e **Authorize operator**. Confirme cada recibo antes de avançar. Uma alteração de papel invalida a época do operador. Revise os papéis e só então use **Resume market**. No 13, a aprovação exata e o depósito da base ou do USDC são transações separadas. Verifique o saldo reservado antes de repetir uma ação. O navegador mantém uma trava de operação pela chamada para evitar duplo envio.
6. O passo 14 verifica e exporta os contratos em `contractforge.deployment/v1`. No Balança, selecione a mesma rede e abra **ContractForge · Verify deployed reserves**. Importe, verifique e, caso deseje a recuperação entre dispositivos, registre o mercado público no D1. O manifesto possui apenas dados públicos. O Balança relê recibos, argumentos, código, papéis e rede antes de exibir a posição.

## Redes e ensaios de fork

As 23 redes do ContractForge permanecem no cadastro. As seis redes abaixo responderam ao chain ID, USDC com 6 casas e tags safe e finalized. Cada execução de fork criou uma instância Anvil isolada, chain ID local 31337. As transações foram enviadas somente ao loopback. Dois endereços dependentes, interrupção simulada, retomada, repetição sem reenvio, importação e recusa de runtime divergente foram exercitados em cada cenário.

| Rede | ID | Bloco de origem | Base no ensaio | Resultado |
| --- | ---: | ---: | --- | --- |
| Elysium Testnet | 99801 | 37081156 | WHYPE 18 | Passou |
| Elysium Mainnet | 99901 | 27797114 | WHYPE 18 | Passou |
| HyperEVM Testnet | 998 | 72673130 | WHYPE 18 | Passou com bloco grande local |
| HyperEVM Mainnet | 999 | 54320613 | WHYPE 18 | Passou com bloco grande local |
| Arc Testnet | 5042002 | 78158823 | Mock local 18 | Passou com USDC do fork |
| Arc Mainnet | 5042 | 37188375 | Mock local 18 | Passou com USDC do fork |

**HyperEVM.** Nos dois blocos amostrados a estimativa inicial recusou o AMM por ultrapassar 3.000.000 de gas. Repetimos apenas no Anvil com limite de 30.000.000, registrando estimativas de 3.578.633 para o AMM e 1.697.501 para o mandato. A preferência do dono é consultada por eth_usingBigBlocks. O botão **Check HyperEVM block mode** não muda preferências. Quando necessário, o dono deve direcionar sua conta a blocos grandes no HyperCore e revisar a preferência após implantar. O teste local não garante a inclusão pública, a cotação de gas ou o funcionamento do livro de ordens. [Arquitetura oficial](https://hyperliquid.gitbook.io/hyperliquid-docs/for-developers/hyperevm/dual-block-architecture) · [WHYPE oficial](https://hyperliquid.gitbook.io/hyperliquid-docs/for-developers/hyperevm/wrapped-hype).

**Elysium e Arc.** Cadastros e adaptadores de deployment funcionam nos dois ambientes. Faltam ABI e endereços oficiais confirmados para EL1Read e ElysiumCoreWriter. Nenhuma chamada REST recebe o nome dessas interfaces. Na Arc, a comprovação de um par econômico específico e a identidade de seu hedge ainda dependem do ativo escolhido. USDC nativo de gas e a visão ERC-20 representam a mesma custódia e não devem ser somados.

## Segurança e recuperação

O estado associa deploymentId, attemptId aleatório, carteira normalizada, rede, nonce, relógio local, bloco de referência com hash e timestamp, initCodeHash, hash de transação, histórico e resultado. A trava Web Locks engloba conta e rede. A recuperação relê a tentativa dentro da trava e cada transição compara a cópia completa persistida. Um recibo anterior ou do bloco âncora, outro nonce, remetente diferente, cadeia errada ou reorganização não autoriza repetir. A confirmação consulta a cadeia canônica, inclusive novamente depois da simulação, e exige runtime equivalente. O histórico da tentativa substituída é preservado.

| Estado | Comportamento |
| --- | --- |
| Submitted | Hash conhecido, aguardar inclusão |
| Included | Recibo canônico, ainda sem prova safe |
| Confirmed | Bloco safe, continuar aguardando finalized |
| Finalized | Sucesso final e registro do runtime |
| Replaced | Substituição compatível de mesmo nonce ou cancelamento por autotransferência vazia comprovada |
| Reverted | Reversão finalizada. Reenvio exige nova revisão explícita |
| Rejected | Recusa explícita de assinatura na carteira |
| Recovery Required | Falta de hash, inclusão perdida ou âncora reorganizada. Recuperar evidência |

A política para as redes reais usa os marcadores de finalidade do RPC, sem timeout para liberar reenvio. Na ausência dessas tags o estado fica conservador. O Anvil local identificado pelo teste é a exceção. Travas do navegador atuam dentro da mesma origem e perfil. Em outro dispositivo, conferir o histórico da carteira e importar o manifesto antes de iniciar uma instalação. Substituições com outra finalidade financeira precisam de revisão manual. Uma rejeição pelo usuário é distinta de uma interrupção do transporte.

O Worker solc incorpora apenas os loaders estáticos das duas versões. Faz uma única leitura do arquivo e confere identidade, tamanho e SHA-256 fixados, o corpo do loader e o payload WASM antes da inicialização. O segundo carregamento executável com importScripts foi removido. O código da aplicação e do worker continua na fronteira de confiança. Mantida a CSP.

| Compilador | SHA-256 do soljson |
| --- | --- |
| 0.8.24 | `fb59b825b7d57f9de89cd9de2415b12aab1fcc7eb2573fd2bf5c9b969eacf4d9` |
| 0.8.30 | `81475c98b6d2094a821fd9d7b6278556d8095ccc23e0b8a1029b1c08a89cd4b2` |

## Antes e depois

| Verificação | Base | Entrega |
| --- | --- | --- |
| Node da aplicação | 64 de 64 suítes | 64 de 64 |
| Browser da aplicação | 22 de 28 | 28 de 28 |
| Browser do Workspace | Passou | Passou, com modo guiado |
| Golden e oráculo nativo | 72 idênticos e 144 contratos idênticos | Mesma contagem e zero divergência de metadata |
| Foundry de swap e portable | 375 por comando | 375 por comando, sem somar suítes sobrepostas |
| Slither | 28 altos e 34 médios | Mesmos totais, 49 falsos positivos, 11 riscos aceitos, 2 ocorrências de risco efetivo no gerador legado |
| Carregador solc | 7 asserções | 20, incluindo troca de versão, alteração simultânea de manifesto e conteúdo, tamanho, caminho, byte e loader |
| Integração | Anvil e fork Elysium Testnet | Anvil, índice SQLite e seis forks com as ressalvas da matriz |

| Suíte anteriormente pendente | Causa tratada e asserções aprovadas |
| --- | --- |
| ai-chat-browser | Área útil e foco do compositor, teclado e posição do popover em telas baixas. 128 |
| deploy-mode-browser | Servidor de rota SPA e posicionamento do controle em viewport restrito. 88 |
| light-contrast-browser | A fixture histórica inclui elementos ocultos de um DOM mais antigo. O teste valida o snapshot original com seu markup e compara as cores do DOM atual com o CSS da base. 461 |
| playground-tab-browser | O último passo passou a representar Calls. A revisão continua pendente, testada pelo nome. 30 |
| sidebar-browser | Estado inicial do trilho, teclado, visibilidade do drawer e banner oculto intencionalmente no workspace de IA. 327 |
| simple-builder-browser | A mudança de rede invalida o build. O teste exige estado stale e geração renovada. 46 |

Os snapshots e goldens anteriores permanecem inalterados. Os arquivos [live-findings.json](live-findings.json) e [live-slither.md](live-slither.md) discriminam os achados. O modelo StableFX antigo continua acessível com alerta de precisão. Os testes locais e a análise estática não constituem auditoria independente.

## Reprodução

Use checkout com histórico completo, Node 24, dependências fixadas de tests e de vault no Balança, Chromium, Anvil, Forge, Slither, solc 0.8.24 nativo e o caminho de solc 0.8.30 em SOLC30. O teste isolado do classificador solcjs precisa de um PATH sem solc nativo. Rode a comparação binária separadamente com o nativo disponível.

```sh
cd tests
npm ci
export BALANCA_ROOT="$(cd ../../BalancaProtocol && pwd)"
node run-all.mjs --list
node solc-loader.mjs
node live-recovery.mjs
node studio-build.mjs
npm run test:studio
npm run test:swap
npm run test:portable
node slither-check.mjs
for chain in 99801 99901 998 999 5042002 5042
do
  node studio-integration.mjs --fork-chain="$chain"
done
```

O ensaio local produz os endereços, recibos, hashes, estimativas e eventos no terminal. Com o repositório Balança ao lado, ele executa também o leitor independente e o indexador local. No cenário de referência a conta vendeu uma unidade a partir de uma reserva de 50. O snapshot confirmou 49. Os testes exigem que o plano retomado tenha apenas duas submissões bem-sucedidas. Testar o fluxo com a carteira do dono em Testnet continua sendo a etapa necessária antes de usar capital real.
