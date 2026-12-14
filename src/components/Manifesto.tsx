import Foto from './Foto';
export default function Manifesto() {
  return (
    <section className="manifesto" aria-labelledby="manifesto-titulo">
      <div className="sport-strip" aria-hidden="true">
        <div className="sport-strip-position">
          <div data-drift-text>
            SWIM. BIKE. RUN. REPEAT. <span>SWIM. BIKE. RUN. REPEAT.</span> SWIM. BIKE. RUN. REPEAT.
          </div>
        </div>
      </div>
      <div className="manifesto-inner">
        <p className="section-kicker">NOS TREINOS</p>
        <h2 id="manifesto-titulo" className="manifesto-title" data-word-reveal>
          {'O dia a dia da equipe.'.split(' ').map((w, i) => (
            <span key={i}>{w} </span>
          ))}
        </h2>
        <div className="manifesto-gallery">
          <figure>
            <Foto
              imagem={{
                arquivo: 'equipe-ciclismo',
                alt: 'Equipe Manocchio reunida com suas bicicletas',
              }}
              sizes="(min-width:768px) 58vw,100vw"
              className="manifesto-wide"
            />
            <figcaption>ENCONTRO DA EQUIPE DE CICLISMO</figcaption>
          </figure>
          <figure>
            <Foto
              imagem={{
                arquivo: 'natacao-aguas',
                alt: 'Atleta de touca rosa nadando em piscina, fotografia da Manocchio',
              }}
              sizes="(min-width:768px) 32vw,100vw"
              className="manifesto-tall"
            />
            <figcaption>TREINO DE NATAÇÃO</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
