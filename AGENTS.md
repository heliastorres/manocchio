# AGENTS.md — Manocchio (site em Next.js)

Guia permanente para qualquer agente ou sessão. Não registre aqui status, datas, resultados de testes nem tarefas em andamento (isso vai nos documentos de `docs/`).

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Sobre o projeto

Site institucional da Manocchio (assessoria esportiva: corrida, natação, ciclismo, UPX). É estático, em português do Brasil, sem backend, sem pagamentos e sem envio de formulário. Inscrições, redes sociais e mensagens ficam nos canais externos oficiais; o formulário de contato apenas gera um rascunho `mailto:`. As páginas publicadas não usam banco. Há rotas de API (como `/api/v1/status`) que consultam o PostgreSQL, mas elas só existem no servidor Node (`npm run dev` / `npm start`), não no GitHub Pages (ver "Rotas de API").

## Stack

- Next.js (App Router), React e TypeScript, com `type: module`.
- Tailwind CSS (via `@tailwindcss/postcss`) e `src/app/globals.css` para a identidade visual; CSS Modules em componentes pontuais.
- GSAP + ScrollTrigger para animações de rolagem e Lenis para rolagem suave. Não adicione outra biblioteca de animação nem WebGL sem pedido.
- Node.js conforme o campo `engines` do `package.json`.

## Comandos

Rode `npm install` na raiz antes de tudo (e `npm install <pacote>` para adicionar dependências, para o `package.json` e o `package-lock.json` ficarem atualizados).

- `npm run dev`: servidor local em http://localhost:3000.
- `npm run build` e `npm start`: build de produção e servidor.
- `npm run typecheck`: checagem de tipos.
- `npm run lint` e `npm run format:check`: ESLint e Prettier (o CI roda os dois com `--max-warnings=0`). O ESLint aplica as regras recomendadas do `@vitest/eslint-plugin` só em `tests/**/*.test.ts` (ex.: teste sem `expect` ou `it.only` esquecido viram erro). `npm run format` aplica o Prettier.
- `npm test`: testes em `scripts/*.test.mjs` (Node test runner).
- `npm run test:site`: Vitest em `tests/*.test.ts`; faz um único build, sobe o servidor de produção (`tests/preparar-servidor.ts`) e testa as rotas com o PostgreSQL real (precisa do banco local rodando).
- `npm run test:e2e`: Playwright em `tests/*.spec.ts`, em 390 e 1440 px, com o Chrome instalado (sobe o servidor na porta 3200; precisa de `npm run build` feito antes).
- `npm run verificar:conteudo`: valida os dados de conteúdo.
- `node scripts/verificar-paginas.mjs`: confere todas as rotas, links internos e o 404 (precisa de servidor ativo; use `TEST_BASE_URL` para outra porta).
- `node scripts/browser-check.mjs` e `node scripts/devtools-check.mjs`: verificações no Chrome via Playwright/CDP (precisam de servidor ativo).
- `python3 scripts/verificar-exportacao.py`: confere a exportação estática em `out/`.

Antes de considerar uma mudança pronta, rode no mínimo `typecheck`, `lint`, `test`, `test:site` e `build`. Para mudanças visuais ou de movimento, confira também no navegador (celular e desktop).

## Estrutura

- `src/app/`: rotas, layout, 404 e `globals.css`. `[...slug]/page.tsx` renderiza as páginas internas a partir dos dados.
- `src/components/`: seções e componentes React. Conteúdo é renderizado no servidor; só use `'use client'` quando precisar de estado, eventos ou APIs do navegador.
- `src/app/api/`: rotas de API (`route.servidor.ts`); `src/servidor/`: código só de servidor, como o acesso ao banco (`banco-de-dados.ts`).
- `src/data/`: fonte de verdade do conteúdo (`conteudo.ts`, `paginas.json`, `artigos.json`, `parceiros-oficiais.json`, `navegacao.ts`). Para mudar textos, links ou menus, edite aqui, não os componentes.
- `src/assets/fotos/` e `public/`: imagens. Fontes e créditos das imagens ficam em `docs/fontes-imagens.json`.
- `scripts/`: verificações, testes e o `postgres-local.sh`.
- `tests/`: testes do Vitest (`*.test.ts`) e do Playwright (`*.spec.ts`).
- `docs/`: decisões, validações e histórico. `docs/origem/` e `plans/` são histórico do protótipo anterior em Astro; instruções de Astro não se aplicam.
- `.github/workflows/`: `deploy.yml` (build e publicação no GitHub Pages), `testes.yml` (`npm test`, `test:site` e `test:e2e`, com um PostgreSQL 19.0 descartável como serviço) e `lint.yml` (ESLint e Prettier).
- `.husky/pre-commit`: roda o `lint-staged` (ESLint e Prettier nos arquivos do commit).

## Rotas e testes E2E (regra obrigatória)

- **Toda rota precisa de um teste E2E** que acessa o servidor e o banco de verdade, sem mocks: o teste faz requisições HTTP ao `next start` de produção (sobe pelo `globalSetup` do Vitest) e, quando a rota usa o banco, confere a resposta contra o PostgreSQL real (local ou o serviço do CI).
- Rotas de API: um arquivo em `tests/` com o nome da rota (ex.: `tests/api-v1-status.test.ts`), cobrindo o caminho feliz, o formato da resposta e os métodos recusados. Use `tests/servidor-de-teste.ts` para a URL e para a conexão direta ao banco.
- Páginas: cobertas pelo Vitest (status HTTP) e pelo Playwright (`tests/*.spec.ts`, comportamento no navegador).
- Uma rota nova não está pronta sem o teste passando em `npm run test:site`. Não crie um build ou servidor próprio dentro de um arquivo de teste: builds em paralelo disputam o mesmo `.next/`.

