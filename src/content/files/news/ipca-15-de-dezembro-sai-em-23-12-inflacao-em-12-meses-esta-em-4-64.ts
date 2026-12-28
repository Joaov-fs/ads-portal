import type { NewsDocument } from '../../types';

export const newsIpca15DezembroDivulgacao2026 = {
  kind: 'news',
  slug: 'ipca-15-de-dezembro-sai-em-23-12-inflacao-em-12-meses-esta-em-4-64',
  title:
    'IPCA-15 de dezembro sai em 23/12: inflação em 12 meses está em 4,64% e a base de comparação é de 0,25%',
  description:
    'O IBGE divulga o IPCA-15 de dezembro em 23/12. Dezembro de 2025 teve 0,25%, a base que decide se a inflação em 12 meses (4,64%) sobe ou cai.',
  category: 'economia',
  coverImage: {
    src: '/images/news/ipca-15-de-dezembro-sai-em-23-12-inflacao-em-12-meses-esta-em-4-64-foto.jpg',
    alt: 'Banca de maçãs com placas de preço por quilo em um supermercado.',
    caption:
      'Preços em supermercado: frutas e alimentos estão entre os itens acompanhados pelo IPCA-15.',
    credit: 'Foto: Geraldo Magela/Agência Senado',
    license: 'CC BY 2.0',
    sourceUrl: 'https://www.flickr.com/photos/agenciasenado/43485084835/',
  },
  authorId: 'thales-xavier',
  publishedAt: '2026-12-21',
  updatedAt: '2026-12-21',
  tags: ['ipca-15', 'ipca', 'inflacao', 'ibge', 'aluguel', 'meta-de-inflacao'],
  featuredCalculators: [
    'reajuste-aluguel',
    'porcentagem',
    'conversao-taxa-mensal-anual',
  ],
  inOneMinute: {
    whatHappened:
      'O IBGE divulga a prévia da inflação de dezembro, com preços coletados entre meados de novembro e meados de dezembro.',
    whatChangesForYou:
      'A prévia não reajusta aluguel nem salário sozinha, mas mostra se o custo de vida está acelerando. Com inflação acima do teto da meta, o juro segue alto.',
    whatComesNext:
      'O IPCA cheio de dezembro, que fecha a inflação de 2026, sai em 12/01/2027. É ele que costuma corrigir contratos.',
  },
  highlights: [
    {
      value: '4,82%',
      label: 'IPCA cheio em 12 meses (nov)',
      note: 'Alta de 0,36% no mês.',
    },
    {
      value: '1,70%',
      label: 'Alta dos alimentos em novembro',
      note: 'Maior desde abril de 2022.',
    },
    {
      value: '13,75%',
      label: 'Selic atual',
      note: 'Ao ano.',
    },
  ],
  sections: [
    {
      heading: 'O que sai em 23/12 e como o IPCA-15 é medido',
      paragraphs: [
        'O IBGE divulga em 23/12/2026 o IPCA-15 de dezembro, a prévia da inflação oficial. Segundo o calendário do instituto, os preços foram coletados de 17/11 a 15/12. O IPCA cheio de dezembro, que fecha o ano, sai em 12/01/2027, com coleta de 2/12 a 30/12.',
        'O IPCA-15 não coincide com o mês-calendário: ele pega o fim de novembro e a primeira metade de dezembro. Serve como termômetro do custo de vida e como pista do que o Banco Central vai observar nas próximas reuniões do Copom, mas não corrige aluguel nem salário por conta própria.',
        'O número de 23/12 ainda não foi divulgado, e este texto não traz projeção. O que dá para fazer agora é entender quais números vão pesar na comparação.',
      ],
    },
    {
      heading: 'Por que a base de 0,25% importa',
      image: {
        src: '/images/news/ipca-15-de-dezembro-sai-em-23-12-inflacao-em-12-meses-esta-em-4-64-detalhe.jpg',
        alt: 'Bandejas de ovos empilhadas em um supermercado.',
        caption: 'Ovos em promoção em supermercado.',
        credit: 'Foto: Geraldo Magela/Agência Senado',
        license: 'CC BY 2.0',
        sourceUrl: 'https://www.flickr.com/photos/agenciasenado/43676158164/',
      },
      paragraphs: [
        'A inflação em 12 meses acumula os últimos 12 resultados mensais. Quando um novo mês entra, o mesmo mês do ano anterior sai. O IPCA-15 de dezembro de 2025 foi de 0,25%, e o de novembro de 2026 ficou em 0,22% no mês e 4,64% em 12 meses.',
        'Isso significa que o IPCA-15 de dezembro de 2026 precisa ficar em 0,25% para a taxa de 12 meses seguir em 4,64%. Abaixo disso, a taxa recua; acima, sobe. A tabela abaixo é só uma conta de referência com valores hipotéticos, não uma previsão.',
      ],
      table: {
        caption:
          'Inflação em 12 meses conforme o resultado mensal do IPCA-15 de dezembro (conta de referência)',
        columns: ['IPCA-15 de dezembro de 2026', 'Inflação em 12 meses'],
        rows: [
          ['0,00%', '4,38%'],
          ['0,12%', '4,50%'],
          ['0,25%', '4,64%'],
          ['0,36%', '4,75%'],
          ['0,50%', '4,90%'],
        ],
      },
    },
    {
      heading: 'Onde a inflação está hoje',
      paragraphs: [
        'O IPCA cheio de novembro subiu 0,36% e acumulou 4,82% em 12 meses, segundo o IBGE. Alimentação e bebidas avançaram 1,70% no mês, a maior alta desde abril de 2022, com tomate em alta de 43,36%, cebola de 18,40% e carnes de 3,54%.',
        'A meta de inflação é de 3%, com tolerância de 1,5 ponto percentual para mais ou para menos, o que dá teto de 4,5%. Com a Selic em 13,75% ao ano, o Banco Central mantém o juro alto enquanto a inflação está acima desse teto. O boletim Focus de 21/12 projeta IPCA de 5,20% para 2026.',
      ],
    },
    {
      heading: 'O que isso significa em reais',
      paragraphs: [
        'No aluguel, o contrato indica o índice: se for o IPCA, vale o acumulado do IPCA cheio, e não o da prévia. Como referência, 4,64% sobre um aluguel de R$ 2.000 dá R$ 92,80 de aumento, e o novo valor fica em R$ 2.092,80. Com 4,38%, o aumento seria de R$ 87,60; com 4,90%, de R$ 98,00. A diferença entre os dois extremos é de R$ 10,40 por mês.',
        'No salário, quem ganha R$ 3.000 precisaria de 4,64%, ou R$ 139,20, para chegar a R$ 3.139,20 e manter o poder de compra de 12 meses atrás. É uma régua de comparação, não um direito automático: o reajuste depende de convenção coletiva ou acordo com a empresa.',
        'Na renda fixa, um título que rende 5% ao ano entrega, descontada a inflação de 4,64%, ganho real de cerca de 0,34% (1,05 dividido por 1,0464, menos 1). Quanto maior o IPCA, menor o ganho real do mesmo investimento.',
      ],
    },
  ],
  faq: [
    {
      question: 'Quando o IBGE divulga o IPCA-15 de dezembro de 2026?',
      answer:
        'Em 23/12/2026, conforme o calendário do IBGE. A coleta de preços vai de 17/11 a 15/12.',
    },
    {
      question: 'IPCA-15 serve para reajustar o aluguel?',
      answer:
        'Em geral não. Os contratos costumam usar o IPCA cheio ou o IGP-M, conforme o que está escrito no contrato. O IPCA-15 é uma prévia.',
    },
    {
      question: 'Quando sai o IPCA cheio de dezembro?',
      answer:
        'Em 12/01/2027, segundo o calendário do IBGE, com coleta de 2/12 a 30/12.',
    },
  ],
  sources: [
    {
      label:
        'IBGE: calendário de coleta e divulgação do IPCA e do IPCA-15 em 2026',
      url: 'https://ftp.ibge.gov.br/Precos_Indices_de_Precos_ao_Consumidor/Sistema_de_Indices_de_Precos_ao_Consumidor/Calendario/ipca_inpc_ipca15_coleta_divulgacao.csv?v=2026',
    },
    {
      label: 'IBGE: IPCA-15 foi de 0,25% em dezembro e fecha 2025 em 4,41%',
      url: 'https://agenciadenoticias.ibge.gov.br/agencia-sala-de-imprensa/45563-ipca-15-foi-de-0-25-em-dezembro-e-fecha-2025-em-4-41.html',
    },
    {
      label:
        'Agência Brasil: inflação oficial fica em 0,36% em novembro, puxada por alimentos',
      url: 'https://agenciabrasil.ebc.com.br/economia/noticia/2026-12/inflacao-oficial-fica-em-036-em-novembro-puxada-por-alimentos',
    },
    {
      label: 'Banco Central do Brasil: meta para a inflação',
      url: 'https://www.bcb.gov.br/controleinflacao',
    },
  ],
} as const satisfies NewsDocument;
