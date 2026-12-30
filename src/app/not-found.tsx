import { comCaminhoBase } from '../data/caminho-base';
export default function NotFound() {
  return (
    <main
      id="conteudo"
      tabIndex={-1}
      className="min-h-svh flex flex-col items-center justify-center gap-8 bg-verde-escuro text-branco p-8"
    >
      <p className="text-verde-limao">MANOCCHIO TEAM · 404</p>
      <h1 className="titulo-secao">Fora do percurso.</h1>
      <p>Esta página não existe. Volte ao início para encontrar seu treino.</p>
      <a href={comCaminhoBase('/')} className="botao bg-verde-limao text-verde-escuro">
        Voltar ao início
      </a>
    </main>
  );
}
