import { comCaminhoBase } from '../data/caminho-base';
import { conteudo } from '../data/conteudo';
import { catalogoPlanos, linkCatalogo, linkContratacao } from '../data/planos-modalidades';
import Botao from './Botao';

const brl = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

export default function PlanosModalidade({ slug }: { slug: string }) {
  const catalogo = catalogoPlanos[slug];
  if (!catalogo) return null;

  return (
    <section id="planos" className="sport-pricing" aria-labelledby="planos-titulo">
      <div className="inner-container inner-section">
        <h2 id="planos-titulo" className="titulo-secao">
          Planos e valores
        </h2>
        {catalogo.grupos.map((grupo) => (
          <div key={grupo.grade} className="sport-plan-group">
            <h3>{grupo.titulo}</h3>
            {grupo.nota && <p>{grupo.nota}</p>}
            <ul className="sport-plan-list">
              {grupo.planos.map((plano) => (
                <li key={plano.id} className="sport-plan">
                  <h4>{plano.nome}</h4>
                  <p>
                    <strong>{brl.format(plano.mensalidade)}</strong> <span>/ mês</span>
                    {plano.adesao !== undefined && (
                      <span className="sport-plan-join">Adesão de {brl.format(plano.adesao)}</span>
                    )}
                  </p>
                  <Botao href={linkContratacao(grupo.grade, plano.id)}>
                    Contratar<span className="sr-only"> {plano.nome}</span>
                  </Botao>
                </li>
              ))}
            </ul>
            <a
              className="text-link"
              href={linkCatalogo(grupo.grade)}
              target="_blank"
              rel="noopener noreferrer"
            >
              Conferir no catálogo oficial <span aria-hidden="true">↗</span>
            </a>
          </div>
        ))}
        {catalogo.outroFormato && (
          <a
            className="text-link sport-plan-alternative"
            href={comCaminhoBase(catalogo.outroFormato.href)}
          >
            {catalogo.outroFormato.rotulo} <span aria-hidden="true">↗</span>
          </a>
        )}
        {catalogo.inscricaoNatacao && (
          <div className="sport-plan-group">
            <h3>Outros formatos de natação</h3>
            <p>Consulte as opções e os valores no canal oficial de inscrição ou com a equipe.</p>
            <div className="sport-plan-links">
              <Botao href={catalogo.inscricaoNatacao}>Inscrição oficial de natação</Botao>
              <a
                className="text-link"
                href={conteudo.contato.whatsapp.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                Consultar valores pelo WhatsApp <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
