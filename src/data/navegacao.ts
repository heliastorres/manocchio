type LinkNavegacao = { rotulo: string; href: string };
type ItemNavegacao = LinkNavegacao & { filhos?: LinkNavegacao[] };

const inicio = { rotulo: 'Início', href: '/' };
const sobre = {
  rotulo: 'Sobre',
  href: '/historia',
  filhos: [
    { rotulo: 'Nossa história', href: '/historia' },
    { rotulo: 'Guilherme Manocchio', href: '/guilherme-manocchio' },
  ],
};
const treinamento = {
  rotulo: 'Treinamento',
  href: '/treinamento',
  filhos: [
    { rotulo: 'Modalidades', href: '/treinamento' },
    { rotulo: 'Planos e valores', href: '/treinamento#planos' },
    { rotulo: 'A distância', href: '/treinamento/adistancia' },
    { rotulo: 'Presencial em Curitiba', href: '/treinamento/curitiba' },
    { rotulo: 'Metodologia', href: '/treinamento/metodologia' },
    { rotulo: 'TrainingPeaks', href: '/treinamento/trainingpeaks' },
  ],
};
const outrosLinks = [
  { rotulo: 'Dicas & fotos', href: '/videosedicas' },
  { rotulo: 'Parceiros', href: '/parceiros' },
  { rotulo: 'Contato', href: '/contato' },
];
export const navegacao: ItemNavegacao[] = [inicio, sobre, treinamento, ...outrosLinks];
export const navegacaoCabecalho: ItemNavegacao[] = [inicio, treinamento, sobre, ...outrosLinks];

export const modalidades = [
  {
    rotulo: 'Triathlon & duathlon',
    href: '/tri-online',
    foto: 'atleta-capacete-verde',
    texto: 'Natação, ciclismo e corrida em um planejamento integrado.',
  },
  {
    rotulo: 'Corrida',
    href: '/corrida-online',
    foto: 'atleta-corrida',
    texto: 'Do primeiro quilômetro aos seus próximos desafios.',
  },
  {
    rotulo: 'Natação',
    href: '/natacao',
    foto: 'natacao-aguas',
    texto: 'Treinamento para piscina e águas abertas.',
  },
  {
    rotulo: 'Ciclismo',
    href: '/ciclismo',
    foto: 'equipe-ciclismo',
    texto: 'Estrada ou mountain bike. Encontre seu ritmo.',
  },
];
export const espacos = [
  {
    rotulo: 'UPX Sports',
    href: '/upxsports',
    foto: 'upx-piscina',
    texto: 'Universidade Positivo · Piscina, pista e academia',
  },
  {
    rotulo: 'Acquafitness Três Marias',
    href: '/treinamento/nadolivre/acquafitness-tres-marias-clube-tres-marias',
    foto: 'piscina-tres-marias',
    texto: 'São Brás · Estrutura de clube e piscina de 25m',
  },
  {
    rotulo: 'Nado Livre Mercês',
    href: '/treinamento/nadolivre',
    foto: 'piscina-nado-livre',
    texto: 'Vista Alegre · Academia parceira de natação',
  },
];
