# Migração e plano de movimento

Origem: `/Users/helias/Documents/ChatGPT/manocchio`, commit `ed59fb8`.
Cópia independente solicitada em 2026-11-11. Implementada em 2026-11-12.

## Direção
Preservar conteúdo, fotos e motivo de folha. Migrar para Next.js App Router + TypeScript, com componentes de servidor para conteúdo e dois componentes de cliente para navegação e aprimoramentos progressivos. Sem publicação, repositório Git ou integração de pagamento.

## Auditoria confirmada na origem

| Prioridade | Local | Evidência | Decisão para a cópia |
|---|---|---|---|
| Média | src/components/Cabecalho.astro | `backdrop-filter: blur(calc(18px * var(--vidro)))` e `style.setProperty('--vidro', ...)` durante rolagem | Vidro fixo de 16px. Não atualizar blur nem variável herdada por quadro. |
| Média | src/styles/global.css | Transição de `border-radius` nos botões | Manter a forma em folha; feedback com transform em 200ms. |
| Média | src/components/IconeAnimado.tsx | React + lucide-animated/Motion para seta e pino | SVG local e CSS transform em 240ms. |
| Oportunidade | src/components/Cabecalho.astro | Menu aparece via `hidden` | Dialog nativo, foco contido, Escape, retorno de foco e entrada lateral de 280ms. |
| Oportunidade | src/layouts/Base.astro | Conteúdo escondido antes do script de entrada | HTML visível por padrão; IntersectionObserver aciona WAAPI uma vez. |

O hero expansivo e o paralaxe da origem eram escolhas intencionais, não defeitos. Nesta variante, o hero é editorial com fotografia em folha e entrada em 700ms; paralaxe de Resultados usa CSS scroll timeline quando suportado, com foto estática nos demais navegadores. Não reproduzir o recorte da tela inteira via JavaScript.

## Especificação executada

1. Navegação: `.nav-shell.vidro`, superfície única, sem vidro sobre vidro. Fundo opaco como fallback; `prefers-reduced-transparency` desativa blur. Dialog usa transform; links 280ms e stagger de 35ms. Curva `cubic-bezier(0.16,1,0.3,1)`.
2. Entradas: `[data-revelar]`, `IntersectionObserver` threshold 0.08, `element.animate()` com opacity 0→1 e translateY 20px→0, 600ms, mesma curva. Desconectar observadores no unmount; cancelar animações ao ativar movimento reduzido.
3. Controles: transform/opacity, sem `transition: all`, sem setState por quadro, sem `will-change` permanente. Ícones 240ms, botões 200ms.
4. Locais: manter prévia por foco e mouse no desktop e fotos individuais no celular, crossfade 240ms.

Status: implementado. Verificações automatizadas em `scripts/browser-check.mjs`; resultados e limites em `docs/VERIFICACAO.md`. Ordem de execução: migração → navegação → movimento → verificação.

## Limites
Não afirmar desempenho de GPU em celular real a partir de testes desktop. Conferir Safari/iPhone e Android intermediário em dispositivo real. Validar fluidez com gravação de Performance e reproduzir animações a 10% no DevTools. Conferir também contraste sobre imagens e superfícies de vidro.
