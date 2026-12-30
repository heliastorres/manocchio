import { conteudo } from '../data/conteudo';
import Secao from './Secao';
import Botao from './Botao';

const { planos } = conteudo;

export default function Planos() {
  return (
    <>
      <Secao id={planos.id} fundo="cinza">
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

          <ul className="grid items-end gap-4 sm:grid-cols-2 lg:col-span-7">
            {planos.itens.map((plano) => (
              <li
                key={plano.nome}
                data-revelar
                className={[
                  'folha-suave flex flex-col p-8',
                  plano.destaque
                    ? 'bg-verde-limao text-verde-escuro sm:min-h-[27rem]'
                    : 'bg-verde-escuro text-branco sm:min-h-[21rem]',
                ].join(' ')}
              >
                <h3 className="font-titulo text-linha font-bold uppercase leading-none">
                  {plano.nome}
                </h3>
                {plano.selo && (
                  <p className="mt-3 flex items-center gap-2 font-titulo text-lg font-bold uppercase">
                    <span className="marcador"></span>
                    {plano.selo}
                  </p>
                )}
                <p className="mt-4 flex-1 text-lg">{plano.descricao}</p>
                <Botao
                  href={plano.botao.href}
                  variante={plano.destaque ? 'escuro' : 'primario'}
                  className="mt-8"
                >
                  {plano.botao.rotulo}
                </Botao>
              </li>
            ))}
          </ul>
        </div>
      </Secao>
    </>
  );
}
