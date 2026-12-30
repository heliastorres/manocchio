'use client';

import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { usePathname } from 'next/navigation';
import { comCaminhoBase } from '../data/caminho-base';
import { navegacaoCabecalho } from '../data/navegacao';
import { conteudo } from '../data/conteudo';
import Marca from './Marca';
import Botao from './Botao';
import WhatsappFlutuante from './WhatsappFlutuante';

function MenuLinks({
  pathname,
  movel = false,
  aoNavegar,
}: {
  pathname: string;
  movel?: boolean;
  aoNavegar?: () => void;
}) {
  const links = useRef<HTMLUListElement>(null);

  useEffect(() => {
    if (movel) return;

    function fecharFora(event: PointerEvent) {
      links.current?.querySelectorAll('details[open]').forEach((grupo) => {
        if (event.target instanceof Node && !grupo.contains(event.target)) {
          grupo.removeAttribute('open');
        }
      });
    }

    document.addEventListener('pointerdown', fecharFora);
    return () => document.removeEventListener('pointerdown', fecharFora);
  }, [movel]);

  function fecharGrupo(event: KeyboardEvent<HTMLDetailsElement>) {
    if (event.key !== 'Escape' || !event.currentTarget.open) return;
    event.preventDefault();
    event.stopPropagation();
    event.currentTarget.open = false;
    event.currentTarget.querySelector('summary')?.focus();
  }

  function link(item: { href: string; rotulo: string }) {
    return (
      <a
        href={comCaminhoBase(item.href)}
        onClick={(event) => {
          if (aoNavegar) {
            aoNavegar();
          } else {
            event.currentTarget.closest('details')?.removeAttribute('open');
          }
        }}
        aria-current={pathname === item.href ? 'page' : undefined}
      >
        {item.rotulo}
      </a>
    );
  }

  return (
    <ul ref={links} className="nav-links">
      {navegacaoCabecalho.map((item) => (
        <li key={item.href}>
          {item.filhos ? (
            <details
              className="nav-group"
              name={movel ? 'grupos-moveis' : 'grupos-desktop'}
              onKeyDown={fecharGrupo}
              data-atual={item.filhos.some((filho) => filho.href === pathname) || undefined}
              onBlur={(event) => {
                if (
                  !movel &&
                  event.relatedTarget &&
                  !event.currentTarget.contains(event.relatedTarget)
                ) {
                  event.currentTarget.open = false;
                }
              }}
            >
              <summary>
                {item.rotulo}
                <span className="nav-chevron" aria-hidden="true" />
              </summary>
              <ul className="nav-submenu">
                {item.filhos.map((filho) => (
                  <li key={filho.href}>{link(filho)}</li>
                ))}
              </ul>
            </details>
          ) : (
            link(item)
          )}
        </li>
      ))}
    </ul>
  );
}

export default function Cabecalho() {
  const pathname = usePathname().replace(/\/$/, '') || '/';
  const [aberto, setAberto] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (!aberto) return;
    const desktop = matchMedia('(min-width: 1200px)');
    const fecharNoDesktop = () => {
      if (desktop.matches) dialog.current?.close();
    };
    desktop.addEventListener('change', fecharNoDesktop);
    return () => desktop.removeEventListener('change', fecharNoDesktop);
  }, [aberto]);

  function abrir() {
    dialog.current?.showModal();
    setAberto(true);
  }

  function fechar() {
    dialog.current?.close();
  }

  function manterFoco(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key !== 'Tab') return;
    const itens = Array.from(
      event.currentTarget.querySelectorAll<HTMLElement>('button, a[href], summary'),
    ).filter((item) => item.getClientRects().length > 0);
    const primeiro = itens[0];
    const ultimo = itens.at(-1);
    if (event.shiftKey && document.activeElement === primeiro) {
      event.preventDefault();
      ultimo?.focus();
    } else if (!event.shiftKey && document.activeElement === ultimo) {
      event.preventDefault();
      primeiro?.focus();
    }
  }

  const inscricao = comCaminhoBase('/#inscricao');

  return (
    <>
      <header className="site-header">
        <div className="nav-shell vidro">
          <a
            href={comCaminhoBase('/')}
            className="brand anel-foco"
            aria-label="Manocchio Team — início"
          >
            <Marca />
          </a>
          <nav className="desktop-nav" aria-label="Menu principal">
            <MenuLinks pathname={pathname} />
          </nav>
          <div className="nav-actions">
            <WhatsappFlutuante noCabecalho />
            <a className="nav-cta anel-foco" href={inscricao}>
              Faça parte <span aria-hidden="true">↗</span>
            </a>
            <button
              type="button"
              onClick={abrir}
              className="menu-toggle anel-foco"
              aria-label="Abrir menu"
              aria-expanded={aberto}
              aria-controls="menu-movel"
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>
      <dialog
        ref={dialog}
        id="menu-movel"
        data-lenis-prevent
        className="mobile-menu"
        onKeyDown={manterFoco}
        onClose={() => setAberto(false)}
        aria-label="Navegação"
      >
        <div className="mobile-menu-top">
          <Marca />
          <button
            type="button"
            onClick={fechar}
            className="menu-close anel-foco"
            aria-label="Fechar menu"
          >
            ×
          </button>
        </div>
        <nav aria-label="Menu principal móvel">
          <MenuLinks pathname={pathname} movel aoNavegar={fechar} />
        </nav>
        <div className="mobile-menu-actions">
          <a className="botao bg-verde-limao text-verde-escuro" href={inscricao} onClick={fechar}>
            Faça parte <span aria-hidden="true">↗</span>
          </a>
          <Botao href={conteudo.contato.whatsapp.href} variante="secundario">
            Falar com a equipe
          </Botao>
        </div>
      </dialog>
    </>
  );
}
