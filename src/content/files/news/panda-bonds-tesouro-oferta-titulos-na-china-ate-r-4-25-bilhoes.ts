import type { NewsDocument } from '../../types';

export const newsPandaBondsTesouroChina = {
  kind: 'news',
  slug: 'panda-bonds-tesouro-oferta-titulos-na-china-ate-r-4-25-bilhoes',
  title:
    'Brasil vai pegar empréstimo na China: Tesouro oferta até R$ 4,25 bilhões em títulos em yuan',
  description:
    'Tesouro anuncia a 1ª emissão de panda bonds: até 5 bilhões de iuanes, prazos de 3 e 5 anos, reserva em 10/12 e dinheiro em 17/12. Veja o que muda.',
  category: 'mercado',
  coverImage: {
    src: '/images/news/panda-bonds-tesouro-oferta-titulos-na-china-ate-r-4-25-bilhoes.jpg',
    alt: 'Ilustração de um título público em yuan, calendário de dezembro com os dias 10 e 17 marcados e moedas.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'thales-xavier',
  publishedAt: '2026-12-08',
  updatedAt: '2026-12-08',
  tags: ['tesouro-nacional', 'divida-publica', 'china', 'cambio', 'mercado'],
  featuredCalculators: ['porcentagem', 'tesouro-selic'],
  highlights: [
    {
      value: 'R$ 4,25 bi',
      label: 'Valor máximo da oferta',
      note: 'Equivale a até 5 bilhões de iuanes, a R$ 0,85 cada.',
    },
    {
      value: '3 e 5 anos',
      label: 'Prazos dos títulos',
      note: 'A oferta é dividida em duas partes.',
    },
    {
      value: '10/12',
      label: 'Coleta das intenções de compra',
      note: 'Etapa em que os investidores dizem quanto querem comprar.',
    },
    {
      value: '17/12',
      label: 'Liquidação financeira',
      note: 'Data marcada para o dinheiro entrar.',
    },
  ],
  sections: [
    {
      heading: 'O que o Tesouro anunciou em 8/12',
      paragraphs: [
        'O Tesouro Nacional anunciou em 8 de dezembro de 2026 a primeira oferta de títulos da dívida pública brasileira no mercado chinês. Os papéis são conhecidos como panda bonds: títulos vendidos dentro da China, na moeda local, o yuan (também chamado de renminbi ou iuan).',
        'Segundo a Agência Brasil, a oferta pode chegar a 5 bilhões de iuanes, cerca de R$ 4,25 bilhões, na cotação de R$ 0,85 por yuan usada na reportagem. Ela é dividida em duas partes, uma com vencimento em três anos e outra em cinco anos.',
        'Emitir um título é, na prática, pegar dinheiro emprestado. O investidor entrega os recursos agora e o governo devolve no vencimento, com juros. A taxa da operação ainda não está definida: ela depende da procura dos investidores.',
      ],
    },
    {
      heading: 'Calendário e quem coordena a operação',
      image: {
        src: '/images/news/panda-bonds-tesouro-oferta-titulos-na-china-ate-r-4-25-bilhoes-detalhe.jpg',
        alt: 'Detalhe da ilustração: título em yuan com valor máximo, prazos de 3 e 5 anos e datas da operação.',
        caption: 'Os números e as datas da primeira oferta em yuan.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'A etapa seguinte é a coleta de intenções de compra, chamada no mercado de bookbuilding, marcada para 10 de dezembro. É nela que os investidores informam quanto querem comprar e a que juros. A liquidação financeira, quando o dinheiro efetivamente entra, está prevista para 17 de dezembro.',
        'A coordenação é do Bank of China, com participação do Bank of Communications, da China International Capital Corporation, do HSBC Bank China e do Industrial and Commercial Bank of China. A preparação começou em junho de 2026, quando o Ministério da Fazenda apresentou a documentação aos órgãos reguladores chineses.',
        'A agência de classificação de risco China Lianhe Credit Rating deu ao Brasil nota AAA, com perspectiva estável. A nota é a opinião da agência sobre a capacidade de pagamento e não é recomendação de compra ou venda.',
      ],
      table: {
        caption: 'A oferta de panda bonds em resumo',
        columns: ['Item', 'Informação'],
        rows: [
          ['Moeda', 'Yuan (China)'],
          ['Valor máximo', '5 bilhões de iuanes (cerca de R$ 4,25 bilhões)'],
          ['Prazos', '3 anos e 5 anos'],
          ['Intenções de compra', '10/12/2026'],
          ['Liquidação', '17/12/2026'],
        ],
      },
    },
    {
      heading: 'Por que o governo quer dever em yuan',
      paragraphs: [
        'De acordo com o Tesouro, a emissão faz parte do Plano Anual de Financiamento de 2026 e tem três objetivos: ampliar a base de investidores, diversificar as moedas da dívida e criar uma referência de juros para futuras operações em yuan. Uma referência desse tipo costuma ser usada por empresas que também pretendem captar no mesmo mercado.',
        'A operação segue uma linha usada em abril de 2026, quando o país emitiu títulos no mercado europeu. A diferença agora é a moeda e o público: investidores que aplicam dentro da China.',
        'Há um risco que vale entender: o cambial. A dívida é em yuan, e o valor em reais muda com a cotação. Veja uma conta ilustrativa com o teto da oferta. Com o yuan a R$ 0,85, os 5 bilhões equivalem a R$ 4,25 bilhões. Se a moeda subisse para R$ 0,90, o mesmo principal passaria a valer R$ 4,50 bilhões, R$ 250 milhões a mais. Se caísse para R$ 0,80, ficaria em R$ 4 bilhões. A conta não considera juros nem eventual proteção cambial.',
      ],
    },
    {
      heading: 'O que muda para quem investe no Brasil',
      paragraphs: [
        'No dia a dia, nada muda de imediato. O anúncio trata de uma oferta no mercado chinês e não cria um novo papel no Tesouro Direto. Quem aplica no Tesouro Selic, no Tesouro IPCA+ ou nos prefixados continua com as mesmas regras de compra, resgate e imposto.',
        'Para o contribuinte, o efeito aparece no custo e na composição da dívida pública. O que vale acompanhar é a taxa que sair da coleta de 10/12: ela mostrará quanto os investidores chineses cobraram para emprestar ao Brasil.',
        'Para comparar opções que estão ao alcance da pessoa física, a calculadora de Tesouro Selic do PortalFina estima o rendimento líquido, já com o Imposto de Renda. E, antes de aplicar em qualquer coisa ligada a moeda estrangeira, lembre que a cotação pode aumentar ou reduzir o resultado.',
      ],
    },
  ],
  faq: [
    {
      question: 'O que são panda bonds?',
      answer:
        'São títulos emitidos por um país ou empresa de fora dentro do mercado chinês, em yuan.',
    },
    {
      question: 'Posso comprar esses títulos pelo Tesouro Direto?',
      answer:
        'Não há anúncio de venda pelo Tesouro Direto. A oferta é feita no mercado chinês.',
    },
    {
      question: 'Quanto o Brasil vai pagar de juros?',
      answer:
        'A taxa não estava definida no anúncio. A coleta das intenções de compra foi marcada para 10/12.',
    },
  ],
  sources: [
    {
      label:
        'Agência Brasil: Tesouro anuncia primeira oferta de títulos da dívida no mercado chinês',
      url: 'https://agenciabrasil.ebc.com.br/economia/noticia/2026-12/tesouro-anuncia-primeira-oferta-de-titulos-da-divida-no-mercado-chines',
    },
    {
      label:
        'Ministério da Fazenda: Brasil inicia processo para primeira emissão de títulos no mercado chinês',
      url: 'https://www.gov.br/fazenda/pt-br/assuntos/noticias/2026/junho/brasil-inicia-processo-para-primeira-emissao-de-titulos-publicos-no-mercado-chines',
    },
  ],
} as const satisfies NewsDocument;
