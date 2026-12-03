import type { NewsDocument } from '../../types';

export const newsDolarFecha3Dezembro2026 = {
  kind: 'news',
  slug: 'dolar-fecha-a-r-5-68-em-3-12-quarta-alta-seguida-e-ibovespa-recua',
  title:
    'Dólar sobe mais de 1,6% e fecha perto de R$ 5,68 em 3/12; Bolsa recua com dúvida fiscal',
  description:
    'O dólar teve a quarta alta seguida em 3/12, perto de R$ 5,68, e o Ibovespa caiu cerca de 1% no fim da tarde, com as contas públicas no radar.',
  category: 'mercado',
  coverImage: {
    src: '/images/news/dolar-fecha-a-r-5-68-em-3-12-quarta-alta-seguida-e-ibovespa-recua.jpg',
    alt: 'Documento com o resumo do mercado de 3/12, gráfico em alta, cédulas de dólar e de real, caneta e moedas.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'thales-xavier',
  publishedAt: '2026-12-03',
  updatedAt: '2026-12-03',
  tags: ['dolar', 'ibovespa', 'fechamento', 'cambio', 'bolsa', 'dezembro'],
  featuredCalculators: ['porcentagem', 'cdb-liquido'],
  highlights: [
    {
      value: 'R$ 5,68',
      label: 'Dólar perto do fechamento em 3/12',
      note: 'Entre R$ 5,679 e R$ 5,686 nas coberturas.',
    },
    {
      value: '4º',
      label: 'Dia seguido de alta do dólar',
      note: 'Em 2/12 a moeda fechou a R$ 5,5873.',
    },
    {
      value: '-1,1%',
      label: 'Ibovespa no fim da tarde',
      note: 'Por volta de 170,7 mil pontos.',
    },
  ],
  sections: [
    {
      heading: 'Como terminou o dia',
      paragraphs: [
        'O dólar encerrou a quinta-feira, 3 de dezembro, em forte alta e completou o quarto avanço seguido. As coberturas do mercado registram o fechamento entre R$ 5,679, com alta de 1,64%, e R$ 5,6864, com alta de 1,77%, diferença que decorre do horário e da fonte de cada coleta. Na véspera, a moeda tinha fechado a R$ 5,5873, praticamente estável.',
        'Na bolsa, o Ibovespa caminhava para a terceira queda seguida. Nas coberturas publicadas no fim da tarde, o índice recuava cerca de 1,1%, por volta de 170,7 mil pontos, depois de ficar por um momento abaixo dos 170 mil. O número pode ter pequeno ajuste no encerramento oficial da B3. Em 2/12, o índice tinha fechado a 172.625,31 pontos.',
      ],
      table: {
        caption: 'Mercado em 3/12/2026, segundo as coberturas do fim da tarde',
        columns: ['Indicador', 'Resultado'],
        rows: [
          ['Dólar em 3/12', 'entre R$ 5,679 e R$ 5,686'],
          ['Dólar em 2/12', 'R$ 5,5873'],
          ['Ibovespa no fim da tarde', 'cerca de 170,7 mil pontos'],
          ['Ibovespa em 2/12', '172.625,31 pontos'],
        ],
      },
    },
    {
      heading: 'O que pesou sobre o câmbio e as ações',
      image: {
        src: '/images/news/dolar-fecha-a-r-5-68-em-3-12-quarta-alta-seguida-e-ibovespa-recua-detalhe.jpg',
        alt: 'Detalhe do resumo do mercado com o dólar perto de R$ 5,68 e o Ibovespa em queda de cerca de 1,1%.',
        caption: 'Os números centrais do pregão de 3 de dezembro de 2026.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'O centro das atenções foi o pacote para as contas públicas que o governo prepara. Circularam notícias de que o presidente Lula teria recuado da discussão sobre conter o crescimento dos gastos mínimos com saúde e educação. Até o fim da tarde, nenhuma medida tinha sido apresentada oficialmente.',
        'Outro fator foi a atividade mais fraca. O IBGE informou que a produção industrial caiu 0,2% em outubro na comparação com setembro, um dia depois de o PIB do 3º trimestre mostrar queda de 0,4%.',
        'Lá fora, os investidores aguardavam o relatório de emprego dos Estados Unidos, previsto para 4/12, que pesa nas apostas sobre os juros americanos. Entre as ações brasileiras, os grandes bancos estavam entre as principais pressões de baixa no fim da tarde, com Banco do Brasil, Bradesco e Itaú em queda. Exportadoras como a Suzano apareciam entre as altas, favorecidas pelo dólar mais caro.',
      ],
    },
    {
      heading: 'Quanto a alta pesa no seu bolso',
      paragraphs: [
        'Uma compra de US$ 1.000 que saía por R$ 5.587,30 ao fechamento de 2/12 passaria a R$ 5.686,40 pela cotação mais alta de 3/12, uma diferença de R$ 99,10 em um único dia. Cartões e casas de câmbio cobram IOF e spread além da cotação comercial, então o valor final é maior.',
        'Para quem tem viagem marcada, comprar a moeda aos poucos, em datas diferentes, reduz o risco de pegar justamente o pior dia. Quem tem dívida ou assinatura em dólar deve conferir a data de conversão usada pelo cartão.',
        'Na bolsa, R$ 10.000 aplicados em um fundo que acompanhasse o Ibovespa teriam recuado cerca de R$ 110 com uma queda de 1,1%. A perda só se realiza com a venda, e o resultado de um dia não indica o dos próximos. A informação é geral e não é recomendação de compra ou venda.',
      ],
    },
    {
      heading: 'O que observar a partir de agora',
      paragraphs: [
        'Três eventos concentram a atenção: a apresentação das medidas fiscais pelo governo, o dado de emprego nos Estados Unidos em 4/12 e a reunião do Copom na semana seguinte, que define a taxa Selic. Cada um deles pode mudar o humor do mercado nos dois sentidos.',
        'Quem aplica em renda fixa atrelada à Selic ou ao CDI não sente a oscilação diária da bolsa. Já os títulos prefixados e os atrelados à inflação podem mudar de preço antes do vencimento quando os juros futuros sobem. Se o dinheiro for necessário no curto prazo, vale conferir o vencimento e o tipo de cada aplicação.',
        'Para calcular a variação de qualquer cotação, use a calculadora de porcentagem do portal.',
      ],
    },
  ],
  faq: [
    {
      question: 'Por que há duas cotações para o dólar de 3/12?',
      answer:
        'Porque cada cobertura coletou o dado em um horário. Os fechamentos informados vão de R$ 5,679 a R$ 5,686, sempre em alta acima de 1,6%.',
    },
    {
      question: 'O dólar turismo é o mesmo valor?',
      answer:
        'Não. O dólar turismo e o do cartão incluem spread e impostos e custam mais que a cotação comercial citada.',
    },
  ],
  sources: [
    {
      label: 'InfoMoney: cobertura do fechamento do dólar em 3/12/2026',
      url: 'https://www.infomoney.com.br/mercados/dolar-hoje-abertura-fechamento-comercial-turismo-03122026/',
    },
    {
      label: 'Misto Brasil: dólar dispara e Bolsa recua com dúvidas fiscais',
      url: 'https://mistobrasil.com/2026/12/03/dolar-dispara-a-r-568-e-bolsa-recua-com-duvidas-fiscais/',
    },
    {
      label: 'Gazeta Brasil: fechamento do mercado em 3/12/2026',
      url: 'https://gazetabrasil.com.br/economia/2026/12/03/dolar-sobe-pelo-quarto-dia-seguido-e-ibovespa-recua-veja-o-fechamento-do-mercado/',
    },
    {
      label: 'B3: índice Ibovespa',
      url: 'https://www.b3.com.br/pt_br/market-data-e-indices/indices/indices-amplos/ibovespa.htm',
    },
  ],
} as const satisfies NewsDocument;
