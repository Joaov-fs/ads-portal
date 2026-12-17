import type { NewsDocument } from '../../types';

export const newsStfCbs2027PlenarioVirtual = {
  kind: 'news',
  slug: 'stf-julga-cbs-em-2027-plenario-virtual-ate-18-12',
  title:
    'STF julga até 18/12 se mantém a cobrança da CBS a partir de janeiro de 2027',
  description:
    'Toffoli negou adiar a CBS, e o plenário do STF analisa a decisão até 12h de 18/12. Veja o que está em jogo para empresas e consumidores.',
  category: 'economia',
  coverImage: {
    src: '/images/news/stf-julga-cbs-em-2027-plenario-virtual-ate-18-12.jpg',
    alt: 'Ficha sobre o julgamento da reforma tributária no STF ao lado de calendário com os dias 17 e 18 de dezembro marcados.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'sara-souza',
  publishedAt: '2026-12-17',
  updatedAt: '2026-12-17',
  tags: ['reforma-tributaria', 'cbs', 'stf', 'impostos', 'empresas'],
  featuredCalculators: ['porcentagem', 'simples-nacional'],
  highlights: [
    {
      value: '10,5%',
      label: 'Alíquota de referência da CBS em 2027',
      note: 'Definida pelo Senado.',
    },
    {
      value: '18/12, 12h',
      label: 'Fim do julgamento virtual',
      note: 'Sessão extraordinária do plenário.',
    },
    {
      value: '1º/01/2027',
      label: 'Início da cobrança mantido',
      note: 'CBS entra no lugar de PIS e Cofins.',
    },
  ],
  sections: [
    {
      heading: 'O que o STF está decidindo',
      paragraphs: [
        'O plenário do Supremo Tribunal Federal (STF) começou a analisar em 17/12 a decisão do ministro Dias Toffoli que negou o adiamento da nova etapa da reforma tributária. A sessão é virtual, começou às 11h e vai até as 12h de 18/12.',
        'Com a decisão de Toffoli, tomada em 16/12, o calendário segue: a Contribuição sobre Bens e Serviços (CBS) começa a ser cobrada em 1º de janeiro de 2027 e substitui o PIS e a Cofins. O plenário pode confirmar ou derrubar essa posição. Até a publicação deste texto, não havia resultado.',
        'São duas ações. A ADI 8.053 foi apresentada pelas confederações da agricultura (CNA), do comércio (CNC) e do transporte (CNT). A ADI 8.071 é da Confederação Nacional de Serviços (CNS).',
      ],
    },
    {
      heading: 'O que as entidades pedem e o que o relator respondeu',
      image: {
        src: '/images/news/stf-julga-cbs-em-2027-plenario-virtual-ate-18-12-detalhe.jpg',
        alt: 'Detalhe da ficha do julgamento e do calendário de dezembro.',
        caption: 'O julgamento virtual ocorre em 17 e 18 de dezembro.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'O principal argumento é o prazo de 90 dias, chamado de noventena. A CNS sustenta que a CBS é uma contribuição social e só poderia ser cobrada 90 dias depois de fixada a alíquota, o que levaria o começo para março de 2027.',
        'As confederações também citam regras ainda em aberto, como percentuais de crédito presumido, mudanças nos documentos fiscais e o calendário do split payment, o recolhimento do imposto no momento do pagamento. Como alternativa, pediram que 2027 não tenha multa por falhas em obrigações acessórias.',
        'Toffoli entendeu que o prazo anual foi respeitado, já que a lei que regulamenta a reforma é de janeiro de 2025, e que não ficou demonstrado perigo na demora. Ele considerou que o momento pede cautela e levou o caso ao plenário.',
      ],
    },
    {
      heading: 'Exemplo: como funciona uma alíquota de 10,5%',
      paragraphs: [
        'A CBS é calculada com crédito: a empresa desconta o imposto já pago nas compras. Num exemplo simplificado, uma venda de R$ 1.000, sem o tributo, teria R$ 105 de CBS. Se a empresa comprou R$ 600 em mercadorias que dão crédito pela mesma alíquota, abate R$ 63 e recolhe R$ 42.',
        'A conta real muda conforme o setor, porque há reduções de alíquota, regimes específicos e isenções. Por isso, 10,5% não significa que todo preço vai subir nesse percentual: o PIS e a Cofins deixam de existir ao mesmo tempo.',
        'Para o empresário, o ponto prático é não esperar o julgamento para se preparar. Revise o sistema de emissão de notas, o cadastro de produtos e os contratos de preço. Quem está no Simples Nacional deve confirmar com o contador como ficou a sua opção para 2027.',
        'Para o consumidor, nenhuma ação é necessária. Se o plenário mudar o calendário, o efeito aparece primeiro nas obrigações das empresas.',
      ],
    },
  ],
  faq: [
    {
      question: 'A reforma tributária foi adiada?',
      answer:
        'Não. Em 16/12 o relator negou o pedido. O plenário analisa essa decisão até as 12h de 18/12.',
    },
    {
      question: 'O IBS também está em discussão?',
      answer:
        'As ações tratam do calendário da reforma, e Toffoli manteve a CBS e o IBS sem adiamento. A transição completa vai até 2033.',
    },
  ],
  sources: [
    {
      label: 'Conjur: STF julga decisão que negou adiamento da reforma',
      url: 'https://conjur.com.br/2026-dez-17/embargado-ate-11h-stf-comeca-a-analisar-decisao-que-negou-adiamento-da-reforma-tributaria/',
    },
    {
      label:
        'STF: relator rejeita pedido para adiar os novos tributos sobre consumo',
      url: 'https://noticias.stf.jus.br/postsnoticias/relator-rejeita-pedido-para-adiar-cobranca-de-novos-tributos-sobre-consumo-a-partir-de-janeiro-de-2027/',
    },
    {
      label: 'InfoMoney: julgamento sobre o cronograma da reforma',
      url: 'https://www.infomoney.com.br/politica/toffoli-marca-para-dia-17-o-julgamento-sobre-cronograma-da-reforma-tributaria/',
    },
    {
      label: 'Conjur: ação pede a CBS só em março',
      url: 'https://conjur.com.br/2026-dez-14/acao-no-stf-cita-noventena-e-pede-adiamento-da-cobranca-da-cbs-para-marco/',
    },
  ],
} as const satisfies NewsDocument;
