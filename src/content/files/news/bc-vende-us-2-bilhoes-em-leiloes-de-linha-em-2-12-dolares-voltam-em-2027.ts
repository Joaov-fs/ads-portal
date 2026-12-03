import type { NewsDocument } from '../../types';

export const newsBcLeiloesDeLinha2Dezembro2026 = {
  kind: 'news',
  slug: 'bc-vende-us-2-bilhoes-em-leiloes-de-linha-em-2-12-dolares-voltam-em-2027',
  title:
    'BC vende US$ 2 bilhões em leilões de linha; dólares saem em 4/01 e voltam em 2027',
  description:
    'Em 2/12 o Banco Central vendeu US$ 2 bilhões com compromisso de recompra, em dois leilões. Entenda as datas e o que a operação muda para quem usa dólar.',
  category: 'mercado',
  coverImage: {
    src: '/images/news/bc-vende-us-2-bilhoes-em-leiloes-de-linha-em-2-12-dolares-voltam-em-2027.jpg',
    alt: 'Documento com os dados dos leilões de linha de 2/12, cédulas de dólar, celular e etiqueta com a expressão com recompra.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'pedro-bueno-salvador',
  publishedAt: '2026-12-03',
  updatedAt: '2026-12-03',
  tags: ['dolar', 'banco-central', 'leilao-de-linha', 'cambio', 'mercado'],
  featuredCalculators: ['porcentagem', 'conversao-taxa-mensal-anual'],
  highlights: [
    {
      value: 'US$ 2 bi',
      label: 'Total vendido em 2/12',
      note: 'Em dois leilões simultâneos, com recompra.',
    },
    {
      value: '4/01/2027',
      label: 'Data de entrega dos dólares',
      note: 'Vale para os dois leilões.',
    },
    {
      value: 'US$ 1,25 bi',
      label: 'Parcela com recompra em 2/02/2027',
      note: 'Taxa de corte de 6,011%.',
    },
  ],
  sections: [
    {
      heading: 'O que o Banco Central vendeu em 2/12',
      paragraphs: [
        'O Banco Central vendeu US$ 2 bilhões na quarta-feira, 2 de dezembro, em dois leilões de linha realizados ao mesmo tempo. Nesse tipo de operação, a autoridade monetária entrega dólares ao mercado já com o compromisso de recebê-los de volta em uma data combinada.',
        'No primeiro leilão, foram aceitas propostas no total de US$ 1,25 bilhão, com taxa de corte de 6,011%. No segundo, uma proposta de US$ 750 milhões foi aceita, com taxa de corte de 6,025%. A entrega dos dólares nas duas operações está marcada para 4 de janeiro de 2027.',
        'As datas de devolução são diferentes: 2 de fevereiro de 2027 no primeiro leilão e 4 de outubro de 2027 no segundo.',
      ],
      table: {
        caption: 'Leilões de linha do Banco Central em 2/12/2026',
        columns: ['Dado', 'Primeiro leilão', 'Segundo leilão'],
        rows: [
          ['Valor aceito', 'US$ 1,25 bilhão', 'US$ 750 milhões'],
          ['Taxa de corte', '6,011%', '6,025%'],
          ['Entrega dos dólares', '4/01/2027', '4/01/2027'],
          ['Recompra pelo BC', '2/02/2027', '4/10/2027'],
          ['Prazo', '29 dias', '273 dias'],
          ['Fatia do total', '62,5%', '37,5%'],
        ],
      },
    },
    {
      heading: 'Por que leilão de linha não é venda definitiva',
      image: {
        src: '/images/news/bc-vende-us-2-bilhoes-em-leiloes-de-linha-em-2-12-dolares-voltam-em-2027-detalhe.jpg',
        alt: 'Detalhe do documento com a data dos leilões, o total de US$ 2 bilhões, os valores de cada um e a entrega em 4/1/2027.',
        caption:
          'Os dólares entregues em janeiro voltam ao BC ao longo de 2027.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'Na venda de dólares à vista, a moeda sai das reservas em caráter definitivo. No leilão de linha, ela funciona como um empréstimo: o banco que arremata recebe os dólares, entrega reais e se compromete a desfazer a troca na data da recompra. A taxa de corte define o custo aceito pelo BC para essa operação.',
        'O instrumento serve para abastecer o mercado de dólares em momentos de maior procura pela moeda. Nos últimos meses do ano, o Banco Central costuma usá-lo por causa das remessas que multinacionais e fundos fazem para o exterior.',
        'Operações desse tipo já apareceram nas últimas semanas. Em 25 de novembro, o BC também vendeu US$ 2 bilhões em leilão de linha, com entrega em 30 de novembro e recompra em 2 de julho de 2027, a uma taxa de corte de 6,1777%.',
      ],
    },
    {
      heading: 'O que muda para quem compra ou usa dólar',
      paragraphs: [
        'O leilão não fixa a cotação e não garante queda do dólar. O preço continua variando com o cenário interno e externo. No dia da operação, 2/12, o dólar comercial fechou praticamente estável, a R$ 5,5873, com alta de 0,01%, enquanto o Ibovespa caiu 1,15%.',
        'Para dimensionar o efeito do câmbio no bolso: US$ 1.000 ao valor comercial de fechamento de 2/12 equivalem a R$ 5.587,30. Cada R$ 0,10 a mais ou a menos na cotação muda essa conta em R$ 100. Quem compra moeda para viagem paga a cotação turismo, mais alta que a comercial, além de impostos e taxas da instituição.',
        'Para quem tem compra, viagem ou dívida em dólar com data marcada, uma saída comum é dividir a compra em partes ao longo das semanas, o que reduz o risco de pagar tudo no pior momento. Isso não elimina a possibilidade de perda e depende do prazo e do orçamento de cada um.',
      ],
    },
    {
      heading: 'O que acompanhar daqui para a frente',
      paragraphs: [
        'Três datas ficam no radar: a entrega dos dólares em 4 de janeiro, a primeira recompra em 2 de fevereiro e a segunda em 4 de outubro de 2027. O Banco Central pode anunciar novos leilões antes disso, sempre por comunicado próprio, com valor, horário e prazo.',
        'No calendário de juros, o Copom se reúne em 8 e 9 de dezembro para decidir a taxa Selic, hoje em 13,75% ao ano. A decisão influencia a diferença entre os juros pagos no Brasil e no exterior, um dos fatores que pesam no câmbio.',
      ],
    },
  ],
  faq: [
    {
      question: 'O Banco Central gastou US$ 2 bilhões das reservas?',
      answer:
        'Não em caráter definitivo. No leilão de linha os dólares voltam ao BC nas datas de recompra, neste caso em fevereiro e outubro de 2027.',
    },
    {
      question: 'Os dólares entraram no mercado em 2/12?',
      answer:
        'Não. A venda foi contratada em 2/12, com entrega marcada para 4/01/2027.',
    },
    {
      question: 'O leilão faz o dólar cair?',
      answer:
        'Não há garantia. Ele aumenta a oferta da moeda no prazo contratado, mas a cotação depende de vários outros fatores.',
    },
  ],
  sources: [
    {
      label:
        'InfoMoney (Reuters): Banco Central vende US$ 2 bilhões em leilões de linha (2/12/2026)',
      url: 'https://www.infomoney.com.br/mercados/banco-central-vende-us-2-bilhoes-em-leiloes-de-linha/',
    },
    {
      label:
        'CNN Brasil (Reuters): Banco Central vende US$ 2 bilhões em leilão de linha (25/11/2026)',
      url: 'https://www.cnnbrasil.com.br/economia/money/macroeconomia/banco-central-vende-us-2-bilhoes-em-leilao-de-linha/',
    },
    {
      label: 'Banco Central do Brasil',
      url: 'https://www.bcb.gov.br/',
    },
  ],
} as const satisfies NewsDocument;
