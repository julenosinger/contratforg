# Phase 14.1 — Correções da revisão externa

Status: in progress. Small corrections from an external review of Phase 14. Everything is surgical and tested; no test
is removed or weakened (the `tests/baseline.json` ratchet cannot fall); golden is identical; no new CSP host.

## A. Session GET e Origin

| Achado | Correção | Teste | Evidência |
|---|---|---|---|
| `handleSession` exigia o cabeçalho `Origin` (403 se ausente), mas navegadores **não** enviam `Origin` em GET do mesmo domínio — um `fetch('/api/auth/session')` da própria página recebia 403 | Novo `authSessionOriginOk(origin, host, fetchSite)`: aceita `Origin` presente e igual ao host, **ou** `Origin` ausente com `Sec-Fetch-Site: same-origin`/`none`; recusa `cross-site`, `same-site`, `Origin` alheio e requisições sem nenhuma evidência de mesma origem | `tests/auth-hardening.mjs` §3 cobre todas as combinações (Origin válido, `same-origin`, `none`, `cross-site`, `same-site`, sem evidência, Origin alheio, Origin igual + `cross-site`) | `auth-hardening` 65 → 75; `auth-wallet` intacto (56) |

- POST (challenge, verify, logout) permanece **estrito** (`authOriginOk`, Origin obrigatório).
- O cabeçalho `sec-fetch-site` é passado pelo ctx nos wrappers das **duas** plataformas; o núcleo `_auth.mjs` continua
  byte-idêntico.
- O teste antigo "Origin ausente é recusado" foi **adaptado** para "sem Origin **e** sem Sec-Fetch-Site é recusado"
  (continua 403), nunca apagado.

## B. Limites sem travar terceiros

| Achado | Correção | Teste | Evidência |
|---|---|---|---|
| O limite por endereço, aplicado a requisições não autenticadas, deixava um atacante esgotar a cota do endereço da vítima (60/h de um só IP) e travar o login; o teto de 5 pendentes permitia expulsar o desafio da vítima com 5 chamadas | `challenge` limita **só por IP**; `verify` limita por IP **e**, por endereço, conta **apenas verificações falhas** (assinatura inválida, nonce desconhecido/expirado), nunca as bem-sucedidas; teto de pendentes sobe para **20** (constante exportada `AUTH_MAX_PENDING_PER_ADDRESS`) | §1: um IP martelando 60× o endereço da vítima não impede a vítima (de outro IP) de concluir challenge+verify; falhas por endereço disparam 429 (`401,401,429`); sucesso não toca o contador de endereço; §2: 5 e 15 desafios de atacante não apagam o pendente da vítima | `auth-hardening` 65 → 80; os testes antigos do limite por endereço no challenge foram **substituídos** por equivalentes do novo desenho (contagem não caiu) |

- Mantidos: 429 com `Retry-After`, queda para memória se o armazenamento de limite falhar, caminho de sucesso e
  respostas atuais idênticos.
- `tests/mutation-check.py` atualizado: as 7 guardas de auth são todas detectadas (`auth: …`), incluindo as novas
  (aceitar cross-site no GET, ignorar Sec-Fetch-Site, contar sucesso no limite por endereço, voltar o teto a 5).

## C. Locale determinístico nos testes (sem mudar o produto)

| Achado | Correção | Teste | Evidência |
|---|---|---|---|
| Três suítes (`analysis-tabs-audit`, `gas-tab-ui`, `analytics-tab-ui`) falhavam em máquinas pt-BR porque `app.js` chama `toLocaleString()` sem locale em 7 lugares só de exibição (500000 → `"500.000"`) | `tests/harness.mjs` fixa o locale padrão em `en-US` no realm do jsdom antes dos scripts do app carregarem: envolve `Number.prototype.toLocaleString` e `Date.prototype.toLocaleString`, redirecionando **apenas** chamadas sem argumento para `en-US` | as três suítes passam com as mesmas contagens de antes da quebra (136, 170, 124); `ui`, `golden`, `header-home-ui`, `multichain`, `share-ui`, `history-ui`, `deploy-overview-ui`, `sidebar-ui`, `theme-toggle-ui`, `mainnet-default-network` continuam verdes | `analysis-tabs-audit` 131+5 → 136; `gas-tab-ui` 168+2 → 170; `analytics-tab-ui` 123+1 → 124; `app.js` **não foi alterado** |