## Rotas de API

- Ficam em `src/app/api/v<versão>/.../route.servidor.ts`. A extensão `.servidor.ts` (`pageExtensions` em `next.config.ts`) inclui a rota só no servidor Node; a exportação estática do GitHub Pages a ignora, porque lá não há servidor nem banco. Não use `route.ts`: ele quebraria o build do deploy.
- Use `export const dynamic = 'force-dynamic'` e `Cache-Control: no-store` quando a resposta depender do banco ou do horário.
- Erros: registre o detalhe no log do servidor e responda com mensagem genérica (ex.: 503), sem expor host, usuário ou senha.
- Acesso ao banco só por `src/servidor/`, nunca importado por componentes de página.
- Em produção e nas prévias (Vercel), a conexão vem de `DATABASE_URL`, configurada no painel da Vercel e nunca no código. Se ela existir, tem prioridade sobre as variáveis `POSTGRES_*` do banco local.
- Com `DATABASE_URL`, o SSL é sempre ligado com verificação do certificado (`rejectUnauthorized: true`); só `sslmode=disable` o desliga, e apenas para testes com o banco local. Não use `rejectUnauthorized: false` nem `sslmode=no-verify`. Os testes ficam em `tests/banco-de-dados.test.ts`.

## Banco local (PostgreSQL)

- `sh scripts/postgres-local.sh` sobe o container `manocchio-postgres` (Apple Container, imagem `postgres:19.0`) em `127.0.0.1` na porta `POSTGRES_PORT` do `.env.development` (padrão `5433`), com dados no volume `manocchio-postgres-dados`. Antes, rode `container system start`. O passo a passo está no `README.md`.
- As credenciais ficam em `.env.development` (`POSTGRES_USER`, `POSTGRES_DB`, `POSTGRES_PASSWORD`; `POSTGRES_HOST` e `POSTGRES_PORT` são opcionais, padrão `127.0.0.1:5433`), ignorado pelo Git. O `npm run dev` carrega esse arquivo sozinho; os testes do Vitest também. O script cria o arquivo com senha aleatória se ele não existir; `.env.example` mostra o formato.
- Nunca imprima, commite nem cole a senha em documentos, logs ou PRs. Se o volume já existir e o arquivo sumir, o script recusa recriar; recupere o arquivo original.
- Credenciais e porta só valem quando o container é criado com o volume vazio. Se o `.env.development` mudar, recrie o container e o volume (passos no README), avisando que isso apaga os dados locais.
- Banco local e de produção são separados: local usa `POSTGRES_*` do `.env.development`; produção e prévias usam só o `DATABASE_URL` do painel da Vercel. Nunca coloque o `DATABASE_URL` de produção no `.env.development`.

## Publicação (GitHub Pages)

- O push na `main` dispara testes, build estático e deploy. Trate a `main` como produção: trabalhe em branch e abra PR.
- O build estático usa `GITHUB_PAGES_BUILD=true` (gera `out/`, `trailingSlash`, imagens sem otimização) e o site fica sob um subcaminho definido por `NEXT_PUBLIC_BASE_PATH`.
- Por causa do subcaminho, links internos escritos à mão e arquivos de `public/` devem passar por `comCaminhoBase` (`src/data/caminho-base.ts`) ou pelos utilitários de `src/data/link-interno.ts`. Nunca use caminhos absolutos fixos como `/fotos/x.webp` direto.
- A prévia pública usa `noindex`; não remova sem pedido explícito.

## Convenções

- Código, nomes de arquivos, componentes e textos em português do Brasil, seguindo o padrão já existente (ex.: `Cabecalho.tsx`, `comCaminhoBase`).
- Identidade visual: verde `#80b522`, preto `#141414`, Roboto e Roboto Condensed, arcos da logo e recortes em forma de folha. Não altere a direção visual sem pedido.
- Não invente conteúdo: valores, vagas, horários, benefícios, depoimentos e promessas comerciais só entram se vierem do cliente ou do site oficial. Quando houver dúvida, deixe como está e sinalize.
- Não baixe nem use imagens sem origem conhecida; registre a fonte em `docs/fontes-imagens.json`. Não faça upscaling de fotos.
- Não adicione analytics, cookies opcionais nem banners de consentimento fictícios.
- HTML semântico, um `h1` por página, textos alternativos nas imagens, foco visível e navegação por teclado (menus e diálogos com Escape e retorno de foco).
- O conteúdo deve continuar legível sem JavaScript; o JavaScript só melhora a experiência.
- Respeite `prefers-reduced-motion` e `prefers-reduced-transparency`: animações têm alternativa estática. Anime só `transform` e `opacity`, sem `transition: all`, sem `setState` por quadro e sem `will-change` permanente. Todo listener, observer, timeline e ticker deve ser limpo no unmount.
- Evite vidro (blur) sobre vidro e não recalcule blur durante a rolagem.
- Não afirme desempenho em aparelho real (60/120 fps, Safari/iPhone, Android) a partir de testes em desktop.

## Hábitos de trabalho

- Leia os documentos relevantes em `docs/` antes de começar.
- Mudanças pequenas e focadas. Reaproveite componentes e dados existentes antes de criar novos.
- Não versione `node_modules/`, `.next/`, `out/`, `test-results/`, `.env*` (exceto `.env.example`) nem `*.tsbuildinfo`. Nunca coloque senhas ou chaves no código.
- Arquivos com " 2" ou " 3" no nome (ex.: `Cabecalho 2.tsx`) são cópias acidentais do macOS. Não edite nem importe; a versão correta é a sem número.
- `next-env.d.ts` é gerado pelo Next.js; não edite à mão.
- Ao terminar, relate o que foi verificado e o que não foi; não declare sucesso sem ter rodado os comandos.
