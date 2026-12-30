import { conteudo } from '../data/conteudo';
import Secao from './Secao';

const { comunicacao } = conteudo;

export default function Comunicacao() {
  return (
    <>
      <Secao id={comunicacao.id} fundo="verde-escuro">
        <h2 id="comunicacao-titulo" data-revelar className="titulo-secao">
          {comunicacao.titulo}
        </h2>
        <div className="mt-12 grid gap-8 md:mt-16 md:grid-cols-2 md:gap-16">
          {comunicacao.texto.map((p) => (
            <p key={p} data-revelar className="texto-corrido">
              {p}
            </p>
          ))}
        </div>
      </Secao>
    </>
  );
}