- **Decisão para você:** fixar `'en-US'` também **no produto** mudaria o que usuários brasileiros veem (de `500.000` para `500,000`); não fiz isso — a correção é só no harness, o comportamento em produção permanece o do host. Se quiser o produto determinístico, é uma mudança de 7 linhas em `app.js`, fora do escopo desta fase.
- **NÃO rodei em `LC_ALL=C`:** o Node no Windows ignora `LC_ALL`/`LANG` e usa o locale do SO (pt-BR). Como o harness fixa `en-US` por construção, as contagens são idênticas em qualquer locale — a prova em pt-BR (SO) está acima; a prova em `C` não é reproduzível nesta máquina.

## D. Header mobile

| Achado | Correção | Teste | Evidência |
|---|---|---|---|
| `header-layout-stability.mjs` falhava em `mobile: large balance` desde `2f3676f` (o CI roda como passo separado e podia estar vermelho) | Diagnóstico: a 320 px, a segunda linha da barra da carteira (`#balanceBadge` 140px + `#themeBtn` 44px + `#connectBtn` "Connected" 102px + gaps 20px = 306px) estoura a `walletbar` de 284px, quebra para uma terceira linha e cresce o header em ~44px. Correção: um `@media (max-width:360px)` que reduz `#balanceBadge` para `max-width:100px` — só no breakpoint afetado, sem tocar desktop/tablet/390px | `header-layout-stability` (com Chromium) e as suítes vizinhas | `header-layout-stability` 155+1 → 156; `header-home-ui` 215, `theme-toggle-ui` 26, `sidebar-ui` 73, `mainnet-default-network` 40, `csp-browser` 11 — todos verdes |

- Nenhuma tolerância foi afrouxada e nenhuma checagem do teste foi removida; a correção é 1 regra CSS aditiva.

## E. CI

| Achado | Correção | Teste | Evidência |
|---|---|---|---|
| O job `node` chamava `npm test` (sem catraca) e rodava a cadeia uma vez; a catraca do `baseline.json` só existia localmente | O job `node` passa a chamar `npm run test:ratchet` (o `run-all.mjs` executa os mesmos passos e aplica a catraca, sem custo extra); `tests/run-all-coverage.mjs` prova que os passos do run-all são exatamente os de `scripts.test`, na mesma ordem, e entra na cadeia | `run-all-coverage` (65) verde; o diff exato para você copiar está abaixo | `run-all.mjs --list` == `scripts.test` (63 suítes) |

Diff exato para copiar para `.github/workflows/ci.yml` (não editei essa pasta):

```diff
-      - name: Run the Node test suites
-        run: npm test
+      - name: Run the Node test suites (with the count ratchet)
+        run: npm run test:ratchet
```

- Duração total do `run-all` medida: **1479s (~24,6 min)** nesta máquina (Windows, carregada/termicamente estrangulada — o mesmo `run-all` levou 677s/11min na Fase 14 sem carga; `compile-generators` foi de 160s para ~350s apenas por carga). No CI (runner Ubuntu 24.04 limpo) espera-se ~11–13 min; somado aos testes de navegador (~5 min) e golden/zip (~1 min), o `timeout-minutes: 30` do job `node` cobre com folga.

## F. Docs

| Achado | Correção | Teste | Evidência |
|---|---|---|---|
| Faltava o relatório da fase 14.1 e a atualização dos documentos afetados | `docs/phase14-1.md` (tabela Achado\|Correção\|Teste\|Evidência + decisões); `docs/phase14.md` ganha uma nota de que a 14.1 corrige B1/B3; `docs/phase14-threat-model.md` ganha o caso "bloqueio de login de terceiros" (antes, depois, risco residual); `docs/README.md` indexa a 14.1 | `docs-links.mjs` | 100 links, 0 quebrados |

## Fora do escopo / achados novos

- **Locale no produto** (decisão para você, ver seção C): fixar `'en-US'` no `app.js` (7 linhas) mudaria o que usuários
  brasileiros veem; não fiz.
- **Três padrões obsoletos no `mutation-check.py`** (herdados da Fase 14, não desta fase): `proxy (Vercel/Cloudflare):
  client system prompt honoured` e `chat: the client system prompt is honoured` reportam `SKIP` porque os `old` strings
  (`payload.system`, `msgs.map(...)`) foram refatorados em fases anteriores. O comportamento continua coberto pelo
  `ai-proxy.mjs`; só os padrões estão velhos.
- **NÃO rodei:** as mutações de Foundry e Slither (`forge`/`slither` não estão instalados nesta máquina); a prova de
  locale em `LC_ALL=C` (o Node no Windows ignora `LC_ALL` e usa o locale do SO pt-BR).
