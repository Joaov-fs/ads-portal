import type { NewsDocument } from '../../types';

export const newsContasPoliticosCamaraSancao = {
  kind: 'news',
  slug: 'contas-de-politicos-camara-aprova-pl-2720-vai-a-sancao',
  title:
    'Conta para políticos: Câmara aprova texto final e projeto vai à sanção',
  description:
    'PL 2.720/2023 proíbe banco de negar conta ou crédito só por o cliente ser politicamente exposto e agora depende da sanção presidencial.',
  category: 'politica',
  coverImage: {
    src: '/images/news/contas-de-politicos-camara-aprova-pl-2720-vai-a-sancao.jpg',
    alt: 'Ilustração com um projeto aprovado na Câmara, cartões bancários e caneta.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'sara-souza',
  publishedAt: '2026-12-16',
  updatedAt: '2026-12-16',
  tags: ['camara', 'bancos', 'credito', 'projeto-de-lei', 'politica'],
  featuredCalculators: ['contador-de-dias', 'porcentagem'],
  highlights: [
    {
      value: '16/12',
      label: 'Aprovação final na Câmara',
      note: 'Texto segue para sanção.',
    },
    {
      value: 'R$ 10 mil',
      label: 'Multa diária',
      note: 'Se o banco não entregar a justificativa.',
    },
    {
      value: '180 dias',
      label: 'Prazo para começar a valer',
      note: 'Contados da publicação da lei.',
    },
  ],
  sections: [
    {
      heading: 'O que a Câmara aprovou em 16/12',
      paragraphs: [
        'A Câmara dos Deputados aprovou em 16/12 o Projeto de Lei 2.720/2023, que proíbe bancos e outras instituições financeiras de recusar a abertura ou a manutenção de conta, ou a concessão de crédito, só porque o cliente é uma pessoa politicamente exposta. Como o Congresso já concluiu a votação, o texto segue agora para sanção ou veto do presidente da República.',
        'Na véspera, 15/12, o Senado tinha aprovado o projeto com mudanças, e o portal noticiou o placar de 42 a 30. A novidade é que os deputados fecharam o texto. Eles mantiveram a versão dos senadores, com uma exceção: voltaram a um trecho da Câmara que estende a proteção também a quem é investigado ou réu em processo ainda sem condenação definitiva.',
        'Enquanto não houver sanção e publicação no Diário Oficial, nada muda para bancos nem para clientes. A lei só passa a produzir efeito 180 dias depois de publicada.',
      ],
    },
    {
      heading: 'Quais passam a ser as regras',
      image: {
        src: '/images/news/contas-de-politicos-camara-aprova-pl-2720-vai-a-sancao-detalhe.jpg',
        alt: 'Detalhe da ilustração com o projeto aprovado.',
        caption: 'O projeto agora depende da sanção do presidente.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'Entram na definição de pessoa politicamente exposta os políticos eleitos e os ocupantes de altos cargos nos três Poderes, nas esferas federal, estadual e municipal. A regra alcança ainda empresas de que essas pessoas participam, familiares próximos, como cônjuge, companheiro, enteados e parentes em linha direta até o segundo grau, e colaboradores próximos.',
        'O banco que negar o pedido terá de explicar o motivo por escrito, de forma técnica e objetiva, em até 5 dias úteis. Se o representante da instituição se recusar a entregar o documento, pode responder por danos e há multa diária de R$ 10 mil. O cliente terá 30 dias úteis para recorrer, e uma instância diferente da mesma instituição terá 15 dias úteis para julgar.',
        'Num exemplo de atraso de 3 dias com a multa aplicada em todos eles, o valor somaria R$ 30 mil. O texto aprovado não prevê pena de prisão: a versão original da Câmara, de 2023, criava o crime com reclusão de 2 a 4 anos, e isso ficou de fora.',
      ],
      table: {
        caption: 'Prazos previstos no projeto',
        columns: ['Etapa', 'Prazo'],
        rows: [
          ['Justificativa escrita da recusa', '5 dias úteis'],
          ['Recurso do cliente', '30 dias úteis'],
          ['Resposta ao recurso', '15 dias úteis'],
          ['Início da lei', '180 dias após a publicação'],
        ],
      },
    },
    {
      heading: 'O banco continua podendo recusar?',
      paragraphs: [
        'Sim, mas não pelo simples fato de o cliente ser politicamente exposto. No caso do crédito, também não bastará alegar que a pessoa é ré em processo em andamento ou que tem condenação sem trânsito em julgado.',
        'Continuam permitidos os procedimentos de prevenção à lavagem de dinheiro e ao financiamento do terrorismo, como a avaliação de risco, a diligência reforçada, o monitoramento das operações e a comunicação ao Conselho de Controle de Atividades Financeiras (Coaf). As mesmas regras valem para administradoras de cartão e outros meios de pagamento.',
        'Para o cliente que não é politicamente exposto, nem parente ou colaborador de alguém nessa situação, o projeto não cria novos prazos de justificativa ou recurso. A análise de crédito segue as regras atuais. Se um empréstimo for negado, vale perguntar o motivo ao banco, conferir o CPF nos cadastros de crédito e, em caso de problema no atendimento, procurar o SAC, a ouvidoria, o Procon ou o Banco Central.',
      ],
    },
    {
      heading: 'Quais são os próximos passos',
      paragraphs: [
        'O presidente pode sancionar o texto inteiro, vetar trechos ou vetar tudo. Vetos voltam para análise do Congresso, que pode mantê-los ou derrubá-los. Só depois da publicação da lei começa a contar o prazo de 180 dias para os bancos adaptarem sistemas e procedimentos.',
        'Se a lei for publicada em janeiro de 2027, por exemplo, as regras começariam a valer em julho de 2027. A data exata depende do dia da publicação, e o contador de dias ajuda a fazer essa conta quando ela sair.',
      ],
    },
  ],
  faq: [
    {
      question: 'A regra já está valendo?',
      answer:
        'Não. Falta a sanção presidencial e, depois da publicação, passam 180 dias até a lei valer.',
    },
    {
      question: 'O banco será obrigado a emprestar para políticos?',
      answer:
        'Não. A análise de risco continua, mas a recusa não pode ser só pela condição de pessoa politicamente exposta.',
    },
  ],
  sources: [
    {
      label:
        'Agência Câmara: projeto que proíbe banco de negar conta a pessoa politicamente exposta vai à sanção',
      url: 'https://www.camara.leg.br/noticias/1330641-camara-aprova-projeto-que-proibe-banco-de-negar-abertura-de-conta-a-pessoa-politicamente-exposta',
    },
    {
      label:
        'Agência Brasil: Câmara aprova PL que proíbe recusa de abertura de conta a políticos',
      url: 'https://agenciabrasil.ebc.com.br/politica/noticia/2026-12/camara-aprova-pl-que-proibe-recusa-de-abertura-de-conta-politicos',
    },
    {
      label:
        'Agência Senado: projeto que veda discriminação bancária a autoridades volta à Câmara',
      url: 'https://www12.senado.leg.br/noticias/materias/2026/12/15/projeto-que-veda-discriminacao-bancaria-a-autoridades-volta-a-camara',
    },
  ],
} as const satisfies NewsDocument;
