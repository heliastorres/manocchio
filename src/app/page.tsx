import { notFound } from 'next/navigation';
import Manifesto from '../components/Manifesto';
import Cabecalho from '../components/Cabecalho';
import Chamada from '../components/Chamada';
import Apresentacao from '../components/Apresentacao';
import Treinos from '../components/Treinos';
import Planos from '../components/Planos';
import Anamnese from '../components/Anamnese';
import Comunicacao from '../components/Comunicacao';
import Resultados from '../components/Resultados';
import Inscricao from '../components/Inscricao';
import Parceiros from '../components/Parceiros';
import Locais from '../components/Locais';
import Rodape from '../components/Rodape';
import WhatsappFlutuante from '../components/WhatsappFlutuante';
import MotionEnhancements from '../components/MotionEnhancements';
export default function Home() {
  // QUEBRA PROPOSITAL (PR de teste do CI): a home passa a responder 404.
  notFound();
  return (
    <>
      <Cabecalho />
      <main id="conteudo" tabIndex={-1}>
        <Chamada />
        <Treinos />
        <Apresentacao />
        <Resultados />
        <Manifesto />
        <Planos />
        <Anamnese />
        <Comunicacao />
        <Inscricao />
        <Parceiros />
        <Locais />
      </main>
      <Rodape />
      <WhatsappFlutuante />
      <MotionEnhancements />
    </>
  );
}
