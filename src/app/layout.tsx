import type { Metadata, Viewport } from 'next';
import { conteudo } from '../data/conteudo';
import './globals.css';
// Endereço público do site, usado no favicon e na imagem de compartilhamento.
// Ordem: valor explícito > domínio de produção da Vercel (definido por ela no build) > localhost.
const dominioVercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const siteUrl = new URL(
  process.env.NEXT_PUBLIC_SITE_URL ||
    (dominioVercel ? `https://${dominioVercel}/` : 'http://localhost:3000/'),
);
export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: conteudo.site.titulo,
  description: conteudo.site.descricao,
  robots: { index: false, follow: false },
  icons: { icon: new URL('favicon.svg', siteUrl) },
  openGraph: {
    title: conteudo.site.titulo,
    description: conteudo.site.descricao,
    locale: 'pt_BR',
    type: 'website',
    images: [
      { url: new URL('og.jpg', siteUrl), width: 1200, height: 630, alt: conteudo.site.imagemOgAlt },
    ],
  },
};
export const viewport: Viewport = { themeColor: '#09160f' };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className="bg-verde-escuro font-texto text-verde-escuro antialiased">
        <a href="#conteudo" className="skip-link">
          Pular para o conteúdo
        </a>
        {children}
      </body>
    </html>
  );
}
