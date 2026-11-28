# Verificação — 2026-11-12

## Resultados

- `npm run build`: passou, Next.js 16.4.6, página inicial pré-renderizada.
- `npm run typecheck`: passou.
- `npm test`: 18/18 testes passaram.
- `npm run verificar:conteudo`: passou.
- `node scripts/browser-check.mjs`: passou em Chrome headless, larguras 1440, 390 e 320, altura 900px.
- Testes de navegador: um h1, âncoras existentes, sem overflow horizontal, imagens visíveis carregadas, menu móvel abre/fecha, Tab permanece no diálogo, Escape retorna foco, seleção de seção fecha menu e foco de link troca imagem dos locais.
- Movimento reduzido: animações CSS desativadas; conteúdo permanece visível.
- JavaScript desativado: títulos e conteúdo visíveis. O menu modal depende de JavaScript; links de conteúdo e contato continuam disponíveis.
- Sem erros de console ou pageerror durante os testes.
- Capturas de hero desktop/celular, menu móvel e locais revisadas visualmente em `test-results/`.
- Projeto Astro preservado: git status continua com apenas as alterações anteriores (DIARIO.md, PERGUNTAS-MANOCCHIO.md, image.png).

## Correções orientadas pelos testes

- O teste de Tab detectou que o foco poderia sair do diálogo na última parada. Implementada circulação explícita entre primeiro e último controle, incluindo Shift+Tab.
- O CTA longo quebrava “inscreva-se” no celular. Rótulo do hero simplificado para “Falar com a equipe”.
- Rodapé do hero ganhou respiro para o botão fixo não cobrir o link de exploração.

## Limites

Não houve gravação de desempenho em aparelho físico, teste em Safari/iPhone ou auditoria completa com leitor de tela. Não afirmar 60/120fps com base nesta verificação. As animações usam transform/opacity, sem estado React por quadro; isso foi verificado no código. O suporte a scroll timeline é progressivo; navegadores sem suporte mostram a fotografia estática.

Os destinos externos herdados não foram consultados, somente a validade de seus endereços. O diário anterior registra indisponibilidade de alguns links do domínio antigo.
