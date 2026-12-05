import type { NewsDocument } from '../../types';

export const newsSemanaCopomIpcaDezembro2026 = {
  kind: 'news',
  slug: 'copom-8-e-9-de-dezembro-selic-13-75-e-ipca-de-novembro-em-11-12',
  title:
    'Copom decide a Selic em 9/12 e IPCA de novembro sai em 11/12: o que está em jogo',
  description:
    'Última reunião do Copom em 2026 é em 8 e 9/12, com Selic a 13,75%. Dois dias depois sai o IPCA de novembro. Veja o efeito em reais.',
  category: 'mercado',
  coverImage: {
    src: '/images/news/copom-8-e-9-de-dezembro-selic-13-75-e-ipca-de-novembro-em-11-12.jpg',
    alt: 'Calendário de dezembro de 2026 com os dias 8, 9 e 11 marcados, ao lado de uma ficha com Selic de 13,75% e inflação em 12 meses, calculadora e moedas.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'thales-xavier',
  publishedAt: '2026-12-05',
  updatedAt: '2026-12-05',
  tags: ['copom', 'selic', 'ipca', 'inflacao', 'juros', 'focus', 'renda-fixa'],
  featuredCalculators: ['cdi', 'cdb-liquido', 'simulador-de-emprestimo'],
  highlights: [
    {
      value: '9/12',
      label: 'Decisão do Copom sobre a Selic',
      note: 'Reunião começa na terça-feira, 8/12.',
    },
    {
      value: '13,75%',
      label: 'Selic atual ao ano',
      note: 'O Focus de 30/11 vê essa taxa no fim de 2026.',
    },
    {
      value: '11/12',
      label: 'IPCA de novembro',
      note: 'Data do calendário do IBGE.',
    },
    {
      value: '4,64%',
      label: 'IPCA-15 em 12 meses',
      note: 'Prévia da inflação até novembro.',
    },
  ],
  sections: [
    {
      heading: 'Duas datas que mexem com juros e preços',
      paragraphs: [
        'O Comitê de Política Monetária do Banco Central, o Copom, faz em 8 e 9 de dezembro de 2026 a última reunião do ano. A decisão sobre a Selic, a taxa básica de juros, sai no segundo dia, quarta-feira, 9/12.',
        'Na sexta-feira, 11/12, o IBGE divulga o IPCA de novembro, o índice oficial de inflação. Como o número sai depois da reunião, o Copom decide os juros sem conhecer o resultado fechado do mês. O que já está na mesa é a prévia, o IPCA-15, que subiu 0,22% em novembro e acumula 4,64% em 12 meses.',
        'A Selic está em 13,75% ao ano e foi mantida nesse patamar na reunião de 3 e 4 de novembro. Na ata daquele encontro, o Banco Central indicou que os juros precisam seguir em nível restritivo por mais tempo.',
      ],
      table: {
        caption: 'Agenda da semana de 7 a 11/12',
        columns: ['Data', 'O que sai'],
        rows: [
          ['7/12, segunda', 'Boletim Focus, com as projeções do mercado'],
          ['8/12, terça', 'Começa a reunião do Copom'],
          ['9/12, quarta', 'Copom anuncia a Selic'],
          ['11/12, sexta', 'IBGE divulga o IPCA de novembro'],
        ],
      },
    },
    {
      heading: 'O que o mercado esperava no último Focus',
      image: {
        src: '/images/news/copom-8-e-9-de-dezembro-selic-13-75-e-ipca-de-novembro-em-11-12-detalhe.jpg',
        alt: 'Detalhe da ilustração: ficha com Selic de 13,75%, IPCA-15 de 4,64% em 12 meses e calendário de dezembro.',
        caption:
          'A decisão dos juros sai em 9/12 e o IPCA de novembro em 11/12.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'No boletim Focus de 30/11, a mediana das projeções para a Selic no fim de 2026 era de 13,75% ao ano, a mesma taxa em vigor. Como a reunião de 8 e 9/12 é a última do ano, o número indica que a maior parte das instituições esperava manutenção. É uma expectativa, não uma decisão.',
        'No mesmo boletim, a projeção para o IPCA de 2026 subiu de 5,15% para 5,17%, acima do teto da meta, de 4,5%. Para 2027, passou de 5,12% para 5,19%, e a Selic esperada para o fim do ano que vem ficou em 13%.',
        'O quadro ganhou dados novos desde então: o IBGE informou em 2/12 que o PIB caiu 0,4% no terceiro trimestre, e o dólar fechou 4/12 a R$ 5,708. Atividade mais fraca costuma aliviar preços, enquanto dólar mais caro tende a pressioná-los. O Focus de 7/12 mostrará se as projeções mudaram.',
      ],
    },
    {
      heading: 'Quanto rende R$ 10 mil com a Selic em 13,75%',
      paragraphs: [
        'Um CDB que paga 100% do CDI, com o CDI em 13,65% ao ano, rende R$ 1.365 brutos em 12 meses sobre R$ 10.000, se a taxa ficar parada. Com Imposto de Renda de 17,5%, faixa de 361 a 720 dias, sobram R$ 1.126,13.',
        'Se a taxa caísse 0,25 ponto e ficasse assim por 12 meses, o CDI seria de 13,40%. O ganho bruto passaria a R$ 1.340 e o líquido a R$ 1.105,50, uma diferença de R$ 20,63. A conta é uma simplificação com taxa fixa: na prática os juros mudam ao longo do ano.',
        'Na comparação com os preços, uma cesta de R$ 10.000 que subisse 4,64% passaria a custar R$ 10.464. O rendimento líquido do exemplo leva o dinheiro a R$ 11.126,13, o que ainda deixa folga acima dessa referência de inflação passada.',
      ],
      table: {
        caption: 'R$ 10.000 em 12 meses a 100% do CDI',
        columns: ['CDI anual', 'Ganho bruto', 'Ganho líquido'],
        rows: [
          ['13,65%', 'R$ 1.365,00', 'R$ 1.126,13'],
          ['13,40%', 'R$ 1.340,00', 'R$ 1.105,50'],
          ['13,15%', 'R$ 1.315,00', 'R$ 1.084,88'],
        ],
      },
    },
    {
      heading: 'Para quem tem dívida ou vai financiar',
      paragraphs: [
        'A Selic serve de piso para o custo do crédito, mas a taxa cobrada em cartão, cheque especial e empréstimo é bem maior e depende de cada banco. Uma decisão de manter ou mexer 0,25 ponto não muda a parcela de contratos já assinados com taxa fixa.',
        'Antes de contratar crédito no fim do ano, compare o Custo Efetivo Total de pelo menos três ofertas e veja quanto a dívida custa até a última parcela. Para quem tem reserva de emergência, o mais importante continua sendo a liquidez: poder sacar quando precisar, sem perder o rendimento acumulado.',
      ],
    },
  ],
  faq: [
    {
      question: 'Quando sai a decisão do Copom de dezembro?',
      answer:
        'Na quarta-feira, 9 de dezembro de 2026, ao fim da reunião que começa em 8/12.',
    },
    {
      question: 'O IPCA de novembro entra na decisão?',
      answer:
        'Não o número fechado, que o IBGE divulga em 11/12. O Copom conta com a prévia, o IPCA-15, e outros dados.',
    },
    {
      question: 'A Selic vai cair?',
      answer:
        'Não há como saber antes do anúncio. No Focus de 30/11, a mediana para o fim de 2026 era de 13,75%, a taxa atual.',
    },
  ],
  sources: [
    {
      label: 'Banco Central do Brasil: calendário das reuniões do Copom',
      url: 'https://www.bcb.gov.br/en/about/bcb-calendar?agenda=Reuni%C3%B5es+do+Copom%2CRelat%C3%B3rio+de+Pol%C3%ADtica+Monet%C3%A1ria%2CAtas+e+Comunicados+do+Copom&tituloAgenda=Copom+meetings+Calendar',
    },
    {
      label:
        'Agência Brasil: Ata do Copom indica que desaceleração da economia não conteve inflação',
      url: 'https://agenciabrasil.ebc.com.br/economia/noticia/2026-11/ata-do-copom-indica-que-desaceleracao-da-economia-nao-conteve-inflacao',
    },
    {
      label: 'Banco Central do Brasil: boletim Focus',
      url: 'https://www.bcb.gov.br/publicacoes/focus',
    },
    {
      label: 'IBGE: o IPCA-15 é de 0,22% em novembro',
      url: 'https://agenciadenoticias.ibge.gov.br/agencia-sala-de-imprensa/2013-agencia-de-noticias/releases/48750-ipca15novrelease',
    },
    {
      label: 'IBGE: calendário de indicadores conjunturais',
      url: 'https://www.ibge.gov.br/calendario/conjunturais.html',
    },
  ],
} as const satisfies NewsDocument;
