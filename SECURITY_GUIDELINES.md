# Security Guidelines - L2 Aegis Site

Este documento deve ser lido antes de implementar novas funcionalidades no site e nas `functions`.

## 1) Autenticacao e sessao

- Nao use credenciais hardcoded no frontend.
- Nao use `localStorage`/`sessionStorage` para decidir se o usuario esta autenticado.
- A autenticacao deve ser validada no backend e exposta por endpoint seguro (ex.: `/api/auth/me`).
- Token de sessao deve ficar em cookie `HttpOnly`, `Secure` e `SameSite`.
- Nunca retornar JWT no corpo da resposta quando cookie seguro ja for utilizado.

## 2) Rotas sensiveis

- Rotas de cadastro, login, alteracao de senha e administracao devem ter rate limit dedicado.
- Cadastro publico deve ser controlado por feature flag (`ALLOW_PUBLIC_REGISTER`) ou chave administrativa.
- Toda rota privada deve exigir middleware de autenticacao.
- Sempre aplicar validacao de permissao por papel quando houver acoes administrativas.

## 3) Validacao de entrada

- Validar tipo, faixa e tamanho de todo input de `body`, `query` e `params`.
- Paginacao deve ter limites maximos (ex.: `limit <= 100`).
- Nunca confiar em valores vindos do cliente sem normalizacao.
- Tratar strings de busca com validacao e tamanho maximo para reduzir abuso.

## 4) Banco de dados e SQL

- Preferir queries parametrizadas (`?`) para todos os valores dinamicos.
- Evitar interpolacao de strings em SQL.
- Em casos inevitaveis (ex.: `LIMIT/OFFSET`), usar apenas valores inteiros validados e com limite maximo.
- Evitar logs com host, user, portas internas e detalhes sensiveis de infraestrutura.

## 5) Headers de seguranca e CORS

- Manter headers de seguranca em middleware central:
  - `X-Content-Type-Options: nosniff`
  - `X-Frame-Options: DENY`
  - `Referrer-Policy`
  - `Content-Security-Policy`
  - `Permissions-Policy`
  - `Strict-Transport-Security` (apenas HTTPS)
- Centralizar CORS em helper unico para evitar inconsistencias por endpoint.
- Permitir somente origins confiaveis e metodos necessarios.

## 6) Deploy e segredos

- Segredos devem vir de Secret Manager, nunca de arquivo commitado.
- Garantir que `.env` nao seja versionado.
- Nunca expor chaves privadas em frontend.
- Rever periodicamente rotacao de segredos (JWT, DB, API keys internas).

## 7) Frontend seguro

- Nao inserir HTML dinamico com `dangerouslySetInnerHTML` sem sanitizacao forte.
- Evitar execucao dinamica (`eval`, `new Function`).
- Tratar erros de API sem vazar stack trace para usuario final.
- Proteger links externos com `rel="noopener noreferrer"` quando `target="_blank"` for usado.

## 8) Logs e observabilidade

- Logar contexto de erro sem dados sensiveis.
- Definir alertas para:
  - aumento de `401/403/429`
  - falhas consecutivas de login
  - picos de erro `5xx`
- Registrar auditoria para acoes administrativas criticas.

## 9) Checklist rapido antes de merge

- [ ] Inputs validados em todas as rotas novas.
- [ ] Rate limit aplicado em rotas sensiveis.
- [ ] Rotas privadas protegidas por auth middleware.
- [ ] Query SQL parametrizada e com limites de pagina.
- [ ] CORS e headers de seguranca consistentes.
- [ ] Sem segredo hardcoded.
- [ ] Sem fluxo de autenticacao fake no frontend.
- [ ] Testes manuais de abuso basico (payload grande, brute force simples, query extrema).

## 10) Proximas melhorias recomendadas

- Adicionar CSRF token para operacoes autenticadas por cookie.
- Migrar para `helmet` com politica CSP revisada por ambiente.
- Implementar bloqueio progressivo de login por IP + email.
- Integrar WAF/CDN rules (ex.: Cloud Armor) para mitigacao de ataques automatizados.
