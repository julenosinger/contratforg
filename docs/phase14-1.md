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

_(a preencher)_

## D. Header mobile

_(a preencher)_

## E. CI

_(a preencher)_

## F. Docs

_(a preencher)_

## Fora do escopo / achados novos

_(a preencher)_
