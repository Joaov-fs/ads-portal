import type { NewsDocument } from '../../types';

export const newsPecFundoDfSenadoAprova = {
  kind: 'news',
  slug: 'pec-1-2025-senado-aprova-fundo-do-df-na-constituicao-e-texto-vai-a-camara',
  title:
    'Senado aprova PEC que põe Fundo do DF na Constituição por 63 a 0; texto vai à Câmara',
  description:
    'A PEC 1/2025 passou em 2/12 nos dois turnos do Senado: o DF passa a organizar suas forças de segurança, com custeio da União. Falta a Câmara votar.',
  category: 'politica',
  coverImage: {
    src: '/images/news/pec-1-2025-senado-aprova-fundo-do-df-na-constituicao-e-texto-vai-a-camara.jpg',
    alt: 'Documento com os placares da PEC 1/2025, calendário de dezembro de 2026 com o dia 2 marcado e celular com o resultado do 2º turno.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'thales-xavier',
  publishedAt: '2026-12-03',
  updatedAt: '2026-12-03',
  tags: ['senado', 'pec', 'distrito-federal', 'fundo-constitucional', 'camara'],
  featuredCalculators: ['porcentagem'],
  highlights: [
    {
      value: '63 a 0',
      label: 'Placar do 2º turno no Senado',
      note: 'No 1º turno, foram 59 votos a 1.',
    },
    {
      value: '49',
      label: 'Votos mínimos para aprovar uma PEC',
      note: 'Três quintos dos 81 senadores, em dois turnos.',
    },
    {
      value: 'PEC 1/2025',
      label: 'Proposta do senador Izalci Lucas',
      note: 'Segue agora para a Câmara dos Deputados.',
    },
  ],
  sections: [
    {
      heading: 'O que o Senado aprovou em 2/12',
      paragraphs: [
        'O Plenário do Senado aprovou na quarta-feira, 2 de dezembro, a Proposta de Emenda à Constituição 1/2025, do senador Izalci Lucas (PL-DF). O texto dá mais autonomia ao governo do Distrito Federal na gestão das polícias e do Corpo de Bombeiros Militar e inclui o Fundo Constitucional do Distrito Federal (FCDF) de forma expressa na Constituição. O relator foi o senador Rogério Carvalho (PT-SE).',
        'Foram duas votações. No primeiro turno, o placar foi de 59 votos a 1. No segundo, 63 votos a zero. Uma emenda à Constituição precisa de pelo menos 49 votos entre os 81 senadores em cada turno, e as duas votações ficaram acima desse mínimo.',
        'O que mudou desde a notícia anterior do portal: a proposta estava prevista para análise no Plenário a partir de 1º/12 e agora foi aprovada pela Casa. Ela ainda não virou regra.',
      ],
      table: {
        caption: 'PEC 1/2025 no Plenário do Senado em 2/12',
        columns: ['Votação', 'A favor', 'Contra', 'Folga sobre o mínimo de 49'],
        rows: [
          ['1º turno', '59', '1', '10 votos'],
          ['2º turno', '63', '0', '14 votos'],
        ],
      },
    },
    {
      heading: 'Quem organiza e quem paga a segurança do DF',
      image: {
        src: '/images/news/pec-1-2025-senado-aprova-fundo-do-df-na-constituicao-e-texto-vai-a-camara-detalhe.jpg',
        alt: 'Detalhe do documento com a PEC 1/2025, os placares dos dois turnos, o fundo FCDF e a Câmara como próximo passo.',
        caption: 'Os placares da votação de 2/12 e o próximo passo da PEC.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'Hoje, a Constituição diz que cabe à União organizar e manter as polícias Civil, Penal e Militar e o Corpo de Bombeiros Militar do Distrito Federal. Pelo texto aprovado, o governo distrital passa a organizar e manter essas corporações, e a União continua a financiá-las por meio do Fundo Constitucional.',
        'O fundo foi criado em 2002, pela Lei 10.633, que continua em vigor, e também destina recursos à saúde e à educação do Distrito Federal. Com a PEC, ele passa a ser citado pelo nome na Constituição. Segundo o relator, a União passa a custear o DF por meio do FCDF, e a organização das forças de segurança vai para a esfera do próprio Distrito Federal.',
        'O autor da proposta afirma que a mudança dá mais autonomia para abrir concursos e executar despesas. Para ele, o modelo atual reflete distorções do período anterior à eleição direta para o governo distrital.',
      ],
    },
    {
      heading: 'O que ficou fora do texto: reajuste automático',
      paragraphs: [
        'A versão original previa escrever na Constituição que os repasses da União seriam corrigidos todo ano pela variação da receita corrente líquida federal. Essa previsão foi retirada no parecer da Comissão de Constituição e Justiça. O critério de correção já fixado em lei não foi alterado.',
        'Por isso, a aprovação da PEC não significa aumento imediato de verba nem cria novo índice de reajuste. Também não muda salário de policial ou bombeiro por si só. Qualquer aumento depende de normas e orçamento próprios.',
      ],
    },
    {
      heading: 'O que muda para o cidadão e quais são os próximos passos',
      paragraphs: [
        'A PEC segue para a Câmara dos Deputados, sem data de votação informada. Lá, uma emenda constitucional também precisa do apoio de três quintos dos deputados, ou seja, ao menos 308 dos 513, em dois turnos. Se a Câmara alterar o conteúdo, a parte modificada volta ao Senado. Se aprovar o mesmo texto, a emenda segue para promulgação pelo Congresso, sem sanção presidencial.',
        'Para quem mora no Distrito Federal, o efeito esperado é administrativo: decisões sobre as forças de segurança, como a abertura de concursos, tendem a ficar mais próximas do governo local. Nada muda enquanto a Câmara não concluir a análise. Candidatos a concursos das corporações devem acompanhar os editais oficiais, que continuam seguindo as regras atuais.',
        'Para os demais brasileiros, o assunto envolve recursos da União, já que o fundo continua sendo bancado pelo governo federal. A proposta pode ser acompanhada nas páginas de tramitação do Senado e da Câmara.',
      ],
    },
  ],
  faq: [
    {
      question: 'A PEC do Fundo do DF já está valendo?',
      answer:
        'Não. Ela foi aprovada pelo Senado em 2/12 e ainda precisa passar pela Câmara em dois turnos antes de ser promulgada.',
    },
    {
      question: 'A PEC garante reajuste anual do Fundo do DF?',
      answer:
        'Não cria regra nova. A correção anual pela receita corrente líquida foi retirada do texto, e o critério previsto em lei segue o mesmo.',
    },
    {
      question: 'Precisa de sanção do presidente?',
      answer:
        'Não. Emendas à Constituição são promulgadas pelas Mesas da Câmara e do Senado.',
    },
  ],
  sources: [
    {
      label:
        'Agência Senado: Aprovada PEC que amplia autonomia do DF na segurança pública (2/12/2026)',
      url: 'https://www12.senado.leg.br/noticias/materias/2026/12/02/aprovada-pec-que-amplia-autonomia-do-df-na-seguranca-publica',
    },
    {
      label:
        'Rádio Senado: Plenário aprova PEC que amplia autonomia do Distrito Federal na segurança pública',
      url: 'https://www12.senado.leg.br/radio/1/noticia/2026/12/02/plenario-aprova-pec-que-amplia-autonomia-do-distrito-federal-na-seguranca-publica',
    },
    {
      label: 'Constituição Federal, artigo 60',
      url: 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm',
    },
  ],
} as const satisfies NewsDocument;
