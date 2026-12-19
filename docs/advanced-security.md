# Relatório de segurança do ContractForge

Revisão de 19 de dezembro de 2026. Escopo experimental para Preview. Nenhum contrato já publicado foi atualizado. Não houve migração de saldo, assinatura real ou implantação pública de contrato. A revisão interna, a compilação e os testes não constituem auditoria independente.

## Ordens limitadas e custódia

No gerador de decimais mistos anterior, a cobrança arredondada por preenchimento podia variar com a divisão da ordem. O comprador que também era o coletor podia pular a transferência da taxa enquanto o evento registrava a cobrança. Não havia controle explícito do total em custódia e uma fração restante podia ficar inviável.

A versão 2 mantém a leitura de `orders` e acrescenta `settlements`, `escrowedA`, `BOOK_VERSION`, `createUntil`, `page` e `recoverSurplus`. As quantidades são atômicas. O preço é cotado em milionésimos de B por A inteiro. O contrato consulta as casas decimais de ambos os ERC-20. Contratos com taxas de transferência, saldos inconsistentes ou mecanismos de rebase não são suportados.

Para uma quantidade acumulada Q, o valor bruto G(Q) é o teto de Q × preço × 10^decimaisB / 10^(decimaisA + 6). A taxa F(Q) é o teto de G(Q) × bps / 10.000. Cada execução paga a diferença entre os prefixos. As diferenças se somam aos mesmos valores finais, inclusive com vários compradores. O líquido da execução e o líquido do saldo residual, se houver, devem ser positivos. O comprador define pagamento máximo e prazo. Um preço ou volume fora da faixa é recusado antes do depósito.

- Uma ordem padrão vence em 30 dias. A função `createUntil` aceita outro instante futuro. Após vencer, qualquer pessoa pode fechar a ordem, sempre reembolsando o vendedor.
- Com taxa positiva, o coletor não pode comprar da própria plataforma. Se for o vendedor, recebe o bruto em uma única transferência. `OrderFilled` informa o bruto e a taxa econômica. `Payment` separa os dois valores realmente transferidos. A autonegociação é recusada.
- Todas as mutações da ordem usam a mesma trava. O protocolo verifica os saldos das duas pontas, aceita transferências ERC-20 sem retorno ou com retorno verdadeiro e reverte ao receber um valor diferente. O coletor só pode recuperar excedentes. A função `page` aceita até 100 linhas por consulta.
- O gerador clássico StableFX e os contratos v1 continuam disponíveis para compatibilidade. Eles não recebem retroativamente as correções do livro misto v2. Para ordens novas, inclusive com duas moedas de seis casas, selecione **Order book (mixed decimals)**. O adaptador de leitura recebe a versão explicitamente. Ele não move saldos.

