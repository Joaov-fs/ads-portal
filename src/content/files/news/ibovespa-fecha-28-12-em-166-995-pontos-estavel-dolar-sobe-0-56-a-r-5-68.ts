import type { NewsDocument } from '../../types';

export const newsIbovespaDolar28Dezembro = {
  kind: 'news',
  slug: 'ibovespa-fecha-28-12-em-166-995-pontos-estavel-dolar-sobe-0-56-a-r-5-68',
  title:
    'Ibovespa fecha estável em 166.995 pontos e dólar sobe 0,56%, a R$ 5,68, em 28/12',
  description:
    'Em 28/12, a bolsa subiu 0,01% após oscilar com o ataque dos EUA a Cuba, e o dólar fechou em alta de 0,56%, a R$ 5,68. Veja o efeito em reais.',
  category: 'mercado',
  coverImage: {
    src: '/images/news/ibovespa-fecha-28-12-em-166-995-pontos-estavel-dolar-sobe-0-56-a-r-5-68-foto.jpg',
    alt: 'Edifício-sede do Banco Central, em Brasília, com nuvens carregadas ao fundo.',
    caption: 'Edifício-sede do Banco Central, em Brasília, em 7/11/2021.',
    credit: 'Foto: Leonardo Sá/Agência Senado',
    license: 'CC BY 2.0',
    sourceUrl: 'https://www.flickr.com/photos/agenciasenado/51828857518/',
  },
  authorId: 'sara-souza',
  publishedAt: '2026-12-28',
  updatedAt: '2026-12-28',
  tags: ['ibovespa', 'dolar', 'bolsa', 'cambio', 'focus'],
  featuredCalculators: ['porcentagem', 'cdi', 'juros-compostos'],
  inOneMinute: {
    whatHappened:
      'A bolsa chegou a cair mais de 1% ao longo do dia com o ataque militar dos EUA a Cuba, mas se recuperou e terminou a segunda-feira no zero a zero. O dólar não acompanhou e subiu.',
    whatChangesForYou:
      'Quem tem viagem ou compra em dólar paga mais caro que na semana passada: cada R$ 0,10 de variação muda em R$ 200 a conta de US$ 2.000. Quem investe na bolsa quase não sentiu o dia.',
    whatComesNext:
      'Os últimos pregões do ano tendem a ter pouca negociação, com o noticiário internacional no radar. O efeito sobre juros e câmbio depende de novos movimentos nos EUA e no Caribe.',
  },
  highlights: [
    {
      value: 'R$ 19,4 bi',
      label: 'Volume financeiro na B3',
      note: 'Abaixo da média de R$ 33,3 bi de dezembro.',
    },
    {
      value: '1.829 pontos',
      label: 'Distância entre mínima e máxima',
      note: 'De 165.165,73 a 166.995,27, cerca de 1,1% do índice.',
    },
    {
      value: 'R$ 11.359',
      label: 'Custo de US$ 2.000 a R$ 5,6796',
      note: 'Sem IOF, taxas ou spread do banco e da casa de câmbio.',
    },
  ],
  sections: [
    {
      heading: 'Como a bolsa e o dólar fecharam em 28/12',
      paragraphs: [
        'O Ibovespa, principal índice da B3, fechou a segunda-feira, 28/12, com alta de 0,01%, aos 166.994,78 pontos, praticamente estável. Na mínima do dia foi a 165.165,73 pontos e, na máxima, a 166.995,27, de acordo com o balanço da B3 no portal Bora Investir.',
        'O dólar comercial subiu 0,56% e fechou a R$ 5,68 (R$ 5,6796, segundo o Money Times). Na Bolsa de Nova York, os três principais índices terminaram no vermelho.',
        'O volume financeiro de R$ 19,4 bilhões ficou abaixo da média diária de dezembro até 21/12, de R$ 33,3 bilhões, segundo a Reuters em balanço anterior. Com menos negócios no fim do ano, os preços ficam mais sujeitos a oscilações com notícias.',
      ],
      table: {
        caption: 'Fechamento de 28/12/2026',
        columns: ['Indicador', 'Resultado'],
        rows: [
          ['Ibovespa', '166.994,78 pontos (+0,01%)'],
          ['Dólar comercial', 'R$ 5,68 (+0,56%)'],
          ['Dow Jones (Nova York)', '-0,11%'],
          ['S&P 500 (Nova York)', '-0,16%'],
          ['Nasdaq (Nova York)', '-0,38%'],
        ],
      },
    },
    {
      heading: 'O que moveu o mercado: ataque dos EUA a Cuba',
      image: {
        src: '/images/news/ibovespa-fecha-28-12-em-166-995-pontos-estavel-dolar-sobe-0-56-a-r-5-68-detalhe.jpg',
        alt: 'Detalhe das torres do edifício-sede do Banco Central, em Brasília, sob céu nublado.',
        caption: 'Torres do Banco Central, em Brasília, em 7/11/2021.',
        credit: 'Foto: Leonardo Sá/Agência Senado',
        license: 'CC BY 2.0',
        sourceUrl: 'https://www.flickr.com/photos/agenciasenado/51828857518/',
      },
      paragraphs: [
        'Segundo a B3, o dia foi de cautela por causa do ataque dos Estados Unidos a instalações militares de Havana, em Cuba. As bolsas do mundo caíram de início, mas perderam força depois que o presidente americano Donald Trump sinalizou que não esperava novas ofensivas.',
        'No Brasil, a Petrobras ajudou o índice a se recuperar ao longo do dia, segundo a cobertura do portal Suno. O mercado também digeriu o último boletim Focus de 2026, divulgado nesta segunda-feira: a projeção para o IPCA do ano subiu de 5,20% para 5,21%, e a do PIB caiu de 1,69% para 1,67%. Para 2027, ficaram em 5,38% a inflação e em 0,60% o crescimento.',
      ],
    },
    {
      heading: 'O que isso muda no seu bolso, em reais',
      paragraphs: [
        'Quem tem viagem marcada: US$ 2.000 a R$ 5,6796 custam R$ 11.359,20, sem IOF, taxas e spread. Em 22/12, quando o dólar fechou a R$ 5,6546, a mesma conta dava R$ 11.309,20. A diferença é de R$ 50 em seis dias.',
        'Quem investe em renda variável: uma carteira de R$ 10.000 que replicasse o Ibovespa ganhou cerca de R$ 1 no dia (0,01%). Quem olhou o índice na mínima, porém, viu um recuo de mais de 1%, o que equivale a cerca de R$ 110 a menos nessa mesma carteira. Oscilações assim fazem parte da renda variável e só viram perda para quem vende.',
        'Quem compra produtos importados: dólar mais alto tende a pressionar preços de itens com insumo importado, mas o repasse leva semanas e depende da média do câmbio, não de um único dia.',
      ],
    },
    {
      heading: 'O que acompanhar nos próximos pregões',
      paragraphs: [
        'O mercado segue atento a desdobramentos do episódio entre EUA e Cuba e ao tom do governo americano. Com baixa liquidez, notícias externas costumam mexer mais com o câmbio e com a bolsa nesta época do ano.',
        'Lembre que a cotação divulgada nos noticiários é a do mercado. O dólar do seu banco, do cartão ou da casa de câmbio inclui spread e impostos, e por isso é mais alto.',
      ],
    },
  ],
  faq: [
    {
      question: 'Quanto o Ibovespa fechou em 28/12?',
      answer:
        'Fechou em 166.994,78 pontos, alta de 0,01%, segundo a B3 (Bora Investir). Outros veículos arredondam para 166.997, por diferença de apuração no fim do pregão.',
    },
    {
      question: 'Quanto o dólar fechou em 28/12?',
      answer:
        'O dólar comercial subiu 0,56% e fechou a R$ 5,68 (R$ 5,6796, conforme o Money Times). A cotação do banco ou do cartão inclui spread e IOF.',
    },
    {
      question: 'Por que a bolsa ficou estável depois de cair de manhã?',
      answer:
        'As bolsas globais recuaram com o ataque dos EUA a Cuba e depois reduziram as perdas, quando Trump sinalizou que não esperava novas ofensivas. No Brasil, a Petrobras ajudou na recuperação.',
    },
  ],
  sources: [
    {
      label:
        'B3 Bora Investir: Ibovespa fecha estável, em dia de cautela com ataque à Cuba; dólar vai a R$ 5,68',
      url: 'https://borainvestir.b3.com.br/noticias/mercado/ibovespa-b3-fecha-estavel-em-dia-de-cautela-com-ataque-a-cuba-dolar-vai-a-r-568/',
    },
    {
      label:
        'Money Times: Ibovespa fecha em leve alta de 0,01%; dólar sobe a R$ 5,6796',
      url: 'https://www.moneytimes.com.br/tempo-real-ibovespa-28-12-26-davs/',
    },
    {
      label: 'Suno: Petrobras salva Ibovespa após ataque dos EUA a Cuba',
      url: 'https://www.suno.com.br/noticias/ibovespa-hoje-petrobras-ataque-eua-cuba/',
    },
    {
      label: 'Banco Central: boletim Focus',
      url: 'https://www.bcb.gov.br/publicacoes/focus',
    },
  ],
} as const satisfies NewsDocument;
