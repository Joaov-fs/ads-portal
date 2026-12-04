import type { NewsDocument } from '../../types';

export const newsDosimetriaMoraesToffoliVotos = {
  kind: 'news',
  slug: 'lei-da-dosimetria-moraes-e-toffoli-votam-para-validar',
  title:
    'Lei da Dosimetria: Moraes e Toffoli votam no STF para validar a norma',
  description:
    'Relator votou em 4/12 pela validade da lei que muda penas por crimes contra a democracia, e Toffoli acompanhou. Julgamento vai até 15/12.',
  category: 'politica',
  coverImage: {
    src: '/images/news/lei-da-dosimetria-moraes-e-toffoli-votam-para-validar.jpg',
    alt: 'Documento com o placar parcial do julgamento no STF ao lado de um calendário de dezembro de 2026.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'sara-souza',
  publishedAt: '2026-12-04',
  updatedAt: '2026-12-04',
  tags: ['stf', 'lei-da-dosimetria', 'justica', 'politica'],
  featuredCalculators: ['contador-de-dias'],
  highlights: [
    {
      value: '2 votos',
      label: 'Pela validade da lei até agora',
      note: 'Moraes, relator, e Toffoli.',
    },
    {
      value: '15/12',
      label: 'Fim previsto da sessão virtual',
      note: 'Os votos são registrados no sistema.',
    },
    {
      value: '6 votos',
      label: 'Mínimo para decidir a ação',
      note: 'Regra da Lei 9.868/1999.',
    },
  ],
  sections: [
    {
      heading: 'O que mudou desde o início do julgamento',
      paragraphs: [
        'O ministro Alexandre de Moraes, relator, votou em 4/12/2026 pela validade da Lei 15.402/2026, conhecida como Lei da Dosimetria. O ministro Dias Toffoli acompanhou o voto. O julgamento acontece no plenário virtual do Supremo Tribunal Federal (STF) e está previsto para terminar em 15/12.',
        'Desde a notícia publicada pelo PortalFina na abertura da sessão, o fato novo são esses dois primeiros votos. Até então, só eram conhecidas as quatro ações, os argumentos dos autores e as manifestações em defesa da lei.',
        'No voto, Moraes afirmou que a norma não concede anistia nem perdão e não extingue crimes. Para ele, as mudanças estão dentro da competência do Poder Legislativo, mas a Constituição não permite afastar a responsabilização pelos crimes.',
      ],
    },
    {
      heading: 'O que a lei altera',
      image: {
        src: '/images/news/lei-da-dosimetria-moraes-e-toffoli-votam-para-validar-detalhe.jpg',
        alt: 'Detalhe do placar parcial e do calendário da sessão virtual.',
        caption: 'Placar parcial em 4/12/2026; a sessão vai até 15/12.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'A lei muda o cálculo das penas e a progressão de regime em crimes contra o Estado Democrático de Direito. Pode reduzir punições de centenas de condenados pelos atos de 8 de janeiro de 2023, entre eles o ex-presidente Jair Bolsonaro.',
        'Quando a tentativa de golpe de Estado e a de abolição violenta do Estado Democrático de Direito ocorrem no mesmo contexto, as penas deixam de ser somadas. Segundo a explicação publicada pela Agência Brasil, vale a pena do crime mais grave, com aumento de um sexto até a metade.',
        'O texto também permite passar a um regime mais brando depois de cumprido um sexto da pena, prevê redução de um terço a dois terços para quem agiu em meio a multidão sem liderar nem financiar os atos e admite abater pena com trabalho ou estudo em prisão domiciliar.',
      ],
    },
    {
      heading: 'Um exemplo hipotético com as frações',
      paragraphs: [
        'Os números a seguir são inventados apenas para mostrar o cálculo e não correspondem a nenhuma condenação. Imagine uma pena de 8 anos para um dos crimes e de 6 anos para o outro, no mesmo contexto. Com a soma, seriam 14 anos. Pela regra da pena mais grave, parte-se de 8 anos. Com aumento de um sexto, o total vai a 9 anos e 4 meses. Com aumento de metade, chega a 12 anos.',
        'Na progressão, um sexto de uma pena de 12 anos corresponde a 2 anos. A aplicação a cada pessoa depende de decisão judicial e do cumprimento de outros requisitos.',
      ],
      table: {
        caption: 'Exemplo hipotético com penas de 8 e 6 anos',
        columns: ['Forma de cálculo', 'Total'],
        rows: [
          ['Soma das duas penas', '14 anos'],
          ['Maior pena com aumento de 1/6', '9 anos e 4 meses'],
          ['Maior pena com aumento de 1/2', '12 anos'],
        ],
      },
    },
    {
      heading: 'O que ainda falta',
      paragraphs: [
        'O STF está com uma cadeira vaga, e a Lei 9.868/1999 exige os votos de ao menos seis ministros para declarar uma lei constitucional ou inconstitucional em ações desse tipo. Com dois votos pela validade, o resultado ainda não está definido.',
        'Um pedido de vista suspende a análise por um período, e um pedido de destaque leva o caso ao plenário presencial. Os ministros também podem mudar o voto enquanto o julgamento não é encerrado.',
        'A lei foi promulgada pelo Congresso em maio de 2026, depois da derrubada do veto presidencial. Em seguida, Moraes suspendeu sua aplicação às execuções penais no STF até que o plenário julgasse as ações apresentadas pela Associação Brasileira de Imprensa, pela federação PSOL-Rede, pelo PDT e pela federação formada por PT, PCdoB e PV.',
        'Para o cidadão, o julgamento trata de regras penais e não altera salários, benefícios, impostos ou serviços públicos. Quem quiser acompanhar o prazo pode usar a calculadora de contagem de dias do portal: de 4/12 a 15/12 são 11 dias corridos.',
      ],
    },
  ],
  faq: [
    {
      question: 'A Lei da Dosimetria já foi validada pelo STF?',
      answer:
        'Não. Até a publicação desta notícia havia os votos de Moraes e Toffoli pela validade, e a sessão virtual segue prevista até 15/12/2026.',
    },
    {
      question: 'A lei é uma anistia?',
      answer:
        'No voto, o relator afirmou que a norma não concede anistia nem perdão e não extingue crimes. Autores de ações contestam a lei e o plenário ainda vai decidir.',
    },
  ],
  sources: [
    {
      label:
        'Agência Brasil: Moraes e Toffoli votam por validar a Lei da Dosimetria no STF',
      url: 'https://agenciabrasil.ebc.com.br/radioagencia-nacional/justica/audio/2026-12/moraes-e-toffoli-votam-por-validar-lei-da-dosimetria-no-stf',
    },
    {
      label: 'STF: Entenda, STF vai julgar ações contra Lei da Dosimetria',
      url: 'https://noticias.stf.jus.br/postsnoticias/entenda-stf-vai-julgar-acoes-contra-lei-da-dosimetria/',
    },
    {
      label: 'Planalto: Lei 9.868/1999, julgamento de ações no STF',
      url: 'https://www.planalto.gov.br/ccivil_03/leis/l9868.htm',
    },
  ],
} as const satisfies NewsDocument;
