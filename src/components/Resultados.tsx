import { conteudo } from '../data/conteudo';
import Foto from './Foto';
import IconeAnimado from './IconeAnimado';
import Secao from './Secao';

const { resultados } = conteudo;

export default function Resultados() {
  return (
    <Secao id={resultados.id} fundo="verde-escuro">
      <article className="athlete-story">
        <Foto
          imagem={resultados.imagem}
          sizes="(min-width: 768px) 54vw, 100vw"
          className="athlete-story-photo"
        />
        <div>
          <p className="athlete-event">{resultados.prova}</p>
          <h2 id="resultados-titulo" className="titulo-secao">
            {resultados.titulo}
          </h2>
          <p className="athlete-result">{resultados.colocacao}</p>
          {resultados.texto.map((paragrafo) => (
            <p key={paragrafo} className="texto-corrido">
              {paragrafo}
            </p>
          ))}
          <a
            className="athlete-source"
            href={resultados.relato.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            {resultados.relato.rotulo} <IconeAnimado nome="seta" size={18} />
          </a>
        </div>
      </article>
    </Secao>
  );
}
