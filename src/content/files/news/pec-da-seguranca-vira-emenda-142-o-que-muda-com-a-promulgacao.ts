import type { NewsDocument } from '../../types';

export const newsEmenda142SegurancaPublica = {
  kind: 'news',
  slug: 'pec-da-seguranca-vira-emenda-142-o-que-muda-com-a-promulgacao',
  title:
    'PEC da Segurança é promulgada e vira Emenda 142: o que muda para o cidadão',
  description:
    'O Congresso promulgou em 3/12 a Emenda Constitucional 142, que leva o Susp à Constituição, protege fundos do setor e permite polícias municipais.',
  category: 'politica',
  coverImage: {
    src: '/images/news/pec-da-seguranca-vira-emenda-142-o-que-muda-com-a-promulgacao.jpg',
    alt: 'Documento com o número da Emenda 142/2026, exemplar da Constituição, etiqueta de em vigor, carimbo de promulgada e celular com a data 3/12.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'sara-souza',
  publishedAt: '2026-12-03',
  updatedAt: '2026-12-03',
  tags: ['pec', 'seguranca-publica', 'congresso', 'susp', 'politica'],
  featuredCalculators: ['porcentagem'],
  highlights: [
    {
      value: 'EC 142/2026',
      label: 'Emenda promulgada em 3/12',
      note: 'Origem na PEC 18/2025.',
    },
    {
      value: '50%',
      label: 'Fundos repassados pela União',
      note: 'Fundo de Segurança Pública e Penitenciário.',
    },
    {
      value: '10%',
      label: 'Fatia do superávit do Fundo Social',
      note: 'Repasse começa em 2027 e cresce até 2029.',
    },
  ],
  sections: [
    {
      heading: 'O que aconteceu em 3/12',
      paragraphs: [
        'O Congresso Nacional promulgou em 3/12, em sessão no plenário do Senado, a emenda constitucional da segurança pública. O texto, que tramitou como PEC 18/2025, passa a ser a Emenda Constitucional 142, de 2026. A sessão foi marcada para as 10h e conduzida pelo presidente do Congresso, Davi Alcolumbre, com a presença do presidente Lula, do vice-presidente Geraldo Alckmin e do presidente da Câmara, Hugo Motta.',
        'A promulgação é a etapa que faltava. Até a véspera, o texto estava aprovado, mas ainda não fazia parte da Constituição. Agora faz. Emenda constitucional não passa por sanção nem veto do presidente da República: quem a coloca em vigor é o próprio Congresso.',
        'A proposta partiu do governo federal, passou pela Câmara em março e foi aprovada pelo Senado, por unanimidade, no começo de novembro.',
      ],
    },
    {
      heading: 'O que passa a estar na Constituição',
      image: {
        src: '/images/news/pec-da-seguranca-vira-emenda-142-o-que-muda-com-a-promulgacao-detalhe.jpg',
        alt: 'Close do documento com o número da emenda, a proposta de origem e a data da promulgação.',
        caption:
          'A PEC 18/2025 passou a ser a Emenda Constitucional 142, de 2026.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'O principal ponto é a inclusão do Sistema Único de Segurança Pública, o Susp, no texto constitucional. O sistema existe desde 2018 por lei e organiza a atuação conjunta de União, estados e municípios. Com a emenda, policiais de corporações diferentes ganham base constitucional para atuar em operações conjuntas, e os sistemas de informação deverão permitir o compartilhamento de dados.',
        'Os estados continuam definindo suas próprias políticas, e os governadores seguem no comando das polícias estaduais.',
        'Para facções e milícias, a emenda prevê regras mais duras: prisão em unidades de segurança máxima, restrições à progressão para regimes menos rigorosos e perda de bens ligados aos crimes. A emenda ainda prevê a suspensão dos direitos políticos de presos sem condenação definitiva, o que impede o voto. Essa regra já constava da Lei Antifacção, sancionada em março de 2026.',
      ],
      table: {
        caption: 'Principais mudanças da Emenda 142',
        columns: ['Tema', 'O que prevê'],
        rows: [
          ['Susp', 'Passa a constar da Constituição'],
          [
            'Polícia Federal',
            'Pode investigar facções e milícias interestaduais',
          ],
          ['PRF', 'Patrulhamento também em ferrovias e hidrovias da União'],
          ['Polícias municipais', 'Criação autorizada, com exigências'],
          [
            'Fundos do setor',
            'Repasse obrigatório e proteção contra bloqueios',
          ],
        ],
      },
    },
    {
      heading: 'Quanto dinheiro fica protegido',
      paragraphs: [
        'A União passa a ter de repassar metade dos recursos do Fundo Nacional de Segurança Pública e do Fundo Penitenciário Nacional aos governos locais. O governo fica proibido de congelar ou desviar essas verbas, a não ser que a arrecadação das fontes fique abaixo do previsto.',
        'Um exemplo hipotético ajuda a entender a conta: se um desses fundos tiver R$ 1 bilhão disponível em um ano, a metade, ou R$ 500 milhões, precisa ser transferida. O valor real depende do que cada fundo arrecadar.',
        'A emenda também reserva para a segurança pública e o sistema penitenciário parte do superávit financeiro do Fundo Social, abastecido por receitas do petróleo do pré-sal. O repasse começa em 2027, cresce aos poucos e chega a 10% em 2029. No mesmo tipo de conta ilustrativa, um superávit de R$ 20 bilhões com a regra completa representaria R$ 2 bilhões para o setor.',
      ],
    },
    {
      heading: 'O que muda na sua cidade e o que vem depois',
      paragraphs: [
        'Prefeituras passam a poder criar polícias municipais de natureza civil, voltadas ao policiamento ostensivo e comunitário. Não é obrigação: cada cidade decide, e precisa comprovar que consegue manter a corporação, além de cumprir exigências de formação. O Ministério Público fará a fiscalização.',
        'Na rua, a mudança não é automática. Boa parte dos pontos depende de leis, regulamentos, orçamento e acordos entre os governos para sair do papel. Quem mora em município que já tem guarda municipal deve acompanhar o que a prefeitura e a câmara de vereadores vão propor.',
        'A promulgação também abre caminho para a criação do Ministério da Segurança Pública. Lula havia condicionado a pasta à aprovação da PEC, e Alckmin foi escolhido para comandá-la.',
        'A redução da maioridade penal ficou fora da emenda. O assunto segue em discussão separada em uma comissão especial da Câmara e, até que alguma proposta seja aprovada pelo Congresso, a idade continua sendo 18 anos.',
      ],
    },
  ],
  faq: [
    {
      question: 'A PEC da Segurança já está valendo?',
      answer:
        'Sim. Ela foi promulgada em 3/12 como Emenda Constitucional 142. Vários pontos, porém, dependem de regulamentação e orçamento.',
    },
    {
      question: 'Toda cidade terá polícia municipal?',
      answer:
        'Não. A emenda permite a criação, mas cada município decide e precisa cumprir exigências de formação e capacidade financeira.',
    },
    {
      question: 'A maioridade penal mudou?',
      answer:
        'Não. A proposta de redução ficou fora da emenda e é discutida separadamente na Câmara dos Deputados.',
    },
  ],
  sources: [
    {
      label:
        'Senado Notícias: Congresso Nacional vai promulgar PEC da Segurança Pública',
      url: 'https://www12.senado.leg.br/noticias/materias/2026/12/01/congresso-nacional-vai-promulgar-pec-da-seguranca-publica-nesta-quinta-feira',
    },
    {
      label: 'TV Senado: sessão de promulgação da Emenda Constitucional 142',
      url: 'https://www12.senado.leg.br/tv/plenario-e-comissoes/sessao-solene-do-congresso-nacional/2026/12/congresso-promulga-a-pec-da-seguranca-publica',
    },
    {
      label: 'Exame: Congresso promulga PEC da Segurança Pública',
      url: 'https://exame.com/brasil/congresso-promulga-pec-da-seguranca-publica/',
    },
    {
      label: 'Metrópoles: Congresso promulga PEC que muda regras da segurança',
      url: 'https://www.metropoles.com/brasil/com-lula-e-alckmin-congresso-promulga-pec-que-muda-regras-da-seguranca',
    },
  ],
} as const satisfies NewsDocument;
