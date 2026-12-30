import { conteudo } from '../data/conteudo';
import { comCaminhoBase } from '../data/caminho-base';
import Secao from './Secao';
import Foto from './Foto';

const { apresentacao } = conteudo;

export default function Apresentacao() {
  return (
    <>
      <Secao id={apresentacao.id} fundo="verde-escuro">
        <div className="grid items-center gap-12 md:grid-cols-12 md:gap-16">
          <div className="md:col-span-5" data-revelar>
            <Foto
              imagem={apresentacao.imagem}
              widths={[480, 720, 1000]}
              sizes="(min-width: 1280px) 480px, (min-width: 768px) 42vw, 100vw"
              className="folha aspect-[4/5] w-full object-cover"
            />
          </div>
          <div className="md:col-span-7">
            <h2 id="apresentacao-titulo" data-revelar className="titulo-secao">
              {apresentacao.titulo}
            </h2>
            <div className="mt-8 max-w-2xl space-y-5">
              {apresentacao.texto.map((p) => (
                <p key={p} data-revelar className="texto-corrido">
                  {p}
                </p>
              ))}
            </div>
            <a className="athlete-source" href={comCaminhoBase('/treinamento/metodologia')}>
              Conhecer a metodologia <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </Secao>
    </>
  );
}
