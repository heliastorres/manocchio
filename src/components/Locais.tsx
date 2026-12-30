import { comCaminhoBase } from '../data/caminho-base';
import { linkInterno } from '../data/link-interno';

import { conteudo } from '../data/conteudo';
import Secao from './Secao';
import Foto from './Foto';
import IconeAnimado from './IconeAnimado';

const { locais } = conteudo;

export default function Locais() {
  return (
    <>
      <Secao id={locais.id} fundo="branco">
        <h2 id="locais-titulo" data-revelar className="titulo-secao">
          {locais.titulo}
        </h2>

        <div className="mt-12 grid gap-10 md:mt-16 md:grid-cols-12 md:gap-16">
          <ul id="locais-lista" className="md:col-span-7">
            {locais.itens.map((local, i) => (
              <li
                key={local.nome}
                data-revelar
                data-local={i}
                className="locais-linha py-6 first:pt-0 md:py-8"
              >
                <div className="md:hidden">
                  {local.imagem ? (
                    <Foto
                      imagem={local.imagem}
                      widths={[400, 640, 900]}
                      sizes="100vw"
                      className="folha-suave mb-5 aspect-[4/3] w-full object-cover"
                    />
                  ) : (
                    <div
                      className="folha-suave mb-5 flex aspect-[4/3] w-full items-center justify-center bg-verde-limao p-4 text-center font-titulo text-3xl font-bold uppercase text-verde-escuro"
                      aria-hidden="true"
                    >
                      {local.nome}
                    </div>
                  )}
                </div>
                <h3 className="locais-nome flex items-center gap-4 font-titulo text-linha font-bold uppercase leading-none transition-opacity duration-200">
                  <span className="marcador text-verde-claro"></span>
                  {local.nome}
                </h3>
                <p className="texto-corrido mt-2 pl-[calc(0.7em+1rem)]">{local.complemento}</p>
                <a
                  href={comCaminhoBase(linkInterno(local.href))}
                  target={linkInterno(local.href).startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className="mt-1 ml-[calc(0.7em+1rem)] inline-flex min-h-11 items-center gap-2 text-lg font-bold text-verde-claro hover:text-verde-escuro focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-verde-claro"
                >
                  <IconeAnimado nome="pino" size={22} />
                  <span className="underline underline-offset-4">
                    {locais.textoLink}
                    <span className="sr-only"> ({local.nome})</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden md:col-span-5 md:block" data-revelar>
            <div className="sticky top-28">
              <div
                className="folha relative aspect-[4/5] w-full overflow-hidden bg-verde-escuro"
                aria-hidden="true"
              >
                {locais.itens.map((local, i) => (
                  <div
                    key={local.nome}
                    data-previa={i}
                    className={[
                      'absolute inset-0 transition-opacity duration-[240ms]',
                      i === 0 ? 'z-10 opacity-100' : 'opacity-0',
                    ].join(' ')}
                  >
                    {local.imagem ? (
                      <Foto
                        imagem={local.imagem}
                        widths={[480, 720, 900]}
                        sizes="(min-width: 1280px) 480px, 40vw"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-verde-limao p-8 text-center font-titulo text-3xl font-bold uppercase text-verde-escuro">
                        {local.nome}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Secao>
    </>
  );
}
