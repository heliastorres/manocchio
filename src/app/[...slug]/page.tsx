import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import paginas from '../../data/paginas.json';
import artigos from '../../data/artigos.json';
import PaginaInterna, { PaginaArtigo } from '../../components/PaginaInterna';
type Props = { params: Promise<{ slug: string[] }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return [...paginas, ...artigos].map((p) => ({ slug: p.slug.split('/') }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const key = slug.join('/');
  const p = paginas.find((p) => p.slug === key);
  const a = artigos.find((a) => a.slug === key);
  return {
    title: `${p?.kicker || a?.title || 'Página não encontrada'} | Manocchio Team`,
    description: p?.lead || a?.summary,
  };
}
export default async function Page({ params }: Props) {
  const { slug } = await params;
  const key = slug.join('/');
  const p = paginas.find((p) => p.slug === key);
  if (p) return <PaginaInterna page={p} />;
  const a = artigos.find((a) => a.slug === key);
  if (a) return <PaginaArtigo article={a} />;
  notFound();
}
