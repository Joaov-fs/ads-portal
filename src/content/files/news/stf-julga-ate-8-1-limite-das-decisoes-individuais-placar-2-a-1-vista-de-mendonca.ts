import type { NewsDocument } from '../../types';

export const newsStfDecisoesIndividuais = {
  kind: 'news',
  slug: 'stf-julga-ate-8-1-limite-das-decisoes-individuais-placar-2-a-1-vista-de-mendonca',
  title:
    'STF julga até 8/1 o limite das decisões individuais: placar é 2 a 1 e Mendonça pediu vista',
  description:
    'Sessão virtual vai até 8/1/2027 e discute se um ministro pode derrubar a decisão de outro. O placar de 22/12 é 2 a 1 e André Mendonça pediu vista.',
  category: 'politica',
  coverImage: {
    src: '/images/news/stf-julga-ate-8-1-limite-das-decisoes-individuais-placar-2-a-1-vista-de-mendonca-foto.jpg',
    alt: 'Plenário do Supremo Tribunal Federal vazio, visto das cadeiras do público, com a bancada dos ministros ao fundo e a bandeira do Brasil.',
    caption: 'Plenário do STF, em Brasília. Foto de arquivo de 5/2/2025.',
    credit: 'Foto: Supremo Tribunal Federal STF',
    license: 'Domínio público',
    sourceUrl:
      'https://www.flickr.com/photos/supremotribunalfederal/55528641513/',
  },
  authorId: 'sara-souza',
  publishedAt: '2026-12-31',
  updatedAt: '2026-12-31',
  tags: ['stf', 'decisoes-monocraticas', 'gilmar-mendes', 'fachin', 'justica'],
  featuredCalculators: ['contador-de-dias'],
  inOneMinute: {
    whatHappened:
      'O presidente do STF, Edson Fachin, abriu em 21/12 uma sessão virtual extraordinária, a pedido de Gilmar Mendes, para decidir até quando um ministro pode mexer na decisão de outro.',
    whatChangesForYou:
      'Nada muda de imediato. A regra define quem pode suspender, de forma individual, leis, atos do governo e decisões que afetam benefícios, tributos e direitos, e quando o plenário precisa ser ouvido.',
    whatComesNext:
      'Os ministros podem votar até as 12h de 8/1/2027. O último placar divulgado, de 22/12, era 2 a 1, e o pedido de vista de André Mendonça ainda precisa ser resolvido.',
  },
  highlights: [
    {
      value: '18 dias',
      label: 'Duração da sessão virtual',
      note: 'De 21/12 às 12h até 8/1/2027 às 12h.',
    },
    {
      value: '6 ministros',
      label: 'Ainda sem voto em 22/12',
      note: 'Além de Mendes, Zanin, Fux e do pedido de vista de Mendonça.',
    },
    {
      value: '4 medidas',
      label: 'Propostas pelo relator',
      note: 'Tratam de revisão pelo plenário e de envio imediato de liminares.',
    },
  ],
  sections: [
    {
      heading: 'O que o STF está julgando',
      paragraphs: [
        'O Supremo Tribunal Federal (STF) está em uma sessão virtual extraordinária, convocada por Fachin em 21/12 a partir de uma questão de ordem levantada por Gilmar Mendes. A votação começou às 12h daquele dia e termina às 12h de 8/1/2027. Nesse formato, os ministros depositam os votos no sistema eletrônico, sem debate presencial no plenário.',
        'A pergunta central é até onde vai o poder de um ministro de suspender ou alterar, sozinho, a decisão de um colega. Na linguagem do tribunal, essas são as decisões monocráticas, tomadas por um único ministro, em geral em caráter liminar, isto é, de urgência e antes do julgamento final. Os ministros terão de se manifestar sobre três pontos: se um ministro pode cassar a decisão de outro, qual órgão deve revisar essas decisões e qual o alcance da regra do regimento que manda levar as liminares ao colegiado.',
        'Ao convocar a sessão, Fachin afirmou que a Presidência procura não adotar solução jurisdicional individual, ou seja, quis levar o tema ao conjunto dos ministros em vez de resolvê-lo sozinho.',
      ],
    },
    {
      heading: 'O que propõe o relator e como estão os votos',
      image: {
        src: '/images/news/stf-julga-ate-8-1-limite-das-decisoes-individuais-placar-2-a-1-vista-de-mendonca-detalhe.jpg',
        alt: 'Bancada central do plenário do STF vista de cima, com microfones, livros e cadeiras vazias dos ministros.',
        caption: 'Plenário do STF, em Brasília. Foto de arquivo de 3/3/2026.',
        credit: 'Foto: Gustavo Moreno/STF',
        license: 'Domínio público',
        sourceUrl:
          'https://www.flickr.com/photos/supremotribunalfederal/55528543966/',
      },
      paragraphs: [
        'Gilmar Mendes é o relator e defendeu que a decisão de um ministro só possa ser revista no processo em que foi dada. Medidas que suspendam decisões de outros juízes ou de órgãos colegiados deveriam ir ao plenário. Toda liminar concedida individualmente iria imediatamente ao colegiado competente. E, quando a liminar suspender atos do presidente da República, das Mesas da Câmara e do Senado ou de ministros do STF, o exame do plenário seria obrigatório. Um dos argumentos de Mendes é que não existe hierarquia entre os ministros do Supremo.',
        'Em 22/12, Cristiano Zanin antecipou o voto e acompanhou o relator. Luiz Fux divergiu: ele não se opõe a criar regras para evitar decisões conflitantes, mas defende que a mudança passe por emenda ao regimento interno, com análise prévia da comissão que preside, e valha apenas para decisões tomadas depois de aprovada. André Mendonça pediu vista, o que significa mais tempo para analisar o caso. Fachin disse em nota que o pedido tem respaldo no regimento e que ele vai conversar com os ministros para buscar uma posição comum.',
        'Os votos dos demais ministros ainda podem ser lançados até o fim da sessão, e o placar pode mudar. Os números abaixo são os do último balanço divulgado, de 22/12.',
      ],
      table: {
        caption: 'Posições conhecidas até 22/12',
        columns: ['Ministro', 'Posição'],
        rows: [
          ['Gilmar Mendes (relator)', 'Propõe limitar as decisões individuais'],
          ['Cristiano Zanin', 'Acompanhou o relator'],
          ['Luiz Fux', 'Divergiu: quer emenda ao regimento'],
          ['André Mendonça', 'Pediu vista'],
          ['Demais seis ministros', 'Sem voto divulgado'],
        ],
      },
    },
    {
      heading: 'Por que o tema surgiu agora e o que muda para o cidadão',
      paragraphs: [
        'A discussão veio depois de decisões conflitantes sobre a diplomação do ex-procurador Deltan Dallagnol, eleito senador pelo Paraná. Em 16/12, Flávio Dino mandou suspender a diplomação. Fux, em seguida, suspendeu os efeitos dessa decisão em outro processo, sobre a responsabilidade de plataformas por conteúdo de terceiros. Mendes questionou o uso de um caso sem relação com a disputa eleitoral para rever a ordem de outro ministro.',
        'Para quem não acompanha o tribunal, o efeito é indireto, mas real. Decisões individuais do STF já suspenderam leis, mudaram prazos e travaram regras que atingem benefícios, impostos e contratos. Quando duas decisões se contradizem, quem depende delas fica sem saber qual vale: o empresário que precisa saber qual alíquota recolher, o trabalhador que quer saber se uma regra segue em vigor. Regras claras sobre quem pode revisar cada liminar, e em quanto tempo o plenário é chamado, tendem a reduzir esse tipo de incerteza.',
        'Também é preciso olhar o outro lado do debate: liminares individuais existem para casos urgentes, em que esperar o plenário poderia causar dano irreversível. Por isso, parte da discussão é como manter a rapidez sem permitir que decisões de colegas sejam derrubadas de forma isolada.',
      ],
    },
    {
      heading: 'O que acompanhar até 8 de janeiro',
      paragraphs: [
        'Há quatro pontos a observar. O primeiro é a devolução do pedido de vista de Mendonça e se ele interrompe ou não a contagem. O segundo é o voto dos seis ministros que ainda não se manifestaram em 22/12. O terceiro é se prevalece a tese de Mendes, que cria as regras já agora, ou a de Fux, que prevê emenda ao regimento e vale só para o futuro. O quarto é o encerramento da sessão, às 12h de 8/1/2027.',
        'Como o prazo atravessa o recesso do fim do ano, o resultado só deve ficar claro depois da virada. Este texto traz o quadro conhecido até 22/12 e será atualizado quando houver novo placar oficial.',
      ],
    },
  ],
  faq: [
    {
      question: 'O que é uma decisão monocrática do STF?',
      answer:
        'É a decisão tomada por um único ministro, geralmente uma liminar, antes de o caso ser julgado pelo plenário ou por uma das turmas.',
    },
    {
      question: 'Até quando o STF vota o limite das decisões individuais?',
      answer:
        'A sessão virtual extraordinária vai até as 12h de 8/1/2027. Os ministros podem lançar o voto a qualquer momento até lá.',
    },
    {
      question: 'Isso muda alguma regra para quem não é parte do processo?',
      answer:
        'Nada muda de imediato. O resultado define como liminares individuais serão revistas, o que pode afetar a estabilidade de leis e atos que atingem o cidadão.',
    },
  ],
  sources: [
    {
      label:
        'Agência Brasil: Começa hoje julgamento sobre decisões monocráticas no STF',
      url: 'https://agenciabrasil.ebc.com.br/justica/noticia/2026-12/comeca-hoje-julgamento-sobre-decisoes-monocraticas-no-stf',
    },
    {
      label:
        'Agência Brasil: Zanin antecipa voto, e STF tem 2 a 1 para limitar decisões individuais',
      url: 'https://agenciabrasil.ebc.com.br/justica/noticia/2026-12/zanin-antecipa-voto-e-stf-tem-2-1-para-limitar-decisoes-individuais',
    },
    {
      label:
        'Agência Brasil: Mendes defende que ministros não possam cassar decisões de colegas',
      url: 'https://agenciabrasil.ebc.com.br/radioagencia-nacional/justica/audio/2026-12/mendes-defende-que-ministros-nao-possam-cassar-decisoes-de-colegas',
    },
    { label: 'Supremo Tribunal Federal', url: 'https://portal.stf.jus.br/' },
  ],
} as const satisfies NewsDocument;
