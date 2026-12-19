# Manocchio · versão Next.js

Cópia independente do protótipo Astro, em Next.js App Router, React e TypeScript. Os documentos anteriores estão em `docs/origem/` como histórico; suas instruções de Astro não se aplicam a esta versão.

## Executar

Requer Node.js 22.23.4 ou superior (incluindo Node 24), para executar também o verificador TypeScript nativo.

```sh
npm install
npm run dev
```

Abra http://localhost:3000. Para encerrar, use Ctrl+C no terminal do servidor.

```sh
npm run build
npm start
npm run typecheck
npm run lint
npm run format:check
npm test
npm run test:site
npm run test:e2e
npm run verificar:conteudo
```

- `npm test`: testes de conteúdo em `scripts/` (Node test runner).
- `npm run test:site`: Vitest em `tests/`; faz o build, sobe o servidor e testa as rotas com o banco real. Deixe o PostgreSQL local rodando (veja abaixo).
- `npm run test:e2e`: Playwright em 390 e 1440 px, usando o Chrome instalado; rode `npm run build` antes.
- `npm run lint` e `npm run format:check`: ESLint e Prettier. O `npm run format` corrige a formatação.

Um hook do Husky roda ESLint e Prettier nos arquivos de cada commit. O GitHub Actions executa os testes e o lint nos PRs e publica a `main` no GitHub Pages.

## PostgreSQL local

Para usar o PostgreSQL 19.0 em um Mac com Apple Container, execute na raiz do projeto:

```sh
container system start
sh scripts/postgres-local.sh
```

Na primeira execução, o script cria `.env.development` com uma senha aleatória se o arquivo estiver ausente (`.env.example` mostra o formato). Em um arquivo existente, configure `POSTGRES_USER`, `POSTGRES_DB`, `POSTGRES_PASSWORD` e, se quiser, `POSTGRES_HOST` e `POSTGRES_PORT` (padrão `127.0.0.1` e `5433`), com o formato `NOME=valor`. O Git ignora esse arquivo.

Conecte seu cliente PostgreSQL ao host e à porta desse arquivo (`POSTGRES_PORT`), usando os mesmos campos. Os dados ficam no volume `manocchio-postgres-dados`.

As credenciais e a porta ficam gravadas quando o container é criado. Editar o `.env.development` depois **não muda o banco que já existe**. Para aplicar um arquivo novo, recrie o banco. Isso **apaga os dados locais**:

```sh
container stop manocchio-postgres
container delete manocchio-postgres
container volume delete manocchio-postgres-dados
sh scripts/postgres-local.sh
```

O banco local e o de produção são separados: localmente o projeto usa as variáveis `POSTGRES_*` do `.env.development`; na Vercel, só o `DATABASE_URL` configurado no painel. Não coloque o `DATABASE_URL` de produção no `.env.development`, porque ele tem prioridade e o `npm run dev` passaria a usar o banco de produção.

As páginas do site não usam esse banco. Ele atende as rotas de API, que só existem no servidor Node (`npm run dev` ou `npm start`), não no GitHub Pages.

## API

- `GET /api/v1/status`: data e hora atual, versão do PostgreSQL, máximo de conexões e conexões abertas. Com o `npm run dev` ativo, abra http://localhost:3000/api/v1/status. Se o banco estiver fora do ar, responde 503.
- Na Vercel, a rota precisa de um PostgreSQL gerenciado (aba Storage do projeto), que define a variável `DATABASE_URL`.

Toda rota tem um teste E2E em `tests/` que acessa o servidor e o banco de verdade (`npm run test:site`).

Para parar o banco, use `container stop manocchio-postgres`. Para voltar a rodar, use `sh scripts/postgres-local.sh`.

## Onde editar

- `src/data/conteudo.ts`: conteúdo original, contatos e destinos dos links.
- `src/app/page.tsx`: ordem das seções.
- `src/components/`: seções React, imagem otimizada pelo Next e navegação.
- `src/app/globals.css`: identidade e movimentos.
- `src/components/MotionEnhancements.tsx`: entradas WAAPI e troca de fotos dos locais.
- `plans/README.md`: análise e decisões de animação.

## O que mudou

Cabeçalho flutuante com vidro, indicação da seção atual e menu móvel em dialog com teclado/Escape. Hero editorial mantendo fotografia e identidade da marca. Entradas suaves por seção, feedback nos botões e ícones CSS, paralaxe nativo progressivo em Resultados. Movimento e transparência reduzidos têm alternativas estáticas. Textos e fotos são renderizados no servidor; JavaScript melhora a experiência sem esconder o conteúdo na sua ausência.

A referência Expo Liquid Glass foi adaptada para CSS. Não usa Expo, SwiftUI nem o material nativo da Apple. O vidro fica apenas na navegação. O blur progressivo decorativo inferior não foi transportado, evitando cobrir conteúdo e renderizar seis camadas fixas. O banner de cookies demonstrativo foi omitido: esta cópia não adiciona analytics nem cookies opcionais e não deve apresentar um aceite fictício.

Os links externos originais foram preservados; a disponibilidade das páginas antigas precisa ser confirmada com o cliente. Valores e promessas comerciais não foram inventados. A prévia pública usa `noindex`. O workflow da branch `main` gera a versão estática em `out/` e publica no [GitHub Pages](https://heliastorres.github.io/manocchio/).

## Verificação no navegador

```sh
# Em outro terminal, com npm start ativo:
node scripts/browser-check.mjs
```

Usa Chrome local por Playwright. Os testes verificam navegação móvel, Escape/foco, âncoras, imagens, ausência de rolagem horizontal, modo sem JavaScript e movimento reduzido. Grava capturas em `test-results/`.

## Rebranding de 12/11/2026

A versão atual substitui as animações WAAPI anteriores por GSAP/ScrollTrigger + Lenis, acrescenta fotografias reais de corrida, natação e UPX, uma marca vetorial ampliada e composição editorial. Detalhes e fontes em `docs/REBRANDING.md`. O fluxo anterior em `plans/README.md` é histórico.

Para uma gravação de desempenho pelo protocolo do Chrome DevTools, execute `node scripts/devtools-check.mjs` com o servidor ativo. A gravação fica em `test-results/devtools-trace.json`.
