import {comCaminhoBase} from '../data/caminho-base';
import {linkInterno} from '../data/link-interno';

import { conteudo } from '../data/conteudo';
import Secao from './Secao';
import IconeAnimado from './IconeAnimado';

const { treinos } = conteudo;

export default function Treinos() { return (<>



<Secao id={treinos.id} fundo="verde">
  <div className="grid gap-12 md:grid-cols-12 md:gap-16">
    <div className="md:col-span-6">
      <h2 id="treinos-titulo" data-revelar className="titulo-secao">{treinos.titulo}</h2>
      <div className="mt-8 max-w-xl space-y-5">
        {treinos.texto.map((p) => <p key={p} data-revelar className="texto-corrido">{p}</p>)}
      </div>
    </div>
    <div className="md:col-span-6 md:pt-4">
      <h3 data-revelar className="font-titulo text-xl font-bold uppercase tracking-wide">{treinos.rotuloModalidades}</h3>
      <ul className="lista-modalidades mt-4">
        {
          treinos.modalidades.map((m) => (
            <li key={m.rotulo} data-revelar>
              <a
                href={comCaminhoBase(linkInterno(m.href))}
                target={linkInterno(m.href).startsWith('http') ? '_blank' : undefined}
                rel={linkInterno(m.href).startsWith('http') ? 'noopener noreferrer' : undefined}
                className="group flex items-center justify-between gap-4 py-3 font-titulo text-linha font-bold uppercase leading-none focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-preto"
              >
                <span className="flex items-center gap-4">
                  <span className="marcador transition-transform duration-300 group-hover:rotate-90"></span>
                  {m.rotulo}
                </span>
                <IconeAnimado  nome="seta" size={30} />
              </a>
            </li>
          ))
        }
      </ul>
    </div>
  </div>
</Secao>



</>); }
