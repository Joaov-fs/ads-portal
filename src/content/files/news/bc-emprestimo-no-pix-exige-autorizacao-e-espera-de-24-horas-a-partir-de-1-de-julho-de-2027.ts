import type { NewsDocument } from '../../types';

export const newsBcEmprestimoNoPix = {
  kind: 'news',
  slug: 'bc-emprestimo-no-pix-exige-autorizacao-e-espera-de-24-horas-a-partir-de-1-de-julho-de-2027',
  title:
    'Banco Central só deixa o app oferecer empréstimo no Pix com autorização prévia do cliente',
  description:
    'Novas regras do Banco Central, anunciadas em 28/12, exigem autorização prévia e espera mínima para oferecer empréstimo durante um Pix. Valem a partir de 1º/7/2027.',
  category: 'financas',
  coverImage: {
    src: '/images/news/bc-emprestimo-no-pix-exige-autorizacao-e-espera-de-24-horas-a-partir-de-1-de-julho-de-2027-foto.jpg',
    alt: 'Torres escuras do edifício-sede do Banco Central do Brasil, em Brasília, cercadas por árvores.',
    caption:
      'Edifício-sede do Banco Central, em Brasília, em foto aérea de janeiro de 2026.',
    credit: 'Foto: Pedro França/Agência Senado',
    license: 'CC BY-SA 4.0',
    sourceUrl: 'https://www.flickr.com/photos/agenciasenado/55038215449/',
  },
  authorId: 'thales-xavier',
  publishedAt: '2026-12-30',
  updatedAt: '2026-12-30',
  tags: ['pix', 'emprestimo', 'banco-central', 'credito', 'financas'],
  featuredCalculators: ['simulador-de-emprestimo', 'juros-compostos'],
  inOneMinute: {
    whatHappened:
      'O Banco Central anunciou em 28/12/2026 novas regras para o crédito oferecido durante o Pix, para cobranças híbridas e para o Pix Automático em contas-salário.',
    whatChangesForYou:
      'Aplicativos não poderão mais empurrar empréstimo na hora de pagar: será preciso autorização prévia do cliente, espera mínima antes da primeira oferta e informação clara de parcelas e custo total.',
    whatComesNext:
      'As instituições têm até 1º de julho de 2027 para implementar as regras. Até lá, quem recebe oferta de crédito no app deve conferir o custo total antes de aceitar.',
  },
  highlights: [
    {
      value: '24 horas',
      label: 'Espera mínima até a 1ª oferta',
      note: 'Mesmo com autorização prévia do cliente.',
    },
    {
      value: '183 dias',
      label: 'Entre 30/12/2026 e 1º/7/2027',
      note: 'Prazo para os apps se adaptarem às regras.',
    },
    {
      value: '25%',
      label: 'Custo extra no exemplo ilustrativo',
      note: 'R$ 2.000 em 10 parcelas de R$ 250.',
    },
  ],
  sections: [
    {
      heading: 'O que o Banco Central decidiu sobre empréstimo no Pix',
      paragraphs: [
        'O Banco Central anunciou em 28/12/2026 um conjunto de regras sobre ofertas de crédito feitas no momento em que o cliente faz ou recebe um Pix. Segundo a Agência Brasil, a oferta de empréstimo durante um Pix só poderá ser apresentada se o cliente tiver autorizado previamente o recebimento dessas propostas.',
        'Mesmo com autorização, será preciso esperar pelo menos 24 horas para a primeira oferta. A ideia é evitar a decisão por impulso: quem recebe um Pix tem acesso imediato ao valor integral, enquanto o cliente que aceita o crédito assume uma dívida, e a norma procura separar as duas coisas.',
        'Os aplicativos também precisam deixar claro que o cliente está contratando um empréstimo, e não apenas escolhendo outra forma de pagamento. As instituições ficam proibidas de induzir o cliente a contratar crédito em vez de usar o dinheiro que já está na conta.',
      ],
    },
    {
      heading: 'O que o cliente deve ver antes de contratar',
      paragraphs: [
        'Antes da contratação, o app deve informar o valor do crédito, o número de parcelas, as condições de pagamento, o custo total da operação em reais e o Custo Efetivo Total (CET), que reúne juros, tarifas e outros encargos. O CET é o número que permite comparar ofertas de verdade, porque a taxa de juros sozinha esconde parte do custo.',
        'As instituições também devem manter uma área chamada "Empréstimo no Pix" no aplicativo, para simular operações, consultar empréstimos contratados, acompanhar pagamentos e ver alertas sobre endividamento e atrasos. As regras de segurança e de devolução de valores do Pix continuam valendo mesmo quando a transferência usa dinheiro de empréstimo.',
        'Para ver por que o custo total importa, considere um exemplo ilustrativo, que não representa oferta de nenhum banco: um crédito de R$ 2.000 pago em 10 parcelas de R$ 250 soma R$ 2.500, ou R$ 500 a mais, o que equivale a 25% sobre o valor recebido. A calculadora de empréstimo do portal ajuda a fazer essa conta com a taxa de cada proposta.',
      ],
      table: {
        caption: 'Resumo das regras do Banco Central',
        columns: ['Ponto', 'O que a norma prevê'],
        rows: [
          ['Autorização', 'Prévia, dada pelo cliente'],
          ['Espera até a 1ª oferta', 'No mínimo 24 horas'],
          [
            'Informação ao cliente',
            'Valor, parcelas, custo total em reais e CET',
          ],
          ['Área no app', 'Empréstimo no Pix, com simulação e alertas'],
          ['Implementação', 'A partir de 1º/7/2027'],
        ],
      },
    },
    {
      heading: 'Cobrança híbrida e Pix Automático em conta-salário',
      paragraphs: [
        'A norma também trata das cobranças híbridas, aquelas em que o mesmo documento pode ser pago por Pix ou por boleto. Os aplicativos devem mostrar melhor a situação da cobrança, inclusive quando o Pix deixar de estar disponível, para evitar pagamentos em duplicidade, e haverá orientações sobre devoluções e pagamentos agendados.',
        'No Pix Automático em contas-salário, a regra exige autorização prévia do titular, que pode acompanhar e administrar as autorizações, os limites e os pagamentos. O portal já publicou que o Pix Automático na conta-salário passa a valer em 1º/7/2027, a mesma data de implementação das demais regras.',
        'Até a data de vigência, nada muda no app. Quem receber ofertas de crédito em meio a um pagamento deve ler as condições com calma, comparar o CET e lembrar que a contratação só vale se o cliente aceitar.',
      ],
    },
  ],
  faq: [
    {
      question: 'As regras já valem?',
      answer:
        'Não. Segundo a Agência Brasil, as instituições devem implementar as regras a partir de 1º de julho de 2027.',
    },
    {
      question: 'O app pode me oferecer empréstimo na hora do Pix?',
      answer:
        'Só se você tiver autorizado antes receber essas propostas, e mesmo assim a primeira oferta só pode vir depois de pelo menos 24 horas.',
    },
    {
      question: 'O que é o CET?',
      answer:
        'É o Custo Efetivo Total, que soma juros, tarifas e outros encargos. Serve para comparar propostas de crédito.',
    },
  ],
  sources: [
    {
      label:
        'Agência Brasil: Banco Central amplia proteção ao consumidor em empréstimos pelo Pix',
      url: 'https://agenciabrasil.ebc.com.br/economia/noticia/2026-12/banco-central-amplia-protecao-ao-consumidor-em-emprestimos-pelo-pix',
    },
    {
      label: 'Banco Central do Brasil: Pix',
      url: 'https://www.bcb.gov.br/estabilidadefinanceira/pix',
    },
  ],
} as const satisfies NewsDocument;
