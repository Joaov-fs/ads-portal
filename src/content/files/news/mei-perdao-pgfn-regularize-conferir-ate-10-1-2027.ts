import type { NewsDocument } from '../../types';

export const newsMeiPerdaoPgfnRegularize = {
  kind: 'news',
  slug: 'mei-perdao-pgfn-regularize-conferir-ate-10-1-2027',
  title:
    'Perdão das dívidas do MEI: PGFN ensina a conferir no Regularize o código 1573 até 10/01/2027',
  description:
    'A PGFN confirmou que o perdão do MEI vale em 1º/1/2027 sem pedido nem taxa. Veja como conferir no Regularize e a condição de pagar o DAS de jan a jun/2027.',
  category: 'financas',
  coverImage: {
    src: '/images/news/mei-perdao-pgfn-regularize-conferir-ate-10-1-2027-foto.jpg',
    alt: 'Rua 25 de Março, em São Paulo, lotada de pessoas e de lojas.',
    caption: 'Comércio popular na Rua 25 de Março, em São Paulo.',
    credit: 'Foto: Charlesblack/Wikimedia Commons',
    license: 'CC0',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Rua_25_de_Mar%C3%A7o_2.jpg',
  },
  authorId: 'sara-souza',
  publishedAt: '2026-12-22',
  updatedAt: '2026-12-22',
  tags: ['mei', 'das-mei', 'pgfn', 'regularize', 'divida', 'remissao'],
  featuredCalculators: ['das-mei-atraso', 'das-limite-mei'],
  inOneMinute: {
    whatHappened:
      'A PGFN confirmou que as dívidas previdenciárias do MEI vencidas até 13/10/2026 serão canceladas sozinhas na virada do ano, sem pedido nem taxa.',
    whatChangesForYou:
      'Se você é MEI com dívida antiga de INSS, não precisa fazer nada para ter o perdão. Mas, se seguir ativo, precisa pagar em dia o DAS do primeiro semestre de 2027.',
    whatComesNext:
      'Confira o extrato no Regularize no começo de janeiro. As guias de janeiro a junho vencem entre 20/02 e 20/07/2027, e atrasar cancela o perdão.',
  },
  highlights: [
    {
      value: '4 milhões',
      label: 'MEIs beneficiados',
      note: 'Estimativa da PGFN.',
    },
    {
      value: 'R$ 12,57 bi',
      label: 'Dívida de MEIs na PGFN',
      note: 'Cerca de 86% é de difícil recuperação.',
    },
    {
      value: 'R$ 486,30',
      label: 'Seis guias do DAS de 2026',
      note: 'Só INSS. O valor de 2027 muda com o salário mínimo.',
    },
  ],
  sections: [
    {
      heading: 'O que a PGFN confirmou em 22/12',
      paragraphs: [
        'A Procuradoria-Geral da Fazenda Nacional (PGFN) informou em 22/12/2026 que o cancelamento das dívidas previdenciárias do microempreendedor individual (MEI) será automático a partir de 1º/01/2027. Não há pedido, formulário nem taxa. A base é a Lei Complementar 238/2026, regulamentada pela Portaria Conjunta PGFN/RFB 740/2026.',
        'O perdão vale para débitos vencidos até 13/10/2026. A PGFN estima que cerca de 4 milhões de contribuintes sejam beneficiados. A medida alcança a dívida ativa da União, que fica na PGFN, e também débitos ainda não inscritos, que são administrados pela Receita Federal.',
        'Quem já leu o PortalFina sobre o assunto em 17/11 encontra aqui o que mudou: agora há o passo a passo de conferência e a data em que o sistema deve estar atualizado.',
      ],
    },
    {
      heading: 'Como conferir no Regularize',
      image: {
        src: '/images/news/mei-perdao-pgfn-regularize-conferir-ate-10-1-2027-detalhe.jpg',
        alt: 'Leitor de preços na prateleira de um supermercado.',
        caption: 'Leitor de preços em supermercado.',
        credit: 'Foto: Geraldo Magela/Agência Senado',
        license: 'CC BY 2.0',
        sourceUrl: 'https://www.flickr.com/photos/agenciasenado/42584463770/',
      },
      paragraphs: [
        'A conferência é feita no portal Regularize, da PGFN (www.regularize.pgfn.gov.br). No extrato da dívida, o sinal de que o perdão foi aplicado é o código de receita 1573: se ele aparece, a dívida é extinta automaticamente.',
        'A PGFN orienta aguardar até 10/01/2027 antes de concluir que algo deu errado. Por causa do feriado de 1º de janeiro e da posse presidencial em 05/01/2027, o sistema pode demorar para refletir o cancelamento. Até a virada do ano, a cobrança segue normal.',
        'Atenção a golpes: ninguém precisa pagar para ter o perdão e nenhum intermediário é necessário. Acesse apenas o endereço oficial e não clique em links recebidos por mensagem.',
      ],
      table: {
        caption: 'Datas que o MEI precisa guardar',
        columns: ['Data', 'O que acontece'],
        rows: [
          ['13/10/2026', 'Dívidas vencidas até essa data entram no perdão'],
          ['01/01/2027', 'Cancelamento automático começa a valer'],
          ['10/01/2027', 'Prazo sugerido para conferir o extrato zerado'],
          [
            '20/02 a 20/07/2027',
            'Período de pagamento do DAS de jan a jun/2027',
          ],
        ],
      },
    },
    {
      heading: 'As condições para não perder o benefício',
      paragraphs: [
        'Quem discute a dívida na Justiça precisa desistir da ação para ser beneficiado, sem pagar honorários. Valores que já foram pagos não são devolvidos.',
        'Quem continuar como MEI ativo deve pagar em dia o DAS-MEI de janeiro a junho de 2027, com pagamento entre 20/02 e 20/07/2027. Se deixar de pagar, o perdão é cancelado e as dívidas voltam a ser cobradas.',
        'Exemplo de conta, só como referência: em 2026 o DAS de um MEI que só recolhe o INSS é de R$ 81,05. Seis guias desse valor somam R$ 486,30 (81,05 x 6). O valor de 2027 depende do novo salário mínimo, então o MEI deve conferir a guia de cada mês. A calculadora de DAS em atraso do portal ajuda a simular multa e juros caso uma guia vença sem pagamento.',
      ],
    },
    {
      heading: 'O tamanho da dívida e o que fica de fora',
      paragraphs: [
        'Segundo a PGFN, o estoque de dívidas de MEIs na Procuradoria é de R$ 12,57 bilhões. Cerca de 86% desse total, aproximadamente R$ 11 bilhões, são considerados de difícil ou impossível recuperação. O perdão faz parte do programa Prospera MEI, instituído pela LC 238, de 21/10/2026.',
        'A regra vale para dívidas de contribuição previdenciária do MEI vencidas até 13/10/2026. Quem tem dúvida sobre o enquadramento deve consultar o extrato no Regularize ou a situação fiscal no e-CAC da Receita.',
      ],
    },
  ],
  faq: [
    {
      question: 'Preciso pedir o perdão da dívida do MEI?',
      answer:
        'Não. O cancelamento é automático e gratuito a partir de 1º/01/2027, segundo a PGFN. Basta conferir o extrato depois.',
    },
    {
      question: 'Como sei se a minha dívida foi perdoada?',
      answer:
        'No Regularize, veja se o extrato traz o código de receita 1573. A PGFN pede para esperar até 10/01/2027 pela atualização do sistema.',
    },
    {
      question: 'O que acontece se eu atrasar o DAS de 2027?',
      answer:
        'Quem continuar como MEI ativo precisa pagar o DAS de jan a jun/2027 em dia. Se não pagar, o perdão é cancelado e as dívidas voltam a ser cobradas.',
    },
  ],
  sources: [
    {
      label:
        'PGFN: Perdão de dívidas do MEI pela PGFN será automático (22/12/2026)',
      url: 'https://www.gov.br/pgfn/pt-br/assuntos/noticias/2026/perdao-de-dividas-do-mei-pela-pgfn-sera-automatico',
    },
    {
      label:
        'Agência Gov: Perdão de dívidas do MEI será automático a partir de 1º de janeiro (22/12/2026)',
      url: 'https://agenciagov.ebc.com.br/noticias/202612/perdao-de-dividas-do-mei-pela-pgfn-sera-automatico',
    },
    {
      label: 'PGFN: Portal Regularize',
      url: 'https://www.regularize.pgfn.gov.br/',
    },
  ],
} as const satisfies NewsDocument;
