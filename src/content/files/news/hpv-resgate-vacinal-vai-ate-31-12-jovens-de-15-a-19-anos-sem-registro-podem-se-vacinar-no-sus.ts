import type { NewsDocument } from '../../types';

export const newsHpvResgateVacinal31Dez2026 = {
  kind: 'news',
  slug: 'hpv-resgate-vacinal-vai-ate-31-12-jovens-de-15-a-19-anos-sem-registro-podem-se-vacinar-no-sus',
  title:
    'Resgate da vacina contra o HPV vai até 31/12: jovens de 15 a 19 anos sem registro podem se vacinar no SUS',
  description:
    'O Ministério da Saúde prorrogou até 31/12/2026 o resgate vacinal contra o HPV para jovens de 15 a 19 anos sem registro. Veja quem pode, onde ir e quantos dias restam.',
  category: 'brasil',
  coverImage: {
    src: '/images/news/hpv-resgate-vacinal-vai-ate-31-12-jovens-de-15-a-19-anos-sem-registro-podem-se-vacinar-no-sus.jpg',
    alt: 'Documento do resgate contra o HPV com idade de 15 a 19 anos, calendário de dezembro com o dia 31 marcado e celular indicando vacina no SUS.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'pedro-bueno-salvador',
  publishedAt: '2026-11-30',
  updatedAt: '2026-11-30',
  tags: ['hpv', 'vacinacao', 'sus', 'saude-publica', 'ministerio-da-saude'],
  featuredCalculators: ['contador-de-dias'],
  highlights: [
    {
      value: '31/12',
      label: 'Fim do resgate vacinal',
      note: 'Prazo prorrogado pelo Ministério da Saúde.',
    },
    {
      value: '287 mil',
      label: 'Doses já aplicadas',
      note: 'Na faixa de 15 a 19 anos, segundo o Ministério.',
    },
  ],
  sections: [
    {
      heading: 'Quem pode se vacinar contra o HPV até 31/12',
      image: {
        src: '/images/news/hpv-resgate-vacinal-vai-ate-31-12-jovens-de-15-a-19-anos-sem-registro-podem-se-vacinar-no-sus-detalhe.jpg',
        alt: 'Detalhe do documento do resgate contra o HPV com idade, prazo de 31/12, local de vacinação e doses aplicadas.',
        caption:
          'Ilustração com os dados divulgados pelo Ministério da Saúde; confirme o funcionamento da sua unidade.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'O Ministério da Saúde prorrogou até 31 de dezembro de 2026 a estratégia de resgate vacinal contra o HPV. Nesse período, adolescentes e jovens de 15 a 19 anos que ainda não receberam a vacina, ou seja, que não têm registro de vacinação, podem procurar uma unidade de saúde para se vacinar.',
        'A vacina é oferecida gratuitamente pelo SUS. Na rotina, ela é destinada a meninas e meninos de 9 a 14 anos. O resgate existe justamente para quem passou dessa idade sem ter se vacinado. A informação foi publicada pelo ministério em 30/06 e atualizada em 26/10.',
      ],
    },
    {
      heading:
        'Quantos dias restam e o que o Ministério informou sobre a cobertura',
      paragraphs: [
        'Contando de 30/11 até 31/12, restam 31 dias corridos. Quem deixar para o fim do ano pode enfrentar unidades com horário reduzido em feriados, por isso vale conferir o funcionamento do posto antes de ir.',
        'Segundo o ministério, mais de 287 mil doses já foram aplicadas nessa faixa etária: 124.172 entre as mulheres e 163.502 entre os homens. A página oficial não informa um percentual de cobertura vacinal nem quantas doses compõem o esquema, e este texto não afirma esses dados.',
      ],
      table: {
        caption: 'Doses aplicadas de 15 a 19 anos no resgate',
        columns: ['Público', 'Doses'],
        rows: [
          ['Feminino', '124.172'],
          ['Masculino', '163.502'],
          ['Total', '287.674'],
        ],
      },
    },
    {
      heading:
        'Como consultar o histórico e por que o ministério insiste na vacina',
      paragraphs: [
        'Para saber se há registro de vacinação, o ministério indica o aplicativo Meu SUS Digital, que mostra a situação vacinal. Levar a caderneta de vacinação à unidade também ajuda a equipe a conferir o histórico.',
        'O ministério cita a estimativa do INCA de cerca de 19,3 mil novos casos de câncer do colo do útero por ano entre 2026 e 2028 e recomenda que estados e municípios ampliem a vacinação em escolas, universidades e outros espaços frequentados por jovens. A página também reforça a inclusão dos meninos, justificada pela proteção coletiva.',
        'A vacina também está disponível para grupos específicos, como pessoas vivendo com HIV, transplantados, pacientes oncológicos, usuários de PrEP e pessoas com papilomatose respiratória recorrente, conforme as recomendações do ministério.',
      ],
    },
  ],
  faq: [
    {
      question: 'Até quando vai o resgate da vacina contra o HPV?',
      answer: 'Até 31 de dezembro de 2026, segundo o Ministério da Saúde.',
    },
    {
      question: 'Quem pode se vacinar no resgate?',
      answer:
        'Adolescentes e jovens de 15 a 19 anos que ainda não têm registro de vacinação contra o HPV.',
    },
    {
      question: 'A vacina é paga?',
      answer:
        'Não. Ela é oferecida gratuitamente pelo SUS nas unidades de saúde.',
    },
  ],
  sources: [
    {
      label:
        'Ministério da Saúde: amplia até dezembro resgate vacinal contra o HPV para jovens de 15 a 19 anos',
      url: 'https://www.gov.br/saude/pt-br/assuntos/noticias/2026/junho/ministerio-da-saude-amplia-ate-dezembro-resgate-vacinal-contra-o-hpv-para-jovens-de-15-a-19-anos',
    },
    {
      label: 'Ministério da Saúde: campanhas de 2026',
      url: 'https://www.gov.br/saude/pt-br/campanhas-da-saude/2026',
    },
  ],
} as const satisfies NewsDocument;
