import { comCaminhoBase } from '../data/caminho-base';
import Image from 'next/image';
import Foto from './Foto';
import Botao from './Botao';
import Cabecalho from './Cabecalho';
import Rodape from './Rodape';
import MotionEnhancements from './MotionEnhancements';
import WhatsappFlutuante from './WhatsappFlutuante';
import ContatoForm from './ContatoForm';
import Artigos from './Artigos';
import Galeria from './Galeria';
import PlanosModalidade from './PlanosModalidade';
import { catalogoPlanos } from '../data/planos-modalidades';
import { conteudo } from '../data/conteudo';
import { modalidades, espacos } from '../data/navegacao';
import paginas from '../data/paginas.json';
import artigos from '../data/artigos.json';
import parceiros from '../data/parceiros-oficiais.json';
export type Pagina = (typeof paginas)[number];
type Artigo = (typeof artigos)[number];
function Cards({ items }: { items: typeof modalidades }) {
  return (
    <div className="destination-grid">
      {items.map((item, i) => (
        <a
          className="destination-card"
          key={item.href}
          href={comCaminhoBase(item.href)}
          data-revelar
        >
          <Foto
            imagem={{ arquivo: item.foto, alt: item.rotulo + ' — Manocchio Team' }}
            sizes="(min-width: 900px) 40vw, 100vw"
            className="destination-photo"
          />
          <div className="destination-copy">
            <span className="section-kicker">0{i + 1} / EXPLORE</span>
            <h3>
              {item.rotulo}
              <span aria-hidden="true">↗</span>
            </h3>
            <p>{item.texto}</p>
          </div>
        </a>
      ))}
    </div>
  );
}
export function Shell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Cabecalho />
      <main id="conteudo" tabIndex={-1}>
        {children}
      </main>
      <Rodape />
      <div className="scroll-blur" aria-hidden="true" />
      <WhatsappFlutuante />
      <MotionEnhancements />
    </>
  );
}
function NextSteps({ slugs }: { slugs: string[] }) {
  return (
    <section className="inner-next" aria-labelledby="proximo-titulo">
      <div className="inner-container">
        <p className="section-kicker">CONTINUE EM MOVIMENTO</p>
        <h2 id="proximo-titulo" className="titulo-secao">
          Seu próximo passo.
        </h2>
        <div className="next-links">
          {slugs.map((slug) => {
            const p = paginas.find((p) => p.slug === slug);
            return (
              p && (
                <a key={slug} href={comCaminhoBase('/' + slug)}>
                  <span>{p.kicker}</span>
                  <span aria-hidden="true">↗</span>
                </a>
              )
            );
          })}
        </div>
      </div>
    </section>
  );
}
const modalidadesComPrecos = [
  { nome: 'Triathlon e duathlon online', slug: 'tri-online' },
  { nome: 'Triathlon e duathlon presencial', slug: 'planospresenciais' },
  { nome: 'Corrida online', slug: 'corrida-online' },
  { nome: 'Corrida presencial', slug: 'corrida' },
  { nome: 'Natação', slug: 'natacao' },
  { nome: 'Ciclismo', slug: 'ciclismo' },
];

