import { conteudo } from '../data/conteudo';
import Secao from './Secao';

const { parceiros } = conteudo;

export default function Parceiros() {
  return (
    <>
      <Secao id={parceiros.id} fundo="verde-escuro">
        <div className="grid gap-12 md:grid-cols-12 md:gap-16">
          <h2 id="parceiros-titulo" data-revelar className="titulo-secao md:col-span-6">
            {parceiros.titulo}
          </h2>
          <div className="space-y-6 md:col-span-6">
            {parceiros.texto.map((p) => (
              <p key={p} data-revelar className="texto-corrido flex gap-5">
                <span
                  className="marcador mt-[0.55em] text-verde-limao text-xl"
                  aria-hidden="true"
                ></span>
                <span>{p}</span>
              </p>
            ))}
          </div>
        </div>
      </Secao>
    </>
  );
}
