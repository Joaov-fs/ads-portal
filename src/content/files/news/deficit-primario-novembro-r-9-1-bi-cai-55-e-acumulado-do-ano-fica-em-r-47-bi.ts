import type { NewsDocument } from '../../types';

export const newsDeficitNovembro2026 = {
  kind: 'news',
  slug: 'deficit-primario-novembro-r-9-1-bi-cai-55-e-acumulado-do-ano-fica-em-r-47-bi',
  title:
    'Déficit primário de novembro cai 55% e vai a R$ 9,1 bi; no ano, o rombo é de R$ 47 bi',
  description:
    'O Tesouro informou em 29/12 déficit de R$ 9,1 bilhões do Governo Central em novembro, menor que os R$ 11,9 bilhões esperados pelo mercado. Veja o que isso indica.',
  category: 'economia',
  coverImage: {
    src: '/images/news/deficit-primario-novembro-r-9-1-bi-cai-55-e-acumulado-do-ano-fica-em-r-47-bi-foto.jpg',
    alt: 'Parede de mármore do prédio do Ministério da Fazenda, em Brasília, com a placa do órgão e a sinalização da Receita Federal.',
    credit: 'Foto: Pillar Pedreira/Agência Senado',
    license: 'CC BY 2.0',
    sourceUrl: 'https://www.flickr.com/photos/agenciasenado/35452533366/',
  },
  authorId: 'thales-xavier',
  publishedAt: '2026-12-29',
  updatedAt: '2026-12-29',
  tags: [
    'contas-publicas',
    'tesouro-nacional',
    'deficit-primario',
    'porcentagem',
  ],
  featuredCalculators: ['porcentagem'],
  inOneMinute: {
    whatHappened:
      'O Tesouro Nacional divulgou em 29/12 que o Governo Central fechou novembro com déficit primário menor que o previsto pelo mercado.',
    whatChangesForYou:
      'Nada muda de imediato no seu bolso. O número importa porque contas públicas mais folgadas ajudam a segurar a dívida, que pesa nos juros e no crédito.',
    whatComesNext:
      'O resultado de dezembro e o fechamento de 2026 saem em janeiro de 2027. O Tesouro projeta que o ano termine em déficit, já com bloqueio de despesas.',
  },
  highlights: [
    {
      value: '0,18%',
      label: 'Déficit em 12 meses, em % do PIB',
      note: 'Equivale a R$ 23,8 bilhões até novembro.',
    },
    {
      value: 'R$ 193,3 bi',
      label: 'Receita líquida de novembro',
      note: 'Alta real de 10,5% sobre novembro de 2025.',
    },
    {
      value: 'R$ 202,4 bi',
      label: 'Despesas de novembro',
      note: 'Alta real de 3,2% no mesmo comparativo.',
    },
    {
      value: 'R$ 77 bi',
      label: 'Déficit previsto pelo Tesouro para 2026',
      note: 'Já considera bloqueio de R$ 12,3 bilhões.',
    },
  ],
  sections: [
    {
      heading: 'O que o Tesouro divulgou sobre novembro',
      image: {
        src: '/images/news/deficit-primario-novembro-r-9-1-bi-cai-55-e-acumulado-do-ano-fica-em-r-47-bi-detalhe.jpg',
        alt: 'Prédio de mármore do Ministério da Fazenda, em Brasília, visto de baixo contra o céu azul.',
        caption:
          'O Ministério da Fazenda reúne o Tesouro Nacional, que publica o resultado das contas do governo. Foto de arquivo de Brasília.',
        credit: 'Foto: Pillar Pedreira/Agência Senado',
        license: 'CC BY 2.0',
        sourceUrl: 'https://www.flickr.com/photos/agenciasenado/35452533486/',
      },
      paragraphs: [
        'O Governo Central, que soma Tesouro Nacional, Previdência Social e Banco Central, registrou em novembro de 2026 um déficit primário de R$ 9,1 bilhões. O resultado primário é a diferença entre o que o governo arrecada e o que gasta, sem contar os juros da dívida. Em novembro de 2025, o déficit tinha sido de R$ 20,1 bilhões.',
        'O número ficou melhor que a mediana das projeções do Prisma Fiscal, levantamento do Ministério da Fazenda, que apontava déficit de R$ 11,9 bilhões. A diferença a favor foi de R$ 2,8 bilhões.',
        'No acumulado de janeiro a novembro, o déficit é de R$ 47 bilhões, contra R$ 83,8 bilhões no mesmo período de 2025. Nos últimos 12 meses, o rombo é de R$ 23,8 bilhões, ou 0,18% do PIB.',
      ],
      table: {
        caption: 'Resultado primário do Governo Central',
        columns: ['Período', '2026', '2025'],
        rows: [
          ['Novembro', 'Déficit de R$ 9,1 bi', 'Déficit de R$ 20,1 bi'],
          [
            'Janeiro a novembro',
            'Déficit de R$ 47 bi',
            'Déficit de R$ 83,8 bi',
          ],
        ],
      },
    },
    {
      heading: 'De onde veio o dinheiro e para onde foi',
      paragraphs: [
        'A receita líquida de novembro foi de R$ 193,3 bilhões, com alta real de 10,5%, isto é, acima da inflação. A rubrica que mais puxou foi a de royalties e petróleo e gás, com alta real de R$ 9,2 bilhões. O IRPJ cresceu R$ 2,9 bilhões e a CSLL, R$ 1,8 bilhão. A Cofins, por outro lado, caiu R$ 5,9 bilhões em termos reais.',
        'As despesas somaram R$ 202,4 bilhões, alta real de 3,2%. Os benefícios previdenciários e os créditos extraordinários subiram R$ 2,2 bilhões cada, e o abono salarial e o seguro-desemprego, R$ 1,3 bilhão. No ano, de janeiro a novembro, a despesa chega a R$ 2,368 trilhões, alta real de 4,7%.',
        'Por área, a Previdência teve déficit de R$ 22 bilhões em novembro, enquanto Tesouro e Banco Central tiveram superávit conjunto de R$ 12,95 bilhões. Os investimentos federais somaram R$ 8,7 bilhões no mês, alta real de 40,6%.',
      ],
    },
    {
      heading: 'Como ler a queda de 55% na prática',
      paragraphs: [
        'A conta é simples e pode ser conferida na calculadora de porcentagem: o déficit caiu de R$ 20,1 bilhões para R$ 9,1 bilhões, uma redução de R$ 11 bilhões. Dividindo R$ 11 por R$ 20,1, o resultado é cerca de 54,7%, que a Agência Brasil arredonda para 55%.',
        'Para o leitor, o efeito é indireto. Quanto menor o déficit, menos o governo precisa se endividar, e a dívida pública influencia os juros que o mercado cobra e, por tabela, o crédito e o financiamento. Um mês melhor não muda esse quadro sozinho, mas ajuda a mostrar a direção das contas.',
        'Vale lembrar que o governo não tem de zerar o resultado em cada mês. O que conta é o total do ano em relação à meta fiscal.',
      ],
    },
    {
      heading: 'Meta fiscal de 2026 e o que falta até o fim do ano',
      paragraphs: [
        'A meta central de 2026 é um superávit de R$ 34,3 bilhões, com limite inferior de resultado zero. Até novembro, as despesas que podem ser descontadas da meta somavam R$ 60,9 bilhões, e a margem restante até o limite inferior era de R$ 13,8 bilhões, segundo a Agência Brasil.',
        'O Tesouro projeta que 2026 termine com déficit de R$ 77 bilhões, já considerando a limitação de empenho e movimentação financeira de R$ 12,3 bilhões. Como o acumulado até novembro é de R$ 47 bilhões, a projeção indica um déficit de cerca de R$ 30 bilhões em dezembro, mês em que o governo costuma concentrar pagamentos.',
        'Esse é um cálculo do PortalFina com os números divulgados, não uma previsão oficial para o mês. O dado fechado de dezembro será divulgado pelo Tesouro em janeiro de 2027.',
      ],
    },
  ],
  faq: [
    {
      question: 'O que é déficit primário?',
      answer:
        'É quando as despesas do governo, sem contar os juros da dívida, superam a receita no período. Em novembro de 2026, a diferença foi de R$ 9,1 bilhões.',
    },
    {
      question: 'Por que o resultado importa para quem não acompanha economia?',
      answer:
        'Porque as contas públicas influenciam a dívida do país, os juros e o crédito. O efeito é indireto e leva tempo, mas é por isso que o mercado acompanha o número.',
    },
    {
      question: 'Quando sai o resultado de dezembro?',
      answer:
        'O Tesouro Nacional deve divulgar o resultado de dezembro e o fechamento de 2026 em janeiro de 2027.',
    },
  ],
  sources: [
    {
      label: 'Agência Brasil: Déficit do Governo Central cai 55% em novembro',
      url: 'https://agenciabrasil.ebc.com.br/economia/noticia/2026-12/deficit-do-governo-central-cai-55-em-novembro',
    },
    {
      label: 'Tesouro Transparente: Resultado do Tesouro Nacional (RTN)',
      url: 'https://www.tesourotransparente.gov.br/temas/estatisticas-fiscais-e-planejamento/resultado-do-tesouro-nacional-rtn-conteudos-relacionados',
    },
  ],
} as const satisfies NewsDocument;