function IndicePlanos() {
  return (
    <section
      id="planos"
      className="inner-container inner-section"
      aria-labelledby="indice-planos-titulo"
    >
      <h2 id="indice-planos-titulo" className="titulo-secao">
        Planos e valores
      </h2>
      <p className="editorial-intro">
        Escolha uma modalidade para consultar mensalidades, taxas e opções de inscrição.
      </p>
      <ul className="pricing-index">
        {modalidadesComPrecos.map(({ nome, slug }) => (
          <li key={slug}>
            <a href={comCaminhoBase(`/${slug}#planos`)} className="text-link">
              {nome} <span aria-hidden="true">↗</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
export default function PaginaInterna({ page }: { page: Pagina }) {
  return (
    <Shell>
      <section className="inner-hero hero" aria-labelledby="pagina-titulo">
        <div className="inner-container inner-hero-grid">
          <div>
            <nav aria-label="Caminho da página" className="breadcrumbs">
              <a href={comCaminhoBase('/')}>Início</a>
              <span aria-hidden="true">/</span>
              <span>{page.kicker}</span>
            </nav>
            <p className="eyebrow">
              <span className="status-dot" />
              {page.kicker}
            </p>
            <h1 id="pagina-titulo" className="inner-title">
              <span className="title-line">{page.title}</span>
            </h1>
            <div className="hero-copy">
              <p>{page.lead}</p>
              <div className="inner-hero-links">
                {catalogoPlanos[page.slug] && (
                  <a href="#planos" className="text-link inner-pricing-link">
                    Ver planos e valores <span aria-hidden="true">↓</span>
                  </a>
                )}
                <a href="#explorar" className="text-link">
                  Explore <span aria-hidden="true">↓</span>
                </a>
              </div>
            </div>
          </div>
          <div className="inner-hero-photo">
            <Foto
              imagem={{ arquivo: page.photo, alt: page.kicker + ' — fotografia da Manocchio Team' }}
              sizes="(min-width: 900px) 45vw, 100vw"
              prioridade
              className="inner-photo"
            />
            <span className="image-label">MANOCCHIO TEAM / ESPORTE PARA A VIDA</span>
          </div>
        </div>
      </section>
      <div className="inner-body">
        {catalogoPlanos[page.slug] && <PlanosModalidade slug={page.slug} />}
        {page.slug === 'treinamento' && <IndicePlanos />}
        <div id="explorar">
          {page.sections.map((section, i) => (
            <section
              className={'editorial-section ' + (i % 2 ? 'editorial-muted' : '')}
              key={section.title}
              aria-labelledby={'section-' + i}
            >
              <div className="inner-container editorial-grid">
                <div data-revelar>
                  <p className="section-kicker">
                    0{i + 1} / {page.kicker}
                  </p>
                  <h2 id={'section-' + i} className="titulo-secao">
                    {section.title}
                  </h2>
                </div>
                <div className="editorial-text">
                  {section.paragraphs.map((p) => (
                    <p key={p} data-revelar>
                      {p}
                    </p>
                  ))}
                </div>
              </div>
            </section>
          ))}
          {page.kind === 'training' && (
            <section className="inner-container inner-section" aria-labelledby="modalidades-titulo">
              <p className="section-kicker">ESCOLHA SEU MOVIMENTO</p>
              <h2 id="modalidades-titulo" className="titulo-secao">
                Qual é seu próximo desafio?
              </h2>
              <Cards items={modalidades} />
              <div className="inline-callout">
                <p>Prefere treinar com a equipe em Curitiba?</p>
                <a href={comCaminhoBase('/treinamento/curitiba')} className="text-link">
                  Conheça os treinos presenciais ↗
                </a>
              </div>
            </section>
          )}
          {page.kind === 'locations' && (
            <section className="inner-container inner-section" aria-labelledby="espacos-titulo">
              <h2 id="espacos-titulo" className="titulo-secao">
                Encontre seu lugar.
              </h2>
              <Cards items={espacos} />
            </section>
          )}
          {page.kind === 'contact' && (
            <section
              className="inner-container inner-section contact-grid"
              aria-label="Canais de atendimento"
            >
              <div>
                <p className="section-kicker">PODE CHEGAR</p>
                <h2 className="titulo-secao">A conversa começa aqui.</h2>
                <div className="contact-details">
                  <a href={conteudo.contato.whatsapp.href}>
                    WhatsApp <span>+55 (41) 99109-5550 ↗</span>
                  </a>
                  <a href={conteudo.contato.email.href}>
                    E-mail <span>{conteudo.contato.email.rotulo} ↗</span>
                  </a>
                  <div>
                    Escritório <span>{conteudo.contato.endereco}</span>
                  </div>
                </div>
                <Botao href={conteudo.contato.whatsapp.href}>Conversar no WhatsApp</Botao>
              </div>
              <ContatoForm />
            </section>
          )}
          {page.kind === 'journal' && (
            <section className="inner-container inner-section" aria-labelledby="artigos-titulo">
              <h2 id="artigos-titulo" className="titulo-secao">
                Dentro e fora do treino.
              </h2>
              <Artigos />
              <Galeria />
              <div className="inline-callout">
                <div>
                  <p className="section-kicker">A EQUIPE EM MOVIMENTO</p>
                  <h3>Mais histórias, fotos e vídeos.</h3>
                </div>
                <div className="social-links">
                  {conteudo.contato.redes.map((r) => (
                    <a
                      className="text-link"
                      key={r.href}
                      href={r.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {r.rotulo} ↗
                    </a>
                  ))}
                </div>
              </div>
            </section>
          )}
          {page.kind === 'partners' && (
            <>
              <section className="inner-container inner-section" aria-labelledby="marcas-titulo">
                <p className="section-kicker">MARCAS PARCEIRAS</p>
                <h2 id="marcas-titulo" className="titulo-secao">
                  Quem está com a equipe.
                </h2>
                <div className="partner-directory">
                  {[
                    {
                      name: 'Arena',
                      url: 'https://www.arenawaterinstinct.com.br/',
                      text: 'Natação e equipamentos aquáticos.',
                    },
                    {
                      name: 'Fila',
                      url: 'https://www.fila.com.br/',
                      text: 'Esporte, vestuário e lifestyle.',
                    },
                    {
                      name: 'Dobro',
                      url: 'https://www.soudobro.com.br/',
                      text: 'Nutrição esportiva e energia.',
                    },
                  ].map((p) => (
                    <a key={p.name} href={p.url} target="_blank" rel="noopener noreferrer">
                      <h3>
                        {p.name}
                        <span aria-hidden="true">↗</span>
                      </h3>
                      <p>{p.text}</p>
                    </a>
                  ))}
                </div>
                <p className="form-note">
                  Consulte as marcas para confirmar benefícios e condições vigentes.
                </p>
              </section>
              <section className="inner-container inner-section" aria-labelledby="academias-titulo">
                <h2 id="academias-titulo" className="titulo-secao">
                  Lugares que conectam.
                </h2>
                <Cards items={espacos} />
              </section>
              <section className="inner-container inner-section" aria-labelledby="suporte-titulo">
                <h2 id="suporte-titulo" className="titulo-secao">
                  Suporte para os treinos.
                </h2>
                <p className="editorial-intro">
                  Profissionais e serviços indicados no site oficial. Confirme os dados e a
                  disponibilidade diretamente com cada prestador.
                </p>
                <div className="support-directory">
                  {parceiros.map((p) => (
                    <article className="support-entry" key={p.nome}>
                      <p className="section-kicker">{p.grupo}</p>
                      <h3>{p.nome}</h3>
                      <p>{p.descricao}</p>
                    </article>
                  ))}
                </div>
              </section>
            </>
          )}
        </div>
      </div>
      <section className="inner-cta" aria-labelledby="cta-titulo">
        <div className="inner-container">
          <p className="section-kicker">SEU OBJETIVO COMEÇA COM UMA CONVERSA</p>
          <h2 id="cta-titulo">
            VAMOS
            <br />
            <span>JUNTOS?</span>
          </h2>
          <Botao href={conteudo.contato.whatsapp.href}>Fale com a equipe</Botao>
        </div>
      </section>
      <NextSteps slugs={page.related} />
    </Shell>
  );
}
export function PaginaArtigo({ article }: { article: Artigo }) {
  return (
    <Shell>
      <article className="article-page">
        <header className="inner-container article-header">
          <nav className="breadcrumbs" aria-label="Caminho da página">
            <a href={comCaminhoBase('/')}>Início</a>
            <span>/</span>
            <a href={comCaminhoBase('/videosedicas')}>Dicas & fotos</a>
          </nav>
          <p className="section-kicker">
            {article.category} / {article.date}
          </p>
          <h1 className="inner-title title-line">{article.title}</h1>
          <p className="article-byline">Manocchio Team · Resumo do artigo</p>
        </header>
        {article.image && (
          <div className="inner-container">
            <div className="article-cover">
              <Image
                src={comCaminhoBase(article.image)}
                alt={`Imagem original: ${article.title}`}
                fill
                sizes="100vw"
                priority
              />
            </div>
          </div>
        )}
        <div className="article-text">
          <p>{article.summary}</p>
          <p>
            Explore a publicação completa da equipe para conhecer a reflexão e o contexto do autor.
          </p>
          <Botao href={article.source}>Ler publicação original ↗</Botao>
          <a className="text-link" href={comCaminhoBase('/videosedicas')}>
            ← Voltar para dicas e fotos
          </a>
        </div>
      </article>
      <NextSteps slugs={['treinamento', 'contato']} />
    </Shell>
  );
}
