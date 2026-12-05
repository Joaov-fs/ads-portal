import type { NewsDocument } from '../../types';

export const newsDosimetriaPlacar5a0 = {
  kind: 'news',
  slug: 'lei-da-dosimetria-nunes-marques-vota-e-stf-chega-a-5-a-0-falta-1-voto',
  title:
    'Lei da Dosimetria: Nunes Marques vota pela validade e STF chega a 5 a 0, a um voto do mínimo',
  description:
    'Com o voto de Nunes Marques, o placar no plenário virtual do STF vai a 5 a 0. São necessários 6 votos, e a sessão está prevista até 15/12.',
  category: 'politica',
  coverImage: {
    src: '/images/news/lei-da-dosimetria-nunes-marques-vota-e-stf-chega-a-5-a-0-falta-1-voto.jpg',
    alt: 'Documento com o placar de 5 a 0 no STF, calendário de dezembro de 2026 com os dias 4 e 15 marcados e um martelo de madeira.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'thales-xavier',
  publishedAt: '2026-12-05',
  updatedAt: '2026-12-05',
  tags: ['stf', 'lei-da-dosimetria', 'justica', 'politica'],
  featuredCalculators: ['contador-de-dias'],
  highlights: [
    {
      value: '5 a 0',
      label: 'Placar pela validade da lei',
      note: 'Balanço publicado em 5/12.',
    },
    {
      value: '1 voto',
      label: 'Falta para o mínimo de 6',
      note: 'Exigência da Lei 9.868/1999.',
    },
    {
      value: '15/12',
      label: 'Fim previsto da sessão virtual',
      note: 'Prazo até 23h59, segundo o SBT News.',
    },
  ],
  sections: [
    {
      heading: 'O que mudou desde o placar de 4 a 0',
      paragraphs: [
        'O ministro Kassio Nunes Marques votou pela validade da Lei 15.402/2026, a Lei da Dosimetria, e o placar no Supremo Tribunal Federal (STF) passou a 5 a 0. Ele se juntou ao relator, Alexandre de Moraes, e aos ministros Dias Toffoli, Gilmar Mendes e Cristiano Zanin.',
        'Na notícia anterior do PortalFina, eram quatro votos. O fato novo é o quinto, que deixa a Corte a um voto do mínimo exigido para declarar a norma constitucional.',
        'Em seu voto, Nunes Marques afirmou que cabe ao Congresso definir regras gerais sobre penas, desde que respeitada a Constituição. Já Moraes, relator, considerou a escolha do Legislativo constitucional e entendeu que a lei não extinguiu crimes.',
      ],
    },
    {
      heading: 'Quem ainda não votou e o que pode acontecer',
      image: {
        src: '/images/news/lei-da-dosimetria-nunes-marques-vota-e-stf-chega-a-5-a-0-falta-1-voto-detalhe.jpg',
        alt: 'Detalhe do placar de 5 a 0 e da exigência de seis votos.',
        caption:
          'Placar do plenário virtual segundo balanço publicado em 5/12/2026.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'Segundo o balanço publicado em 5/12, faltam os votos de André Mendonça, Flávio Dino, Luiz Fux, Cármen Lúcia e Edson Fachin. Pela Lei 9.868/1999, são necessários ao menos seis votos num mesmo sentido, portanto o julgamento ainda não tem maioria formada.',
        'A sessão ocorre no plenário virtual, começou em 4/12 e está prevista para terminar em 15/12. Até lá, um ministro pode pedir vista, o que suspende a análise por um período, ou pedir destaque, o que leva o caso ao plenário presencial. Votos já apresentados também podem ser alterados antes do encerramento.',
        'São quatro ações diretas de inconstitucionalidade em análise, apresentadas por partidos, federações partidárias e pela Associação Brasileira de Imprensa.',
      ],
      table: {
        caption: 'Placar em 5/12/2026',
        columns: ['Ministro', 'Situação'],
        rows: [
          ['Alexandre de Moraes (relator)', 'Pela validade'],
          ['Dias Toffoli', 'Pela validade'],
          ['Gilmar Mendes', 'Pela validade'],
          ['Cristiano Zanin', 'Pela validade'],
          ['Kassio Nunes Marques', 'Pela validade'],
          ['Mendonça, Dino, Fux, Cármen Lúcia e Fachin', 'Ainda sem voto'],
        ],
      },
    },
    {
      heading: 'O que a lei muda no cálculo das penas',
      paragraphs: [
        'Quando os crimes de golpe de Estado e de abolição violenta do Estado Democrático de Direito são cometidos no mesmo contexto, a lei impede a soma das duas penas. Aplica-se a mais grave, com aumento de um sexto até a metade. No voto do relator, onde houver ações distintas, as penas continuam somadas.',
        'Um exemplo hipotético ajuda. Com penas de 8 anos por um crime e 6 anos pelo outro, a soma daria 14 anos. Pela nova regra, partindo da pena de 8 anos, o total ficaria entre 9 anos e 4 meses e 12 anos. Não é o cálculo de nenhum réu específico.',
        'A norma também prevê redução de um terço a dois terços para crimes praticados em contexto de multidão, sem alcançar quem liderou ou financiou os atos, e muda a progressão de regime nos crimes contra o Estado Democrático de Direito, que passa a ser possível após um sexto da pena, desde que cumpridos os demais requisitos.',
      ],
    },
    {
      heading: 'Há efeito imediato?',
      paragraphs: [
        'Ainda não. A aplicação da lei está suspensa por decisão de Moraes até o plenário concluir a análise. Mesmo que a validade seja confirmada, a revisão de cada pena depende de exame judicial do caso concreto.',
        'O julgamento interessa a condenados pelos atos de 8 de janeiro de 2023 e pela trama golpista, entre eles o ex-presidente Jair Bolsonaro. Para o cidadão em geral, a decisão não altera salários, benefícios, impostos nem serviços públicos.',
        'A lei foi aprovada pelo Congresso, vetada integralmente pelo presidente Lula em janeiro de 2026 e promulgada em maio, depois da derrubada do veto.',
        'Acompanhe o prazo: de 5/12 até o fim previsto, em 15/12, são 10 dias corridos.',
      ],
    },
  ],
  faq: [
    {
      question: 'A Lei da Dosimetria já foi validada pelo STF?',
      answer:
        'Não. Com 5 votos, falta ao menos um para atingir o mínimo de seis, e a sessão segue aberta.',
    },
    {
      question: 'A redução de pena é automática se a lei for validada?',
      answer:
        'Não. A aplicação a cada condenado depende de decisão judicial sobre o caso.',
    },
  ],
  sources: [
    {
      label:
        'Metrópoles: Nunes Marques vota e STF tem 5 votos para validar a Lei da Dosimetria',
      url: 'https://www.metropoles.com/brasil/nunes-marques-vota-e-stf-tem-5-votos-para-validar-lei-da-dosimetria',
    },
    {
      label: 'SBT News: STF tem 5 a 0 a favor da Lei da Dosimetria',
      url: 'https://sbtnews.sbt.com.br/noticia/politica/stf-tem-5x0-a-favor-da-dosimetria-que-pode-beneficiar-bolsonaro',
    },
    {
      label: 'STF: entenda o julgamento das ações contra a Lei da Dosimetria',
      url: 'https://noticias.stf.jus.br/postsnoticias/entenda-stf-vai-julgar-acoes-contra-lei-da-dosimetria/',
    },
    {
      label: 'Planalto: Lei 9.868/1999, julgamento de ações no STF',
      url: 'https://www.planalto.gov.br/ccivil_03/leis/l9868.htm',
    },
  ],
} as const satisfies NewsDocument;
