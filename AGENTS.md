# AGENTS.md — Manocchio (site em Next.js)

Guia permanente para qualquer agente ou sessão. Não registre aqui status, datas, resultados de testes nem tarefas em andamento (isso vai nos documentos de `docs/`).

**Regra de documentação:** toda mudança importante para o escopo do projeto atualiza este `AGENTS.md` e o `README.md` **na mesma PR, antes do merge** (ver "Documentação sempre atualizada"). As sessões podem ser trocadas a qualquer momento, e esses dois arquivos são o que o próximo agente lê primeiro.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Sobre o projeto

Site institucional da Manocchio (assessoria esportiva: corrida, natação, ciclismo, UPX). Em português do Brasil, sem backend próprio de negócio, sem pagamentos e sem envio de formulário. Inscrições, redes sociais e mensagens ficam nos canais externos oficiais; o formulário de contato apenas gera um rascunho `mailto:`. As páginas publicadas não usam banco. Há rotas de API (como `/api/v1/status`) que consultam o PostgreSQL, e rodam no servidor Node (`npm run dev` / `npm start` e na Vercel; ver "Rotas de API").

## Stack

- Next.js (App Router), React e TypeScript, com `type: module`.
- Tailwind CSS (via `@tailwindcss/postcss`) e `src/app/globals.css` para a identidade visual; CSS Modules em componentes pontuais.
- GSAP + ScrollTrigger para animações de rolagem e Lenis para rolagem suave. Não adicione outra biblioteca de animação nem WebGL sem pedido.
- Node.js 26, fixado no campo `engines` do `package.json` (`26.x`) e no `.nvmrc` (`26`). Os workflows do CI leem a versão do `package.json` (`node-version-file: package.json`). Para trocar de versão, altere os dois arquivos na mesma PR.

## Comandos

Rode `npm install` na raiz antes de tudo (e `npm install <pacote>` para adicionar dependências, para o `package.json` e o `package-lock.json` ficarem atualizados).

- `npm run dev`: servidor local em http://localhost:3000.
- `npm run build` e `npm start`: build de produção e servidor.
- `npm run typecheck`: checagem de tipos.
- `npm run lint` e `npm run format:check`: ESLint e Prettier (o CI roda os dois com `--max-warnings=0`). O ESLint aplica as regras recomendadas do JavaScript (`@eslint/js`, `js/recommended`) em todo o código; nos arquivos TypeScript, `no-undef` fica desligada e `no-unused-vars` é trocada por `@typescript-eslint/no-unused-vars`. Em `tests/**/*.test.ts` aplica também as regras recomendadas do `@vitest/eslint-plugin` (ex.: teste sem `expect`, `expect` condicional ou `it.only` esquecido viram erro) e bloqueia mocks: `vitest/no-restricted-vi-methods` proíbe `vi.mock`, `vi.fn`, `vi.spyOn`, `vi.stubGlobal`, `vi.stubEnv` e afins (a lista fica em `eslint.config.mjs`). `npm run format` aplica o Prettier.
- `npm test`: testes em `scripts/*.test.mjs` (Node test runner).
- `npm run test:site`: Vitest em `tests/*.test.ts`, com `expect.requireAssertions` ligado (teste que termina sem nenhum `expect` executado falha); faz um único build, sobe o servidor de produção (`tests/preparar-servidor.ts`) e testa as rotas com o PostgreSQL real (precisa do banco local rodando).
- `npm run test:e2e`: Playwright em `tests/*.spec.ts`, em 390 e 1440 px, com o Chrome instalado (sobe o servidor na porta 3200; precisa de `npm run build` feito antes).
- `npm run verificar:conteudo`: valida os dados de conteúdo.
- `node scripts/verificar-paginas.mjs`: confere todas as rotas, links internos e o 404 (precisa de servidor ativo; use `TEST_BASE_URL` para outra porta).
- `node scripts/browser-check.mjs` e `node scripts/devtools-check.mjs`: verificações no Chrome via Playwright/CDP (precisam de servidor ativo).
- `npm run paper -- <comando>`: espelho do site no Paper (`info`, `tokens`, `ver`, `capturar`, `montar`, `montar-todas`, `rodape`, `comparar`, `comparar-todas`). Precisa do Paper Desktop aberto; `capturar` e `comparar` também precisam do servidor ativo. Detalhes no README e em "Identidade visual e Paper".

