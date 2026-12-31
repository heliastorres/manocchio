# Manocchio

Site institucional da Manocchio, assessoria esportiva de corrida, natação, ciclismo e UPX. Feito em Next.js (App Router), React e TypeScript, com Tailwind CSS, GSAP + ScrollTrigger e Lenis. Inscrições, redes sociais e mensagens ficam nos canais externos oficiais da Manocchio; o formulário de contato só abre um rascunho de e-mail.

## Executar

Requer Node.js 26. A versão fica fixada no campo `engines` do `package.json` e no `.nvmrc`; com o [nvm](https://github.com/nvm-sh/nvm), rode `nvm install` na pasta do projeto para instalar e usar essa versão.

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
- `npm run test:site`: Vitest em `tests/`; faz o build, sobe o servidor e testa as rotas com o banco real; todo teste precisa executar ao menos um `expect`. Deixe o PostgreSQL local rodando (veja abaixo).
- `npm run test:e2e`: Playwright em 390 e 1440 px, usando o Chrome instalado; rode `npm run build` antes.
- `npm run lint` e `npm run format:check`: ESLint (regras recomendadas do JavaScript e do Vitest, sem mocks nos testes) e Prettier. O `npm run format` corrige a formatação.

Um hook do Husky roda ESLint e Prettier nos arquivos de cada commit. O GitHub Actions executa os testes e o lint nos PRs. A Vercel publica uma prévia para cada PR e coloca a `main` no ar em https://manocchio.vercel.app.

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

As páginas do site não usam esse banco. Ele atende as rotas de API, que rodam no servidor Node (`npm run dev`, `npm start` e na Vercel).

## API

- `GET /api/v1/status`: data e hora atual, versão do PostgreSQL, máximo de conexões e conexões abertas. Com o `npm run dev` ativo, abra http://localhost:3000/api/v1/status. Se o banco estiver fora do ar, responde 503.
- Na Vercel, a rota usa o `DATABASE_URL` do ambiente: **Production** aponta para o banco de produção e **Preview** (prévias dos PRs, a homologação) para outro banco, ambos PostgreSQL 19 no Neon, região AWS US East 1 (N. Virginia).

### Banco na Vercel (Neon)

1. No [Neon](https://console.neon.tech), crie o projeto com PostgreSQL 19 na região AWS US East 1. Em **Connect**, deixe **Connection pooling** ligado e copie a connection string.
2. Na Vercel, em **Settings → Environment Variables**, cadastre `DATABASE_URL` com esse valor, marque **Sensitive** e escolha o ambiente (**Production** ou **Preview**; um banco para cada). Não marque **Development**: localmente o projeto usa o banco do `postgres-local.sh`.
3. Faça **Redeploy** (em **Deployments**). A Vercel só lê variáveis novas num deploy novo.

Se a senha ou o banco mudar no Neon, repita os passos 2 e 3. Sem isso, `/api/v1/status` responde 503 e o log da Vercel mostra `password authentication failed`. Nunca cole a connection string em arquivos do projeto, PRs ou conversas.

### CLI da Vercel

Use pelo `npx`, sem instalar no sistema (a instalação global pede administrador):

```sh
npx vercel@69.6.0 login      # autorize no navegador
npx vercel@69.6.0 link       # liga a pasta ao projeto manocchio (cria .vercel/, ignorada pelo Git)
npx vercel@69.6.0 ls         # deploys
npx vercel@69.6.0 env ls     # nomes das variáveis (sem valores)
npx vercel@69.6.0 curl /api/v1/status --deployment <url-da-prévia>   # testa uma prévia protegida
```

Toda rota tem um teste E2E em `tests/` que acessa o servidor e o banco de verdade (`npm run test:site`).

Para parar o banco, use `container stop manocchio-postgres`. Para voltar a rodar, use `sh scripts/postgres-local.sh`.

## Onde editar

- `src/data/conteudo.ts`: conteúdo, contatos e destinos dos links.
- `src/app/page.tsx`: ordem das seções.
- `src/components/`: seções React, imagem otimizada pelo Next e navegação.
- `src/app/globals.css`: identidade e movimentos.
- A referência de identidade visual é o arquivo [Manocchio · Identidade visual](https://app.paper.design/file/01MB1SX4TGR4M62G0KDXQA4TP9) no Paper Desktop. O `docs/identidade-visual.md` é a cópia em texto do Paper, versionada no Git: cores, tipografia, raios e regras de uso. O site usa só 7 cores e 3 transparências, sempre por variável (`var(--color-*)`, `var(--transparencia-*)` ou classes do Tailwind). Uma mudança de identidade começa no Paper e chega ao código e ao documento no mesmo PR.
- `src/components/MotionEnhancements.tsx`: animações de rolagem (GSAP + ScrollTrigger), rolagem suave (Lenis) e troca de fotos dos locais.
- `docs/`: decisões, validações, fontes das imagens e histórico. `docs/origem/` e `plans/` guardam o protótipo anterior em Astro, cujas instruções não valem para este projeto.

## Documentação

O `AGENTS.md` traz as regras para agentes. Este `README.md` traz só informações gerais: o que é o projeto e como instalar, rodar, testar e publicar. Toda PR com mudança importante (hospedagem, banco, rotas, comandos, CI, estrutura ou regras) atualiza os dois antes do merge. O que mudou, as decisões, as datas e os resultados de testes ficam na descrição da PR e em `docs/`.

O projeto segue o GitHub Flow: nada é commitado direto na `main`. Atualize a `main` (`git switch main && git pull --ff-only`), crie uma branch a partir dela, abra um PR e faça o merge com o CI passando. Depois do merge, apague a branch remota e a local (`gh pr merge --squash --delete-branch` faz as duas coisas).

Para trabalhar em várias branches ao mesmo tempo, dá para usar [worktrees do Git](https://git-scm.com/docs/git-worktree) (uma pasta por branch). Cada worktree recebe só os arquivos versionados: rode `npm install` nele e copie o `.env.development` da pasta principal. O PostgreSQL local e as portas (3000, 3100 e 3200) são os mesmos para todas as pastas, então não rode o mesmo comando em duas delas ao mesmo tempo.

As prévias públicas usam `noindex`. A branch `main` é publicada pela Vercel em https://manocchio.vercel.app.

## Verificação no navegador

```sh
# Em outro terminal, com npm start ativo:
node scripts/browser-check.mjs
```

Usa Chrome local por Playwright. Os testes verificam navegação móvel, Escape/foco, âncoras, imagens, ausência de rolagem horizontal, modo sem JavaScript e movimento reduzido. Grava capturas em `test-results/`.

Para uma gravação de desempenho pelo protocolo do Chrome DevTools, execute `node scripts/devtools-check.mjs` com o servidor ativo. A gravação fica em `test-results/devtools-trace.json`.

## Paper (identidade visual e telas)

O arquivo [Manocchio · Identidade visual](https://app.paper.design/file/01MB1SX4TGR4M62G0KDXQA4TP9) reúne a identidade visual e a navegação do site.

- `01 · Fundamentos` e `02 · Componentes` mostram os tokens e os 12 componentes vinculados ao código.
- `03 · Páginas` reúne 62 telas por categoria. As 30 páginas do site, incluindo os 10 artigos, e a tela 404 têm versões de 1440 e 390 px lado a lado.
- `04 · Mapa do site` mostra os caminhos entre páginas, seções e canais externos.
- `05 · Estados interativos` reúne 21 capturas estáticas de ações como abrir o menu, filtrar artigos e preparar um e-mail.
- `06 · Oportunidades de melhoria` registra hipóteses para avaliar.

Os comandos abaixo precisam do [Paper Desktop](https://paper.design) aberto na máquina, com login numa conta que tenha acesso ao arquivo. A captura e a comparação precisam também do site rodando. O comando `info` lista todas as telas de `03 · Páginas`. **A captura, a montagem e a comparação cobrem seis telas** da home, de `/corrida` e do erro 404 nas duas larguras.

```sh
npm run paper -- info              # lista as telas do Paper
npm run paper -- tokens            # tokens do Paper no formato do @theme, para comparar com globals.css
npm run paper -- ver home 390      # salva a tela do Paper em .paper-captura/paper-home-390.png

# Recapturar as seis telas configuradas (com npm run build && npm start em outro terminal):
npm run paper -- capturar          # lê as 6 telas do site
npm run paper -- montar-todas      # remonta as telas no Paper (ou: montar home 1440)
npm run paper -- rodape            # atualiza o componente Rodape
npm run paper -- comparar-todas    # compara o Paper com o site (ou: comparar corrida 390)
```

Use `home`, `corrida` ou `404` como nome da tela e `1440` ou `390` como largura. Para usar outro endereço do site, passe `--base http://localhost:3200`. Os arquivos gerados ficam em `.paper-captura/`, que o Git ignora. A comparação gera uma imagem com o site, o Paper e as diferenças marcadas em vermelho. O contorno das letras sempre aparece em vermelho; o que importa são blocos e deslocamentos. Os scripts ficam em `scripts/paper/`. O arquivo `scripts/paper/configuracao.mjs` define as telas, as larguras e os IDs usados pelos comandos.
