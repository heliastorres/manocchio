import { conteudo } from '../data/conteudo';
import Secao from './Secao';

const { anamnese } = conteudo;

export default function Anamnese() {
  return (
    <>
      <Secao id={anamnese.id} fundo="verde-escuro">
        <div className="grid gap-12 md:grid-cols-12 md:gap-16">
          <div className="md:col-span-6">
            <h2 id="anamnese-titulo" data-revelar className="titulo-secao">
              {anamnese.titulo}
            </h2>
          </div>
          <div className="space-y-8 md:col-span-6">
            {anamnese.texto.map((p) => (
              <div key={p} data-revelar className="flex gap-5">
                <span
                  className="marcador mt-[0.55em] text-verde-limao text-xl"
                  aria-hidden="true"
                ></span>
                <p className="texto-corrido">{p}</p>
              </div>
            ))}
          </div>
        </div>
      </Secao>
    </>
  );
}
