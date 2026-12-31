import { comCaminhoBase } from '../data/caminho-base';
import { conteudo, type IconeNumero, type Numero } from '../data/conteudo';
import { linkInterno } from '../data/link-interno';
import Botao from './Botao';
import Foto from './Foto';
import styles from './Chamada.module.css';

const { chamada, locais } = conteudo;

/** Traços dos símbolos da faixa de números, desenhados numa grade de 24 × 24. */
const tracosDoIcone: Record<IconeNumero, string> = {
  bandeira: 'M5 21V3M5 4C10 0 14 8 20 4V14C14 18 10 10 5 14',
  trofeu:
    'M7 3H17V9C17 13 15 15 12 15C9 15 7 13 7 9ZM7 5H3V7C3 10 5 12 8 12M17 5H21V7C21 10 19 12 16 12M12 15V20M8 21H16',
  medalha:
    'M9 10L4 3H9L12 8L15 3H20L15 10M18 15A6 6 0 1 1 6 15A6 6 0 1 1 18 15ZM12 13V17M10.8 14L12 13',
  localizacao:
    'M19.5 10C19.5 15.2 12 22 12 22C12 22 4.5 15.2 4.5 10A7.5 7.5 0 1 1 19.5 10ZM14.6 10A2.6 2.6 0 1 1 9.4 10A2.6 2.6 0 1 1 14.6 10Z',
};

function SimboloNumero({ icone, className }: { icone: IconeNumero; className: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d={tracosDoIcone[icone]} />
    </svg>
  );
}

export default function Chamada() {
  const numeros: Numero[] = [
    ...chamada.numeros,
    { valor: String(locais.itens.length), rotulo: chamada.locais, icone: 'localizacao' },
  ];

  return (
    <section id={chamada.id} aria-labelledby="chamada-titulo" className={styles.abertura}>
      <div className={styles.intro}>
        <div className={styles.mensagem}>
          <p className={styles.formato}>{chamada.formato}</p>
          <h1 id="chamada-titulo" className={`hero-title ${styles.headline}`}>
            {chamada.titulo} <span>{chamada.tituloDestaque}</span>
          </h1>
        </div>

        <figure className={styles.retrato}>
          <Foto
            imagem={chamada.imagem}
            sizes="(min-width: 1100px) and (min-height: 700px) and (max-height: 980px) min(46vw, calc(100svh - 303px)), (min-width: 1440px) 610px, (min-width: 760px) 46vw, min(440px, calc(90vw - 32px))"
            prioridade
            className={styles.foto}
          />
          <figcaption className={styles.legenda}>
            <a
              className={`anel-foco ${styles.perfil}`}
              href={comCaminhoBase(linkInterno(chamada.treinador.href))}
            >
              <span>
                <span className={styles.cargo}>{chamada.treinador.cargo}</span>
                <strong>{chamada.treinador.nome}</strong>
              </span>
              <span className={styles.setaPerfil} aria-hidden="true">
                ↗
              </span>
            </a>
          </figcaption>
        </figure>

        <div className={styles.convite}>
          {chamada.texto.map((paragrafo) => (
            <p key={paragrafo} className={styles.descricao}>
              {paragrafo}
            </p>
          ))}
          <div className={styles.acoes}>
            <Botao href={chamada.botaoPrincipal.href} className={styles.principal}>
              {chamada.botaoPrincipal.rotulo}
            </Botao>
            <a className={`anel-foco ${styles.secundario}`} href={chamada.botaoSecundario.href}>
              {chamada.botaoSecundario.rotulo}
            </a>
          </div>
        </div>

        <a className={`anel-foco ${styles.explorar}`} href={chamada.explorar.href}>
          {chamada.explorar.rotulo} <span aria-hidden="true">↓</span>
        </a>
      </div>

      <div className={styles.faixa}>
        <ul className={styles.numeros} role="list">
          {numeros.map(({ valor, rotulo, detalhe, icone, conquista }) => (
            <li key={rotulo} className={conquista ? styles.conquista : styles.equipe}>
              <span className={styles.indicador}>
                <strong>{valor}</strong>
                {!conquista && <SimboloNumero icone={icone} className={styles.icone} />}
              </span>
              <span className={styles.textoNumero}>
                <span className={styles.rotulo}>{rotulo}</span>
                {detalhe && <small>{detalhe}</small>}
              </span>
              {conquista && <SimboloNumero icone={icone} className={styles.simbolo} />}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
