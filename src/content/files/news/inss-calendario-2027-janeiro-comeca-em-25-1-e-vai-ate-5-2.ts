import type { NewsDocument } from '../../types';

export const newsInssCalendario2027 = {
  kind: 'news',
  slug: 'inss-calendario-2027-janeiro-comeca-em-25-1-e-vai-ate-5-2',
  title:
    'INSS divulga calendário de 2027: primeiro pagamento é em 25/1 e vai até 5/2',
  description:
    'O INSS publicou as datas de 2027. Em janeiro, quem recebe até um salário mínimo começa em 25/1, e quem ganha acima do piso recebe de 1º a 5/2.',
  category: 'beneficios',
  coverImage: {
    src: '/images/news/inss-calendario-2027-janeiro-comeca-em-25-1-e-vai-ate-5-2.jpg',
    alt: 'Tabela do calendário do INSS de 2027 ao lado de um calendário de janeiro com o dia 25 marcado e um celular com o Meu INSS.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'pedro-bueno-salvador',
  publishedAt: '2026-12-09',
  updatedAt: '2026-12-09',
  tags: ['inss', 'calendario', 'aposentadoria', 'pensao', '2027'],
  featuredCalculators: ['inss', 'bpc'],
  highlights: [
    {
      value: '25/01',
      label: 'Primeiro pagamento de 2027',
      note: 'Benefícios de até um salário mínimo com final 1.',
    },
    {
      value: '05/02',
      label: 'Fim da folha de janeiro',
      note: 'Último grupo: final 0, e o par 5 e 0 acima do piso.',
    },
    {
      value: '42 mi',
      label: 'Benefícios pagos por mês',
      note: 'Aposentadorias, pensões e auxílios.',
    },
  ],
  sections: [
    {
      heading: 'O que o INSS divulgou para 2027',
      paragraphs: [
        'O INSS divulgou em 8 de dezembro o calendário de pagamentos de aposentadorias, pensões e auxílios de 2027. A programação cobre os depósitos de janeiro a dezembro e estabelece datas diferentes para quem recebe até um salário mínimo e para quem tem benefício acima do piso. São mais de 42 milhões de benefícios pagos por mês.',
        'Em janeiro de 2027, quem recebe até um salário mínimo começa a receber em 25 de janeiro, uma segunda-feira, e o pagamento segue até 5 de fevereiro. Quem recebe acima do piso é pago de 1º a 5 de fevereiro. O reajuste de 2027 entra na folha de janeiro.',
        'A data de cada pessoa depende do final do número do benefício, ou seja, o último algarismo antes do traço. O dígito que vem depois do traço não conta. No número 010.123.456-8, por exemplo, vale o 6.',
      ],
    },
    {
      heading: 'Folha de janeiro: data de cada final',
      image: {
        src: '/images/news/inss-calendario-2027-janeiro-comeca-em-25-1-e-vai-ate-5-2-detalhe.jpg',
        alt: 'Detalhe da ilustração: tabela do INSS com o primeiro pagamento de 2027 em 25/01 e o calendário de janeiro.',
        caption:
          'Em janeiro de 2027, quem recebe até um salário mínimo começa em 25/01 e o último grupo recebe em 5/02.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'Para quem recebe até um salário mínimo, os finais 1 a 5 são pagos de 25 a 29 de janeiro, e os finais 6 a 0, de 1º a 5 de fevereiro. Acima do piso, os finais são agrupados em pares, todos em fevereiro.',
      ],
      table: {
        caption:
          'Folha de janeiro de 2027: benefícios de até um salário mínimo',
        columns: ['Final do benefício', 'Data de pagamento'],
        rows: [
          ['1', '25/01'],
          ['2', '26/01'],
          ['3', '27/01'],
          ['4', '28/01'],
          ['5', '29/01'],
          ['6', '01/02'],
          ['7', '02/02'],
          ['8', '03/02'],
          ['9', '04/02'],
          ['0', '05/02'],
        ],
      },
    },
    {
      heading: 'Acima do piso e o início de cada mês de 2027',
      paragraphs: [
        'Quem recebe acima de um salário mínimo tem cinco datas na folha de janeiro, uma para cada par de finais. Para os meses seguintes, a tabela oficial traz as datas completas. Na faixa de até um salário mínimo, o final 1 recebe em 22/02, 24/03, 26/04, 24/05, 24/06, 26/07, 25/08, 24/09, 25/10, 24/11 e 23/12. Confira sempre a data do seu final na tabela do INSS.',
      ],
      table: {
        caption:
          'Folha de janeiro de 2027: benefícios acima de um salário mínimo',
        columns: ['Finais do benefício', 'Data de pagamento'],
        rows: [
          ['1 e 6', '01/02'],
          ['2 e 7', '02/02'],
          ['3 e 8', '03/02'],
          ['4 e 9', '04/02'],
          ['5 e 0', '05/02'],
        ],
      },
    },
    {
      heading: 'Como conferir a sua data',
      paragraphs: [
        'Exemplo prático: um benefício de até um salário mínimo com número 010.123.456-8 tem final 6 e, na folha de janeiro de 2027, é pago em 1º de fevereiro. Se o mesmo benefício fosse de valor acima do piso, o final 6 cai no par 1 e 6, também em 1º de fevereiro.',
        'Para ver o número do benefício e a data, abra o Extrato de Pagamento no Meu INSS, com a conta gov.br. A Central 135 atende de segunda a sábado, das 7h às 22h. O INSS não pede senha, código nem pagamento para liberar o benefício: desconfie de qualquer contato assim.',
        'A folha de dezembro de 2026 segue o calendário de 2026: começa em 22/12 e vai até 8/1/2027. O de 2027 só passa a valer depois dela.',
      ],
    },
  ],
  faq: [
    {
      question: 'Quando o INSS começa a pagar em 2027?',
      answer:
        'Em 25/1, para quem recebe até um salário mínimo e tem benefício com final 1. Quem ganha acima do piso começa em 1º/2.',
    },
    {
      question: 'Qual final vale: o antes ou o depois do traço?',
      answer:
        'Vale o último algarismo antes do traço. O dígito depois do traço não entra na conta.',
    },
    {
      question: 'Onde vejo o calendário completo de 2027?',
      answer:
        'Na tabela de pagamento de benefícios de 2027 no site do INSS e no Extrato de Pagamento do Meu INSS.',
    },
  ],
  sources: [
    {
      label: 'Agência Gov: INSS divulga o calendário de pagamentos de 2027',
      url: 'https://agenciagov.ebc.com.br/noticias/202612/calendario-de-pagamentos-do-inss-de-2027-esta-disponivel',
    },
    {
      label: 'INSS: tabela de pagamento de benefícios de 2027',
      url: 'https://www.gov.br/inss/pt-br/calendario-de-pagamentos-do-inss-de-2027-esta-disponivel/TabeladePagamentodeBenefcios2027Corrigido.pdf',
    },
    {
      label: 'Agência Brasil: INSS divulga calendário de pagamentos para 2027',
      url: 'https://agenciabrasil.ebc.com.br/economia/noticia/2026-12/inss-divulga-calendario-de-pagamentos-para-2027',
    },
  ],
} as const satisfies NewsDocument;
