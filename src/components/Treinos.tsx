import { conteudo } from '../data/conteudo';
import { comCaminhoBase } from '../data/caminho-base';
import { linkInterno } from '../data/link-interno';
import IconeAnimado from './IconeAnimado';
import cartoes from './Cartoes.module.css';
import styles from './Treinos.module.css';

const { treinos } = conteudo;
const simbolos = {
  Triathlon: (
    <>
      <path d="m7 31 16-23 17 23M14 31l9-13 10 13" />
      <path d="M6 38c4 0 5-3 9-3s5 3 9 3 5-3 9-3 5 3 9 3" />
    </>
  ),
  Corrida: (
    <>
      <circle cx="29" cy="8" r="3.3" />
      <path d="m12 19 6-5 8 1 6 7 7 1m-14-8-6 12 8 5-4 10m-4-15-6 6H5" />
    </>
  ),
  Ciclismo: (
    <>
      <circle cx="11" cy="31" r="8" />
      <circle cx="37" cy="31" r="8" />
      <path d="m11 31 10-15 7 15H11m17 0 6-17-3-5h-5m-9 7h7" />
    </>
  ),
  Natação: (
    <>
      <circle cx="34" cy="20" r="3.5" />
      <path d="m8 28 10-7 8 5m-8-5 8-9-10-5M4 32q5-5 10 0t10 0 10 0 10 0M4 39q5-5 10 0t10 0 10 0 10 0" />
    </>
  ),
};

export default function Treinos() {
  return (
    <section id={treinos.id} className={styles.section} aria-labelledby="treinos-titulo">
      <div className={styles.inner}>
        <header className={styles.header}>
          <div>
            <p className={styles.eyebrow}>{treinos.rotuloModalidades}</p>
            <h2 id="treinos-titulo">{treinos.titulo}</h2>
          </div>
          <div className={styles.intro}>
            {treinos.texto.map((paragrafo) => (
              <p key={paragrafo}>{paragrafo}</p>
            ))}
          </div>
        </header>
        <ul className={`${cartoes.grade} ${styles.cards}`}>
          {treinos.modalidades.map(({ rotulo, href, foco, descricao }) => (
            <li key={rotulo}>
              <a
                className={cartoes.cartao}
                href={comCaminhoBase(linkInterno(href))}
                aria-labelledby={`planos-de-${rotulo}`}
                aria-describedby={`resumo-${rotulo}`}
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
                  {simbolos[rotulo as keyof typeof simbolos]}
                </svg>
                <h3>{rotulo}</h3>
                <p className={cartoes.rotulo}>{foco}</p>
                <p className={cartoes.descricao} id={`resumo-${rotulo}`}>
                  {descricao}
                </p>
                <span className={cartoes.acao} id={`planos-de-${rotulo}`}>
                  Conhecer planos<span className="sr-only"> de {rotulo}</span>{' '}
                  <IconeAnimado nome="seta" size={17} />
                </span>
              </a>
            </li>
          ))}
        </ul>
        <p className={styles.duathlon}>
          Prefere combinar corrida e ciclismo?{' '}
          <a href={comCaminhoBase(linkInterno(treinos.duathlon.href))}>
            {treinos.duathlon.rotulo}
            <span aria-hidden="true"> ↗</span>
          </a>
        </p>
      </div>
    </section>
  );
}
