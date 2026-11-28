# Auditoria de experiência, animações e desempenho

Data: 17/11/2026. Projeto: manocchio-next. Revisão sem alterações no código de produção.

## Conclusão
Os percursos principais funcionam e o desempenho de laboratório é favorável. Há cinco ajustes de interação/acessibilidade a priorizar. Não foi identificada queda sustentada de fluidez nas amostras; um pico isolado na primeira execução da home exige observação, não uma atribuição especulativa ao GSAP.

## Método e limites
- Build de produção já existente, servido em localhost:3001, sem recompilar nem alterar fontes.
- Chrome conectado para percursos visuais e funcionais; Chrome automatizado para instrumentação PerformanceObserver, Event Timing e intervalos requestAnimationFrame.
- Desktop 1440×900 sem restrição; celular emulado 390×844, CPU 4× mais lenta, download 1,6 Mbps e latência configurada 150 ms. Cache do navegador desativado; servidor e otimização de imagens locais podem estar aquecidos.
- Home, treinamento e dicas/fotos: duas execuções por cenário, 12 ao todo. Home móvel repetida três vezes, isoladamente, para verificar o pico.
- Medição de rolagem por wheel, inclusive no viewport móvel: não equivale a um gesto real em celular nem simula GPU/memória de um aparelho físico.
- LCP medido antes das interações. Na home, o maior elemento reportado foi um título, não a foto de fundo. Transferência é a soma dos recursos carregados antes da rolagem, não o peso total da página.
- Máximo Event Timing observado não é o INP de usuários reais. Zero indica ausência de amostras registradas, não latência zero.
- Não foi executado Lighthouse; não há nota PageSpeed nem dados de campo.

## Desempenho inicial (medianas de duas execuções)
| Página | LCP desktop | LCP móvel simulado | CLS móvel máximo | Recursos iniciais móveis |
|---|---:|---:|---:|---:|
| Home | 404 ms | 992 ms | 0,0013 | 547 KiB |
| Treinamento | 214 ms | 878 ms | 0,0249 | 396 KiB |
| Dicas & fotos | 188 ms | 820 ms | 0,0253 | 394 KiB |

LCP abaixo de 2,5 s e CLS abaixo de 0,1 são referências favoráveis, mas aprovação de experiência real exige dados de usuários: [documentação Google](https://developers.google.com/search/docs/appearance/core-web-vitals).

O percentil 95 dos intervalos de animação foi 16,7–16,8 ms, compatível com aproximadamente 60 atualizações/s nas amostras. Na primeira home móvel houve um intervalo de 816,6 ms e uma interação de 336 ms, durante uma rodada compartilhada com outras verificações. Não há evidência suficiente para atribuir isso a um componente. Nas três repetições isoladas, LCP foi 1048/860/980 ms; máximos de interação foram 120/80/224 ms. O intervalo de 816,6 ms não se repetiu, mas houve um intervalo de 66,7 ms na terceira repetição. Portanto há oscilação ocasional, sem evidência de lentidão sustentada. Os arquivos de repetição preservam os resultados para comparação. Os demais cenários móveis iniciais registraram máximos de interação de 72–152 ms.

Foram observadas tarefas de JavaScript acima de 50 ms no carregamento móvel. Isso merece atenção em dispositivos reais, mas não comprova travamento de um efeito específico. [Diferenças entre laboratório e campo](https://web.dev/articles/lab-and-field-data-differences).

## Achados priorizados
| Prioridade | Local | Problema observado | Ajuste recomendado |
|---|---|---|---|
| P2 | src/components/ContatoForm.tsx:6 | Nome só com espaços passa pela validação HTML; o handler retorna sem mensagem e sem rascunho. Reproduzido no Chrome: nenhum campo :invalid e nenhum feedback. | Validar texto após trim, apresentar erro junto ao campo e direcionar foco. Repetir para mensagem vazia após trim. |
| P2 | src/components/MotionEnhancements.tsx:39 | Palavras do manifesto começam com opacidade 0,24 e dependem da rolagem para chegar a 1. Leitura parcial fica com baixo contraste. | Preservar contraste durante toda a leitura; animar destaque decorativo ou usar uma faixa de opacidade que mantenha legibilidade. |
| P2 | src/app/globals.css:258 e :377 | Hover global aplica scale(1.045) também à imagem ampliada. O contêiner tem overflow hidden; a dimensão que ocupa todo o quadro é recortada. Reproduzido com matriz 1.045 no Chrome. | Excluir .gallery-expanded do zoom decorativo. A visualização ampliada deve preservar a imagem inteira. |
| P2 | src/components/Cabecalho.tsx:14; src/app/globals.css:371 | Submenu desktop continua visível após Escape, com foco em Sobre. Reproduzido no Chrome. | Implementar dispensa por Escape sem perder o foco e um controle explícito de abertura para teclado. |
| P3 | src/app/globals.css:372 | Links de próximos passos animam padding, recalculando layout e reduzindo espaço para o texto. | Animar transform em um elemento interno, mantendo dimensões e área de clique estáveis. Custo identificado no código, não queda de FPS comprovada. |

A ordem acima prioriza falhas percebidas sobre micro-otimizações. O manifesto tem linguagem editorial deliberada; o problema é o contraste durante a leitura, não a existência da animação.

## Fluxos verificados
- 30 páginas, 1135 ocorrências de links internos e resposta 404 no verificador de produção.
- Busca e filtros de artigos, busca sem resultados e limpeza de filtros.
- Galeria: abrir, avançar foto, fechar com Escape, retorno de foco e bloqueio da rolagem.
- Menu móvel: abrir, fechar com Escape, retorno de foco e restauração de rolagem.
- Formulário válido prepara rascunho; caso inválido por espaços reproduzido sem transmissão de dados.
- Movimento reduzido: conteúdo visível, scroll automático, menu sem animação e zero erros no teste complementar.
- Nenhum erro de JavaScript capturado nas rodadas automatizadas.
- Nenhum overflow horizontal nas páginas dos cenários medidos.

## Oportunidades de refinamento
- Separar a entrada da galeria da animação lateral usada pelo menu: a foto pode surgir com uma transição curta de opacidade, preservando o contexto.
- Feedback breve de quantidade de resultados já existe; uma transição discreta dos cards pode tornar a troca de filtros menos abrupta, sem atrasar o clique e respeitando movimento reduzido.

## O que ainda não está comprovado
Experiência em iPhone/Safari e Android físico, GPU limitada, navegação com rede instável, métricas de campo, envio real de e-mail/WhatsApp e pagamento. Os canais externos foram inspecionados sem enviar mensagens ou concluir transações.

## Evidências reproduzíveis
`performance.json`: 12 execuções originais. `home-retest.json`: três repetições isoladas. `performance.mjs` e `retest.mjs`: coleta. Requer Chrome instalado, dependências atuais do projeto e servidor de produção na porta 3001.
