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
npm test
npm run verificar:conteudo
```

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
