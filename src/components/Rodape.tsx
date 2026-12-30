import { comCaminhoBase } from '../data/caminho-base';

import { navegacao } from '../data/navegacao';
import Marca from './Marca';
import { conteudo } from '../data/conteudo';

const { contato, rodape } = conteudo;
const classeLink =
  'inline-flex min-h-11 items-center underline underline-offset-4 transition-colors hover:text-verde-limao focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-branco md:min-h-0';

export default function Rodape() {
  return (
    <>
      <footer
        id={contato.id}
        aria-label={rodape.rotuloAcessibilidade}
        className="overflow-hidden bg-verde-escuro text-branco"
      >
        <div className="mx-auto max-w-7xl px-4 pb-[calc(2rem+var(--altura-blur-base))] pt-20 md:px-8 md:pt-28">
          <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-3 lg:gap-16">
            <div className="min-w-0 md:col-span-2 lg:col-span-1">
              <Marca />
              <p className="mt-6 text-lg">{contato.endereco}</p>
            </div>
            <div className="min-w-0">
              <h2 className="font-titulo text-linha font-bold uppercase leading-none">
                {contato.titulo}
              </h2>
              <ul className="mt-6 text-lg md:space-y-3">
                <li>
                  <a className={classeLink} href={contato.email.href}>
                    <span className="min-w-0 [overflow-wrap:anywhere]">{contato.email.rotulo}</span>
                  </a>
                </li>
                {contato.telefones.map((t) => (
                  <li key={t.href}>
                    <a className={classeLink} href={t.href}>
                      {t.rotulo}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    className={classeLink}
                    href={contato.whatsapp.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {contato.whatsapp.rotulo}
                  </a>
                </li>
              </ul>
            </div>
            <div className="min-w-0">
              <h2 className="font-titulo text-linha font-bold uppercase leading-none">
                {contato.redesTitulo}
              </h2>
              <ul className="mt-6 text-lg md:space-y-3">
                {contato.redes.map((r) => (
                  <li key={r.href}>
                    <a
                      className={classeLink}
                      href={r.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {r.rotulo}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <svg
            viewBox="0 0 1000 190"
            className="mt-20 w-full text-verde-limao md:mt-28"
            aria-hidden="true"
            focusable="false"
          >
            <text
              x="0"
              y="170"
              textLength="1000"
              lengthAdjust="spacingAndGlyphs"
              fill="currentColor"
              fontFamily="'Roboto Condensed', sans-serif"
              fontWeight="700"
              fontSize="230"
            >
              MANOCCHIO
            </text>
          </svg>

          <nav aria-label="Explorar o site" className="footer-pages">
            {navegacao.map((n) => (
              <a key={n.href} href={comCaminhoBase(n.href)}>
                {n.rotulo}
              </a>
            ))}
          </nav>
          <div className="mt-10 flex flex-col gap-2 text-base sm:flex-row sm:justify-between">
            <p>{rodape.copyright}</p>
            <a
              className={classeLink}
              href={rodape.politica.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {rodape.politica.rotulo}
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
