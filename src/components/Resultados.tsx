
import { conteudo } from '../data/conteudo';
import Secao from './Secao';
import Foto from './Foto';

const { resultados } = conteudo;

export default function Resultados() { return (<>



<Secao id={resultados.id} fundo="cinza">
  <div className="grid items-center gap-12 md:grid-cols-12 md:gap-16">
    <div className="md:col-span-5">
      <h2 id="resultados-titulo" data-revelar className="titulo-secao">{resultados.titulo}</h2>
      <div className="mt-8 space-y-5">
        {resultados.texto.map((p) => <p key={p} data-revelar className="texto-corrido">{p}</p>)}
      </div>
    </div>
    <div className="md:col-span-7" data-revelar>

      <div data-paralaxe className="folha aspect-[4/3] w-full overflow-hidden">
        <Foto
          imagem={resultados.imagem}
          widths={[640, 1000, 1400]}
          sizes="(min-width: 1280px) 720px, (min-width: 768px) 58vw, 100vw"
          className="h-full w-full object-cover "
        />
      </div>
    </div>
  </div>
</Secao>



</>); }
