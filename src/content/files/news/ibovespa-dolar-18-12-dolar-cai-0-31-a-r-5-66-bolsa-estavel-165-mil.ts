import type { NewsDocument } from '../../types';

export const newsIbovespaDolar18Dezembro = {
  kind: 'news',
  slug: 'ibovespa-dolar-18-12-dolar-cai-0-31-a-r-5-66-bolsa-estavel-165-mil',
  title:
    'Dólar cai 0,31% e fecha a R$ 5,66; Ibovespa fica estável aos 165.061 pontos',
  description:
    'Em 18/12, a bolsa terminou praticamente parada e o dólar recuou. Na semana, a moeda caiu 1,58% e o Ibovespa, 0,07%. Veja o que muda em reais.',
  category: 'mercado',
  coverImage: {
    src: '/images/news/ibovespa-dolar-18-12-dolar-cai-0-31-a-r-5-66-bolsa-estavel-165-mil-foto.jpg',
    alt: 'Prédio do Banco Central visto da avenida, com carros estacionados.',
    caption: 'O Banco Central, em Brasília.',
    credit: 'Foto: Jefferson Rudy/Agência Senado',
    license: 'CC BY 2.0',
    sourceUrl: 'https://www.flickr.com/photos/agenciasenado/53742253489/',
  },
  authorId: 'thales-xavier',
  publishedAt: '2026-12-18',
  updatedAt: '2026-12-18',
  tags: ['ibovespa', 'dolar', 'bolsa', 'petrobras', 'cambio'],
  featuredCalculators: ['porcentagem', 'cdi', 'juros-compostos'],
  inOneMinute: {
    whatHappened:
      'A bolsa terminou o dia praticamente parada, em ajuste antes do fim do ano, e o dólar recuou, acumulando queda na semana.',
    whatChangesForYou:
      'Viagem e compras em dólar ficaram um pouco mais baratas que no início da semana. Quem investe em fundo de índice quase não sentiu o dia.',
    whatComesNext:
      'O mercado entra na reta final do ano com o Orçamento de 2027 aprovado e o petróleo em alta. Quem viaja pode comprar dólar em partes, sem depender de uma cotação.',
  },
  highlights: [
    {
      value: '-1,58%',
      label: 'Dólar na semana',
      note: 'Ibovespa fechou a semana com queda de 0,07%.',
    },
    {
      value: 'R$ 36,97 bi',
      label: 'Volume negociado no dia',
    },
    {
      value: '33 de 76',
      label: 'Ações do índice em alta',
      note: 'Outras 42 fecharam em baixa.',
    },
  ],
  sections: [
    {
      heading: 'Como fechou o pregão de 18/12',
      paragraphs: [
        'O dólar comercial encerrou 18/12 em queda de 0,31%, cotado a R$ 5,659. Na semana, a moeda acumulou desvalorização de 1,58%. No ano, ainda sobe 3,1%.',
        'O Ibovespa fechou aos 165.061 pontos, alta de 0,02%, praticamente estável. Na véspera, o índice tinha encerrado a 165.026 pontos. Durante o dia, oscilou entre 163.721 e 165.255 pontos, e o volume financeiro foi de R$ 36,97 bilhões. Na semana, o índice recuou 0,07%.',
        'Das 76 ações do índice, 33 fecharam em alta e 42 em baixa. O movimento foi descrito como ajuste depois das altas recentes e da proximidade do fim do ano, com sustentação principal das ações da Petrobras.',
      ],
    },
    {
      heading: 'Quem subiu, quem caiu e o que pesou no dia',
      image: {
        src: '/images/news/ibovespa-dolar-18-12-dolar-cai-0-31-a-r-5-66-bolsa-estavel-165-mil-detalhe.jpg',
        alt: 'Vista aérea do prédio do Banco Central.',
        caption: 'Sede do Banco Central, em Brasília.',
        credit: 'Foto: Pedro França/Agência Senado',
        license: 'CC BY-SA 4.0',
        sourceUrl: 'https://www.flickr.com/photos/agenciasenado/55038215449/',
      },
      paragraphs: [
        'Entre as maiores altas do Ibovespa, Assaí avançou 6,14% e Natura, 4,19%. Do lado das quedas, as construtoras foram o destaque negativo: Tenda perdeu 7,39% e MRV, 6,84%. Um dia antes, as duas tinham subido com a decisão do Conselho do FGTS sobre o Minha Casa, Minha Vida.',
        'No exterior, o Banco do Japão elevou a taxa de juros em 0,25 ponto percentual, para 1,5%, o maior nível em 31 anos. O petróleo seguiu em alta com ataques a navios comerciais: o Brent fechou a US$ 90,02, com alta de 6,19% na semana.',
        'Em Brasília, o Congresso aprovou a LDO e o Orçamento de 2027, com despesas de R$ 7,5 trilhões. Em Nova York, os três principais índices fecharam em alta: Dow Jones, 1,23%; Nasdaq, 1,92%.',
      ],
      table: {
        caption: 'Destaques do Ibovespa em 18/12',
        columns: ['Ação', 'Variação', 'Preço'],
        rows: [
          ['Assaí (ASAI3)', '+6,14%', 'R$ 10,99'],
          ['Natura (NATU3)', '+4,19%', 'R$ 4,23'],
          ['CSN (CSNA3)', '+3,36%', 'R$ 2,77'],
          ['Tenda (TEND3)', '-7,39%', 'R$ 15,80'],
          ['MRV (MRVE3)', '-6,84%', 'R$ 4,77'],
          ['Copasa (CSMG3)', '-4,93%', 'R$ 59,05'],
        ],
      },
    },
    {
      heading: 'O que isso muda no seu bolso',
      paragraphs: [
        'A R$ 5,659, comprar US$ 1.000 no câmbio comercial custa R$ 5.659. Antes da queda de 1,58% da semana, a mesma quantia custava perto de R$ 5.750, uma diferença de cerca de R$ 91.',
        'No dólar turismo e no cartão internacional o preço final é maior, porque entram a margem da instituição e o IOF. Quem viaja pode comprar em partes, em vez de depender de uma única cotação.',
        'Quem tinha R$ 10.000 em um fundo que replica exatamente o Ibovespa ganhou cerca de R$ 2 no dia e perdeu cerca de R$ 7 na semana, antes de taxas e impostos. O resultado de cada fundo pode diferir do índice.',
        'Dinheiro que será usado em poucos meses não deveria depender do humor da bolsa. Para esse prazo, compare aplicações atreladas ao CDI ou à Selic, sempre olhando o rendimento líquido de imposto.',
      ],
    },
  ],
  faq: [
    {
      question: 'Quanto o dólar fechou em 18/12?',
      answer:
        'O dólar comercial fechou a R$ 5,659, em queda de 0,31%, e acumulou baixa de 1,58% na semana.',
    },
    {
      question: 'Quanto o Ibovespa fechou em 18/12?',
      answer:
        'O índice fechou a 165.061 pontos, alta de 0,02%, e terminou a semana com queda de 0,07%.',
    },
  ],
  sources: [
    {
      label:
        'Agência Brasil: Dólar cai 0,31% e fecha a semana cotado a R$ 5,65',
      url: 'https://agenciabrasil.ebc.com.br/economia/noticia/2026-12/dolar-cai-031-e-fecha-semana-cotado-r-565',
    },
    {
      label:
        'SpaceMoney: Ibovespa fecha estável aos 165.061 pontos nesta sexta',
      url: 'https://www.spacemoney.com.br/investimentos/acoes/ibovespa-hoje-fechamento-18-12-2026',
    },
  ],
} as const satisfies NewsDocument;