Antes de considerar uma mudança pronta, rode no mínimo `typecheck`, `lint`, `test`, `test:site` e `build`. Para mudanças visuais ou de movimento, confira também no navegador (celular e desktop).

## Estrutura

- `src/app/`: rotas, layout, 404 e `globals.css`. `[...slug]/page.tsx` renderiza as páginas internas a partir dos dados.
- `src/components/`: seções e componentes React. Conteúdo é renderizado no servidor; só use `'use client'` quando precisar de estado, eventos ou APIs do navegador.
- `src/app/api/`: rotas de API (`route.ts`); `src/servidor/`: código só de servidor, como o acesso ao banco (`banco-de-dados.ts`).
- `src/data/`: fonte de verdade do conteúdo (`conteudo.ts`, `paginas.json`, `artigos.json`, `parceiros-oficiais.json`, `navegacao.ts`). Para mudar textos, links ou menus, edite aqui, não os componentes.
- `src/assets/fotos/` e `public/`: imagens. Fontes e créditos das imagens ficam em `docs/fontes-imagens.json`.
- `scripts/`: verificações, testes e o `postgres-local.sh`. `scripts/paper/` captura o site e monta as telas no Paper (`npm run paper`).
- `tests/`: testes do Vitest (`*.test.ts`) e do Playwright (`*.spec.ts`).
- `docs/`: decisões, validações e histórico. `docs/origem/` e `plans/` são histórico do protótipo anterior em Astro; instruções de Astro não se aplicam.
- `.github/workflows/`: `testes.yml` (`npm test`, `test:site` e `test:e2e`, com um PostgreSQL 19.0 descartável como serviço) e `lint.yml` (ESLint e Prettier).
- `.husky/pre-commit`: roda o `lint-staged` (ESLint e Prettier nos arquivos do commit).

## Rotas e testes E2E (regra obrigatória)

- **Toda rota precisa de um teste E2E** que acessa o servidor e o banco de verdade, sem mocks (o ESLint barra os métodos de mock do `vi`): o teste faz requisições HTTP ao `next start` de produção (sobe pelo `globalSetup` do Vitest) e, quando a rota usa o banco, confere a resposta contra o PostgreSQL real (local ou o serviço do CI).
- Rotas de API: um arquivo em `tests/` com o nome da rota (ex.: `tests/api-v1-status.test.ts`), cobrindo o caminho feliz, o formato da resposta e os métodos recusados. Use `tests/servidor-de-teste.ts` para a URL e para a conexão direta ao banco.
- Páginas: cobertas pelo Vitest (status HTTP) e pelo Playwright (`tests/*.spec.ts`, comportamento no navegador).
- Uma rota nova não está pronta sem o teste passando em `npm run test:site`. Não crie um build ou servidor próprio dentro de um arquivo de teste: builds em paralelo disputam o mesmo `.next/`.

## Rotas de API

- Ficam em `src/app/api/v<versão>/.../route.ts`, o padrão do App Router.
- Use `export const dynamic = 'force-dynamic'` e `Cache-Control: no-store` quando a resposta depender do banco ou do horário.
- Erros: registre o detalhe no log do servidor e responda com mensagem genérica (ex.: 503), sem expor host, usuário ou senha.
- Acesso ao banco só por `src/servidor/`, nunca importado por componentes de página.
- Em produção e nas prévias (Vercel), a conexão vem de `DATABASE_URL`, configurada no painel da Vercel e nunca no código. Se ela existir, tem prioridade sobre as variáveis `POSTGRES_*` do banco local.
- Cada ambiente da Vercel tem o seu banco PostgreSQL 19 no Neon (região AWS US East 1, a mesma das funções da Vercel): `DATABASE_URL` de **Production** aponta para o banco de produção e o de **Preview** para o de homologação. Os bancos são criados direto no site do Neon (não pela aba Storage) e a connection string, com pooling, é cadastrada à mão em *Settings → Environment Variables*, marcada como sensível.
- A Vercel só lê variáveis novas num deploy novo: depois de trocar senha ou banco no Neon, atualize o `DATABASE_URL` do ambiente certo e faça **Redeploy**. Sem isso a rota responde 503 e o log mostra `password authentication failed`.
- Com `DATABASE_URL`, o SSL é sempre ligado com verificação do certificado (`rejectUnauthorized: true`); só `sslmode=disable` o desliga, e apenas para testes com o banco local. Não use `rejectUnauthorized: false` nem `sslmode=no-verify`. Os testes ficam em `tests/banco-de-dados.test.ts`.

