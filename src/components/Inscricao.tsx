import { conteudo } from '../data/conteudo';
import Secao from './Secao';
import Botao from './Botao';
import Foto from './Foto';

const { inscricao } = conteudo;

export default function Inscricao() {
  return (
    <>
      <Secao id={inscricao.id} fundo="verde-escuro">
        <h2 id="inscricao-titulo" data-revelar className="titulo-secao">
          {inscricao.titulo}
        </h2>
        <div className="mt-12 grid gap-12 md:mt-16 md:grid-cols-12 md:gap-16">
          <div className="md:col-span-4">
            <div data-revelar className="max-w-xs">
              <Foto
                imagem={inscricao.imagem}
                widths={[240, 418]}
                sizes="(min-width: 768px) 320px, 70vw"
                className="folha aspect-square w-full object-cover"
              />
            </div>
            {inscricao.texto.map((p) => (
              <p key={p} data-revelar className="texto-corrido mt-8">
                {p}
              </p>
            ))}
          </div>
          <div className="md:col-span-8">
            <h3 data-revelar className="font-titulo text-linha font-bold uppercase leading-none">
              {inscricao.passosTitulo}
            </h3>
            <ol className="mt-8 list-decimal space-y-5 pl-8 marker:font-titulo marker:font-bold">
              {inscricao.passos.map((passo) => (
                <li key={passo} data-revelar className="texto-corrido pl-2">
                  {passo}
                </li>
              ))}
            </ol>
            <div data-revelar className="mt-10">
              <Botao href={inscricao.botao.href} variante="claro">
                {inscricao.botao.rotulo}
              </Botao>
            </div>
          </div>
        </div>
      </Secao>
    </>
  );
}
