import type { NewsDocument } from '../../types';

export const newsIbovespaDolar22Dezembro = {
  kind: 'news',
  slug: 'ibovespa-fecha-22-12-em-165-9-mil-pontos-com-queda-de-0-86-e-dolar-fica-em-r-5-65',
  title:
    'Ibovespa cai 0,86% e fecha a 165.945 pontos em 22/12; dólar fica em R$ 5,65',
  description:
    'Em 22/12, a bolsa recuou 0,86% com Wall Street e o dólar ficou estável em R$ 5,6546. O IPCA-15 sai em 23/12. Veja o que muda em reais.',
  category: 'mercado',
  coverImage: {
    src: '/images/news/ibovespa-fecha-22-12-em-165-9-mil-pontos-com-queda-de-0-86-e-dolar-fica-em-r-5-65-foto.jpg',
    alt: 'Vista aérea do prédio do Banco Central, em Brasília.',
    caption: 'O Banco Central, em Brasília.',
    credit: 'Foto: Pedro França/Agência Senado',
    license: 'CC BY-SA 4.0',
    sourceUrl: 'https://www.flickr.com/photos/agenciasenado/55037057587/',
  },
  authorId: 'pedro-bueno-salvador',
  publishedAt: '2026-12-22',
  updatedAt: '2026-12-22',
  tags: ['ibovespa', 'dolar', 'bolsa', 'petroleo', 'cambio', 'ipca-15'],
  featuredCalculators: ['porcentagem', 'cdi', 'juros-compostos'],
  inOneMinute: {
    whatHappened:
      'A bolsa caiu acompanhando Nova York, depois de nova tensão entre Estados Unidos e China sobre chips, e o dólar terminou o dia estável.',
    whatChangesForYou:
      'Para viagem, cada 10 centavos no dólar muda em R$ 200 a compra de US$ 2.000. Na bolsa, um dia de queda só vira perda para quem vende.',
    whatComesNext:
      'O IPCA-15 de dezembro e o índice de preços americano saem em 23/12 e podem mexer nos juros, no dólar e na bolsa.',
  },
  highlights: [
    {
      value: 'R$ 5,6546',
      label: 'Dólar à vista no fechamento',
      note: 'Variação de -0,01% no dia.',
    },
    {
      value: 'US$ 93,90',
      label: 'Barril de Brent',
      note: 'Alta de 3,63% em 22/12.',
    },
    {
      value: 'R$ 21,4 bi',
      label: 'Volume financeiro',
      note: 'Média de dezembro até 21/12: R$ 33,3 bi.',
    },
  ],
  sections: [
    {
      heading: 'Como a bolsa e o dólar fecharam em 22/12',
      paragraphs: [
        'O Ibovespa, principal índice da B3, caiu 0,86% na terça-feira, 22/12, e terminou o pregão aos 165.944,87 pontos. Na mínima do dia foi a 164.591,90 e, na máxima, a 167.336,46. O volume financeiro foi de R$ 21,4 bilhões, abaixo da média diária de dezembro até o dia 21, de R$ 33,3 bilhões, o que é comum na semana do Natal.',
        'O dólar à vista fechou a R$ 5,6546, variação de -0,01%, praticamente estável. Com isso, a moeda segue na casa de R$ 5,65 que marcou o fechamento de 18/12.',
        'Entre as ações em destaque, Vamos ON subiu 4,74% e Petrobras ON avançou 1,08%. Do lado das quedas, Hapvida ON recuou 8,84%, Banco do Brasil ON 2,88% e Vale ON 1,45%. A lista é de destaques do pregão, não um ranking completo.',
      ],
      table: {
        caption: 'Fechamento de 22/12/2026',
        columns: ['Indicador', 'Resultado'],
        rows: [
          ['Ibovespa', '165.944,87 pontos (-0,86%)'],
          ['Mínima e máxima do Ibovespa', '164.591,90 e 167.336,46'],
          ['Dólar à vista', 'R$ 5,6546 (-0,01%)'],
          ['Petróleo Brent', 'US$ 93,90 (+3,63%)'],
          ['S&P 500 (Nova York)', '-0,42%'],
        ],
      },
    },
    {
      heading: 'Por que o mercado ficou no vermelho',
      image: {
        src: '/images/news/ibovespa-fecha-22-12-em-165-9-mil-pontos-com-queda-de-0-86-e-dolar-fica-em-r-5-65-detalhe.jpg',
        alt: 'Plataforma da Rodoviária de Brasília, com prédios do Setor Bancário ao fundo.',
        caption: 'Rodoviária de Brasília e, ao fundo, o Setor Bancário Sul.',
        credit: 'Foto: Leonardo Sá/Agência Senado',
        license: 'CC BY-SA 4.0',
        sourceUrl: 'https://www.flickr.com/photos/agenciasenado/55366934494/',
      },
      paragraphs: [
        'Segundo a Reuters, a bolsa brasileira acompanhou o mau humor de Nova York, onde o S&P 500 caiu 0,42%. A Câmara dos Estados Unidos aprovou uma regra que amplia o controle de exportação de chips para a China, e Pequim ameaçou retaliar. Para um analista ouvido pela agência, qualquer fricção entre os dois países faz o investidor global reduzir a exposição ao risco.',
        'O petróleo Brent subiu 3,63% e chegou a US$ 93,90 por barril. Isso ajudou a Petrobras na bolsa, mas petróleo mais caro também pode pressionar os combustíveis e a inflação no futuro.',
        'No cenário interno, a Reuters cita indefinições tributárias e trabalhistas. Em 21/12, o STF homologou o acordo que fixa o início da CBS e do IBS em 1º/03/2027. A liquidez de Natal também deixa o mercado mais parado, e os investidores devem apenas ajustar posições até o fim do ano.',
      ],
    },
    {
      heading: 'O que isso muda no seu bolso, em reais',
      paragraphs: [
        'Quem tem viagem marcada: US$ 2.000 a R$ 5,6546 custam R$ 11.309,20, sem contar IOF, taxas e o spread da casa de câmbio ou do cartão. Cada R$ 0,10 de variação no dólar muda essa conta em R$ 200.',
        'Quem investe em renda variável: uma carteira de R$ 10.000 que replicasse o Ibovespa teria perdido cerca de R$ 86 no dia (0,86% de R$ 10.000). Um dia de queda não define o ano: o índice oscila.',
        'Quem compra importados ou planeja a ceia: o dólar estável no dia não pressiona os preços de produtos com insumo importado, mas o petróleo em alta merece atenção para o frete e os combustíveis nas próximas semanas.',
      ],
    },
    {
      heading: 'O que acompanhar em 23/12',
      paragraphs: [
        'O IBGE divulga o IPCA-15 de dezembro na quarta-feira, 23/12, e nos Estados Unidos sai o índice de preços PCE. Os dois números costumam mexer com as apostas sobre juros e, por isso, com o dólar e a bolsa.',
        'Lembre que o fechamento do dólar varia conforme a fonte: o Banco Central calcula a Ptax em quatro janelas durante o dia, e a taxa do seu banco ou cartão inclui spread e impostos.',
      ],
    },
  ],
  faq: [
    {
      question: 'Quanto o Ibovespa fechou em 22/12?',
      answer:
        'Fechou em 165.944,87 pontos, queda de 0,86% no dia, segundo a Reuters.',
    },
    {
      question: 'Quanto o dólar fechou em 22/12?',
      answer:
        'O dólar à vista fechou a R$ 5,6546, variação de -0,01%. A cotação do seu banco ou cartão é diferente, porque inclui spread e IOF.',
    },
    {
      question: 'Um dia de queda da bolsa faz o investidor perder dinheiro?',
      answer:
        'Só se vender com prejuízo. Quem mantém a aplicação sente a oscilação, mas o resultado depende do prazo e do ativo.',
    },
  ],
  sources: [
    {
      label:
        'Reuters/Forbes Brasil: Ibovespa fecha em queda contaminado por Wall Street',
      url: 'https://forbes.com.br/geral/2026/12/ibovespa-fecha-em-queda-contaminado-por-wall-street/',
    },
    {
      label:
        'Money Times: Dólar tem ligeira queda e fecha a R$ 5,65 à espera de inflação',
      url: 'https://www.moneytimes.com.br/dolar-22-12-26-lils/',
    },
    {
      label: 'Banco Central: cotações e boletins',
      url: 'https://www.bcb.gov.br/estabilidadefinanceira/historicocotacoes',
    },
    {
      label: 'B3: índice Ibovespa',
      url: 'https://www.b3.com.br/pt_br/market-data-e-indices/indices/indices-amplos/ibovespa.htm',
    },
  ],
} as const satisfies NewsDocument;