## Banco local (PostgreSQL)

- `sh scripts/postgres-local.sh` sobe o container `manocchio-postgres` (Apple Container, imagem `postgres:19.0`) em `127.0.0.1` na porta `POSTGRES_PORT` do `.env.development` (padrão `5433`), com dados no volume `manocchio-postgres-dados`. Antes, rode `container system start`. O passo a passo está no `README.md`.
- As credenciais ficam em `.env.development` (`POSTGRES_USER`, `POSTGRES_DB`, `POSTGRES_PASSWORD`; `POSTGRES_HOST` e `POSTGRES_PORT` são opcionais, padrão `127.0.0.1:5433`), ignorado pelo Git. O `npm run dev` carrega esse arquivo sozinho; os testes do Vitest também. O script cria o arquivo com senha aleatória se ele não existir; `.env.example` mostra o formato.
- Nunca imprima, commite nem cole a senha em documentos, logs ou PRs. Se o volume já existir e o arquivo sumir, o script recusa recriar; recupere o arquivo original.
- Credenciais e porta só valem quando o container é criado com o volume vazio. Se o `.env.development` mudar, recrie o container e o volume (passos no README), avisando que isso apaga os dados locais.
- Banco local e de produção são separados: local usa `POSTGRES_*` do `.env.development`; produção e prévias usam só o `DATABASE_URL` do painel da Vercel. Nunca coloque o `DATABASE_URL` de produção no `.env.development`.

## Publicação (Vercel)

- A Vercel publica uma prévia para cada PR e coloca a `main` no ar em https://manocchio.vercel.app. Trate a `main` como produção: trabalhe em branch e abra PR; os testes e o lint rodam nos PRs (`testes.yml` e `lint.yml`).
- O endereço público usado no favicon e na imagem de compartilhamento vem de `VERCEL_PROJECT_PRODUCTION_URL`, definido pela Vercel no build (ou de `NEXT_PUBLIC_SITE_URL`, se configurado).
- Links internos escritos à mão e arquivos de `public/` continuam passando por `comCaminhoBase` (`src/data/caminho-base.ts`) ou pelos utilitários de `src/data/link-interno.ts`. Sem `NEXT_PUBLIC_BASE_PATH` eles não alteram o caminho, mas mantêm o site pronto para um subcaminho.
- A prévia pública usa `noindex`; não remova sem pedido explícito.
- CLI da Vercel: use `npx vercel@<versão>` (a pasta global do npm em `/usr/local` exige administrador; não use `sudo`). O `vercel login` precisa ser autorizado pelo usuário no navegador. Com a pasta ligada (`vercel link`), `vercel ls`, `vercel inspect --logs`, `vercel env ls` (só nomes) e `vercel curl <rota> --deployment <url>` (acessa prévias protegidas) servem para diagnosticar. Não altere variáveis, não apague recursos nem faça deploy pela CLI sem confirmação do usuário.
- O `vercel link` cria `.vercel/` (ignorada pelo Git) e um `.env.local` com um token temporário (também ignorado). Não copie esses valores para outro lugar.

## Identidade visual e Paper (regra obrigatória)

