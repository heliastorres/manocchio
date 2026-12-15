# Ciclos de regressão do Manocchio

Execute o próximo grupo da tabela a cada rodada. Ao terminar o grupo 6, volte ao 1 variando largura, teclado, preferência de movimento ou dados de entrada. Priorize reproduzir falhas abertas antes de avançar. Use apenas o site local e dados fictícios. Confira destinos externos pelo endereço do link, sem enviar mensagens nem fazer inscrições.

| Grupo | Escopo | Resultado esperado |
| --- | --- | --- |
| 1 | Conteúdo, home, páginas internas, artigos e 404 | Fotos e textos válidos, um título principal, sem corte horizontal, rotas e âncoras válidas, retorno ao início |
| 2 | Menu, submenus, rodapé e teclado | Tab e Shift+Tab previsíveis, Escape fecha uma camada, foco volta à origem, atalho funciona inclusive no 404 |
| 3 | Modalidades, treinamento, locais, planos, inscrição e canais | Atalhos levam à seção correta, preços e adesões conferem, WhatsApp e redes têm destino correto, troca de prévia funciona por foco |
| 4 | Dicas, busca, filtros, galeria, parceiros e contato | Busca sem acentos, limpeza, estado vazio, setas e Escape, diretório, validação de campos, codificação e invalidação do rascunho |
| 5 | Efeitos e alternativas acessíveis | Revelação do manifesto, rolagem e volta ao topo, imagens, movimento e transparência reduzidos, conteúdo sem JavaScript |
| 6 | Exportação estática e subcaminho | HTML, imagens, CSS, favicon, links e noindex preservados em /manocchio; repetir as verificações finais |

## Execução

- Antes de alterar código, confirme a branch, confira o diff e leia os guias do Next aplicáveis. Não sobreponha builds nem rode dois Playwright usando a mesma pasta de saída.
- Para a base, rode `npm run verificar:conteudo`, `npm test`, `npm run typecheck`, `npm run lint -- --max-warnings=0` e `npm run format:check`.
- `npm run test:site` executa o build de produção e o Vitest. Depois, `npm run test:e2e -- --workers=2` inicia o servidor na porta 3200 e usa o Chrome instalado. Para focar um grupo, acrescente `teclado`, `canais` ou `navegacao` ao comando. Os projetos de 390 e 1440 px excluem cada um o menu da outra largura.
- Para verificar links, planos e imagens, use `npm start` depois do build e rode `node scripts/verificar-paginas.mjs` e `node scripts/browser-check.mjs`. Use a porta 3000 para o favicon padrão. Encerre o servidor da rodada antes de recompilar. Varie também 320, 768, 1199 e 1200 px em verificações específicas.
- Para publicação simulada, rode `GITHUB_PAGES_BUILD=true NEXT_PUBLIC_BASE_PATH=/manocchio NEXT_PUBLIC_SITE_URL=https://heliastorres.github.io/manocchio/ npm run build` e `python3 scripts/verificar-exportacao.py`. Refaça o build normal antes de voltar a usar Next Start.
- Faça somente ajustes pequenos e reproduzíveis. Registre o teste que falhou, a mudança mínima e a repetição do teste. Após alterações, repita a base, build e suíte afetada. Preserve a identidade, os dados comerciais e as regras de publicação.
- Registre grupo, condições, resultados e pendências a cada ciclo. Uma simulação de largura no Chrome não mede desempenho em aparelho físico.

## Rodadas locais

- 14/12/2026, primeira rodada, grupos 1, 2 e 4. Atalho do 404 falhou em ambas as larguras antes da correção. Após adicionar o destino e permitir foco programático, passaram 84 casos no Chrome, incluindo os dois do 404. Duas combinações de menu foram excluídas conforme a largura. Passaram os 18 testes de conteúdo, 2 de servidor, verificação de conteúdo, tipos, build, ESLint e Prettier. Próximo grupo 3.
- 14/12/2026, segunda rodada, grupo 3. Passaram 30 páginas, 1.175 ocorrências de links internos, 404 e os 25 planos. Chrome em 320, 390 e 1440 px passou sem erros de console. Com movimento reduzido em 768, 1199 e 1200 px, passaram as três prévias por foco em ordem inversa, WhatsApp da inscrição, redes do rodapé e os seis destinos de preços. O seletor inicial procurava redes em main e foi corrigido na verificação avulsa para footer. Nenhuma alteração no site. Próximo grupo 5.
