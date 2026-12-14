'use client';
import { useEffect, useRef, useState } from 'react';
import Foto from './Foto';
const fotos = [
  { arquivo: 'equipe-ciclismo', alt: 'Equipe Manocchio reunida para um treino de ciclismo' },
  { arquivo: 'atleta-corrida', alt: 'Atleta da equipe correndo na pista' },
  { arquivo: 'natacao-aguas', alt: 'Natação em águas abertas' },
  { arquivo: 'treino-natacao', alt: 'Treinamento de natação da equipe' },
  { arquivo: 'guilherme-manocchio', alt: 'Guilherme Manocchio' },
  { arquivo: 'upx-piscina', alt: 'Piscina da UPX Sports' },
];
export default function Galeria() {
  const [atual, setAtual] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const origem = useRef<HTMLButtonElement | null>(null);
  function fechar() {
    dialog.current?.close();
    setAtual(null);
    origem.current?.focus();
  }
  function mover(n: number) {
    setAtual((i) => (i === null ? 0 : (i + n + fotos.length) % fotos.length));
  }
  useEffect(() => {
    if (atual === null) return;
    const old = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = old;
    };
  }, [atual]);
  return (
    <section className="gallery-section" aria-labelledby="galeria-titulo">
      <p className="section-kicker">REGISTROS DA EQUIPE</p>
      <h2 id="galeria-titulo" className="titulo-secao">
        É melhor quando é junto.
      </h2>
      <div className="photo-gallery">
        {fotos.map((foto, i) => (
          <button
            key={foto.arquivo}
            aria-label={'Ampliar foto: ' + foto.alt}
            onClick={(e) => {
              origem.current = e.currentTarget;
              setAtual(i);
              dialog.current?.showModal();
            }}
          >
            <Foto imagem={foto} sizes="(min-width: 900px) 30vw, 50vw" className="gallery-photo" />
            <span aria-hidden="true">↗</span>
          </button>
        ))}
      </div>
      <dialog
        className="photo-dialog"
        ref={dialog}
        data-lenis-prevent
        aria-label="Fotos da equipe"
        onCancel={(e) => {
          e.preventDefault();
          fechar();
        }}
        onClose={() => setAtual(null)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') {
            e.preventDefault();
            mover(1);
          }
          if (e.key === 'ArrowLeft') {
            e.preventDefault();
            mover(-1);
          }
        }}
      >
        <button onClick={fechar} className="gallery-close" aria-label="Fechar foto">
          ×
        </button>
        {atual !== null && (
          <>
            <Foto imagem={fotos[atual]} sizes="90vw" prioridade className="gallery-expanded" />
            <div className="gallery-controls">
              <button onClick={() => mover(-1)} aria-label="Foto anterior">
                ←
              </button>
              <p aria-live="polite">
                {atual + 1} / {fotos.length} · {fotos[atual].alt}
              </p>
              <button onClick={() => mover(1)} aria-label="Próxima foto">
                →
              </button>
            </div>
          </>
        )}
      </dialog>
    </section>
  );
}
