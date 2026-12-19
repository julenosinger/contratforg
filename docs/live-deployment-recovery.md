# Recuperação de criações V4 em Elysium Testnet

Base auditada `8e0541ea854743532f0e688fdfd8066cf5907b65`. Validação de leitura em 19/12/2026.
Não houve deploy, configuração, assinatura ou envio de fundos pelo processo de recuperação.

## Como continuar

1. Abra [Deployment Wizard com os dois hashes](https://fix-live-deployment-recovery.contractv4.pages.dev/deployment-wizard?chain=99801&amm=0x466f334e87e6a5e08c46d2f2769248a9478c6cc34991f11bd42d4531b6303ae3&hedge=0xe665c4b75b69db165559ee109468440ef9132e3c6f036deec952aba8ade4c56b). Se o alias de branch não estiver disponível, use a URL imutável do preview com a mesma rota e parâmetros. Os hashes só preenchem campos. Evite conectar a carteira durante a importação.
2. Em 1–3 selecione Elysium Testnet 99801 e clique em **Apply network**. Em **Recover existing deployments** confira os dois hashes e use **Recover creation hashes**. O compilador executa localmente e o RPC precisa fornecer o estado histórico. Aguarde **Finalized** nas duas linhas. Não use o botão 10 para recuperar.
3. Confira os endereços e **binding pending**. O registro fica em **Contract Registry**, local à origem deste preview. A importação reconstrói os campos dos construtores e não substitui valores conflitantes. O histórico de tentativas, rascunhos e operações anteriores continua no navegador da origem antiga. Para outro projeto use exportação/importação de manifesto com o build original ou os hashes próprios. Não copie o armazenamento inteiro. Não apague o histórico antigo.
4. Em 4–5 confira os papéis e preencha somente com os valores originais revisados os campos ainda ausentes, incluindo Recovery admin, Operator, limites e validade UTC. Esses parâmetros não podem ser deduzidos de uma criação. Confira as operações pós-deploy na origem antiga antes de repetir qualquer ação. Use **Save public draft** e **Continue to 12–14**. Para uma única AMM finalizada, recupere primeiro qualquer hash do mandato já submetido. Se realmente não houve segundo envio, compile o mesmo projeto no passo 6, teste e simule antes de revisar apenas o contrato faltante.
5. A configuração posterior é uma operação separada. Confirme permissões e histórico antes de considerar Set guardians, Inventory limits, Hedge limits, Bind hedge mandate e Authorize operator. O vínculo é permanente. Não retome ou financie o mercado durante a recuperação. Consulte [o procedimento de posição](position-testnet.md). A recuperação de aprovações e depósitos permanece em **Operation recovery**.

## Evidência pública

RPC consultado https://testnet-rpc.elysium.kinetiq.xyz, chain ID 0x185d9. Ambos os recibos retornaram status 1, to nulo, mesmo remetente, valor nativo zero e criação CREATE consistente com o nonce. Código no bloco de criação igual ao de latest na coleta. Compilação local solc-js 0.8.30, Paris, via IR, 200 runs, build efcfe2e4f5f9589e6ba399f12fb674d53fc30c8477075cea0cb5259bce07ade3. A comparação do runtime considera referências imutáveis e os getters no bloco de criação foram conferidos com os argumentos decodificados.

| Contrato | Endereço | Bloco | Nonce | Gas usado × preço efetivo em wei | HYPE |
|---|---|---:|---:|---|---:|
| [BalancaAMM](https://elysium.kinetiq.xyz/testnet-explorer/tx/0x466f334e87e6a5e08c46d2f2769248a9478c6cc34991f11bd42d4531b6303ae3) | 0x5a43058c5508e2A9196b28bA0919aC8470d9f4e8 | 37134427 | 1 | 3808488 × 100000000 | 0.0003808488 |
| [HedgeMandate](https://elysium.kinetiq.xyz/testnet-explorer/tx/0xe665c4b75b69db165559ee109468440ef9132e3c6f036deec952aba8ade4c56b) | 0xED3D0b118372155E55A406c35F2faf9F1Fd4e6bC | 37135696 | 2 | 3802659 × 100000000 | 0.0003802659 |

| Evidência | AMM | Mandato |
|---|---|---|
| Bloco | 0xae7569ac4f09e945f1cbf0d5396f04faa56f2973d2fe9301c05f6cc3e98a5180 | 0xb74ebd6e620a556795734d7457d27d5ee1050deb05dc977699a728e1189856b6 |
| Init keccak | 0x94d02388e9501ec28d10a5c27f0701c72d35b07c3c283b00e559ec90fa629ea9 | 0x877e4fcc84f2e994f98677c1dcdeda9fc187c15842b399c8a875604910b07aaa |
| Runtime keccak | 0x548d3743ab3ea55c605ea4cd3f7c2b6000ee8817662511f582147d3e18cb2e8b | 0x9fc5034bcd2822900998a873e1727dfdeb759a80a889b502f83128499e6e2145 |

Na amostra, safe e finalized apontaram para 37137005, hash 0x58c62f008f39368d90141168ad2278044c3f4896fe97b4d0924669934a772b2a. Ambos os blocos de criação eram canônicos. A AMM estava pausada, com alvo de 1 WHYPE e tamanho máximo de 0,1 WHYPE. HedgeMandate.vault apontava para a AMM, MAX_AGE era 300 e riskConfigured era falso. BalancaAMM.hedgeMandate estava zerado. A inicialização não comprova autorização de trading nem hedge.

## Diagnóstico e segurança

No código anterior, a comparação que gerava “Other replacement needs manual review” também era executada para o próprio hash. A reprodução sintética com input truncado e hash inalterado gerou exatamente o aviso. A resposta original da extensão não está disponível. Não observamos esse defeito nos dados históricos atuais, portanto o gatilho exato durante o envio permanece desconhecido. A reconciliação anterior fazia uma única consulta, descartava erros de safe/finalized e exigia nova interação. Não há prova de que o servidor tenha omitido um desses campos no incidente.

O novo acompanhamento consulta evidência pública periódica sem caminho de assinatura. Uma resposta incompleta ou substituição incompatível mantém a tentativa bloqueada. Só um cabeçalho finalized conferido pelo número libera uma criação verificada. Safe produz Confirmed. Ausência ou atraso de ambos mantém Included, com motivo. Nenhuma contagem de confirmações substitui esses sinais. A exceção local preexistente é restrita ao perfil de laboratório 31337. O RPC continua sendo uma fronteira de confiança. O ambiente de coleta usou curl com verificação de certificado desativada por causa do proxy local. O aplicativo mantém a validação HTTPS do navegador. Revalide no seu ambiente antes de qualquer ação financeira.

O acompanhamento roda com a aba visível e a rede ativa. Para recuperar os dois hashes entre origens usa-se o build V4 fixado e leituras históricas. Outros projetos exigem o build original. Se a rede não fornecer histórico, o procedimento fica pendente. A procura sem hash depende de suporte do RPC a blocos completos. Não existe prevenção global de duplicatas entre origens sem registros compartilhados. Reimporte antes de criar. O registro é local, sem publicação no D1.

## Reprodução

Na pasta tests, Node 24 e dependências instaladas com npm ci --ignore-scripts. Defina CHROME para o Chromium local.

```sh
node live-recovery.mjs
node operation-recovery.mjs
node studio-project.mjs
node studio-rpc.mjs
node multichain.mjs
node studio-browser.mjs
node finality-recovery.mjs
node public-creations.mjs
node creation-browser.mjs
```

Antes e depois passaram os seis primeiros scripts, incluindo 930 verificações multichain. Novos testes cobrem falhas e atraso de tags para os 23 perfis com RPC sintético, conflito de hash e nonce, reinício, reorganização, reuso de ambas as criações e retomada com apenas a AMM. Os dois últimos scripts aceitam REPLAY com respostas RPC gravadas, indexadas pelo JSON de [método, ...parâmetros]. Sem essa variável usam a rede pública somente para leitura. A análise combinou consultas públicas, reprodução dos dados coletados, compilação e navegador móvel 390 × 844. Validação de perfis não equivale a consultar 23 redes reais. Não foi executada a suíte integral de contratos, nem a extensão da carteira original.
