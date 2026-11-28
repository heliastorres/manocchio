# Validação do frontend — 16/11/2026

## Entrega
- Home preservada e 29 rotas internas: 19 páginas institucionais, modalidades, locais, dicas, parceiros e contato; dez páginas de resumo de artigos com acesso à publicação original.
- Fotos existentes preservadas; nove imagens originais dos artigos baixadas para `public/fotos/artigos`. Fontes em `docs/fontes-imagens.json`. Sem upscaling.
- Navegação desktop com submenus acessíveis por foco, menu móvel, filtros/busca, estado vazio, galeria com ampliação e teclas direcionais/Escape.
- Contato prepara um rascunho `mailto:`; nenhum envio de formulário ou integração de backend foi implementado.

## Verificação executada
- `npm run typecheck`: passou.
- `npm test`: 18 testes passaram.
- `npm run verificar:conteudo`: passou.
- `npm run build`: passou; 29 rotas internas pré-renderizadas.
- `node scripts/verificar-paginas.mjs`: 30 páginas incluindo home, 1105 ocorrências de links internos e resposta 404 passaram.
- Plugin Chrome: 29 novas páginas verificadas em 390×844 e 1440×900, sem overflow horizontal e com um título principal por página.
- Chrome: menu móvel abre e fecha com Escape, bloqueia rolagem e devolve foco; filtros de artigos e busca sem resultados; validação de campos e geração de rascunho; galeria com próxima/anterior, teclado, Escape e retorno de foco.
- Movimento: entrada e conclusão dos textos (opacidade final 1 e transformação removida), hover das fotos, rolagem suave, progresso de leitura, parallax da home e animações de abertura dos diálogos.
- Chrome automatizado complementar: preferência de movimento reduzido, scroll automático, títulos e conteúdo visíveis, menu sem animação e nenhum erro de página.
- Revisão independente encontrou títulos brancos em fundo branco nos artigos. Corrigido e conferido nos dez artigos: rgb(20,20,20) sobre branco.

## Limites e fontes
- Conteúdo adaptado das páginas públicas em https://manocchiosports.com; artigos são resumos, não cópias integrais.
- Valores, vagas, horários e benefícios sujeitos à confirmação com a equipe. Alguns caminhos antigos do oficial retornam a home e há horários contraditórios na página UPX; não foram inventadas informações para preenchê-los.
- O link de política de privacidade permanece no site oficial, como já estava na home. O conteúdo não estava acessível para migração.
- Inscrições, pagamentos, redes sociais e mensagens continuam nos canais externos oficiais.
- Na sessão Chrome do usuário houve um aviso anterior de hidratação associado a um elemento `brk_yuan` inserido por uma extensão (`chrome-extension://.../content.js`). A sessão automatizada limpa não reproduziu esse erro.

## Repetir
Inicie `npm run dev` e depois execute `node scripts/verificar-paginas.mjs`. É possível usar `TEST_BASE_URL` para verificar outra porta local.
