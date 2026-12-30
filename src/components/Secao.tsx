import type { ReactNode } from 'react';
const fundos = {
  branco: 'bg-branco text-verde-escuro',
  cinza: 'bg-cinza-100 text-verde-escuro',
  'verde-escuro': 'bg-verde-escuro text-branco',
  'verde-limao': 'bg-verde-limao text-verde-escuro',
  'verde-claro': 'bg-verde-claro text-branco',
};
export default function Secao({
  id,
  fundo = 'branco',
  className = '',
  children,
}: {
  id: string;
  fundo?: keyof typeof fundos;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      className={`relative overflow-clip ${fundos[fundo]} ${className}`}
    >
      <div className="mx-auto max-w-7xl px-4 py-20 md:px-8 md:py-28">
        <p className="section-kicker" aria-hidden="true">
          {
            (
              {
                apresentacao: 'METODOLOGIA',
                treinos: '02 / SEU MOVIMENTO',
                planos: 'PLANOS',
                anamnese: 'PRIMEIRO CONTATO',
                comunicacao: 'ACOMPANHAMENTO',
                resultados: 'ATLETAS DA EQUIPE',
                inscricao: 'INSCRIÇÃO',
                parceiros: 'PARCERIAS',
                locais: 'CURITIBA',
              } as Record<string, string>
            )[id]
          }
        </p>
        {children}
      </div>
    </section>
  );
}
