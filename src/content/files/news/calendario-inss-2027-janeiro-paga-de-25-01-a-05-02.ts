import type { NewsDocument } from '../../types';

export const newsCalendarioInss2027 = {
  kind: 'news',
  slug: 'calendario-inss-2027-janeiro-paga-de-25-01-a-05-02',
  title: 'Calendário do INSS de 2027: janeiro paga de 25/01 a 05/02',
  description:
    'O INSS divulgou as datas de 2027. Quem recebe até um salário mínimo começa a receber em 25/01 e quem ganha mais, de 1º a 5/02. Veja como achar a sua.',
  category: 'beneficios',
  coverImage: {
    src: '/images/news/calendario-inss-2027-janeiro-paga-de-25-01-a-05-02.jpg',
    alt: 'Ilustração com a ficha do calendário do INSS de 2027, o mês de janeiro com o dia 25 marcado, um cartão de benefício e uma moeda.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'thales-xavier',
  publishedAt: '2026-12-15',
  updatedAt: '2026-12-15',
  tags: ['inss', 'calendario', 'aposentadoria', 'beneficios', '2027'],
  featuredCalculators: ['contador-de-dias', 'inss'],
  highlights: [
    {
      value: '25/01',
      label: 'Início para quem ganha até 1 SM',
      note: 'Vai até 05/02.',
    },
    {
      value: '01/02',
      label: 'Início para quem ganha mais',
      note: 'Vai até 05/02.',
    },
    {
      value: '135',
      label: 'Central do INSS',
      note: 'Segunda a sábado, das 7h às 22h.',
    },
  ],
  sections: [
    {
      heading: 'O que o INSS divulgou',
      paragraphs: [
        'O INSS publicou em 08/12 o calendário de pagamentos de aposentadorias e pensões de 2027. A regra de fundo continua a mesma dos últimos anos: há datas diferentes para quem recebe até um salário mínimo e para quem tem benefício acima do piso nacional.',
        'No primeiro pagamento do ano, referente a janeiro, os benefícios de até um salário mínimo começam a ser pagos em 25/01 e seguem até 05/02. Para quem recebe acima do piso, o pagamento de janeiro acontece de 1º a 05/02. Ou seja, o mês de referência é janeiro, mas boa parte dos créditos cai no começo de fevereiro.',
        'A tabela completa, com as datas de fevereiro a dezembro, foi divulgada pelo INSS como imagem e PDF. Neste texto ficam apenas as datas confirmadas no texto oficial: o resto deve ser conferido na tabela do próprio instituto antes de qualquer planejamento.',
      ],
    },
    {
      heading: 'Como achar a sua data',
      image: {
        src: '/images/news/calendario-inss-2027-janeiro-paga-de-25-01-a-05-02-detalhe.jpg',
        alt: 'Detalhe da ficha do calendário com as faixas de pagamento e do mês de janeiro de 2027 com o dia 25 marcado.',
        caption: 'Janeiro de 2027 começa a ser pago na segunda-feira, 25/01.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'A data de cada segurado depende do número do cartão do benefício. Vale o último número antes do traço, sem contar o dígito verificador que aparece depois do hífen. No exemplo do próprio INSS, o benefício 010.123.456-8 corresponde ao número 6.',
        'Esse número é o que se procura na tabela do mês. Quem tem mais de um benefício, como aposentadoria e pensão, deve fazer a conta para cada um, porque cada benefício tem seu cartão e sua data.',
        'O período de 25/01 a 05/02 reúne 10 dias úteis: cinco na semana de 25 a 29/01 e cinco na de 1º a 5/02. Já o pagamento de quem ganha acima do piso, de 1º a 05/02, ocupa cinco dias úteis. Por isso a data de cada final de cartão está na tabela oficial, e não deve ser deduzida.',
      ],
      table: {
        caption: 'Pagamento de janeiro de 2027',
        columns: ['Faixa do benefício', 'Período', 'Dias úteis'],
        rows: [
          ['Até 1 salário mínimo', '25/01 a 05/02', '10'],
          ['Acima do piso nacional', '01/02 a 05/02', '5'],
        ],
      },
    },
    {
      heading: 'Onde consultar e como se organizar',
      paragraphs: [
        'O extrato de pagamento mostra a data e o valor de cada crédito. Ele pode ser consultado no Meu INSS, no site ou no aplicativo, na opção Extrato de Pagamento. Quem prefere o telefone pode ligar para a Central 135, de segunda a sábado, das 7h às 22h.',
        'Para quem tem contas fixas no começo do mês, uma ideia simples é anotar a data do primeiro pagamento do ano e marcar um dia de folga antes do vencimento. Se o benefício cai em 03/02 e o aluguel vence em 01/02, por exemplo, a diferença de dois dias já exige um plano, como pedir para mudar o vencimento junto ao banco ou ao proprietário.',
        'O INSS não cobra taxa para informar datas, nem pede senha por mensagem ou aplicativo de conversa. Desconfie de links que prometem antecipar o pagamento ou liberar o calendário mediante cadastro.',
      ],
    },
    {
      heading: 'O que ainda falta saber',
      paragraphs: [
        'O texto oficial não traz o valor do salário mínimo de 2027, que também define a faixa de quem recebe até o piso. Como o valor ainda depende de formalização pelo governo, a faixa de cada segurado só fica definida com o número oficial.',
        'Também não aparece no texto lido a data do 13º dos aposentados em 2027. Quando o INSS ou o governo anunciarem esse calendário, a informação entra aqui com a data completa.',
        'Para acompanhar, vale conferir o Meu INSS no começo de janeiro, quando o extrato passa a mostrar a data do primeiro crédito do ano.',
      ],
    },
  ],
  faq: [
    {
      question: 'Quando o INSS paga o benefício de janeiro de 2027?',
      answer:
        'Quem recebe até um salário mínimo tem pagamentos de 25/01 a 05/02. Quem recebe acima do piso, de 01/02 a 05/02.',
    },
    {
      question: 'Qual número do cartão vale para achar a data?',
      answer:
        'O último número antes do traço, sem o dígito verificador que vem depois do hífen.',
    },
    {
      question: 'Onde vejo a data exata do meu pagamento?',
      answer:
        'No Meu INSS, em Extrato de Pagamento, ou pela Central 135, de segunda a sábado, das 7h às 22h.',
    },
  ],
  sources: [
    {
      label:
        'Agência Gov: Calendário de pagamentos do INSS de 2027 está disponível',
      url: 'https://agenciagov.ebc.com.br/noticias/202612/calendario-de-pagamentos-do-inss-de-2027-esta-disponivel',
    },
    {
      label: 'INSS: Calendário de pagamentos do INSS de 2027 está disponível',
      url: 'https://www.gov.br/inss/pt-br/calendario-de-pagamentos-do-inss-de-2027-esta-disponivel',
    },
  ],
} as const satisfies NewsDocument;