A dependência [OpenZeppelin 5.4.0](https://github.com/OpenZeppelin/openzeppelin-contracts/tree/v5.4.0) fornece SafeERC20, ReentrancyGuard e Math.mulDiv ao protocolo Balança. O gerador avulso mantém um único arquivo compilável em 0.8.24. Os produtos de quantidade e preço são limitados a dois operandos uint128. A escala usa aritmética verificada e a taxa divide quociente e resto para limitar o produto. Qualquer alteração nessa hipótese exige revisão.

## Análise estática e testes executados

| Escopo | Resultado e interpretação |
|---|---|
| Geradores na base | 97 fontes, 46 distintas. Slither 0.11.6 encontrou 28 alertas altos e 34 médios. Dois altos e dois médios correspondiam a três combinações de detector e função sem triagem. |
| Geradores após a mudança | 28 altos e 34 médios permanecem no relatório bruto. Todos têm triagem vinculada ao código. Também houve 108 baixos, 60 informativos e 131 de otimização. O total de alertas baixos na base era 105. |
| Balança, execução separada | No conjunto BalancaAMM e dependências apareceram 1 alto, 13 médios, 5 baixos e 23 informativos. HedgeMandate teve 2 baixos. O alerta alto é sobre XOR no cálculo de Math.mulDiv do OpenZeppelin. Dos médios, 9 são em Math, 2 no arredondamento do preço médio em quote e 2 nas igualdades de saldo de ReserveVault. Não foram suprimidos nem corrigidos no upstream. |
| Testes independentes | Foundry com fuzz e invariantes, teste de retorno durante a transferência, EVM local, reentrada via Mock, repetição, saldo sob custódia, papéis, rede, retomada em Anvil e adulteração de manifesto. |

Os três novos registros de [triagem](../.github/slither-triage.json) cobrem as duas observações de saldo protegidas pela trava, as igualdades necessárias à liquidação e a divisão com resto na taxa. A validade depende da implementação analisada. A ferramenta compara as impressões digitais das funções. Triagem não elimina o risco de tokens maliciosos, erros em terceiros ou premissas econômicas inadequadas.

O Security Center apresenta diagnósticos do compilador, layout de armazenamento, métodos mutáveis, possíveis papéis e gas estimado. Somente um ciclo local concluído gera evidência do simulador. A identificação de nomes de métodos não prova a aplicação de permissões. Foundry e Slither foram executados no ambiente de desenvolvimento. O navegador não executa comandos de projetos importados. As respostas do Auditor com IA são independentes.

## Fronteiras de confiança

- Fontes são lidas como texto. Não há npm, shell, FFI, scripts de instalação ou callbacks de importação externos durante a compilação. Configurações Foundry têm um subconjunto explícito. O limite é de 128 fontes, 256 KiB por arquivo, 2 MiB de fontes e 4 MiB de ZIP, com no máximo 512 entradas. Há verificação de caminho, duplicidade, link, tamanho expandido, CRC e concordância dos cabeçalhos.
- Os Workers carregam ferramentas locais. O registro aprovado e o manifesto precisam concordar em versão, caminho, tamanho e SHA-256. A integridade do servidor que fornece a página e o Worker continua sendo uma premissa. O [índice oficial de compiladores](https://binaries.soliditylang.org/wasm/list.json) permite verificação externa.
- A política CSP original permanece idêntica. A função de leitura usa uma lista fixa de origens, rejeita redirecionamentos e não encaminha cookies ou autorização do navegador. Acesso público pode sofrer limites de GitHub ou RPC. Não há campos para segredo, chave privada ou frase de recuperação.
- O plano verifica conta e rede, estima gas, simula a criação, preserva a revisão experimental de Mainnet e pede confirmação para cada etapa. O registro local grava a intenção antes de solicitar a carteira. Em resposta incerta, vincule o hash da criação original. Só uma reversão comprovada permite liberar aquele envio para nova tentativa. Uma criação sem recibo não é tomada como falha.
- O controle de duplicidade usa armazenamento local e Web Locks por rede, carteira e hash da criação. Não é uma trava global. Não alterne entre origens de Preview, perfis ou dispositivos durante uma instalação. Limpar o armazenamento apaga o histórico. Outros dispositivos devem verificar o manifesto antes de qualquer outra ação.
- O leitor Balança usa uma compilação local de confiança, comparada com a transação de criação, recibo, bloco canônico, bytecode em execução e campos imutáveis por getters. O leitor genérico reconhece intervalos imutáveis informados pelo compilador. Para contratos genéricos importados sem recibo, a ABI permanece sem verificação. Não se comprova finalidade econômica com uma única leitura RPC. Um proxy exige ainda validação da implementação e de sua administração.

## Pendências antes de uma avaliação de produção

Revisar manualmente os limites de risco e as fontes de preço do protocolo. Testar os fluxos reais com autorização separada, incluindo finalização, reorganizações e RPCs independentes. A implementação do Balança permanece experimental. Não há hedge executado em bolsa, escrita no HyperCore ou ABI validada de EL1Read ou ElysiumCoreWriter. Ver [relatório técnico](advanced-workspace.md) para o escopo dos testes de interface.
