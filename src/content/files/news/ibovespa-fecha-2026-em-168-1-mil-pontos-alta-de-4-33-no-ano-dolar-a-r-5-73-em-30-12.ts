import type { NewsDocument } from '../../types';

export const newsIbovespaDolar30Dezembro = {
  kind: 'news',
  slug: 'ibovespa-fecha-2026-em-168-1-mil-pontos-alta-de-4-33-no-ano-dolar-a-r-5-73-em-30-12',
  title:
    'Ibovespa fecha 2026 em 168,1 mil pontos, com alta de 4,33% no ano, e dólar vai a R$ 5,73',
  description:
    'A bolsa fechou 2026 com alta de 4,33% e o dólar acumulou 4,37% no ano, a R$ 5,727. Sem pregão em 31/12 e 1º/1, a B3 volta em 4/1. Veja a conta em reais.',
  category: 'mercado',
  coverImage: {
    src: '/images/news/ibovespa-fecha-2026-em-168-1-mil-pontos-alta-de-4-33-no-ano-dolar-a-r-5-73-em-30-12-foto.jpg',
    alt: 'Fachada de pedra com colunas ornamentadas do edifício-sede da B3, no centro de São Paulo.',
    caption: 'Fachada do edifício-sede da B3, no centro de São Paulo, em 2014.',
    credit: 'Foto: Wilfredo Rodríguez (Wilfredor)',
    license: 'CC0',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:S%C3%A3o_Paulo_Stock_Exchange_Bovespa_Building.jpg',
  },
  authorId: 'thales-xavier',
  publishedAt: '2026-12-30',
  updatedAt: '2026-12-30',
  tags: ['ibovespa', 'dolar', 'bolsa', 'cambio', 'fechamento-2026'],
  featuredCalculators: ['porcentagem', 'juros-compostos', 'cdi'],
  inOneMinute: {
    whatHappened:
      'No último pregão do ano, quarta-feira, 30/12, o Ibovespa recuou 0,07% com a ata do Fed e a queda do petróleo, enquanto o dólar subiu perto de 0,9% e fechou 2026 acima de R$ 5,72.',
    whatChangesForYou:
      'Quem comprou dólar no fim de 2025 paga hoje cerca de 4,4% a mais. Para quem investe em ações, o índice fechou o ano no azul, mas muito abaixo do ganho de 2025.',
    whatComesNext:
      'Não há pregão em 31/12 nem em 1º/1/2027. A B3 volta a operar na segunda-feira, 4/1, e o primeiro Copom de 2027 decide a Selic em 27/1.',
  },
  highlights: [
    {
      value: 'R$ 15,8 bi',
      label: 'Volume financeiro do dia',
      note: 'Cerca de metade da média diária de dezembro, de R$ 30,7 bi.',
    },
    {
      value: '-5,74%',
      label: 'Ibovespa em dezembro',
      note: 'O mês apagou boa parte do ganho acumulado em 2026.',
    },
    {
      value: 'R$ 478',
      label: 'Mais caros: US$ 2.000 no ano',
      note: 'Diferença entre R$ 5,4879 (fim de 2025) e R$ 5,727, sem IOF e spread.',
    },
  ],
  sections: [
    {
      heading: 'Como a bolsa e o dólar fecharam o ano',
      paragraphs: [
        'O Ibovespa, principal índice da B3, fechou a quarta-feira, 30/12, em queda de 0,07%, perto de 168,1 mil pontos. Os veículos consultados divergem por poucos pontos: 168.097 na Folhapress (O Tempo) e 168.104 no Metrópoles, uma diferença de cerca de 0,004%. Com isso, o índice terminou 2026 com alta de 4,33%.',
        'O dólar comercial subiu cerca de 0,9% no dia e fechou a R$ 5,727, segundo a Folhapress. Sobre o fim de 2025, quando fechou a R$ 5,4879, a alta no ano é de 4,37% (alguns veículos arredondam para 4,39%).',
        'O volume financeiro foi de R$ 15,8 bilhões, bem abaixo da média diária de R$ 30,7 bilhões em dezembro, segundo o Metrópoles. É o padrão do fim de ano: com menos gente negociando, qualquer notícia move mais os preços.',
      ],
      table: {
        caption: 'Fechamento de 30/12/2026',
        columns: ['Indicador', 'Fechamento', 'Dia', 'Acumulado em 2026'],
        rows: [
          ['Ibovespa', 'Cerca de 168,1 mil pontos', '-0,07%', '+4,33%'],
          ['Dólar comercial', 'R$ 5,727', 'Cerca de +0,9%', '+4,37%'],
        ],
      },
    },
    {
      heading: 'O que moveu o mercado no último pregão',
      image: {
        src: '/images/news/ibovespa-fecha-2026-em-168-1-mil-pontos-alta-de-4-33-no-ano-dolar-a-r-5-73-em-30-12-detalhe.jpg',
        alt: 'Detalhe da fachada com janelas e capitéis esculpidos do edifício-sede da B3, em São Paulo.',
        caption:
          'Detalhe do edifício-sede da B3, no centro de São Paulo, em 2014.',
        credit: 'Foto: Wilfredo Rodríguez (Wilfredor)',
        license: 'CC0',
        sourceUrl:
          'https://commons.wikimedia.org/wiki/File:S%C3%A3o_Paulo_Stock_Exchange_Bovespa_Building.jpg',
      },
      paragraphs: [
        'A ata da reunião mais recente do Fed, o banco central dos Estados Unidos, divulgada nesta quarta-feira, deixou o mercado cauteloso com os juros americanos. No Brasil, as ações da Petrobras recuaram com a queda do petróleo, e os grandes bancos sustentaram o índice por parte do dia, segundo a Folhapress.',
        'O dólar também sofreu com a disputa pela Ptax de fim de mês, taxa de referência usada em contratos. O mercado ainda digeriu a dívida bruta do governo, de 83,6% do PIB em novembro, e o Caged, que fechou 12,7 mil vagas formais no mês.',
      ],
    },
    {
      heading: 'O que isso muda no seu bolso, em reais',
      paragraphs: [
        'Quem viaja ou compra em dólar: US$ 2.000 custavam R$ 10.975,80 a R$ 5,4879, a cotação do fim de 2025, e custam R$ 11.454,00 a R$ 5,727. São R$ 478,20 a mais, antes de IOF, taxas e spread da casa de câmbio ou do cartão.',
        'Quem aplicou em ações: uma carteira de R$ 10.000 que acompanhasse o Ibovespa ao longo de 2026 valeria cerca de R$ 10.433, sem contar dividendos, taxas e imposto. O resultado fica longe dos 33,66% de 2025, mas deixa para trás os 10,36% negativos de 2024.',
        'Quem olha só o último dia: os mesmos R$ 10.000 perderam cerca de R$ 7 em 30/12 (0,07%). Oscilação diária assim só vira perda para quem vende. A cotação dos noticiários é a do mercado, e o dólar do banco ou do cartão custa mais.',
      ],
    },
    {
      heading: 'Calendário de 31/12 em diante',
      paragraphs: [
        'Não haverá pregão na B3 em 31/12 nem no feriado de 1º/1/2027. As negociações voltam na segunda-feira, 4/1. Fica valendo o fechamento de 30/12 como o último de 2026.',
        'O próximo marco para juros e câmbio é a reunião do Copom em 27/1, a primeira de 2027. Até lá, o mercado olha o boletim Focus de segunda-feira, a bolsa e o dólar na reabertura e as sinalizações do Fed.',
      ],
    },
  ],
  faq: [
    {
      question: 'Quanto o Ibovespa fechou em 30/12/2026?',
      answer:
        'Fechou perto de 168,1 mil pontos, queda de 0,07% no dia e alta de 4,33% em 2026. A Folhapress registra 168.097 pontos e o Metrópoles, 168.104.',
    },
    {
      question: 'Quanto o dólar fechou em 30/12/2026?',
      answer:
        'O dólar comercial fechou a R$ 5,727, alta de cerca de 0,9% no dia e de 4,37% no ano. O dólar do banco ou do cartão inclui spread e IOF.',
    },
    {
      question: 'Quando a bolsa volta a funcionar?',
      answer:
        'Não há pregão em 31/12 nem em 1º/1/2027. A B3 volta a operar na segunda-feira, 4/1/2027.',
    },
  ],
  sources: [
    {
      label:
        'O Tempo (Folhapress): Bolsa de Valores fecha 2026 com alta de 4,33%; dólar sobe 4,37% e vai a R$ 5,727',
      url: 'https://www.otempo.com.br/economia/2026/12/30/bolsa-de-valores-fecha-2026-com-alta-de-4-33-dolar-sobe-4-37-e-vai-a-r-5-727',
    },
    {
      label: 'Metrópoles: Ibovespa fecha último pregão do ano estável',
      url: 'https://www.metropoles.com/brasil/ibovespa-fecha-ultimo-pregao-do-ano-estavel-dolar-fica-cotado-a-r-573',
    },
    {
      label: 'B3: calendário de negociação',
      url: 'https://www.b3.com.br/pt_br/market-data-e-indices/',
    },
  ],
} as const satisfies NewsDocument;
