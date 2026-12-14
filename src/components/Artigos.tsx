'use client';
import { comCaminhoBase } from '../data/caminho-base';
import { useState } from 'react';
import Image from 'next/image';
import artigos from '../data/artigos.json';
export default function Artigos() {
  const [filtro, setFiltro] = useState('Todos');
  const [busca, setBusca] = useState('');
  const normal = (s: string) =>
    s
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase();
  const visiveis = artigos.filter(
    (a) =>
      (filtro === 'Todos' || a.category === filtro) &&
      normal(a.title + ' ' + a.summary).includes(normal(busca)),
  );
  return (
    <>
      <div className="journal-tools">
        <div className="filter-list" aria-label="Filtrar artigos">
          {['Todos', 'Treinamento', 'Corrida', 'Ciclismo'].map((f) => (
            <button key={f} aria-pressed={f === filtro} onClick={() => setFiltro(f)}>
              {f}
            </button>
          ))}
        </div>
        <label className="search-label">
          Buscar artigos
          <input
            type="search"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            placeholder="O que você quer explorar?"
          />
        </label>
      </div>
      <p className="journal-count" role="status">
        {visiveis.length} artigos encontrados
      </p>
      <div className="journal-grid">
        {visiveis.map((a) => (
          <a className="journal-card" href={comCaminhoBase('/' + a.slug)} key={a.slug}>
            <div className="journal-image">
              {a.image ? (
                <Image
                  src={comCaminhoBase(a.image)}
                  alt={`Imagem original do artigo ${a.title}`}
                  fill
                  sizes="(min-width: 900px) 40vw, 100vw"
                />
              ) : (
                <div className="journal-wordmark" aria-hidden="true">
                  VIVER.
                  <br />
                  APRENDER.
                  <br />
                  EVOLUIR.
                </div>
              )}
            </div>
            <p className="section-kicker">
              {a.category} / {a.date}
            </p>
            <h3>{a.title}</h3>
            <p>{a.summary}</p>
            <span className="text-link">
              Explorar artigo <span aria-hidden="true">↗</span>
            </span>
          </a>
        ))}
      </div>
      {!visiveis.length && (
        <div className="empty-state">
          <h3>Nenhum artigo encontrado.</h3>
          <p>Tente outro termo ou explore todos os temas.</p>
          <button
            onClick={() => {
              setFiltro('Todos');
              setBusca('');
            }}
            className="text-link"
          >
            Limpar filtros
          </button>
        </div>
      )}
    </>
  );
}
