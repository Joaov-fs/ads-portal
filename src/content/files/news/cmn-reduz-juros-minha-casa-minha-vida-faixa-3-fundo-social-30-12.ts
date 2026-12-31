import type { NewsDocument } from '../../types';

export const newsCmnJurosMcmvFaixa3FundoSocial = {
  kind: 'news',
  slug: 'cmn-reduz-juros-minha-casa-minha-vida-faixa-3-fundo-social-30-12',
  title:
    'CMN reduz juros do Minha Casa, Minha Vida na faixa 3 com recursos do Fundo Social',
  description:
    'Em reunião extraordinária em 30/12, o CMN cortou os juros para renda de R$ 5.000,01 a R$ 7.600. Veja quanto a parcela pode cair.',
  category: 'financas',
  coverImage: {
    src: '/images/news/mcmv-fundo-social-faixa-3-juros-cmn-foto.jpg',
    alt: 'Rua de terra com casas de um conjunto do Minha Casa, Minha Vida em Antônio Cardoso, na Bahia, sob céu nublado.',
    credit: 'Foto: Paulomedford',
    license: 'CC BY-SA 4.0',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Minha_casa_minha_vida_antonio_cardoso.JPG',
  },
  authorId: 'thales-xavier',
  publishedAt: '2026-12-31',
  updatedAt: '2026-12-31',
  tags: [
    'minha-casa-minha-vida',
    'cmn',
    'fundo-social',
    'financiamento',
    'juros',
  ],
  featuredCalculators: ['financiamento-sac-price', 'amortizacao-antecipada'],
  inOneMinute: {
    whatHappened:
      'O Conselho Monetário Nacional, presidido pelo ministro da Fazenda, baixou os juros do Minha Casa, Minha Vida com dinheiro do Fundo Social para parte da faixa 3.',
    whatChangesForYou:
      'Quem tem renda bruta de R$ 5.000,01 a R$ 7.600 e financia pelo Fundo Social paga parcela menor. Acima desse teto de renda, a taxa continua igual.',
    whatComesNext:
      'A página oficial consultada não informa desde quando as novas taxas valem nos contratos: peça nova simulação ao banco antes de assinar.',
  },
  highlights: [
    {
      value: '7,50%',
      label: 'Juro ao ano para não cotista',
      note: 'Antes era 8,16% ao ano.',
    },
    {
      value: 'R$ 84',
      label: 'Menos por mês em R$ 200 mil',
      note: 'Simulação Price em 360 meses, sem seguros.',
    },
    {
      value: '0,66 p.p.',
      label: 'Queda da taxa em ponto',
      note: 'Para quem é cotista do FGTS o corte é de 0,66 ponto também.',
    },
  ],
  sections: [
    {
      heading: 'O que o CMN decidiu em 30/12',
      paragraphs: [
        'O Conselho Monetário Nacional (CMN) reduziu os juros dos financiamentos do Minha Casa, Minha Vida feitos com recursos do Fundo Social. A decisão saiu em reunião extraordinária na quarta-feira, 30/12, e vale para a faixa 3, a de famílias com renda bruta mensal de R$ 5.000,01 a R$ 7.600.',
        'Para quem não é cotista do FGTS, a taxa nominal passou de 8,16% para 7,50% ao ano. Para quem é cotista, caiu de 7,66% para 7% ao ano. Em ambos os casos o corte é de 0,66 ponto percentual.',
        'Quem ganha de R$ 7.600,01 a R$ 9.600 não foi alcançado: as taxas dessa faixa de renda não mudam. O CMN é formado pelo ministro da Fazenda, pelo presidente do Banco Central e pelo ministro do Planejamento e Orçamento.',
      ],
    },
    {
      heading: 'Por que a medida repete o que o FGTS aprovou em 17/12',
      image: {
        src: '/images/news/mcmv-fundo-social-faixa-3-juros-cmn-detalhe.jpg',
        alt: 'Casas coloridas de um conjunto do Minha Casa, Minha Vida em uma rua de terra.',
        caption:
          'Conjunto do Minha Casa, Minha Vida em Antônio Cardoso (BA): a faixa 3 financia imóveis de famílias com renda de até R$ 7.600.',
        credit: 'Foto: Paulomedford',
        license: 'CC BY-SA 4.0',
        sourceUrl:
          'https://commons.wikimedia.org/wiki/File:Minha_casa_minha_vida_antonio_cardoso.JPG',
      },
      paragraphs: [
        'O programa tem duas fontes de dinheiro para a faixa 3: o FGTS e o Fundo Social. Em 17/12, o Conselho Curador do FGTS já havia reduzido os juros das linhas com recursos do fundo dos trabalhadores. A notícia anterior do portal sobre essa decisão trata do teto de imóveis de até R$ 290 mil e dos juros da classe média.',
        'O que muda agora é que o corte chegou também ao dinheiro do Fundo Social. Segundo o Conselho, a medida estende ao Fundo Social as condições aprovadas em 17 de dezembro, o que diminui o custo do crédito e amplia a capacidade de financiamento.',
        'Na prática, a família de renda média que financiava pelo Fundo Social passa a ter a mesma taxa de quem usa o FGTS na faixa 3. O banco indica de qual fonte sai o recurso na simulação.',
      ],
      table: {
        caption: 'Juros nominais da faixa 3 com recursos do Fundo Social',
        columns: ['Situação', 'Antes', 'Depois'],
        rows: [
          ['Não cotista do FGTS', '8,16% ao ano', '7,50% ao ano'],
          ['Cotista do FGTS', '7,66% ao ano', '7,00% ao ano'],
        ],
      },
    },
    {
      heading: 'Quanto a parcela pode cair, com a conta feita',
      paragraphs: [
        'Veja uma simulação pela tabela Price, de parcelas fixas, em 360 meses. Para um financiamento de R$ 200 mil, a parcela de um não cotista passa de cerca de R$ 1.449 para cerca de R$ 1.365, uma diferença de R$ 84,54 por mês. Ao longo do prazo, são cerca de R$ 30 mil a menos em juros.',
        'Num financiamento de R$ 300 mil, a parcela cai de cerca de R$ 2.174 para cerca de R$ 2.047, ou R$ 126,81 por mês. Para o cotista do FGTS, com R$ 200 mil, a parcela vai de cerca de R$ 1.385 para cerca de R$ 1.302.',
        'Os números são aproximados e não incluem seguros obrigatórios, tarifas, correção pela TR nem subsídio. A conta real depende da análise de crédito, da entrada e do sistema escolhido: no SAC a primeira parcela é maior e as seguintes diminuem. Para refazer o cálculo com os seus valores, use a calculadora de financiamento.',
      ],
      table: {
        caption: 'Simulação Price em 360 meses, sem seguros e tarifas',
        columns: ['Financiamento', 'Parcela antes', 'Parcela depois'],
        rows: [
          ['R$ 200 mil (não cotista)', 'R$ 1.449', 'R$ 1.365'],
          ['R$ 300 mil (não cotista)', 'R$ 2.174', 'R$ 2.047'],
          ['R$ 200 mil (cotista)', 'R$ 1.385', 'R$ 1.302'],
        ],
      },
    },
    {
      heading: 'O que fazer antes de assinar o contrato',
      paragraphs: [
        'Quem está negociando um imóvel deve pedir uma nova simulação e perguntar se a proposta já usa as taxas aprovadas pelo CMN em 30/12. A página oficial consultada não detalha a data de início nem se contratos já assinados serão revistos, então não conte com mudança automática.',
        'Compare o custo efetivo total (CET), que soma juros, seguros e tarifas, e não apenas a taxa. Confira também se a parcela cabe com folga: para uma renda de R$ 6.000, uma prestação de R$ 1.365 representa cerca de 23% do orçamento.',
        'Tem direito à linha quem cumpre os requisitos do programa e é aprovado na análise de crédito do banco. A faixa de renda é a bruta mensal da família.',
      ],
    },
  ],
  faq: [
    {
      question: 'Quem teve os juros reduzidos pelo CMN em 30/12?',
      answer:
        'Famílias da faixa 3 com renda bruta mensal de R$ 5.000,01 a R$ 7.600 que financiam com recursos do Fundo Social.',
    },
    {
      question: 'Quem ganha de R$ 7.600,01 a R$ 9.600 também foi beneficiado?',
      answer:
        'Não. Para essa faixa de renda as taxas continuam as mesmas, segundo a Agência Brasil.',
    },
    {
      question: 'Quem já tem financiamento assinado paga menos?',
      answer:
        'A fonte consultada não menciona revisão de contratos antigos. Pergunte ao banco antes de contar com a redução.',
    },
  ],
  sources: [
    {
      label:
        'Agência Brasil: CMN reduz juros para parte de famílias do Minha Casa, Minha Vida',
      url: 'https://agenciabrasil.ebc.com.br/economia/noticia/2026-12/cmn-reduz-juros-para-parte-de-familias-do-minha-casa-minha-vida',
    },
    {
      label:
        'Agência Brasil: Conselho do FGTS eleva limite e reduz juros do Minha Casa, Minha Vida',
      url: 'https://agenciabrasil.ebc.com.br/economia/noticia/2026-12/conselho-do-fgts-eleva-limite-e-reduz-juros-do-minha-casa-minha-vida',
    },
    {
      label: 'Ministério das Cidades: Minha Casa, Minha Vida',
      url: 'https://www.gov.br/cidades/pt-br/acesso-a-informacao/acoes-e-programas/habitacao/programa-minha-casa-minha-vida',
    },
  ],
} as const satisfies NewsDocument;
