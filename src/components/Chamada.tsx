import {conteudo} from '../data/conteudo';
import Foto from './Foto';
import Botao from './Botao';
export default function Chamada(){return <section id="inicio" aria-labelledby="chamada-titulo" className="hero hero-cinematic">
 <div className="hero-visual"><Foto imagem={{arquivo:'atleta-corrida',alt:'Atleta da Manocchio correndo na pista, com uniforme verde'}} sizes="100vw" prioridade className="hero-background"/></div><div className="hero-shade" aria-hidden="true"/>
 <div className="hero-content"><p className="eyebrow hero-enter"><span className="status-dot"/> CURITIBA · ONDE O SEU PRÓXIMO PASSO COMEÇA</p><h1 id="chamada-titulo" className="hero-title"><span className="title-line">MAIS QUE</span><span className="title-line">UM ESPORTE.</span><span className="title-line title-outline">SEU ESTILO</span><span className="title-line title-outline">DE VIDA.</span></h1><div className="hero-copy"><p>Um treino com propósito.<br/>Uma equipe que vai com você.</p><Botao href={conteudo.contato.whatsapp.href}>Encontre seu próximo desafio</Botao><a className="hero-secondary anel-foco" href="#treinos">Conheça as modalidades <span aria-hidden="true">↘</span></a></div></div>
 <div className="hero-index"><span>01 / MANOCCHIO TEAM</span><a href="#apresentacao" className="anel-foco">ROLE PARA DESCOBRIR <span aria-hidden="true">↓</span></a></div><span className="hero-side-note" aria-hidden="true">MOVIMENTO É O NOSSO PONTO DE PARTIDA.</span>
 </section>}
