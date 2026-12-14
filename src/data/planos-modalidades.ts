type Plano = { nome: string; mensalidade: number; id: number; adesao?: number };
type GrupoPlanos = {
  titulo: string;
  grade: number;
  nota?: string;
  planos: Plano[];
};

type CatalogoModalidade = {
  grupos: GrupoPlanos[];
  outroFormato?: { rotulo: string; href: string };
  inscricaoNatacao?: string;
};

const taxaAdesao = 60;
const cobrancaParceiro =
  'Os preços são da Manocchio Team. O local parceiro cobra a parte dele separadamente.';

// Valores das grades públicas vinculadas pelo site oficial da Manocchio.
export const catalogoPlanos: Partial<Record<string, CatalogoModalidade>> = {
  'tri-online': {
    grupos: [
      {
        titulo: 'Treinamento online',
        grade: 8,
        planos: [
          { nome: 'Triathlon Básico Online', mensalidade: 430, id: 40, adesao: taxaAdesao },
          { nome: 'Triathlon Prime Online', mensalidade: 560, id: 39, adesao: taxaAdesao },
          { nome: 'Duathlon Básico Online', mensalidade: 370, id: 42, adesao: taxaAdesao },
          { nome: 'Duathlon Prime Online', mensalidade: 510, id: 41, adesao: taxaAdesao },
        ],
      },
    ],
    outroFormato: {
      rotulo: 'Ver planos presenciais de triathlon e duathlon',
      href: '/planospresenciais',
    },
  },
  'corrida-online': {
    grupos: [
      {
        titulo: 'Treinamento online',
        grade: 9,
        planos: [
          { nome: 'Corrida Básico Online', mensalidade: 275, id: 46, adesao: taxaAdesao },
          { nome: 'Corrida Prime Online', mensalidade: 390, id: 45, adesao: taxaAdesao },
          { nome: 'Corrida Coach Manocchio', mensalidade: 780, id: 47, adesao: taxaAdesao },
        ],
      },
    ],
    outroFormato: { rotulo: 'Ver planos de corrida presencial', href: '/corrida' },
  },
  ciclismo: {
    grupos: [
      {
        titulo: 'Treinamento online',
        grade: 15,
        planos: [
          { nome: 'Ciclismo Básico', mensalidade: 350, id: 79, adesao: taxaAdesao },
          { nome: 'Ciclismo Prime', mensalidade: 450, id: 80, adesao: taxaAdesao },
        ],
      },
    ],
  },
  planospresenciais: {
    grupos: [
      {
        titulo: 'Treinamento presencial sem natação em parceiro',
        grade: 3,
        planos: [
          { nome: 'Triathlon Básico', mensalidade: 490, id: 31, adesao: taxaAdesao },
          { nome: 'Triathlon Prime', mensalidade: 590, id: 32, adesao: taxaAdesao },
          { nome: 'Duathlon Básico', mensalidade: 440, id: 33, adesao: taxaAdesao },
          { nome: 'Duathlon Prime', mensalidade: 550, id: 50, adesao: taxaAdesao },
        ],
      },
      {
        titulo: 'Com parceiro de natação',
        grade: 2,
        nota: cobrancaParceiro,
        planos: [
          { nome: 'Triathlon Básico Parceiro', mensalidade: 450, id: 5 },
          { nome: 'Triathlon Prime Parceiro', mensalidade: 560, id: 6 },
          { nome: 'Duathlon Enjoy Parceiro', mensalidade: 285, id: 4 },
          { nome: 'Duathlon Aquático Básico Parceiro', mensalidade: 380, id: 11 },
          { nome: 'Duathlon Aquático Prime Parceiro', mensalidade: 510, id: 49 },
        ],
      },
    ],
    outroFormato: { rotulo: 'Ver planos online de triathlon e duathlon', href: '/tri-online' },
  },
  corrida: {
    grupos: [
      {
        titulo: 'Treinamento presencial em Curitiba',
        grade: 1,
        planos: [
          { nome: 'Corrida Enjoy', mensalidade: 220, id: 27, adesao: taxaAdesao },
          { nome: 'Corrida Básico Presencial', mensalidade: 315, id: 28, adesao: taxaAdesao },
          { nome: 'Corrida Prime Presencial', mensalidade: 420, id: 30, adesao: taxaAdesao },
          { nome: 'Corrida Coach Manocchio Presencial', mensalidade: 780, id: 29 },
        ],
      },
    ],
    outroFormato: { rotulo: 'Ver planos de corrida online', href: '/corrida-online' },
  },
  natacao: {
    grupos: [
      {
        titulo: 'Treinamento presencial com parceiro',
        grade: 2,
        nota: cobrancaParceiro,
        planos: [
          { nome: 'Natação Enjoy Parceiro', mensalidade: 230, id: 38 },
          { nome: 'Natação Básico Parceiro', mensalidade: 280, id: 10 },
          { nome: 'Natação Prime Parceiro', mensalidade: 380, id: 68 },
        ],
      },
    ],
    inscricaoNatacao: 'https://bit.ly/MTTNAT23',
  },
};

const plataforma = 'https://assina106867.superlogica.net/clients/areadocliente/publico';

export function linkCatalogo(grade: number) {
  return `${plataforma}/grades?id=${grade}&url=`;
}

export function linkContratacao(grade: number, plano: number) {
  return `${plataforma}/onestepcheckout?id=${grade}&url=&idplano=${plano}`;
}
