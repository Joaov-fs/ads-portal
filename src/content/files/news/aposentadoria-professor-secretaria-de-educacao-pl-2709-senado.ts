import type { NewsDocument } from '../../types';

export const newsProfessorSecretariaPl2709 = {
  kind: 'news',
  slug: 'aposentadoria-professor-secretaria-de-educacao-pl-2709-senado',
  title:
    'Professor em secretaria de educação pode ter o tempo contado na aposentadoria especial',
  description:
    'Comissão do Senado aprovou o PL 2.709/2022, que reconhece como magistério funções pedagógicas em secretarias. Ainda falta o Plenário. Entenda.',
  category: 'trabalho',
  coverImage: {
    src: '/images/news/aposentadoria-professor-secretaria-de-educacao-pl-2709-senado.jpg',
    alt: 'Ilustração de projeto de lei, caderno, maçã, óculos e canecas sobre mesa de professor.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'sara-souza',
  publishedAt: '2026-12-09',
  updatedAt: '2026-12-09',
  tags: ['professores', 'aposentadoria', 'inss', 'senado', 'trabalho'],
  featuredCalculators: ['contador-de-dias', 'inss'],
  highlights: [
    {
      value: '25 anos',
      label: 'Magistério exigido no INSS',
      note: 'Requisito da regra do professor, junto com a idade mínima.',
    },
    {
      value: '57 e 60',
      label: 'Idade mínima, mulher e homem',
      note: 'Na regra do professor informada pelo INSS.',
    },
    {
      value: 'PL 2.709',
      label: 'Projeto de 2022, da Câmara',
      note: 'Aprovado na Comissão de Educação do Senado.',
    },
  ],
  sections: [
    {
      heading: 'O que a comissão aprovou',
      paragraphs: [
        'A Comissão de Educação do Senado aprovou na quarta-feira, 9 de dezembro, o PL 2.709/2022, do deputado Pompeo de Mattos (PDT-RS). O texto reconhece como funções de magistério as atividades de caráter predominantemente pedagógico exercidas por professores nos órgãos gestores das secretarias de educação. O relator foi o senador Flávio Arns (PSB-PR).',
        'Atualmente, a Lei de Diretrizes e Bases da Educação (LDB) cita, além da docência, a direção, a coordenação e o assessoramento pedagógico exercidos em escolas. O trabalho pedagógico feito na secretaria não aparece de forma expressa.',
        'O projeto também trata o afastamento do professor para capacitação ou pós-graduação como continuidade do magistério. Para o relator, não faz sentido que o reconhecimento da atividade dependa do local onde ela é exercida.',
      ],
    },
    {
      heading: 'O efeito na aposentadoria',
      image: {
        src: '/images/news/aposentadoria-professor-secretaria-de-educacao-pl-2709-senado-detalhe.jpg',
        alt: 'Detalhe da ilustração: projeto de lei sobre funções de magistério.',
        caption:
          'O projeto inclui o trabalho pedagógico em secretarias no conceito de magistério.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'Pelo texto, o tempo nessas atividades e em qualificação profissional passa a contar no efetivo exercício do magistério exigido para a aposentadoria especial do professor, que tem redução de cinco anos na idade mínima.',
        'No INSS, a regra do professor da educação básica pede idade mínima de 57 anos para a mulher e 60 para o homem, com pelo menos 25 anos de contribuição em atividade de magistério. Quem já contribuía antes da reforma de 2019 pode se enquadrar em regras de transição, com exigências diferentes.',
        'Um exemplo hipotético: uma professora que contribui para o INSS tem 21 anos em sala de aula e 4 anos em função pedagógica na secretaria. Se o projeto virar lei e o trabalho dela se enquadrar, os dois períodos somariam 25 anos de magistério. Sem o reconhecimento, os 4 anos na secretaria poderiam ficar fora dessa soma. A idade mínima continuaria a ser exigida.',
      ],
      table: {
        caption: 'Exemplo hipotético de soma do tempo de magistério',
        columns: ['Período', 'Anos'],
        rows: [
          ['Sala de aula', '21'],
          ['Função pedagógica na secretaria', '4'],
          ['Total, se o projeto virar lei', '25'],
        ],
      },
    },
    {
      heading: 'Para quem a regra pode importar',
      paragraphs: [
        'O alcance é o professor que atua nos órgãos gestores das redes de ensino com atividade predominantemente pedagógica. Cargo apenas administrativo não está descrito no texto aprovado como função de magistério.',
        'Muitos professores de redes estaduais e municipais são vinculados a regimes próprios de previdência, e não ao INSS. Nesses casos, as idades e as condições seguem as normas do regime de cada ente, que precisam ser consultadas no órgão responsável.',
      ],
    },
    {
      heading: 'O que falta e o que fazer',
      paragraphs: [
        'O projeto segue para o Plenário do Senado, sem data informada. A aprovação em comissão não muda a contagem de ninguém: as regras atuais continuam valendo até uma eventual lei ser publicada.',
        'Vale guardar portarias de designação, declarações da escola ou da secretaria com a descrição das atividades e as datas de início e fim de cada função. Quem contribui para o INSS pode conferir os vínculos no extrato do CNIS, pelo Meu INSS. A calculadora de contagem de dias do portal ajuda a somar os períodos.',
      ],
    },
  ],
  faq: [
    {
      question: 'O tempo na secretaria já conta para a aposentadoria especial?',
      answer:
        'O projeto ainda não é lei. Ele foi aprovado em 9/12 na Comissão de Educação e precisa passar pelo Plenário do Senado.',
    },
    {
      question: 'A mudança reduz a idade mínima do professor?',
      answer:
        'Não. O projeto trata de quais atividades contam como magistério. As idades continuam as mesmas.',
    },
  ],
  sources: [
    {
      label:
        'Agência Senado: CE aprova funções pedagógicas em secretarias de educação como magistério',
      url: 'https://www12.senado.leg.br/noticias/materias/2026/12/09/ce-aprova-funcoes-pedagogicas-em-secretarias-de-educacao-como-magisterio',
    },
    {
      label: 'INSS: professor tem regras diferenciadas para aposentadoria',
      url: 'https://www.gov.br/inss/pt-br/noticias/professor-tem-regras-diferenciadas-para-aposentadoria',
    },
  ],
} as const satisfies NewsDocument;