- **O Paper é a referência nº 1 da identidade visual.** O arquivo [Manocchio · Identidade visual](https://app.paper.design/file/01MB1SX4TGR4M62G0KDXQA4TP9), na pasta Projects do time no Paper, define cores, tipografia, raios, componentes e o desenho das páginas. Se o Paper e o código divergirem, vale o Paper: corrija o código e o `docs/identidade-visual.md` na mesma PR. Se a divergência parecer um erro no próprio Paper, pergunte ao usuário antes de mudar qualquer lado.
- Páginas do arquivo:
  - `01 · Fundamentos`: os tokens do arquivo, com os mesmos nomes do código. São as 7 cores (`--color-verde-limao`…), as 3 transparências (`--transparencia-*`), as cores de uso (`--color-fundo-*`, `--color-texto-*`, `--color-borda-*`, que apontam para as cores), as fontes (`--font-texto`, `--font-titulo`), os pesos, os tamanhos de texto (`--text-*`), os raios (`--radius-*`) e as larguras de referência (`--breakpoint-*`).
  - `02 · Componentes` organiza por responsabilidade os 12 componentes vinculados ao código. Cada vínculo aponta para a implementação em `src/components/` e guarda o commit da última sincronização. A faixa `FaixaNumeros` faz parte de `Chamada.tsx`. Veja a lista em `docs/identidade-visual.md`.
  - `03 · Páginas` agrupa por categoria as 30 páginas do site e a tela 404. Cada par tem uma versão de 1440 px e outra de 390 px. Cada seção tem o nome do componente que a desenha no código (ex.: `Planos · Planos.tsx`).
  - `04 · Mapa do site` mostra a hierarquia, os caminhos entre páginas, as âncoras e os destinos externos.
  - `05 · Estados interativos` reúne capturas estáticas de interações no celular e no desktop.
  - `06 · Oportunidades de melhoria` reúne hipóteses para validar. Confirme a decisão de design antes de aplicar uma proposta ao site.
- `docs/identidade-visual.md` é a **cópia em texto do Paper**, versionada no Git. Ela existe para que toda mudança de identidade apareça num PR, e serve de reserva quando o Paper não está disponível. Toda mudança no Paper atualiza esse documento na mesma PR.
- Acesso: o Paper Desktop precisa estar aberto na máquina do usuário, e o agente usa o MCP do Paper. Antes da primeira chamada da sessão, carregue `get_guide({ topic: "paper-mcp-instructions" })`. O CI e as sessões na nuvem não acessam o Paper.
- A conta está no plano Pro do Paper, que tem um limite alto de chamadas do MCP por semana. Mesmo assim, prefira poucas chamadas grandes: `get_tokens` com `format: "tailwind"` devolve todos os tokens de uma vez. Se o limite acabar, siga o `docs/identidade-visual.md` e avise o usuário.
- As telas de `03 · Páginas` têm as quebras de linha fixas e os parágrafos com altura de linha fracionada divididos em uma camada por linha (o motivo está em `docs/identidade-visual.md`). Ao mudar o site, recapture a tela inteira em vez de editar camada por camada. Os comandos de captura, montagem e comparação cobrem apenas `home`, `corrida` e `404` em 1440 e 390 px, conforme `TELAS` e `LARGURAS` em `scripts/paper/configuracao.mjs`. Com `npm run build && npm start` ativo, rode `npm run paper -- capturar`, depois `montar <tela> <largura>` (ou `montar-todas` para as seis telas configuradas) e `comparar` para conferir. Para as demais telas, use o MCP do Paper e confira as duas larguras no navegador. Atualize o rodapé com `rodape` e os demais componentes vinculados com `get_jsx_component` e `write_jsx_component`.
- As telas de `03 · Páginas` mostram o site em repouso. Não pinte estados de hover ou foco nessas telas: as capturas de estados ficam só em `05 · Estados interativos`, e a regra de cada estado fica descrita em `docs/identidade-visual.md` ("Estados de hover e foco"). Os cards-link sobre `verde-escuro` (Modalidades e Planos da home) usam o módulo compartilhado `src/components/Cartoes.module.css`; reaproveite-o em cards novos do mesmo tipo.
- Agentes sem as ferramentas do MCP do Paper (outros editores, sessões sem o plugin) consultam o Paper pelos mesmos comandos: `npm run paper -- info`, `tokens` e `ver <tela> <largura>`. Os scripts falam com o Paper Desktop pelo `~/.paper/bin/paper mcp`.
- Consulte o Paper sempre que tiver dúvida sobre cor ou identidade visual.

### Passo obrigatório antes de mudar cor ou criar tela

1. **Paper disponível?** Na máquina do usuário, se o Paper Desktop estiver fechado, pare e peça para ele abrir. Em sessão na nuvem, siga o `docs/identidade-visual.md` e escreva em destaque na descrição do PR: **"Não conferido no Paper"**. Esse PR só entra depois que alguém conferir com o Paper aberto.
2. **Paper e código batem?** Leia os tokens com `get_tokens` (`format: "tailwind"`) e compare nomes e valores com o `@theme` e o `:root` de `src/app/globals.css`. Se houver diferença, avise o usuário antes de continuar.
3. **A mudança respeita o Paper?** Use só as cores e transparências que existem, as combinações aprovadas e as regras de uso. Por exemplo: verde-limão nunca como texto sobre fundo claro, e texto sobre verde-limão sempre verde-escuro.
4. **Layout novo?** Uma tela que é um modelo novo (um layout que ainda não existe em `03 · Páginas`) ganha os artboards em 1440 e 390 px no mesmo PR. Uma página que só reaproveita um modelo existente, como uma nova modalidade igual a `/corrida`, não precisa de artboard.
5. **Hexadecimal fora do lugar?** Rode `grep -rnoiE '#[0-9a-f]{3,8}\b' src --include='*.css' --include='*.tsx'`. Ele só pode mostrar as linhas do `@theme` de `globals.css` e o `themeColor` de `layout.tsx`.

### Sincronizar com o Paper

Quando o usuário mudar algo no Paper e pedir para sincronizar, ou quando o passo 2 encontrar diferença:

1. Compare os tokens do Paper com o `globals.css`.
2. Compare os componentes do Paper com `src/components/`. O código de cada um sai em `get_jsx_component`, e o commit da última sincronização fica no link: rode `git diff <commit> -- <arquivo>`.
3. Compare as telas de `03 · Páginas` com o site rodando.
4. Abra um PR com as mudanças no código e no `docs/identidade-visual.md`.
5. Depois do merge, atualize o `commit` do link dos componentes alterados (`set_component_link`).

O Paper guarda valores literais em alguns lugares em que não aceita tokens: as transparências (`rgba(...)`), as sombras e o contorno de texto. O código continua usando só `var(--color-*)` e `var(--transparencia-*)`.

## Convenções

- Código, nomes de arquivos, componentes e textos em português do Brasil, seguindo o padrão já existente (ex.: `Cabecalho.tsx`, `comCaminhoBase`).
- Identidade visual: 7 cores (verde-limão `#b9ed57`, verde-claro `#17452d`, verde-escuro `#09160f`, branco `#fbfcf7`, cinza-100, cinza-300 e cinza-600; no código, `--color-verde-limao`, `--color-verde-claro` e `--color-verde-escuro`, sem cor `preto`) e 3 transparências (`--transparencia-verde-escuro-94`, `--transparencia-branco-15`, `--transparencia-verde-escuro-15`), Roboto e Roboto Condensed, arcos da logo e recortes em forma de folha. Use sempre `var(--color-*)`, `var(--transparencia-*)` ou as classes do Tailwind; não escreva cores em hexadecimal fora do `@theme` de `globals.css` e não crie tons novos sem atualizar o padrão. Tokens, tipografia, raios e regras de uso ficam no Paper (referência) e em `docs/identidade-visual.md` (cópia versionada); leia antes de qualquer mudança visual e siga o passo obrigatório de "Identidade visual e Paper". Não altere a direção visual sem pedido.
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
- Não versione `node_modules/`, `.next/`, `.vercel/`, `out/`, `test-results/`, `.paper-captura/`, `.env*` (exceto `.env.example`) nem `*.tsbuildinfo`. Nunca coloque senhas ou chaves no código.
- Arquivos com " 2" ou " 3" no nome (ex.: `Cabecalho 2.tsx`) são cópias acidentais do macOS. Não edite nem importe; a versão correta é a sem número.
- `next-env.d.ts` é gerado pelo Next.js; não edite à mão.
- Ao terminar, relate o que foi verificado e o que não foi; não declare sucesso sem ter rodado os comandos.

## Workspaces do cmux e worktrees do Git

- O usuário trabalha no terminal cmux. Cada workspace novo mostra um seletor de projeto (script `~/.zsh/cmux-worktree.zsh`, fora do repositório) e cria um worktree do Git para aquele chat em `~/Developer/Worktrees/manocchio/<mmdd-hhmm>-<id>`, numa branch `chat/<mmdd-hhmm>-<id>` criada a partir do commit atual. Se o cmux restaura um workspace, o mesmo worktree é reaberto. Assim vários chats (Claude ou Codex) trabalham em paralelo sem mexer nos arquivos uns dos outros.
- O repositório principal fica em `~/Developer/manocchio`, com a `main`. Trabalhe só na pasta do worktree em que a sessão abriu; não faça `cd` para o repositório principal nem para outro worktree, e não apague worktrees de outros chats sem pedido.
- A branch `chat/...` é só o ponto de partida. Para uma mudança que vai virar PR, crie a branch do assunto a partir da `main` remota atualizada (ver "Fluxo de trabalho com Git").
- O worktree recebe só os arquivos versionados. Em cada worktree novo: rode `npm install` (o `node_modules/` não vem junto) e copie o `.env.development` do repositório principal (`cp ~/Developer/manocchio/.env.development .`). Não rode o `postgres-local.sh` para gerar um arquivo novo: o volume do banco já existe com a senha original.
- O PostgreSQL local (container `manocchio-postgres`) é um só para todos os worktrees. As portas também são fixas (3000 no `npm run dev`, 3100 no `test:site`, 3200 no `test:e2e`), então não rode o mesmo comando em dois worktrees ao mesmo tempo. O `.next/` é de cada worktree.
- O stash do Git é compartilhado entre todos os worktrees: não use `git stash` sem nome; prefira um commit temporário na branch.
- Limpeza: depois do merge, o worktree pode ser apagado pelo usuário com `wt-remover` (do script do cmux) ou `git worktree remove <pasta>`; `git worktree prune` limpa registros de pastas que já sumiram.

## Fluxo de trabalho com Git (GitHub Flow, regra obrigatória)

- Siga o GitHub Flow: a `main` é sempre publicável e nunca recebe commit direto; toda mudança passa por branch e PR.
- Antes de criar a branch, atualize a `main`: `git switch main && git pull --ff-only origin main`. Só então crie a branch a partir dela (`git switch -c <tipo>/<descricao-curta>`, ex.: `docs/github-flow`, `fix/menu-movel`).
- Num worktree, a `main` já está aberta no repositório principal e o `git switch main` falha. Use `git fetch origin && git switch -c <tipo>/<descricao-curta> origin/main`.
- Uma branch por assunto, com commits no padrão já usado (`feat:`, `fix:`, `docs:`, `style:`, `chore:`). Abra o PR para a `main` e só faça o merge com os workflows do CI passando.
- Se a `main` andou enquanto a branch estava aberta, traga as mudanças dela para a branch (`git pull origin main` ou rebase) e rode os testes de novo antes do merge.
- Depois do merge, apague a branch remota e a local e volte para a `main` atualizada: `git push origin --delete <branch>` (ou `gh pr merge --delete-branch`), `git switch main && git pull --ff-only origin main` e `git branch -d <branch>` (use `-D` só se o merge foi por squash e o Git não reconhecer a branch como mesclada). Confira com `git branch -a` que ela sumiu. Num worktree, em vez de voltar para a `main`, volte para a branch `chat/...` dele (`git switch chat/<nome>`) antes do `git branch -d`; a próxima branch sai de `origin/main`, como acima. A `main` do repositório principal se atualiza com `git -C ~/Developer/manocchio pull --ff-only origin main`.

## Documentação sempre atualizada (regra obrigatória)

- Ao começar uma sessão, leia este `AGENTS.md` e o `README.md` antes de qualquer mudança.
- Toda PR com mudança importante para o escopo do projeto atualiza o `AGENTS.md` e o `README.md` **na própria PR, antes do merge**, para que a `main` nunca fique com a documentação atrasada. Contam como importantes, por exemplo: hospedagem e publicação, banco de dados e variáveis de ambiente, rotas novas ou removidas, comandos e scripts, workflows do CI, dependências relevantes, estrutura de pastas e regras ou convenções novas.
- `AGENTS.md`: regras e o funcionamento atual, para agentes. Escreva o estado atual, não um diário: status, datas, resultados de testes e histórico vão para `docs/`.
- `README.md`: só informações genéricas e duradouras para pessoas: o que é o projeto, como instalar, rodar, testar e publicar, e onde ficam as coisas. Nada sobre o que mudou no projeto: sem notas de atualização, "o que foi feito", decisões de uma PR, comparações com versões anteriores, status ou datas. Ao atualizar o README numa PR, ajuste só as instruções que ficaram diferentes (ex.: um comando novo), escritas como se sempre tivessem sido assim; o registro da mudança vai na descrição da PR e em `docs/`.
- Apague ou corrija o que ficou falso (comandos, arquivos ou serviços que deixaram de existir); não deixe a instrução antiga ao lado da nova. Confira também `.env.example` e os documentos de `docs/` que citam o que mudou.
- Se a mudança não afetar nenhum dos dois arquivos, diga isso na descrição da PR.
- Antes do merge, confira com `git diff main -- AGENTS.md README.md` se a documentação acompanha o código da PR.
