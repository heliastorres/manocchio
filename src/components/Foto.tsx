import Image, { type StaticImageData } from 'next/image';
import type { Imagem } from '../data/conteudo';
import equipe from '../assets/fotos/equipe-ciclismo.webp';
import atleta from '../assets/fotos/atleta-capacete-verde.webp';
import guilherme from '../assets/fotos/guilherme-manocchio.webp';
import tresMarias from '../assets/fotos/piscina-tres-marias.webp';
import nadoLivre from '../assets/fotos/piscina-nado-livre.webp';
import treino from '../assets/fotos/treino-natacao.webp';
import corrida from '../assets/fotos/atleta-corrida.webp';
import fernanda from '../assets/fotos/fernanda-verniano.webp';
import aguas from '../assets/fotos/natacao-aguas.webp';
import upx from '../assets/fotos/upx-piscina.webp';
const fotos: Record<string, StaticImageData> = {
  'fernanda-verniano': fernanda,
  'atleta-corrida': corrida,
  'natacao-aguas': aguas,
  'upx-piscina': upx,
  'equipe-ciclismo': equipe,
  'atleta-capacete-verde': atleta,
  'guilherme-manocchio': guilherme,
  'piscina-tres-marias': tresMarias,
  'piscina-nado-livre': nadoLivre,
  'treino-natacao': treino,
};
export default function Foto({
  imagem,
  sizes,
  prioridade = false,
  className = '',
}: {
  imagem: Imagem;
  sizes: string;
  widths?: number[];
  prioridade?: boolean;
  className?: string;
}) {
  return (
    <div className={`photo-shell ${className}`} data-photo data-priority={prioridade || undefined}>
      <div className="photo-drift">
        <Image
          src={fotos[imagem.arquivo]}
          alt={imagem.alt}
          fill
          sizes={sizes}
          priority={prioridade}
          placeholder="blur"
          className="photo-image"
        />
      </div>
    </div>
  );
}
