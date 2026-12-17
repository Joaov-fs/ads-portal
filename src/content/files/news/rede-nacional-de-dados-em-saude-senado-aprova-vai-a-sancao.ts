import type { NewsDocument } from '../../types';

export const newsRndsSenadoSancao = {
  kind: 'news',
  slug: 'rede-nacional-de-dados-em-saude-senado-aprova-vai-a-sancao',
  title:
    'Dados de saúde: Senado aprova a Rede Nacional em lei e texto vai à sanção',
  description:
    'PL 6.285/2026 dá base de lei à rede que reúne dados de saúde, garante cópia grátis e histórico de acessos e proíbe a venda. Falta a sanção.',
  category: 'brasil',
  coverImage: {
    src: '/images/news/rede-nacional-de-dados-em-saude-senado-aprova-vai-a-sancao.jpg',
    alt: 'Ilustração de um prontuário sobre a Rede Nacional de Dados em Saúde, com celular e um cadeado de proteção de dados.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'pedro-bueno-salvador',
  publishedAt: '2026-12-17',
  updatedAt: '2026-12-17',
  tags: ['saude', 'sus', 'dados-pessoais', 'senado'],
  featuredCalculators: ['contador-de-dias'],
  highlights: [
    {
      value: 'Sanção',
      label: 'Próximo passo do PL 6.285/2026',
      note: 'O texto ainda não é lei.',
    },
    {
      value: 'Grátis',
      label: 'Cópia integral dos seus dados',
      note: 'Direito previsto para o paciente.',
    },
    {
      value: '2025',
      label: 'Início da implantação da rede',
      note: 'A integração é progressiva.',
    },
  ],
  sections: [
    {
      heading: 'O que o Senado aprovou',
      paragraphs: [
        'O Plenário do Senado aprovou o projeto que coloca em lei a Rede Nacional de Dados em Saúde, conhecida pela sigla RNDS. A aprovação foi noticiada pela Agência Senado em 17/12, e o texto segue para sanção presidencial. A proposta aparece como PL 6.285/2026, na versão enviada pela Câmara dos Deputados.',
        'A diferença em relação à notícia anterior do PortalFina é o estágio da tramitação. Em 8/12, a Câmara havia aprovado o texto e ele ainda precisava voltar ao Senado. Agora as duas Casas já votaram, e a decisão que falta é a da Presidência da República, que pode sancionar ou vetar trechos.',
        'A rede já existe e é organizada por normas do governo, sem uma lei própria. Ela dá suporte às plataformas do SUS Digital, como o Meu SUS Digital, voltado ao paciente, o SUS Digital Profissional e o SUS Digital Gestor, que trabalha com dados anonimizados. Segundo a relatora no Senado, o tema levou 12 anos de tramitação no Congresso.',
      ],
    },
    {
      heading: 'O que muda para o paciente',
      image: {
        src: '/images/news/rede-nacional-de-dados-em-saude-senado-aprova-vai-a-sancao-detalhe.jpg',
        alt: 'Detalhe da ilustração com os direitos do paciente: cópia grátis, histórico de acessos e proibição de venda.',
        caption:
          'Os principais direitos previstos no texto, em ilustração do PortalFina.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'O titular dos dados poderá receber uma cópia integral e atualizada das próprias informações, sem cobrança. Também poderá consultar o histórico de acessos, com a instituição que abriu o registro, a data, a hora, a finalidade e a base legal usada. Na prática, fica mais fácil perceber um acesso que não deveria ter acontecido.',
        'O acesso aos dados depende de autenticação e de autorização prévia, e cada consulta deve ficar registrada para auditoria. O texto proíbe a venda e a monetização dos dados pessoais compartilhados pela rede, além da cobrança pelo acesso. A cobrança é admitida apenas por serviços técnicos, como processamento, integração de sistemas e anonimização.',
        'Também fica vedado criar ou manter cópias permanentes de dados pessoais e sensíveis de saúde. A exceção depende de ato do Ministério da Saúde, depois de manifestação da Autoridade Nacional de Proteção de Dados (ANPD). A Lei Geral de Proteção de Dados continua valendo, inclusive nos testes de novas tecnologias.',
      ],
      table: {
        caption: 'Direitos e limites previstos no texto',
        columns: ['Tema', 'Regra prevista'],
        rows: [
          ['Cópia dos dados', 'Gratuita, integral e atualizada'],
          ['Histórico de acessos', 'Quem, quando, por quê e com qual base'],
          ['Venda de dados', 'Proibida'],
          ['Cópias permanentes', 'Vedadas, salvo exceção regulamentada'],
          ['Implantação', 'Progressiva'],
        ],
      },
    },
    {
      heading: 'Quando passa a funcionar em toda a rede',
      paragraphs: [
        'A integração entre os sistemas não acontece de uma vez. O texto prevê implantação progressiva, com prazos diferentes para pequenos municípios, microempresas, empresas de pequeno porte, profissionais autônomos e pequenos estabelecimentos. O processo está em andamento desde 2025.',
        'Por isso, mesmo depois de uma eventual sanção, um exame feito em um consultório particular pode não aparecer imediatamente no histórico consultado no posto de saúde. Guardar laudos, receitas e o cartão de vacinação continua sendo a forma mais segura de não perder informações.',
        'Além disso, o texto prevê um ambiente experimental e supervisionado para testar soluções em saúde digital, com duração limitada. Ele não dispensa o cumprimento das regras de proteção de dados.',
      ],
    },
    {
      heading: 'O que você já pode fazer agora',
      paragraphs: [
        'O aplicativo Meu SUS Digital está disponível e usa o login da conta gov.br. Vale conferir se o cadastro está correto e se vacinas e atendimentos aparecem. Se faltar um registro, procure a unidade que fez o atendimento e leve o comprovante.',
        'Desconfie de mensagens ou ligações que peçam a senha gov.br ou códigos enviados ao celular para "atualizar o cartão do SUS". Dados de saúde são informações sensíveis, e nenhuma etapa da aprovação do projeto exige que o paciente faça recadastramento ou pague alguma taxa.',
      ],
    },
  ],
  faq: [
    {
      question: 'A nova lei já está valendo?',
      answer:
        'Ainda não. O Senado aprovou o texto, que depende da sanção presidencial para virar lei.',
    },
    {
      question: 'Preciso pagar para ver meus dados de saúde?',
      answer:
        'Não. O texto prevê cópia gratuita ao titular e proíbe a cobrança pelo acesso aos dados.',
    },
    {
      question: 'Os dados podem ser vendidos a empresas?',
      answer:
        'Não. A proposta proíbe a comercialização e a monetização dos dados pessoais compartilhados pela rede.',
    },
  ],
  sources: [
    {
      label:
        'Agência Senado: Senado aprova regulamentação da Rede Nacional de Dados em Saúde',
      url: 'https://www12.senado.leg.br/noticias/materias/2026/12/17/senado-aprova-regulamentacao-da-rede-nacional-de-dados-em-saude',
    },
    {
      label: 'Agência Câmara: aprovação do projeto na Câmara',
      url: 'https://www.camara.leg.br/noticias/1327450-camara-aprova-projeto-que-regulamenta-em-lei-a-rede-nacional-de-dados-em-saude',
    },
    {
      label: 'Ministério da Saúde: Meu SUS Digital',
      url: 'https://www.gov.br/saude/pt-br/composicao/seidigi/meususdigital',
    },
  ],
} as const satisfies NewsDocument;
