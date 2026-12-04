import type { NewsDocument } from '../../types';

export const newsIbgePobreza2025 = {
  kind: 'news',
  slug: 'ibge-pobreza-cai-a-24-8-em-2025-menor-taxa-da-serie',
  title:
    'IBGE: pobreza cai a 24,8% em 2025, a menor taxa da série, e 3,4 milhões saem da faixa',
  description:
    'Síntese do IBGE mostra 52,8 milhões na pobreza em 2025, 3,4 milhões a menos. Extrema pobreza fica em 4,6%. Veja a linha em reais e faça a conta.',
  category: 'economia',
  coverImage: {
    src: '/images/news/ibge-pobreza-cai-a-24-8-em-2025-menor-taxa-da-serie.jpg',
    alt: 'Documento com números de renda e pobreza, gráfico comparando 2024 e 2025, casa, moedas e óculos.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'thales-xavier',
  publishedAt: '2026-12-04',
  updatedAt: '2026-12-04',
  tags: ['ibge', 'pobreza', 'renda', 'programas-sociais', 'economia'],
  featuredCalculators: ['bolsa-familia', 'bpc', 'porcentagem'],
  highlights: [
    {
      value: '24,8%',
      label: 'População na pobreza em 2025',
      note: 'Em 2024, eram 26,5%.',
    },
    {
      value: 'R$ 773',
      label: 'Linha de pobreza por pessoa ao mês',
      note: 'Equivale a US$ 8,30 por dia.',
    },
    {
      value: '4,6%',
      label: 'Extrema pobreza',
      note: 'Ficou estável em relação a 2024.',
    },
    {
      value: 'R$ 2.264',
      label: 'Renda média por pessoa ao mês',
      note: 'Alta de 6,9% sobre 2024.',
    },
  ],
  sections: [
    {
      heading: 'O que o IBGE divulgou em 4 de dezembro',
      paragraphs: [
        'A Síntese de Indicadores Sociais 2026, divulgada pelo IBGE em 4 de dezembro de 2026, mostra que a parcela de brasileiros na pobreza caiu de 26,5% em 2024 para 24,8% em 2025. É a menor taxa da série histórica, iniciada em 2012.',
        'Em número de pessoas, são 52,8 milhões na pobreza, 3,4 milhões a menos que um ano antes. Já a extrema pobreza não teve redução relevante: ficou em 4,6% da população, cerca de 9,7 milhões de pessoas, segundo a Agência Brasil.',
        'O levantamento usa as linhas do Banco Mundial, atualizadas em junho de 2025: US$ 8,30 por pessoa por dia para a pobreza e US$ 3 por dia para a extrema pobreza. Convertidas pelo IBGE, equivalem a R$ 773 e R$ 279 por pessoa ao mês em 2025. O Brasil não tem uma linha oficial única, por isso outros critérios geram outros totais.',
      ],
    },
    {
      heading: 'Como saber onde a sua família se encaixa',
      image: {
        src: '/images/news/ibge-pobreza-cai-a-24-8-em-2025-menor-taxa-da-serie-detalhe.jpg',
        alt: 'Detalhe da ilustração: taxas de pobreza de 2024 e 2025 e a linha de R$ 773 por pessoa.',
        caption: 'A conta é feita pela renda de cada pessoa da casa.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'A medida é a renda domiciliar per capita: some tudo o que a casa recebe no mês e divida pelo número de moradores. Em uma família de quatro pessoas com R$ 3.000, cada uma fica com R$ 750. O valor está abaixo de R$ 773, portanto dentro da linha de pobreza usada no estudo.',
        'Para essa família de quatro pessoas, a linha de pobreza corresponde a R$ 3.092 de renda total, e a de extrema pobreza, a R$ 1.116. Se a renda da casa fosse de R$ 1.100, cada morador teria R$ 275, abaixo dos R$ 279.',
        'Esses valores servem para a estatística. Eles não definem quem tem direito a Bolsa Família, BPC ou outros benefícios, que seguem regras próprias de renda e cadastro. Para conferir os critérios dos programas, use as calculadoras de Bolsa Família e BPC.',
      ],
      table: {
        caption: 'Linhas de 2025 aplicadas ao tamanho da família',
        columns: ['Moradores', 'Pobreza (R$ 773)', 'Extrema pobreza (R$ 279)'],
        rows: [
          ['1', 'R$ 773', 'R$ 279'],
          ['2', 'R$ 1.546', 'R$ 558'],
          ['3', 'R$ 2.319', 'R$ 837'],
          ['4', 'R$ 3.092', 'R$ 1.116'],
        ],
      },
    },
    {
      heading: 'Renda recorde, mas desigualdade maior',
      paragraphs: [
        'O rendimento médio domiciliar por pessoa chegou a R$ 2.264 por mês em 2025, alta de 6,9% sobre 2024 e de 27% desde 2012. A mediana, valor que divide a população ao meio, foi de R$ 1.490, abaixo do salário mínimo daquele ano, de R$ 1.518.',
        'O crescimento não foi igual. Entre os 10% de maior renda, a alta foi de 8,7%. Entre os 10% de menor renda, de 3%. Com isso, o índice de Gini, que mede a desigualdade e quanto mais alto pior, passou de 0,504 para 0,511.',
        'Os 10% mais ricos ficaram com 40,3% da renda, média de R$ 9.118 por pessoa. Os 10% mais pobres ficaram com 1,2%, média de R$ 268.',
      ],
    },
    {
      heading: 'Quem é mais atingido e o peso dos programas sociais',
      paragraphs: [
        'Crianças e adolescentes de até 14 anos são o grupo mais afetado: 42,1% estavam na pobreza e 8,3% na extrema pobreza. Entre pessoas de 60 anos ou mais, as taxas eram de 10,4% e 1,9%.',
        'O Nordeste concentra 26,8% da população, mas reúne 45,2% dos pobres e 50,6% dos extremamente pobres. Na área rural, a pobreza atingia 44,9% dos moradores, contra 22,1% nas cidades. Entre pardos, a taxa era de 32%, entre pretos, 29,2%, e entre brancos, 16,1%.',
        'O IBGE simulou o cenário sem os benefícios de programas sociais. A extrema pobreza subiria de 4,6% para 11%, e a pobreza, de 24,8% para 30,1%. O trabalho também pesa: a pobreza atingia 12,7% dos ocupados e 50,7% dos desocupados. Entre empregados sem carteira, eram 21,9%, e entre os com carteira, 7,9%.',
      ],
    },
  ],
  faq: [
    {
      question: 'Qual é a linha de pobreza usada pelo IBGE neste estudo?',
      answer:
        'A do Banco Mundial, de US$ 8,30 por pessoa por dia, equivalente a R$ 773 por mês em 2025. A de extrema pobreza é de US$ 3, ou R$ 279 por mês.',
    },
    {
      question: 'Estar abaixo de R$ 773 por pessoa garante algum benefício?',
      answer:
        'Não. A linha é estatística. Cada programa social tem regras próprias de renda, cadastro e seleção.',
    },
    {
      question: 'Os dados são de 2026?',
      answer:
        'Não. A publicação é de 2026, mas os números de pobreza e renda se referem ao ano de 2025.',
    },
  ],
  sources: [
    {
      label:
        'Agência Brasil: IBGE, pobreza atinge menor valor da série histórica (4/12/2026)',
      url: 'https://agenciabrasil.ebc.com.br/economia/noticia/2026-12/ibge-pobreza-atinge-menor-valor-da-serie-historica',
    },
    {
      label:
        'Agência Gov: Brasil tem a menor taxa de pobreza da série histórica (4/12/2026)',
      url: 'https://agenciagov.ebc.com.br/noticias/202612/brasil-tem-a-menor-taxa-de-pobreza-da-seria-historica',
    },
    {
      label: 'IBGE: Síntese de Indicadores Sociais',
      url: 'https://www.ibge.gov.br/estatisticas/sociais/trabalho/9221-sintese-de-indicadores-sociais.html',
    },
  ],
} as const satisfies NewsDocument;
