import type { NewsDocument } from '../../types';

export const newsContasPoliticosAprovado42a30 = {
  kind: 'news',
  slug: 'contas-de-politicos-senado-aprova-42-a-30-volta-a-camara',
  title:
    'Conta para políticos: Senado aprova por 42 a 30 e texto volta à Câmara',
  description:
    'PL 2.720/2023 proíbe banco de negar conta ou crédito só por o cliente ser politicamente exposto. Prisão saiu e a multa é de R$ 10 mil por dia.',
  category: 'politica',
  coverImage: {
    src: '/images/news/contas-de-politicos-senado-aprova-42-a-30-volta-a-camara.jpg',
    alt: 'Ilustração com placar de 42 a 30, cartões bancários, calendário de dezembro e caneta.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'sara-souza',
  publishedAt: '2026-12-16',
  updatedAt: '2026-12-16',
  tags: ['senado', 'bancos', 'credito', 'projeto-de-lei', 'politica'],
  featuredCalculators: ['contador-de-dias', 'porcentagem'],
  highlights: [
    {
      value: '42 a 30',
      label: 'Placar no plenário do Senado',
      note: 'Votação em 15/12.',
    },
    {
      value: 'R$ 10 mil',
      label: 'Multa diária por atraso do banco',
      note: 'Se descumprir os prazos.',
    },
    {
      value: '180 dias',
      label: 'Tempo como exposto após deixar o cargo',
      note: 'Antes eram cinco anos.',
    },
  ],
  sections: [
    {
      heading: 'O que o Senado decidiu em 15/12',
      paragraphs: [
        'O Senado aprovou em 15/12, por 42 votos a 30, o Projeto de Lei 2.720/2023. O texto proíbe instituições financeiras de recusar a abertura ou a manutenção de conta, ou a concessão de crédito, apenas porque o cliente é uma pessoa politicamente exposta.',
        'Como os senadores mudaram a versão aprovada pela Câmara, o projeto volta para os deputados. Só depois poderá seguir para sanção ou veto do presidente da República. Até lá, nada muda para bancos e clientes.',
        'A votação estava na pauta anunciada antes pelo portal. O fato novo é a aprovação, com alterações feitas também no plenário.',
      ],
    },
    {
      heading: 'O que mudou em relação ao texto da Câmara',
      image: {
        src: '/images/news/contas-de-politicos-senado-aprova-42-a-30-volta-a-camara-detalhe.jpg',
        alt: 'Detalhe da ilustração com o placar da votação.',
        caption:
          'O texto do Senado trocou a pena de prisão por punições administrativas.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'A versão dos senadores retirou o crime e a pena de prisão de dois a quatro anos para representantes e funcionários de bancos. Ficam as punições administrativas às instituições, entre elas a multa.',
        'O prazo em que alguém continua classificado como pessoa politicamente exposta depois de deixar o cargo caiu de cinco anos para 180 dias. Também ficaram de fora da proteção os réus e investigados sem condenação definitiva.',
        'A regra passa a valer 180 dias depois da publicação da lei, para que os bancos adaptem os sistemas.',
      ],
      table: {
        caption: 'Câmara e Senado: principais diferenças',
        columns: ['Ponto', 'Câmara', 'Senado'],
        rows: [
          ['Pena de prisão', '2 a 4 anos', 'Retirada'],
          ['Prazo após deixar o cargo', '5 anos', '180 dias'],
          ['Início da regra', 'Imediato', '180 dias após publicar'],
        ],
      },
    },
    {
      heading: 'Quem é alcançado e quais são os prazos',
      paragraphs: [
        'Entram na lista, entre outros, o presidente e o vice, ministros, senadores, deputados, governadores, prefeitos, vereadores e integrantes de tribunais superiores. A regra alcança ainda familiares próximos, colaboradores próximos e empresas ligadas a essas pessoas. A consulta é feita no cadastro de pessoas expostas politicamente do Portal da Transparência.',
        'Se recusar o pedido, o banco terá 5 dias úteis para entregar uma justificativa por escrito, técnica e objetiva. O cliente poderá recorrer em 30 dias úteis, e outra instância da instituição terá 15 dias úteis para responder.',
        'O descumprimento dos prazos pode gerar multa de R$ 10 mil por dia. Num exemplo de 3 dias de atraso, com a multa aplicada em todos, o total seria de R$ 30 mil.',
        'O banco continua podendo dizer não quando a recusa vier de uma análise individual de risco. Também não é discriminação fazer o acompanhamento reforçado exigido pelas regras contra lavagem de dinheiro.',
      ],
    },
    {
      heading: 'E para o cliente comum?',
      paragraphs: [
        'Quem não é pessoa politicamente exposta, nem familiar ou colaborador próximo de uma, não ganha os novos prazos de justificativa e de recurso previstos no projeto. A análise de crédito segue as regras atuais e o Código de Defesa do Consumidor.',
        'Se um pedido de crédito for negado, vale perguntar ao banco o motivo, conferir o CPF nos cadastros de crédito e, se houver problema no atendimento, procurar o SAC, a ouvidoria, o Procon ou o Banco Central.',
      ],
    },
  ],
  faq: [
    {
      question: 'A nova regra já está valendo?',
      answer:
        'Não. O projeto volta à Câmara e, se virar lei, começa a valer 180 dias depois da publicação.',
    },
    {
      question: 'O banco será obrigado a emprestar para políticos?',
      answer:
        'Não. A recusa continua permitida quando for baseada em avaliação individual de risco.',
    },
  ],
  sources: [
    {
      label:
        'Agência Senado: projeto que veda discriminação bancária a autoridades volta à Câmara',
      url: 'https://www12.senado.leg.br/noticias/materias/2026/12/15/projeto-que-veda-discriminacao-bancaria-a-autoridades-volta-a-camara',
    },
    {
      label:
        'CNN Brasil: Senado aprova projeto que pune bancos por negar conta a políticos',
      url: 'https://www.cnnbrasil.com.br/politica/senado-aprova-projeto-que-pune-bancos-por-negar-conta-a-politicos/',
    },
  ],
} as const satisfies NewsDocument;
