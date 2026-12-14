import { comCaminhoBase } from '../data/caminho-base';
import { conteudo } from '../data/conteudo';
import { linkInterno } from '../data/link-interno';
import Botao from './Botao';
import Foto from './Foto';
import styles from './Chamada.module.css';

const { chamada, locais } = conteudo;

export default function Chamada() {
  const numeros = [
    ...chamada.numeros,
    { valor: String(locais.itens.length), rotulo: chamada.locais },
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
          {numeros.map(({ valor, rotulo, detalhe }) => (
            <li key={rotulo}>
              <strong>{valor}</strong>
              <span>{rotulo}</span>
              {detalhe && <small>{detalhe}</small>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
