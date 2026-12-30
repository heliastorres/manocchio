import type { ReactNode } from 'react';
const estilos = {
  primario: 'bg-verde-limao text-verde-escuro hover:bg-branco',
  secundario: 'bg-branco/15 text-branco hover:bg-branco hover:text-verde-escuro',
  escuro: 'bg-verde-escuro text-branco hover:bg-verde-limao hover:text-verde-escuro',
  claro: 'bg-branco text-verde-escuro hover:bg-verde-escuro hover:text-branco',
};
export default function Botao({
  href,
  variante = 'primario',
  className = '',
  children,
}: {
  href: string;
  variante?: keyof typeof estilos;
  className?: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      target={href.startsWith('http') ? '_blank' : undefined}
      rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
      className={`botao ${estilos[variante]} ${className}`}
    >
      {children}
      <span className="button-arrow" aria-hidden="true">
        ↗
      </span>
    </a>
  );
}
