import type { NewsDocument } from '../../types';

export const newsPixChaveMarcadaRevisao = {
  kind: 'news',
  slug: 'pix-chave-marcada-por-fraude-revisao-em-7-dias-aviso-2027',
  title:
    'Chave Pix marcada por suspeita de fraude: banco tem 7 dias para rever o caso',
  description:
    'Quem teve CPF ou chave Pix marcada pode pedir revisão e receber resposta em até sete dias. Aviso ao cliente passa a ser obrigatório em 1/2/2027.',
  category: 'financas',
  coverImage: {
    src: '/images/news/pix-chave-marcada-por-fraude-revisao-em-7-dias-aviso-2027.jpg',
    alt: 'Ilustração com um documento sobre chave Pix marcada, calendário de fevereiro de 2027 com o dia 1 destacado e um pedido de revisão.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'pedro-bueno-salvador',
  publishedAt: '2026-12-12',
  updatedAt: '2026-12-12',
  tags: ['pix', 'golpes', 'bancos', 'banco-central', 'financas'],
  featuredCalculators: ['contador-de-dias'],
  highlights: [
    {
      value: '7 dias',
      label: 'Prazo para responder a revisão',
      note: 'Contado do recebimento do pedido.',
    },
    {
      value: '1/2/2027',
      label: 'Aviso ao cliente obrigatório',
      note: 'Com a data da marcação e o canal de revisão.',
    },
    {
      value: '5 anos',
      label: 'Tempo da marcação no sistema',
      note: 'Se não for cancelada antes.',
    },
  ],
  sections: [
    {
      heading: 'O que é a marcação por suspeita de fraude',
      paragraphs: [
        'Os bancos e as instituições de pagamento podem registrar, no diretório de chaves do Pix, que um CPF ou uma chave está ligado a uma suspeita de fraude. As outras instituições consultam essa informação antes de liberar transferências. A marcação pode restringir o envio e o recebimento de Pix, mas não é o mesmo que bloquear toda a conta.',
        'Segundo o voto do Banco Central que tratou das mudanças no regulamento do Pix, em setembro de 2026, a marcação fica ativa no sistema por cinco anos. Por isso, um registro feito por engano pode atrapalhar quem vende, presta serviço ou recebe aluguel por Pix durante muito tempo se não for contestado.',
        'O Banco Central não faz a marcação nem a retira diretamente. A responsabilidade é da instituição que registrou ou aceitou o registro, e é a ela que o cliente deve se dirigir primeiro.',
      ],
    },
    {
      heading: 'O que já vale e o que começa em 2027',
      image: {
        src: '/images/news/pix-chave-marcada-por-fraude-revisao-em-7-dias-aviso-2027-detalhe.jpg',
        alt: 'Detalhe da ilustração com os prazos de revisão e de aviso ao cliente.',
        caption:
          'A revisão já pode ser pedida; o aviso automático passa a valer em 2027.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'A Resolução BCB 587, aprovada em setembro, já permite pedir a revisão da marcação. A instituição precisa analisar o pedido e responder em até sete dias, contados do recebimento. Se a suspeita não se sustentar, o registro deve ser cancelado.',
        'A parte que ainda vai começar é o aviso. A partir de 1º de fevereiro de 2027, quando houver a marcação, o cliente deverá ser informado, no mínimo, da data do registro, da possibilidade de pedir revisão e do canal para tirar dúvidas. Hoje muita gente só descobre o problema quando um Pix é recusado.',
      ],
      table: {
        caption: 'Regras da marcação por suspeita de fraude',
        columns: ['Regra', 'Desde quando'],
        rows: [
          ['Pedido de revisão pelo cliente', 'Já vale'],
          ['Resposta em até 7 dias', 'Já vale'],
          ['Aviso obrigatório ao cliente', '1/2/2027'],
          ['Informar data, revisão e canal', '1/2/2027'],
        ],
      },
    },
    {
      heading: 'Como pedir a revisão e contar o prazo',
      paragraphs: [
        'Se um Pix for recusado sem motivo claro, pergunte ao seu banco se há marcação no seu CPF ou na sua chave. Peça a revisão pelo aplicativo, pelo telefone ou por outro canal oficial, explique a origem das movimentações e guarde o número do protocolo. Comprovantes de venda, recibos e conversas com o pagador ajudam a mostrar que o dinheiro era regular.',
        'Veja um exemplo: uma diarista que recebe R$ 180 por faxina, três vezes por semana, movimenta cerca de R$ 2.160 em quatro semanas. Se ela for marcada por engano e pedir a revisão em 14/12, contando sete dias corridos, a resposta deve sair até 21/12. Nesse intervalo, três faxinas somam R$ 540, que ela pode precisar combinar de receber de outra forma.',
        'Sem resposta no prazo ou sem explicação, registre reclamação na ouvidoria da instituição. Depois, é possível reclamar no Banco Central e procurar o Procon ou o site consumidor.gov.br.',
      ],
    },
    {
      heading: 'Cuidado com golpes que usam o tema',
      paragraphs: [
        'Desconfie de mensagens e ligações que prometem limpar o CPF no Pix mediante pagamento, pedem senha ou mandam instalar um aplicativo. O banco não precisa da sua senha para analisar o pedido.',
        'Para falar sobre o assunto, abra você mesmo o aplicativo ou ligue para o número impresso no cartão. Se o seu problema for o contrário, ou seja, se você perdeu dinheiro em um golpe, o caminho é outro: conteste a transferência no próprio banco, pelo Mecanismo Especial de Devolução, o mais rápido possível.',
      ],
    },
  ],
  faq: [
    {
      question: 'Como saber se minha chave Pix foi marcada?',
      answer:
        'Pergunte ao banco, principalmente se um Pix for recusado sem explicação. A partir de 1/2/2027, o aviso ao cliente passa a ser obrigatório.',
    },
    {
      question: 'Em quanto tempo o banco deve responder?',
      answer:
        'Em até sete dias contados do recebimento do pedido de revisão. Se a suspeita não se confirmar, a marcação deve ser cancelada.',
    },
  ],
  sources: [
    {
      label:
        'Banco Central: Voto 105/2026-BCB, sobre mudanças no regulamento do Pix',
      url: 'https://normativos.bcb.gov.br/Votos/BCB/2026105/Voto_do_BC_105_2026.pdf',
    },
    {
      label:
        'Terra Brasil Notícias: BC exigirá aviso a clientes com Pix marcado por suspeita',
      url: 'https://terrabrasilnoticias.com/2026/12/bc-exigira-aviso-a-clientes-com-pix-marcado-por-suspeita/',
    },
  ],
} as const satisfies NewsDocument;
