# Identidade visual

Padrão visual da Manocchio. Leia este documento antes de qualquer mudança visual; ele existe para que nenhuma sessão precise abrir todas as páginas ou pedir prints.

- **Referência nº 1:** o arquivo Paper [Manocchio · Identidade visual](https://app.paper.design/file/01MB1SX4TGR4M62G0KDXQA4TP9) (pasta Projects do time no Paper). Se o Paper e o código divergirem, vale o Paper; corrija o código e este documento na mesma PR. As regras de consulta e o passo obrigatório antes de mudar cor ou criar tela estão no `AGENTS.md` ("Identidade visual e Paper").
- **Este documento:** a cópia em texto do Paper, versionada no Git, para que toda mudança de identidade apareça num PR e para servir de reserva quando o Paper não estiver disponível. Os tokens do Paper têm os mesmos nomes do código (ver cada seção abaixo).
- **Código:** `src/app/globals.css`, `src/components/` e os CSS Modules seguem o Paper.
- **Paleta:** 7 cores e 3 transparências. Ela parte das cores que o site já usava (verde-limão `#B9ED57`, verde-escuro `#09160F`); os cerca de 35 tons soltos que o CSS tinha foram unificados nelas (ver "De → para"). A paleta antiga dos documentos anteriores (`#80B522` e `#141414`) foi descartada.
- Tipografia e raios foram medidos no navegador (estilos calculados) em todas as rotas, em 1440 e 390 px.

## Cores

No Paper são os tokens `--color-*` com os mesmos nomes (`--color-verde-limao`, `--color-cinza-600` etc.). No código são as variáveis `--color-*` do bloco `@theme` de `globals.css` (e as classes do Tailwind `bg-verde-limao`, `text-verde-escuro` etc.). **Não escreva cores em hexadecimal fora do `@theme`.**

Os três verdes são nomeados pela claridade entre eles: `verde-limao` é o tom vivo, `verde-claro` é o verde médio das seções de destaque e `verde-escuro` é o quase preto do fundo escuro. Não existe cor `preto`. Os nomes no código não têm acento (`verde-limao`); no texto, escreva "verde-limão". Os valores de `fundo` do componente `Secao` usam os mesmos nomes (`fundo="verde-escuro"`, `fundo="verde-claro"`).

| Nome        | Valor     | Código                     | Uso                                                          |
| ----------- | --------- | -------------------------- | ------------------------------------------------------------ |
| verde-limao       | `#B9ED57` | `var(--color-verde-limao)`        | Botões, destaques e texto sobre fundo escuro                 |
| verde-claro | `#17452D` | `var(--color-verde-claro)` | Seções de destaque; marcadores e links sobre fundo claro     |
| verde-escuro       | `#09160F` | `var(--color-verde-escuro)`        | Fundo escuro e texto sobre fundo claro                       |
| branco      | `#FBFCF7` | `var(--color-branco)`       | Fundo claro e texto sobre fundo escuro                       |
| cinza-100   | `#F0F1E9` | `var(--color-cinza-100)`    | Fundo de cards                                               |
| cinza-300   | `#C3CFC5` | `var(--color-cinza-300)`    | Texto secundário sobre fundo escuro                          |
| cinza-600   | `#62675E` | `var(--color-cinza-600)`    | Texto secundário sobre fundo claro e bordas de campos e botões contornados |

## Transparências

Variações com opacidade das cores acima, definidas no `:root` logo depois do `@theme`. No Paper são os tokens `--transparencia-*` com os mesmos nomes; lá o valor fica literal (`rgba(9, 22, 15, 0.94)` etc.), porque o Paper não aceita `color-mix` em token.

| Nome       | Código                            | Uso                                          |
| ---------- | --------------------------------- | -------------------------------------------- |
| verde-escuro-94   | `var(--transparencia-verde-escuro-94)`   | Fundo do cabeçalho de vidro e véus escuros   |
| branco-15  | `var(--transparencia-branco-15)`  | Bordas sobre escuro, botão secundário (`bg-branco/15`) e hover de itens sobre escuro (submenu, botão contornado da chamada) |
| verde-escuro-15   | `var(--transparencia-verde-escuro-15)`   | Bordas e divisórias sobre claro              |

Sombras, brilhos, véus sobre fotos e a textura de linhas da chamada (branco a 2%) podem usar outras opacidades das mesmas cores com `color-mix(in srgb, var(--color-verde-escuro) 60%, transparent)`. Fundos de hover e de estados usam as transparências acima. Não crie tons novos.

## Cores de uso

Cada nome aponta para uma cor ou transparência. No Paper são tokens que apontam para os da paleta, com a barra trocada por hífen e o prefixo `--color-`: `fundo/escuro` é `--color-fundo-escuro`, `texto/marcador` é `--color-texto-marcador`, `borda/foco` é `--color-borda-foco`. No código, use as cores da paleta (`var(--color-verde-escuro)` etc.); os nomes de uso dizem qual escolher.

| Nome                      | Aponta para | Uso                                                 |
| ------------------------- | ----------- | --------------------------------------------------- |
| `fundo/escuro`            | verde-escuro       | Seções escuras, rodapé, submenu, cards de destaque  |
| `fundo/claro`             | branco      | Seções claras e corpo das páginas internas          |
| `fundo/destaque`          | verde-limao       | Botão primário e blocos de destaque                 |
| `fundo/profundo`          | verde-claro | Seções de chamada e seções alternadas              |
| `fundo/cartao`            | cinza-100   | Cards sobre fundo claro                             |
| `fundo/vidro`             | verde-escuro-94    | Cabeçalho fixo                                      |
| `fundo/secundario-escuro` | branco-15   | Botão secundário sobre escuro                       |
| `texto/sobre-escuro`      | branco      | Texto principal sobre escuro                        |
| `texto/sobre-claro`       | verde-escuro       | Texto principal sobre claro                         |
| `texto/sobre-destaque`    | verde-escuro       | Texto sobre o verde-limão                                 |
| `texto/destaque`          | verde-limao       | Destaques, hover e link ativo sobre escuro (nunca sobre claro) |
| `texto/marcador`          | verde-claro | Marcadores, rótulos e hover de link sobre claro    |
| `texto/suave-escuro`      | cinza-300   | Texto secundário sobre escuro                       |
| `texto/suave-claro`       | cinza-600   | Texto secundário sobre claro                        |
| `borda/sobre-escuro`      | branco-15   | Bordas e divisórias sobre escuro                    |
| `borda/sobre-claro`       | verde-escuro-15    | Bordas e divisórias sobre claro                     |
| `borda/foco`              | branco      | Anel de foco                                        |

## Combinações de texto e fundo

Contraste pela fórmula da WCAG (texto normal precisa de 4,5:1).

| Texto        | Fundo        | Contraste | Situação     |
| ------------ | ------------ | --------- | ------------ |
| branco       | verde-escuro        | 18,0:1    | aprovado     |
| verde-limao        | verde-escuro        | 13,5:1    | aprovado     |
| cinza-300    | verde-escuro        | 11,5:1    | aprovado     |
| verde-escuro        | verde-limao        | 13,5:1    | aprovado     |
| branco       | verde-claro | 10,6:1    | aprovado     |
| verde-limao        | verde-claro | 8,0:1     | aprovado     |
| cinza-300    | verde-claro | 6,8:1     | aprovado     |
| verde-escuro        | branco       | 18,0:1    | aprovado     |
| verde-claro | branco       | 10,6:1    | aprovado     |
| cinza-600    | branco       | 5,6:1     | aprovado     |
| verde-escuro        | cinza-100    | 16,3:1    | aprovado     |
| cinza-600    | cinza-100    | 5,1:1     | aprovado     |
| verde-limao        | branco       | 1,3:1     | **não usar** |

## De → para

Como cada cor antiga do CSS foi unificada (já aplicado no código; serve de referência para conteúdo antigo ou trechos copiados de outro lugar).

| Padrão       | Cores antigas                                                                 |
| ------------ | ----------------------------------------------------------------------------- |
| verde-limao        | `#C6F582` (menu), `#BDED69`, `#A9D266`, `#A6CE63`, `#A8DB52`, `#B2D674`, `#B6D884`, `#80B522` |
| verde-claro | `#143D26`, `#173E2A`, `#173C29`, `#183624`, `#1B3A23`, `#224B34`, `#4E8221` (hover de link) |
| verde-escuro        | `#141414`, `#0D1E16`, `#1B2418`, `#202522` (submenu), `#202020`, `#0A110D`, `#10261C`, `#10271B` |
| branco       | `#FFFFFF`, `#F4F4E9`, `#F6F7EF`, `#F5F5F5`, `#F3F4EF`                          |
| cinza-100    | `#F4F4F4`, `#E8EBE4`, `#E4EFCF`                                               |
| cinza-300    | `#C0CEC3`, `#B4B8AD`, `#BCBCBC`, `#D2E5D5`, `#D4D4D4`, `#CDD2CE`, `#D5E0D6`, `#A8AFA9`, `#B5B9B5` |
| cinza-600    | `#808080`, `#444444`, `#4E5548`, `#555`, `#9CA393` (borda de campos), `#F6F7EF` a ~39% (contornos na chamada) |
| verde-escuro-94     | `#0E2319` a 94% (vidro), `#141414` a 80%, `#0A110D` a 88–90%, `#000` a 87%      |
| branco-15    | `#405348`, `#51675A`, `#FFFFFF` a 14–26%                                       |
| verde-escuro-15     | `#141414` a 14–20%, `#DDD`, `#CCC`, `#D4D4D4` (bordas sobre claro)              |

As seções editoriais das páginas internas alternam verde-claro e verde-escuro (antes eram dois verdes escuros diferentes), e o bloco final "Vamos juntos?" ganhou uma linha fina no topo para não se fundir com a seção anterior.

## Tipografia

Títulos e botões em **Roboto Condensed Bold, caixa alta**; texto em **Roboto**. Os títulos são fluidos no site (`clamp`), então o Paper tem um token para 1440 px (`--text-*-desktop`) e outro para 390 px (`--text-*-celular`). As fontes são os tokens `--font-titulo` (Roboto Condensed) e `--font-texto` (Roboto).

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

A **folha** é o único enfeite: só os cantos superior esquerdo e inferior direito são arredondados. No Paper são os tokens `--radius-*` (`raio/folha-botao` é `--radius-folha-botao`, e assim por diante).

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

- **Vidro/Cabeçalho:** fundo `fundo/vidro` (verde-escuro-94), `blur(16px) saturate(1.3)`, brilho interno de 1 px (branco a 19%) e sombra `0 8px 32px` (verde-escuro a 7%). No Paper é o componente `Cabecalho`. Só no cabeçalho fixo; nunca vidro sobre vidro e sem recalcular o blur na rolagem.

## Regras de uso

- O verde-limão é para fundos de destaque e texto sobre fundo escuro. **Nunca** use verde-limão como cor de texto sobre fundo claro (contraste baixo); sobre claro, use o verde-claro.
- Texto sobre o verde-limão é sempre verde-escuro.
- Títulos com no máximo duas linhas. Texto corrido em 18 px.
- Botões (`src/components/Botao.tsx`): cantos em folha, estilo `Botão` e ícone de seta diagonal no fim. Variantes: `primario` (verde-limão, texto verde-escuro), `secundario` (branco-15 sobre escuro, texto branco), `escuro` (verde-escuro, texto branco) e `claro` (branco, texto verde-escuro).
- Foco visível: contorno branco de 3 px com filete verde-escuro de 2 px, para aparecer em fundo claro e escuro. A regra vale para todo `a`, `button` e `.anel-foco` e fica no `@layer base` de `globals.css`, para que componentes e as classes `focus-visible:outline-*` do Tailwind possam ajustá-la. Ajustes atuais: links do rodapé (branco de 2 px), campos de formulário (verde-claro de 2 px), submenu do cabeçalho (verde-limão, sobre escuro) e cards de Modalidades e Planos (contorno por dentro). Nunca use verde-limão como contorno de foco sobre fundo claro.
- Movimento (GSAP e Lenis) não está no Paper: ver `AGENTS.md` e `docs/REBRANDING.md`.

## Estados de hover e foco

As telas de `03 · Páginas` e os componentes de `02 · Componentes` mostram o site em repouso; os estados de hover e foco ficam descritos aqui. `05 · Estados interativos` tem capturas de alguns deles, só como referência visual.

- **Cards-link (Modalidades e Planos da home):** os cards ficam sobre `verde-escuro`, todos iguais em repouso (nenhum vem destacado). Cada card inteiro é um link. No hover (só em aparelhos com mouse, `@media (hover: hover)`) e no foco pelo teclado, uma camada `verde-claro` aparece por trás do conteúdo, animando só a opacidade (0,18 s; sem animação com movimento reduzido). Texto, ícone e bordas não mudam. O código fica em `src/components/Cartoes.module.css`, compartilhado por `Treinos.tsx` e `Planos.tsx`.
- **Planos da home:** a seção é `verde-escuro`, entre Manifesto e Anamnese, que também são; por isso ela tem uma linha fina `branco-15` no topo e no pé. Os cards Básico e Prime têm sempre a mesma altura e levam a `#treinos`.
- **Links de texto sobre `verde-claro`:** em Locais, o link é `verde-limão` e fica branco no hover. Em "Planos e valores" das páginas de modalidade, o link é branco e fica `verde-limão` no hover; o botão "Contratar" fica `verde-escuro` com texto branco.

## Pendências conhecidas

- Algumas classes de `globals.css` não são usadas por nenhum componente (por exemplo, `hero-cinematic`, `hero-shade`, `hero-photo-frame`, `photo-caption`). Podem ser removidas numa limpeza futura.

## Componentes no Paper

A página `02 · Componentes` agrupa 12 componentes por responsabilidade. Cada vínculo aponta para a implementação em `src/components/` e guarda o commit da última sincronização.

Em **Conteúdo**, [`FaixaNumeros`](https://app.paper.design/file/01MB1SX4TGR4M62G0KDXQA4TP9/Pa2/aDYA) mostra a faixa de números de `Chamada.tsx`. A propriedade `variante` alterna entre quatro colunas no desktop e duas no celular. As propriedades `fundacao`, `ironman`, `brasileiros` e `locais` permitem editar os quatro valores no Paper. No site, os três primeiros vêm de `chamada.numeros` e o último é a quantidade de itens de `locais.itens`.

À direita do original ficam estudos editáveis em 1440 e 390 px. [Faixa compacta](https://app.paper.design/file/01MB1SX4TGR4M62G0KDXQA4TP9/Pa2/aDYE) aproxima os números das legendas. [Ano de fundação](https://app.paper.design/file/01MB1SX4TGR4M62G0KDXQA4TP9/Pa2/aDZH) destaca 2004 com os arcos da marca. [Pódio de conquistas](https://app.paper.design/file/01MB1SX4TGR4M62G0KDXQA4TP9/Pa2/aE0S) dá mais espaço aos títulos. Os estudos são independentes do componente vinculado à home.

Abaixo do quadro 03, [03A · Pódio claro](https://app.paper.design/file/01MB1SX4TGR4M62G0KDXQA4TP9/Pa2/aE9J) mantém o desenho sobre fundo branco. [03B · Pódio noturno](https://app.paper.design/file/01MB1SX4TGR4M62G0KDXQA4TP9/Pa2/aECS) amplia os símbolos das conquistas e usa `--color-fundo-secundario-escuro` (branco a 15%) nos cartões de fundação e locais para distingui-los do fundo. [03C · Pódio integrado](https://app.paper.design/file/01MB1SX4TGR4M62G0KDXQA4TP9/Pa2/aEG0) reúne os dois títulos em um bloco sobre fundo verde-limão.

O site usa o desenho do **03B · Pódio noturno**. Em `Chamada.tsx`, cada item de `chamada.numeros` tem um `icone` (`bandeira`, `trofeu`, `medalha`; os locais usam `localizacao`), e os itens com `conquista: true` viram os cards maiores em verde-claro, com o número em verde-limão e o símbolo grande em branco a 15% ao fundo. Fundação e locais ficam em cards menores com fundo e borda em `--transparencia-branco-15`, número em branco e ícone pequeno em verde-limão. Todos usam o recorte de folha de 32 px (`raio/folha-card`). No desktop os cards ficam alinhados pela base, em quatro colunas (280, 362, 362 e 280 px a 1440 px); no celular as duas conquistas vêm na primeira linha e fundação e locais na segunda. O código ainda não tem os tokens de uso (`--color-fundo-secundario-escuro`, `--radius-folha-card`), então usa `--transparencia-branco-15` e o valor de 32 px diretamente. O componente vinculado `FaixaNumeros` no Paper ainda mostra o desenho anterior e precisa ser atualizado para o 03B.

| Componente          | Propriedades no Paper                                   | No código                                                    |
| ------------------- | ------------------------------------------------------- | ------------------------------------------------------------ |
| `Botao`             | `rotulo`, `variante` (`primario`, `secundario`, `escuro`, `claro`), `seta` | `Botao.tsx` (o rótulo vem em `children`; sempre tem seta) |
| `Marca`             | `tamanho` (`normal`, `compacta`, `grande`)              | `Marca.tsx` (o tamanho vem do CSS: celular e rodapé)         |
| `WhatsappFlutuante` | `noCabecalho`                                           | `WhatsappFlutuante.tsx`                                      |
| `Cabecalho`         | `variante` (`desktop`, `celular`), `ativo` (item do menu marcado) | `Cabecalho.tsx` (a variante vem da largura e o item ativo, da rota) |
| `Rodape`            | `variante` (`desktop`, `celular`)                       | `Rodape.tsx`                                                 |

Os seis componentes abaixo têm a propriedade `variante` no Paper (`desktop` ou `celular`). No site, a largura da janela determina a apresentação.

- **Formulários** reúne `ContatoForm`, usado em `src/components/PaginaInterna.tsx`.
- **Conteúdo** reúne `Treinos`, `Comunicacao` e `Parceiros`, usados em `src/app/page.tsx`.
- **Comercial** reúne `Planos` e `Anamnese`, usados em `src/app/page.tsx`.

Os componentes mostram o estado em repouso. O menu móvel aberto, os submenus, o foco pelo teclado e o cursor em cima aparecem só como capturas estáticas em `05 · Estados interativos`; a regra de cada estado fica em "Estados de hover e foco".

## Páginas no Paper

A página `03 · Páginas` organiza 62 telas em sete faixas de categorias, em pares de 1440 e 390 px. São a home, as 19 páginas de `src/data/paginas.json`, os 10 artigos de `src/data/artigos.json` e a tela 404. A captura usa movimento reduzido para mostrar o estado final das animações. O desfoque fixo no pé da janela (`.scroll-blur`) é um efeito de rolagem e fica fora da montagem.

Os scripts versionados em `scripts/paper/` capturam, montam e comparam apenas os seis artboards definidos por `TELAS` e `LARGURAS` em `configuracao.mjs`. São a home, `/corrida` e o 404 nas duas larguras. O `montar` substitui a tela antiga mantendo a posição dela na faixa: a home e o 404 ficam em `01 · Início e navegação`, e `/corrida` em `05 · Modalidades`, entre Triathlon · Presencial e Natação. Para recapturar os demais, use o MCP do Paper e confira o resultado com o site em cada largura. Consulte os comandos no [README](../README.md#paper-identidade-visual-e-telas).

- **Quebras de linha fixas:** cada texto tem as quebras exatas que o navegador fez, porque a largura das letras no Paper difere um pouco da do site. Ao mudar um texto no Paper, ajuste as quebras à mão.
- **Parágrafos por linha:** o Paper arredonda a altura da linha para pixel inteiro (31,5 px vira 32 px). Por isso, os parágrafos com altura de linha fracionada são um grupo `Parágrafo · …` com uma camada por linha.
- **Fotos em moldura:** o Paper não aplica `object-position`. Cada foto fica numa `Moldura · …` com a imagem posicionada no recorte do site.
- **Pseudo-elementos:** filetes dos rótulos (`::before`) e números dos passos da inscrição (`counter()`) são camadas normais.
- **Emendas entre seções:** o navegador arredonda o começo e o fim de cada fundo para o pixel inteiro; o Paper não, e na borda de cima de cada seção deixa aparecer um pouco da camada de baixo. Para não surgir um filete que o site não tem, o grupo `Corpo · PaginaInterna.tsx` fica sem fundo e cada seção com fundo tem 1 px a mais de altura, escondido sob a seção seguinte (ou sob a `Chamada final`). Onde o site mostra o branco do `.inner-body` sem seção por cima, uma camada `Fundo branco · .inner-body`, em largura total e atrás de tudo, começa 1 px antes da área branca.

Cada seção tem o nome do componente que a desenha no código (ex.: `Planos · Planos.tsx`, `Topo · PaginaInterna.tsx`). Os botões do padrão são instâncias de `Botao`, e o cabeçalho, o rodapé e o WhatsApp são instâncias dos seus componentes.

## Navegação, estados e melhorias

- `04 · Mapa do site` (`Pa5`) mostra as 30 URLs, o retorno do 404 para a home, as seções acessadas por âncoras e as saídas para canais externos.
- `05 · Estados interativos` (`Pa6`) reúne 21 capturas estáticas, 10 de celular e 11 de desktop. Inclui menu aberto, submenus, foco pelo teclado, passagem do cursor, filtros e busca de artigos, galeria ampliada e rascunho de contato.
- `06 · Oportunidades de melhoria` (`Pa7`) reúne hipóteses por prioridade e tela de origem. Valide cada proposta antes de incorporá-la ao desenho de `03 · Páginas`. Para comparar as cores, consulte também os quatro quadros anteriores da home e de `/corrida` preservados nessa página. As cores desses quadros diferem das capturas de `03 · Páginas`.

## Exceções atuais (iguais no site e no Paper)

Por decisão do usuário, o site e o Paper ficam exatamente iguais, inclusive nos pontos abaixo, que fogem da regra geral dos botões. Mudar qualquer um deles é uma mudança de design: começa no Paper e chega ao código no mesmo PR.

- O botão do 404 ("Voltar ao início") usa a classe `.botao` sem o componente `Botao`, por isso fica **sem a seta**. No Paper, é uma instância de `Botao` com `seta` desligada.
- Os botões da chamada da home ("Comece a treinar" e "Conheça as modalidades") e o "Faça parte" do cabeçalho são **pílulas** em Roboto, e não botões em folha com Roboto Condensed. No Paper eles aparecem como no site: os da home são camadas da seção `Chamada`, e o "Faça parte" faz parte do componente `Cabecalho`.

## Uso do Paper pelos agentes

- O agente usa o MCP do Paper, com o Paper Desktop aberto na máquina do usuário. O CI e as sessões na nuvem não acessam o Paper.
- **Plano:** a conta está no Paper Pro, com 1 milhão de chamadas do MCP por semana, o que cobre recapturas e conferências. No plano gratuito, o limite era de cerca de 100 chamadas e acabava no meio de uma única montagem.
- **Leia este documento primeiro.** Abra o Paper quando precisar ver algo que não está aqui, e sempre no passo obrigatório do `AGENTS.md`.
- Mudou a identidade no Paper? Atualize este documento e o código na mesma PR.

## Histórico: Figma

Até dezembro de 2026 a identidade ficava no arquivo Figma [Manocchio · Identidade visual](https://www.figma.com/design/MMfyfnN3k6yvuS9DdlA5tu), no plano Starter, que tinha um limite mensal de chamadas baixo. O arquivo continua lá, sem atualização, e não é mais referência. Use o Paper.
