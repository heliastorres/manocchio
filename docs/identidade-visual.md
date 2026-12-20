# Identidade visual

Padrão visual da Manocchio. Leia este documento antes de qualquer mudança visual; ele existe para que nenhuma sessão precise abrir todas as páginas ou pedir prints.

- **Fonte da verdade:** o código (`src/app/globals.css`, `src/components/` e os CSS Modules), que segue este padrão. Se este documento e o código divergirem, investigue e corrija o que estiver errado na mesma PR.
- **Figma:** [Manocchio · Identidade visual](https://www.figma.com/design/MMfyfnN3k6yvuS9DdlA5tu), página `01 · Fundamentos`. As variáveis e os estilos do arquivo têm os mesmos nomes usados abaixo.
- **Paleta:** 7 cores e 3 transparências. Ela parte das cores que o site já usava (verde `#B9ED57`, preto `#09160F`); os cerca de 35 tons soltos que o CSS tinha foram unificados nelas (ver "De → para"). A paleta antiga dos documentos anteriores (`#80B522` e `#141414`) foi descartada.
- Tipografia e raios foram medidos no navegador (estilos calculados) em todas as rotas, em 1440 e 390 px.

## Cores

Coleção `Primitivos` no Figma. No código são as variáveis `--color-*` do bloco `@theme` de `globals.css` (e as classes do Tailwind `bg-verde`, `text-preto` etc.). **Não escreva cores em hexadecimal fora do `@theme`.**

| Nome        | Valor     | Código                     | Uso                                                          |
| ----------- | --------- | -------------------------- | ------------------------------------------------------------ |
| verde       | `#B9ED57` | `var(--color-verde)`        | Botões, destaques e texto sobre fundo escuro                 |
| verde-escuro | `#17452D` | `var(--color-verde-escuro)` | Seções de destaque; marcadores e links sobre fundo claro     |
| preto       | `#09160F` | `var(--color-preto)`        | Fundo escuro e texto sobre fundo claro                       |
| branco      | `#FBFCF7` | `var(--color-branco)`       | Fundo claro e texto sobre fundo escuro                       |
| cinza-100   | `#F0F1E9` | `var(--color-cinza-100)`    | Fundo de cards                                               |
| cinza-300   | `#C3CFC5` | `var(--color-cinza-300)`    | Texto secundário sobre fundo escuro                          |
| cinza-600   | `#62675E` | `var(--color-cinza-600)`    | Texto secundário sobre fundo claro e bordas de campos e botões contornados |

## Transparências

Variações com opacidade das cores acima, definidas no `:root` logo depois do `@theme`.

| Nome       | Código                            | Uso                                          |
| ---------- | --------------------------------- | -------------------------------------------- |
| preto-94   | `var(--transparencia-preto-94)`   | Fundo do cabeçalho de vidro e véus escuros   |
| branco-15  | `var(--transparencia-branco-15)`  | Bordas sobre escuro, botão secundário (`bg-branco/15`) e hover de itens sobre escuro (submenu, botão contornado da chamada) |
| preto-15   | `var(--transparencia-preto-15)`   | Bordas e divisórias sobre claro              |

Sombras, brilhos, véus sobre fotos e a textura de linhas da chamada (branco a 2%) podem usar outras opacidades das mesmas cores com `color-mix(in srgb, var(--color-preto) 60%, transparent)`. Fundos de hover e de estados usam as transparências acima. Não crie tons novos.

## Cores de uso

Coleção `Cores` no Figma: cada nome aponta para uma cor ou transparência. Componentes e layouts no Figma usam estes nomes.

| Nome                      | Aponta para | Uso                                                 |
| ------------------------- | ----------- | --------------------------------------------------- |
| `fundo/escuro`            | preto       | Seções escuras, rodapé, submenu, cards de destaque  |
| `fundo/claro`             | branco      | Seções claras e corpo das páginas internas          |
| `fundo/destaque`          | verde       | Botão primário e blocos de destaque                 |
| `fundo/profundo`          | verde-escuro | Seções de chamada e seções alternadas              |
| `fundo/cartao`            | cinza-100   | Cards sobre fundo claro                             |
| `fundo/vidro`             | preto-94    | Cabeçalho fixo                                      |
| `fundo/secundario-escuro` | branco-15   | Botão secundário sobre escuro                       |
| `texto/sobre-escuro`      | branco      | Texto principal sobre escuro                        |
| `texto/sobre-claro`       | preto       | Texto principal sobre claro                         |
| `texto/sobre-destaque`    | preto       | Texto sobre o verde                                 |
| `texto/destaque`          | verde       | Destaques, hover e link ativo sobre escuro (nunca sobre claro) |
| `texto/marcador`          | verde-escuro | Marcadores, rótulos e hover de link sobre claro    |
| `texto/suave-escuro`      | cinza-300   | Texto secundário sobre escuro                       |
| `texto/suave-claro`       | cinza-600   | Texto secundário sobre claro                        |
| `borda/sobre-escuro`      | branco-15   | Bordas e divisórias sobre escuro                    |
| `borda/sobre-claro`       | preto-15    | Bordas e divisórias sobre claro                     |
| `borda/foco`              | branco      | Anel de foco                                        |

## Combinações de texto e fundo

Contraste pela fórmula da WCAG (texto normal precisa de 4,5:1).

| Texto        | Fundo        | Contraste | Situação     |
| ------------ | ------------ | --------- | ------------ |
| branco       | preto        | 18,0:1    | aprovado     |
| verde        | preto        | 13,5:1    | aprovado     |
| cinza-300    | preto        | 11,5:1    | aprovado     |
| preto        | verde        | 13,5:1    | aprovado     |
| branco       | verde-escuro | 10,6:1    | aprovado     |
| verde        | verde-escuro | 8,0:1     | aprovado     |
| preto        | branco       | 18,0:1    | aprovado     |
| verde-escuro | branco       | 10,6:1    | aprovado     |
| cinza-600    | branco       | 5,6:1     | aprovado     |
| preto        | cinza-100    | 16,3:1    | aprovado     |
| cinza-600    | cinza-100    | 5,1:1     | aprovado     |
| verde        | branco       | 1,3:1     | **não usar** |

## De → para

Como cada cor antiga do CSS foi unificada (já aplicado no código; serve de referência para conteúdo antigo ou trechos copiados de outro lugar).

| Padrão       | Cores antigas                                                                 |
| ------------ | ----------------------------------------------------------------------------- |
| verde        | `#C6F582` (menu), `#BDED69`, `#A9D266`, `#A6CE63`, `#A8DB52`, `#B2D674`, `#B6D884`, `#80B522` |
| verde-escuro | `#143D26`, `#173E2A`, `#173C29`, `#183624`, `#1B3A23`, `#224B34`, `#4E8221` (hover de link) |
| preto        | `#141414`, `#0D1E16`, `#1B2418`, `#202522` (submenu), `#202020`, `#0A110D`, `#10261C`, `#10271B` |
| branco       | `#FFFFFF`, `#F4F4E9`, `#F6F7EF`, `#F5F5F5`, `#F3F4EF`                          |
| cinza-100    | `#F4F4F4`, `#E8EBE4`, `#E4EFCF`                                               |
| cinza-300    | `#C0CEC3`, `#B4B8AD`, `#BCBCBC`, `#D2E5D5`, `#D4D4D4`, `#CDD2CE`, `#D5E0D6`, `#A8AFA9`, `#B5B9B5` |
| cinza-600    | `#808080`, `#444444`, `#4E5548`, `#555`, `#9CA393` (borda de campos), `#F6F7EF` a ~39% (contornos na chamada) |
| preto-94     | `#0E2319` a 94% (vidro), `#141414` a 80%, `#0A110D` a 88–90%, `#000` a 87%      |
| branco-15    | `#405348`, `#51675A`, `#FFFFFF` a 14–26%                                       |
| preto-15     | `#141414` a 14–20%, `#DDD`, `#CCC`, `#D4D4D4` (bordas sobre claro)              |

As seções editoriais das páginas internas alternam verde-escuro e preto (antes eram dois verdes escuros diferentes), e o bloco final "Vamos juntos?" ganhou uma linha fina no topo para não se fundir com a seção anterior.

## Tipografia

Títulos e botões em **Roboto Condensed Bold, caixa alta**; texto em **Roboto**. Os títulos são fluidos no site (`clamp`), então o Figma tem um estilo para 1440 px (`Desktop/…`) e outro para 390 px (`Celular/…`).

| Estilo                 | Fonte                      | 1440 px  | 390 px | Altura da linha | Espaçamento | Código                     |
| ---------------------- | -------------------------- | -------- | ------ | --------------- | ----------- | -------------------------- |
| Display                | Roboto Condensed Bold, CAIXA ALTA | 101,7 px | 46 px | 91% | -4,7% | `--text-display` (h1 da home) |
| Título de seção        | Roboto Condensed Bold, CAIXA ALTA | 70,56 px | 40 px | 100% | -3% | `.titulo-secao`, `--text-titulo` |
| Linha grande           | Roboto Condensed Bold, CAIXA ALTA | 44 px | 28 px | 100% | 0 | `--text-linha` |
| Texto/Corrido          | Roboto Regular             | 18 px    | 18 px  | 170%            | 0           | `.texto-corrido`           |
| Texto/Base             | Roboto Regular             | 16 px    | 16 px  | 150%            | 0           | corpo                      |
| Texto/Rótulo           | Roboto SemiBold            | 11 px    | 11 px  | 150%            | 16%         | rótulo acima de títulos    |
| Texto/Rótulo forte     | Roboto Bold, CAIXA ALTA    | 11,68 px | 11,68 px | 145%          | 9%          | rótulos curtos             |
| Botão                  | Roboto Condensed Bold, CAIXA ALTA | 18 px | 18 px | 120% | 2% | `.botao` |
| Marca/Nome             | Roboto Condensed Bold      | 29 px    | 29 px  | 100%            | -2,5%       | `.marca-type strong`       |
| Marca/Complemento      | Roboto Regular             | 10 px    | 10 px  | 140%            | 32%         | `.marca-type > span`       |

## Formas e raios

A **folha** é o único enfeite: só os cantos superior esquerdo e inferior direito são arredondados. Coleção `Raios` no Figma.

| Nome                | Valor    | Forma | Uso                                  |
| ------------------- | -------- | ----- | ------------------------------------ |
| `raio/folha-botao`  | 17,6 px (1.1rem) | folha | Botões                       |
| `raio/folha-card`   | 32 px    | folha | Cards e fotos médias                 |
| `raio/folha-grande` | 48 px    | folha | Fotos grandes                        |
| `raio/cabecalho`    | 20 px    | todos os cantos | Cabeçalho de vidro         |
| `raio/suave`        | 6 px     | todos os cantos | Campos e elementos pequenos |
| `raio/pilula`       | 999 px   | todos os cantos | Pílulas                    |
| marcador            | 100%     | folha | Marcador de lista (`.marcador`)      |

## Efeitos

- **Vidro/Cabeçalho:** fundo `fundo/vidro` (preto-94), `blur(16px) saturate(1.3)`, brilho interno de 1 px (`#FFFFFF` a 19%) e sombra `0 8px 32px` a 7%. Só no cabeçalho fixo; nunca vidro sobre vidro e sem recalcular o blur na rolagem.

## Regras de uso

- O verde é para fundos de destaque e texto sobre fundo escuro. **Nunca** use verde como cor de texto sobre fundo claro (contraste baixo); sobre claro, use o verde-escuro.
- Texto sobre o verde é sempre preto.
- Títulos com no máximo duas linhas. Texto corrido em 18 px.
- Botões (`src/components/Botao.tsx`): cantos em folha, estilo `Botão` e ícone de seta diagonal no fim. Variantes: `primario` (verde, texto preto), `secundario` (branco-15 sobre escuro, texto branco), `escuro` (preto, texto branco) e `claro` (branco, texto preto).
- Foco visível: contorno branco de 3 px com filete preto de 2 px, para aparecer em fundo claro e escuro. A regra vale para todo `a`, `button` e `.anel-foco` e fica no `@layer base` de `globals.css`, para que componentes e as classes `focus-visible:outline-*` do Tailwind possam ajustá-la. Ajustes atuais: links de Locais (contorno verde-escuro), links do rodapé (branco de 2 px), campos de formulário (verde-escuro de 2 px), submenu do cabeçalho (verde, sobre escuro) e cards de Treinos (contorno por dentro). Nunca use verde como contorno de foco sobre fundo claro.
- Movimento (GSAP e Lenis) não está no Figma: ver `AGENTS.md` e `docs/REBRANDING.md`.

## Pendências conhecidas

- Algumas classes de `globals.css` não são usadas por nenhum componente (por exemplo, `hero-cinematic`, `hero-shade`, `hero-photo-frame`, `photo-caption`). Podem ser removidas numa limpeza futura.

## Próximos passos

Estado em 20/12/2026, para a próxima sessão:

- **Feito:** paleta padronizada aplicada no código (PR #41); Fundamentos e capturas das páginas no Figma.
- **A fazer no Figma:** página `02 · Componentes` com Botão (`primario`, `secundario`, `escuro`, `claro`, com hover e foco), Marca, Cabeçalho (desktop e menu móvel), Rodapé, cards de modalidade e de plano, campo de formulário e WhatsApp flutuante, todos ligados às variáveis de `Cores` e `Raios` e aos estilos de texto. Use as capturas de `03 · Páginas` como referência de medida. Depende do limite do MCP (ver abaixo): planeje poucas chamadas grandes.
- **A fazer no código:** limpeza das classes sem uso (ver "Pendências").
- **Como validar cores:** siga o passo a passo da seção "Identidade visual e Figma" do `AGENTS.md`.

## Uso do Figma pelos agentes

- O agente conecta ao Figma pelo plugin oficial do Claude Code (MCP remoto). O plano atual é o Starter, com assento View: o arquivo fica nos Drafts e cada coleção de variáveis tem um modo só.
- **Limite de chamadas:** no Starter, o MCP tem um limite mensal baixo, e na prática ele vale também para o `use_figma` (inclusive para escrever). Só a captura de páginas (`generate_figma_design`) ficou de fora. Em dezembro de 2026, montar os Fundamentos e organizar as capturas esgotou o limite do mês. Planeje poucas chamadas grandes em vez de muitas pequenas, e não gaste chamadas só para conferir.
- Páginas do arquivo: `01 · Fundamentos` (cores, tipografia, raios, vidro, regras) e `03 · Páginas` (capturas do site em 1440 e 390 px: home, uma página interna de modalidade e o 404). A página `02 · Componentes` ainda não existe.
- Por isso, **leia este documento primeiro**. Abra o Figma só quando precisar ver algo que não está aqui.
- Ao mudar a identidade no código, atualize este documento e o arquivo Figma na mesma PR.
