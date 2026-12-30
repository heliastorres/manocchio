# Rebranding editorial — 2026-11-12

## Direção
> Nota: a paleta oficial é a implementada no site (verde-limão #b9ed57, verde-escuro #09160f), conforme `docs/identidade-visual.md`. O verde #80b522 citado abaixo é histórico.

Identidade preservada: verde #80b522, preto, Roboto Condensed, arcos da logo e formas de folha. Nova abertura com atleta em fotografia ampla, CTA único prioritário, assinatura de marca horizontal maior, manifesto e dupla de fotografias. Seções numeradas organizam a leitura, e a inscrição ganhou passos destacados. A logo é uma releitura vetorial para este conceito, não um arquivo oficial fornecido pelo cliente.

## Imagens reais
Imagens adicionais vieram da própria página da Manocchio: https://manocchiosports.com/upxsports/.
- `atleta-corrida.webp`: https://manocchiosports.com/wp-content/uploads/2024/02/LRSE4531-scaled.jpg
- `natacao-aguas.webp`: https://manocchiosports.com/wp-content/uploads/2024/02/LRSE1259-scaled.jpg
- `upx-piscina.webp`: https://manocchiosports.com/wp-content/uploads/2019/08/Positivo-44-1.png

São materiais existentes da marca, usados nesta cópia local. A imagem da UPX já traz o tratamento verde original; ele foi preservado. Validar direitos de reutilização com o cliente antes de publicação. Fotos anteriores continuam disponíveis.

## Movimento
GSAP + ScrollTrigger são os únicos responsáveis pelas animações de rolagem; Lenis é o único motor de rolagem suave. Não foi adicionado Three.js: o conteúdo fotográfico já atende a direção e evita custo de WebGL.
- Hero: entrada sequencial do título, texto e CTA; fotografia com deslocamento ao rolar.
- Todas as fotos: entrada com 4px de blur, deslocamento e opacidade; camada interna com paralaxe; hover separado no elemento da imagem.
- Manifesto: palavras ganham presença conforme a rolagem, sem duplicação do texto para leitor de tela.
- Faixa tipográfica: deslocamento horizontal ligado à rolagem, sem loop infinito.
- Navegação: progresso superior e vidro fixo de 16px; sem recalcular blur em cada quadro.
- Mobile: menor amplitude e toque nativo. Menu interrompe Lenis e preserva rolagem interna.
- Movimento reduzido: destrói Lenis e reverte os timelines via matchMedia. Componentes limpam listeners, observers e ticker no unmount.

## Verificação
Build e 18 testes de conteúdo passaram. Verificações no Chrome em 1440, 390 e 320px incluem foco, Escape, âncoras, imagens, movimento reduzido e conteúdo sem JavaScript. Capturas revisadas e espaço corrigido entre link de exploração e WhatsApp.

Foi usado Chrome via Playwright e Chrome DevTools Protocol (CDP), pois não havia servidor MCP dedicado de Chrome DevTools nesta sessão. `scripts/devtools-check.mjs` grava `test-results/devtools-trace.json`, importável no painel Performance, e métricas com CPU limitada a 4x. Isso não prova desempenho em GPU de aparelho físico. Safari/iPhone e celulares reais continuam pendentes.
