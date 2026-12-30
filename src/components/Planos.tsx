import { conteudo } from '../data/conteudo';
import Secao from './Secao';
import cartoes from './Cartoes.module.css';
import styles from './Planos.module.css';

const { planos } = conteudo;
const icones = {
  montanhas: <path d="M5 36h38M7 29l11-16 9 13 6-9 9 12" />,
  triangulo: <path d="M5 38 24 8 43 38H5ZM16 38l8-13 8 13M18 18l6 5 6-5" />,
};

export default function Planos() {
  return (
    <>
      <Secao
        id={planos.id}
        fundo="verde-escuro"
        className="shadow-[inset_0_1px_0_var(--transparencia-branco-15),inset_0_-1px_0_var(--transparencia-branco-15)]"
      >
        <h2 id="planos-titulo" data-revelar className="titulo-secao">
          {planos.titulo}
        </h2>
        <div className="mt-12 grid gap-12 md:mt-16 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-5">
            {planos.texto.map((p) => (
              <p key={p} data-revelar className="texto-corrido">
                {p}
              </p>
            ))}
          </div>

          <ul className={`${cartoes.grade} ${styles.cards} lg:col-span-7`}>
            {planos.itens.map((plano) => (
              <li key={plano.nome} data-revelar>
                <a
                  className={cartoes.cartao}
                  href={plano.botao.href}
                  aria-labelledby={`plano-${plano.icone}-acao`}
                  aria-describedby={`plano-${plano.icone}-resumo`}
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 48 48"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    {icones[plano.icone]}
                  </svg>
                  <h3>{plano.nome}</h3>
                  <p className={cartoes.rotulo}>{plano.rotulo}</p>
                  <p className={cartoes.descricao} id={`plano-${plano.icone}-resumo`}>
                    {plano.descricao}
                  </p>
                  <span className={cartoes.acao} id={`plano-${plano.icone}-acao`}>
                    {plano.botao.rotulo}
                    <span className="sr-only"> para o plano {plano.nome}</span>{' '}
                    <svg
                      aria-hidden="true"
                      className="h-[17px] w-[17px] shrink-0 text-verde-limao"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M4 12h16m-7-7 7 7-7 7" />
                    </svg>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Secao>
    </>
  );
}
