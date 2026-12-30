'use client';
import { useState, type FormEvent } from 'react';
import { conteudo } from '../data/conteudo';
export default function ContatoForm() {
  const [rascunho, setRascunho] = useState('');
  function preparar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const nome = String(data.get('nome')).trim();
    const email = String(data.get('email')).trim();
    const assunto = String(data.get('assunto')).trim();
    const mensagem = String(data.get('mensagem')).trim();
    if (!nome || !assunto || !mensagem) return;
    setRascunho(
      `${conteudo.contato.email.href}?subject=${encodeURIComponent(assunto)}&body=${encodeURIComponent(`Nome: ${nome}\nE-mail: ${email}\n\n${mensagem}`)}`,
    );
  }
  return (
    <form className="contact-form" onSubmit={preparar} onChange={() => setRascunho('')}>
      <h2 className="titulo-secao">Conte seu objetivo.</h2>
      <p>Preencha os campos para preparar um e-mail à equipe.</p>
      <label>
        Nome
        <input name="nome" autoComplete="name" required maxLength={100} />
      </label>
      <label>
        E-mail
        <input name="email" type="email" autoComplete="email" required maxLength={200} />
      </label>
      <label>
        Assunto
        <select name="assunto" required defaultValue="">
          <option value="" disabled>
            Selecione uma opção
          </option>
          <option>Quero começar a treinar</option>
          <option>Planos e valores</option>
          <option>Treinos presenciais</option>
          <option>Outra dúvida</option>
        </select>
      </label>
      <label>
        Mensagem
        <textarea name="mensagem" rows={5} required maxLength={3000} />
      </label>
      <button className="botao bg-verde-limao text-verde-escuro" type="submit">
        Preparar e-mail <span aria-hidden="true">↗</span>
      </button>
      <p className="form-note">
        O envio será feito pelo seu aplicativo de e-mail. Você poderá revisar a mensagem antes de
        enviar.
      </p>
      {rascunho && (
        <div role="status" className="form-status">
          <p>Seu rascunho está pronto. Abra o aplicativo para revisar e enviar.</p>
          <a className="text-link" href={rascunho}>
            Abrir e-mail ↗
          </a>
        </div>
      )}
    </form>
  );
}
