import type { NewsDocument } from '../../types';

export const newsDosimetriaStfInicioJulgamento = {
  kind: 'news',
  slug: 'lei-da-dosimetria-stf-comeca-julgamento-de-4-acoes-vai-ate-15-12',
  title:
    'STF começa a julgar a Lei da Dosimetria em 4/12: sessão virtual vai até 15/12',
  description:
    'Quatro ações contestam a Lei 15.402/2026, que muda penas e progressão em crimes contra a democracia. Veja o que está em julgamento até 15/12.',
  category: 'politica',
  coverImage: {
    src: '/images/news/lei-da-dosimetria-stf-comeca-julgamento-de-4-acoes-vai-ate-15-12.jpg',
    alt: 'Documento com quatro ações no STF ao lado de um calendário de dezembro de 2026 com os dias 4 e 15 marcados.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'pedro-bueno-salvador',
  publishedAt: '2026-12-04',
  updatedAt: '2026-12-04',
  tags: ['stf', 'lei-da-dosimetria', 'justica', 'politica'],
  featuredCalculators: ['contador-de-dias'],
  highlights: [
    {
      value: '15/12',
      label: 'Fim previsto da sessão virtual',
      note: 'A votação começou em 4/12/2026.',
    },
    {
      value: '4 ações',
      label: 'ADIs 7966, 7967, 7968 e 7969',
      note: 'Todas contestam a Lei 15.402/2026.',
    },
    {
      value: '1/6',
      label: 'Fração para progressão de regime',
      note: 'Ponto da lei em discussão.',
    },
  ],
  sections: [
    {
      heading: 'O que começou a ser julgado',
      paragraphs: [
        'O Supremo Tribunal Federal (STF) começou em 4/12/2026 o julgamento de quatro ações diretas de inconstitucionalidade (ADIs) contra a Lei 15.402/2026, chamada de Lei da Dosimetria. A análise ocorre no plenário virtual, em que os ministros registram os votos no sistema, e a sessão está prevista para terminar em 15/12.',
        'A lei foi promulgada em maio de 2026, depois que o Congresso derrubou o veto presidencial ao projeto. Ela altera o Código Penal e a Lei de Execução Penal em pontos ligados ao cálculo da pena, à progressão de regime e à remição de condenados por crimes contra o Estado Democrático de Direito. O relator, ministro Alexandre de Moraes, suspendeu a aplicação da norma às execuções penais no STF até o julgamento.',
        'Desde a notícia publicada pelo PortalFina quando a data foi marcada, o novo é o início da votação, o prazo final em 15/12 e a identificação das quatro ações e de seus autores.',
      ],
      table: {
        caption: 'Ações em julgamento no STF',
        columns: ['Ação', 'Autor'],
        rows: [
          ['ADI 7966', 'Associação Brasileira de Imprensa (ABI)'],
          ['ADI 7967', 'Federação PSOL-Rede'],
          ['ADI 7968', 'PDT'],
          ['ADI 7969', 'Federação Brasil da Esperança (PT, PCdoB e PV)'],
        ],
      },
    },
    {
      heading: 'O que a lei muda',
      image: {
        src: '/images/news/lei-da-dosimetria-stf-comeca-julgamento-de-4-acoes-vai-ate-15-12-detalhe.jpg',
        alt: 'Detalhe das quatro ações e do calendário da sessão virtual.',
        caption: 'Sessão virtual do STF prevista de 4 a 15/12/2026.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'O primeiro ponto trata dos crimes de tentativa de abolição violenta do Estado Democrático de Direito e de golpe de Estado. Quando praticados no mesmo contexto, a lei manda aplicar apenas a pena mais grave, sem somar as duas.',
        'O segundo prevê redução de um terço a dois terços da pena para quem agiu em contexto de multidão, desde que não tenha liderado nem financiado os atos. O terceiro fixa o cumprimento mínimo de um sexto da pena para a passagem a um regime mais brando. O quarto permite abater dias de pena por trabalho ou estudo também em regime domiciliar.',
        'Um exemplo apenas hipotético ajuda a entender as frações. Em uma pena de 6 anos, a redução de um terço tiraria 2 anos e deixaria 4. A de dois terços tiraria 4 anos e deixaria 2. Já em uma pena de 12 anos, um sexto corresponde a 2 anos. A aplicação a qualquer caso concreto depende de decisão judicial e de outros requisitos.',
      ],
    },
    {
      heading: 'O que dizem os autores e os defensores da lei',
      paragraphs: [
        'Segundo o resumo publicado pelo STF, a ABI sustenta que enfraquecer as punições por tentativa de golpe põe em risco a liberdade de expressão, o exercício do jornalismo e as garantias democráticas. A federação PSOL-Rede afirma que os dispositivos atingem a capacidade do Estado de reprimir rupturas institucionais.',
        'O PDT argumenta que as novas regras tratam esses crimes de forma mais branda do que delitos de menor gravidade. Já PT, PCdoB e PV dizem que a mudança funciona como uma anistia indireta aos responsáveis pelos atos de 8 de janeiro de 2023. Os autores também apontam um problema de tramitação: uma alteração de conteúdo feita no Senado como emenda de redação deveria ter levado o texto de volta à Câmara.',
        'Do outro lado, o Congresso Nacional e a Procuradoria-Geral da República (PGR) pedem que as ações sejam rejeitadas. Eles sustentam que cabe ao Legislativo definir penas e regras de execução, que o projeto seguiu o regimento e que os ajustes foram só de texto. Para a PGR, a lei é geral e vale para qualquer pessoa processada ou condenada por esses crimes.',
      ],
    },
    {
      heading: 'O que isso significa para o cidadão',
      paragraphs: [
        'O julgamento trata de regras penais e não mexe em salários, benefícios, impostos ou serviços públicos. O que está em jogo é se a lei aprovada pelo Congresso vale por inteiro, em parte ou não vale.',
        'Enquanto o plenário não conclui a análise, o resultado não está definido. No plenário virtual, um pedido de vista adia a conclusão, e um pedido de destaque leva o caso ao plenário presencial. Por isso, votos divulgados antes do fim da sessão não encerram o assunto.',
        'De 4/12 a 15/12 são 11 dias corridos. A calculadora de contagem de dias do portal ajuda a acompanhar esse e outros prazos.',
      ],
    },
  ],
  faq: [
    {
      question: 'A Lei da Dosimetria está valendo?',
      answer:
        'A aplicação às execuções penais no STF foi suspensa pelo relator em maio de 2026, até o julgamento das ações pelo plenário.',
    },
    {
      question: 'Quando sai o resultado?',
      answer:
        'A sessão virtual está prevista para ir até 15/12/2026. Um pedido de vista ou de destaque pode adiar a conclusão.',
    },
  ],
  sources: [
    {
      label: 'STF: Entenda, STF vai julgar ações contra Lei da Dosimetria',
      url: 'https://noticias.stf.jus.br/postsnoticias/entenda-stf-vai-julgar-acoes-contra-lei-da-dosimetria/',
    },
    {
      label:
        'STF: Relator suspende aplicação da Lei da Dosimetria a execuções penais',
      url: 'https://noticias.stf.jus.br/postsnoticias/relator-suspende-aplicacao-da-lei-da-dosimetria-a-execucoes-penais-no-stf/',
    },
    {
      label:
        'Agência Brasil: Moraes pauta julgamento da Lei da Dosimetria para o dia 4 de dezembro',
      url: 'https://agenciabrasil.ebc.com.br/justica/noticia/2026-11/moraes-pauta-julgamento-da-lei-da-dosimetria-para-o-dia-4-de-dezembro',
    },
  ],
} as const satisfies NewsDocument;
