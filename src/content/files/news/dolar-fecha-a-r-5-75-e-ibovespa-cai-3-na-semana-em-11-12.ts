import type { NewsDocument } from '../../types';

export const newsDolar575Ibovespa11Dezembro = {
  kind: 'news',
  slug: 'dolar-fecha-a-r-5-75-e-ibovespa-cai-3-na-semana-em-11-12',
  title:
    'Dólar cai 0,54% e fecha a R$ 5,75 em 11/12; Ibovespa recua 3% na semana',
  description:
    'Moeda americana terminou a sexta em R$ 5,7503 e o Ibovespa em 165.174 pontos, com queda de 3,00% na semana. Veja o efeito em compras e investimentos.',
  category: 'mercado',
  coverImage: {
    src: '/images/news/dolar-fecha-a-r-5-75-e-ibovespa-cai-3-na-semana-em-11-12.jpg',
    alt: 'Ilustração com o fechamento do dólar a R$ 5,75 e do Ibovespa em 11/12, um celular, um gráfico em queda e cédulas.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'pedro-bueno-salvador',
  publishedAt: '2026-12-11',
  updatedAt: '2026-12-11',
  tags: ['dolar', 'ibovespa', 'cambio', 'bolsa', 'petrobras'],
  featuredCalculators: ['porcentagem', 'juros-compostos'],
  highlights: [
    {
      value: 'R$ 5,7503',
      label: 'Dólar no fechamento de 11/12',
      note: 'Queda de 0,54% no dia.',
    },
    {
      value: '165.174',
      label: 'Pontos do Ibovespa',
      note: 'Queda de 0,24% no dia.',
    },
    {
      value: '-3,00%',
      label: 'Ibovespa na semana',
      note: 'No mês, a queda é de 7,39%.',
    },
  ],
  sections: [
    {
      heading: 'Como fecharam o dólar e a Bolsa em 11 de dezembro',
      paragraphs: [
        'O dólar comercial fechou a sexta-feira, 11 de dezembro, em R$ 5,7503, queda de 0,54%. A moeda oscilou entre R$ 5,723 e R$ 5,759 ao longo do pregão. No dia anterior, o fechamento tinha sido de R$ 5,782.',
        'Na semana, o dólar ainda sobe: a Agência Brasil calcula alta de 0,74%, e outro veículo de mercado aponta 0,66%, diferença que vem do critério de cada cálculo. No mês, a alta é de 3,28%, e no ano, de 4,76%.',
        'O Ibovespa, principal índice da Bolsa brasileira, caiu 0,24% e fechou em 165.174 pontos. Na semana, perdeu 3,00%. No mês, a queda é de 7,39%, mas no ano o índice ainda acumula alta de 2,51%.',
      ],
      table: {
        caption: 'Fechamento de 11 de dezembro de 2026',
        columns: ['Indicador', 'Fechamento', 'Variação no dia', 'Na semana'],
        rows: [
          ['Dólar comercial', 'R$ 5,7503', '-0,54%', 'Alta de cerca de 0,7%'],
          ['Ibovespa', '165.174 pontos', '-0,24%', '-3,00%'],
        ],
      },
    },
    {
      heading: 'O que pesou no dia',
      image: {
        src: '/images/news/dolar-fecha-a-r-5-75-e-ibovespa-cai-3-na-semana-em-11-12-detalhe.jpg',
        alt: 'Detalhe do quadro de fechamento: dólar a R$ 5,75, queda de 0,54% e Ibovespa a 165.174 pontos, com perda de 3,00% na semana.',
        caption:
          'Os números do fechamento de 11/12, em ilustração do PortalFina.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'No exterior, o dólar perdeu força e os rendimentos dos títulos do Tesouro dos Estados Unidos recuaram. O petróleo também caiu: o Brent fechou a US$ 84,77, queda de cerca de 6%, com a expectativa de menos tensão no Oriente Médio.',
        'A queda do petróleo puxou a Petrobras para baixo. As ações preferenciais (PETR4) recuaram 3,94%, a R$ 39,79, e as ordinárias (PETR3), 4,09%, a R$ 45,00. A estatal responde por cerca de 13,5% do Ibovespa, por isso pesa no índice.',
        'No Brasil, o Congresso concluiu a votação do pacote fiscal. O texto inclui o aumento da CSLL dos bancos de 20% para 25% e o Imposto de Renda de 5% sobre rendimentos de fundos imobiliários, Fiagros, LCI, LCA, CRI e CRA, medidas já tratadas pelo PortalFina em notícias anteriores.',
      ],
    },
    {
      heading: 'Quanto isso pesa no bolso',
      paragraphs: [
        'Quem compra US$ 1.000 pelo dólar comercial de R$ 5,7503 paga R$ 5.750,30. Pela cotação de 10/12 (R$ 5,782), seriam R$ 5.782,00: uma diferença de R$ 31,70 a menos. Na compra de cartão, viagem ou remessa, o valor final ainda inclui o spread da instituição e o IOF, que mudam o resultado.',
        'Na Bolsa, uma carteira que acompanhasse o Ibovespa com R$ 10.000 aplicados no início da semana teria perdido cerca de R$ 300 (3,00%), sem contar dividendos. A conta é uma simulação: ninguém aplica exatamente no índice, e cada ação tem comportamento próprio.',
        'Uma semana de queda não define a direção do mercado. Para o investidor de longo prazo, vale comparar o resultado com o do CDI e com o prazo da meta, e usar a calculadora de porcentagem e a de juros compostos do portal para entender o efeito das variações. Este texto é informativo e não recomenda compra ou venda.',
      ],
    },
  ],
  faq: [
    {
      question: 'Quanto fechou o dólar em 11/12?',
      answer:
        'O dólar comercial fechou a R$ 5,7503, queda de 0,54% no dia, segundo a Agência Brasil.',
    },
    {
      question: 'Quanto o Ibovespa caiu na semana?',
      answer:
        'O índice fechou a 165.174 pontos, com queda de 0,24% no dia e de 3,00% na semana.',
    },
    {
      question: 'Por que a Petrobras caiu?',
      answer:
        'O petróleo recuou cerca de 6% no exterior, com a expectativa de menos tensão no Oriente Médio, e as ações da estatal acompanharam.',
    },
  ],
  sources: [
    {
      label: 'Agência Brasil: dólar cai para R$ 5,75, mas sobe 0,74% na semana',
      url: 'https://agenciabrasil.ebc.com.br/economia/noticia/2026-12/dolar-cai-para-r-575-nesta-sexta-feira-mas-sobe-074-na-semana',
    },
    {
      label:
        'Money Times: Ibovespa cai 0,24% com pacote fiscal e queda da Petrobras',
      url: 'https://www.moneytimes.com.br/ibovespa-cai-x-com-aprovacao-do-pacote-fiscal-na-camara-e-queda-da-petrobras-davs/',
    },
    {
      label: 'B3: índice Ibovespa',
      url: 'https://www.b3.com.br/pt_br/market-data-e-indices/indices/indices-amplos/ibovespa.htm',
    },
  ],
} as const satisfies NewsDocument;
