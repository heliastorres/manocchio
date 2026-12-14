'use client';
import { comCaminhoBase } from '../data/caminho-base';
import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { usePathname } from 'next/navigation';
import { navegacao } from '../data/navegacao';
import { conteudo } from '../data/conteudo';
import Marca from './Marca';
import Botao from './Botao';
import WhatsappFlutuante from './WhatsappFlutuante';
export default function Cabecalho() {
  const pathname = usePathname().replace(/\/$/, '') || '/';
  const [aberto, setAberto] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!aberto) return;
    const old = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const media = matchMedia('(min-width: 1200px)');
    const close = () => {
      if (media.matches) {
        dialog.current?.close();
        setAberto(false);
      }
    };
    media.addEventListener('change', close);
    return () => {
      document.body.style.overflow = old;
      media.removeEventListener('change', close);
    };
  }, [aberto]);
  function fechar() {
    dialog.current?.close();
    setAberto(false);
    toggle.current?.focus();
  }
  function foco(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key !== 'Tab') return;
    const items = Array.from(event.currentTarget.querySelectorAll<HTMLElement>('button,a[href]'));
    const first = items[0],
      last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last?.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first?.focus();
    }
  }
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
            {navegacao.map((item) => (
              <div className="nav-group" key={item.href}>
                <a
                  href={comCaminhoBase(item.href)}
                  aria-current={pathname === item.href ? 'page' : undefined}
                >
                  {item.rotulo}
                  {item.filhos && <span aria-hidden="true"> ⌄</span>}
                </a>
                {item.filhos && (
                  <div className="nav-submenu">
                    {item.filhos.map((f) => (
                      <a
                        href={comCaminhoBase(f.href)}
                        key={f.href}
                        aria-current={pathname === f.href ? 'page' : undefined}
                      >
                        {f.rotulo}
                        <span aria-hidden="true">↗</span>
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>
          <div className="nav-actions">
            <WhatsappFlutuante noCabecalho />
            <a className="nav-cta anel-foco" href={comCaminhoBase('/#inscricao')}>
              Faça parte <span aria-hidden="true">↗</span>
            </a>
            <button
              ref={toggle}
              onClick={() => {
                dialog.current?.showModal();
                setAberto(true);
              }}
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
        onKeyDown={foco}
        onCancel={() => setAberto(false)}
        onClose={() => setAberto(false)}
        aria-label="Navegação"
      >
        <div className="mobile-menu-top">
          <Marca />
          <button onClick={fechar} className="menu-close anel-foco" aria-label="Fechar menu">
            ×
          </button>
        </div>
        <nav aria-label="Menu principal móvel">
          <a href={comCaminhoBase('/')} onClick={fechar}>
            <span>00</span>Início<span aria-hidden="true">↗</span>
          </a>
          {navegacao.map((item, i) => (
            <div key={item.href}>
              <a
                href={comCaminhoBase(item.href)}
                onClick={fechar}
                aria-current={pathname === item.href ? 'page' : undefined}
                style={{ animationDelay: `${i * 35}ms` }}
              >
                <span>0{i + 1}</span>
                {item.rotulo}
                <span aria-hidden="true">↗</span>
              </a>
              {item.filhos && (
                <div className="mobile-submenu">
                  {item.filhos.map((f) => (
                    <a href={comCaminhoBase(f.href)} key={f.href} onClick={fechar}>
                      {f.rotulo}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
        <Botao href={conteudo.contato.whatsapp.href}>Falar com a equipe</Botao>
        <p>Esporte que transforma a rotina.</p>
      </dialog>
    </>
  );
}
