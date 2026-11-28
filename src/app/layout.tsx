import type {Metadata,Viewport} from 'next';
import {conteudo} from '../data/conteudo';
import './globals.css';
export const metadata:Metadata={metadataBase:new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),title:conteudo.site.titulo,description:conteudo.site.descricao,robots:{index:false,follow:false},icons:{icon:'/favicon.svg'},openGraph:{title:conteudo.site.titulo,description:conteudo.site.descricao,locale:'pt_BR',type:'website',images:[{url:'/og.jpg',width:1200,height:630,alt:conteudo.site.imagemOgAlt}]}};
export const viewport:Viewport={themeColor:'#141414'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="pt-BR"><body className="bg-preto font-texto text-preto antialiased"><a href="#conteudo" className="skip-link">Pular para o conteúdo</a>{children}</body></html>}
