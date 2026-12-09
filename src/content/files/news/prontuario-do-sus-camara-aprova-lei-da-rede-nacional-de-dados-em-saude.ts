import type { NewsDocument } from '../../types';

export const newsRedeNacionalDadosSaudePl5875 = {
  kind: 'news',
  slug: 'prontuario-do-sus-camara-aprova-lei-da-rede-nacional-de-dados-em-saude',
  title:
    'Dados de saúde: Câmara aprova acesso gratuito do paciente ao histórico no SUS e na rede privada',
  description:
    'PL 5.875/2013 dá base de lei à Rede Nacional de Dados em Saúde, permite ver quem acessou o prontuário e veda a venda de dados. Volta ao Senado.',
  category: 'brasil',
  coverImage: {
    src: '/images/news/prontuario-do-sus-camara-aprova-lei-da-rede-nacional-de-dados-em-saude.jpg',
    alt: 'Ilustração de celular e prontuário com os direitos do paciente sobre os dados de saúde.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'pedro-bueno-salvador',
  publishedAt: '2026-12-08',
  updatedAt: '2026-12-08',
  tags: ['saude', 'sus', 'dados-pessoais', 'camara'],
  featuredCalculators: ['contador-de-dias'],
  highlights: [
    {
      value: '8/12',
      label: 'Aprovação no plenário da Câmara',
      note: 'O texto volta ao Senado.',
    },
    {
      value: 'PL 5.875',
      label: 'Projeto de 2013',
      note: 'Ainda não é lei.',
    },
    {
      value: 'Grátis',
      label: 'Cópia dos seus dados de saúde',
      note: 'Completa e atualizada, pelo texto.',
    },
  ],
  sections: [
    {
      heading: 'O que a Câmara aprovou',
      paragraphs: [
        'O plenário da Câmara dos Deputados aprovou em 8/12 o PL 5.875/2013, que coloca em lei a Rede Nacional de Dados em Saúde e a política de informação e saúde digital. Hoje essa política é organizada por portaria, uma norma do Ministério da Saúde que pode ser alterada pelo próprio órgão.',
        'A proposta nasceu como um cartão único do usuário e foi ampliada. A versão aprovada é o substitutivo da Comissão de Saúde, relatado pela deputada Adriana Ventura (Novo-SP). Como houve mudanças, o texto volta para análise do Senado.',
        'A ideia central é que as informações necessárias para o atendimento acompanhem o paciente, tanto no serviço público quanto no privado. Assim, um exame ou uma vacina registrados em um lugar poderiam ser consultados em outro, dentro das regras de proteção de dados.',
      ],
    },
    {
      heading: 'Direitos do paciente previstos no texto',
      image: {
        src: '/images/news/prontuario-do-sus-camara-aprova-lei-da-rede-nacional-de-dados-em-saude-detalhe.jpg',
        alt: 'Detalhe da ilustração com acesso, histórico de consultas ao prontuário e proibição de venda.',
        caption:
          'Direitos previstos no texto aprovado pela Câmara em 8/12/2026, em ilustração do PortalFina.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'O paciente passa a ter direito a uma cópia gratuita, integral e atualizada dos próprios dados, em formato que outros sistemas consigam ler. Também pode pedir o envio dessas informações a outro prestador de saúde ou aplicativo.',
        'O texto garante ainda o acompanhamento do histórico de acessos e compartilhamentos do prontuário, com a instituição, a data, a hora, a finalidade e a base legal. Autorizações concedidas podem ser retiradas a qualquer momento.',
        'Fica proibido vender ou explorar comercialmente os dados pessoais compartilhados pela rede. A cobrança é admitida apenas por serviços técnicos. A criação de cópias permanentes desses dados também é vedada, salvo exceções definidas pelo Ministério da Saúde, com manifestação da Autoridade Nacional de Proteção de Dados.',
      ],
      table: {
        caption: 'O que o texto aprovado prevê',
        columns: ['Tema', 'Regra proposta'],
        rows: [
          ['Cópia dos dados', 'Gratuita, integral e atualizada'],
          ['Quem acessou', 'Histórico com data, hora e finalidade'],
          ['Autorização', 'Pode ser retirada a qualquer tempo'],
          ['Venda de dados', 'Proibida'],
          ['Implantação', 'Gradual, com regras de transição'],
        ],
      },
    },
    {
      heading: 'O que você já pode fazer agora',
      paragraphs: [
        'Enquanto o projeto não vira lei, o cidadão já conta com o aplicativo Meu SUS Digital, do Ministério da Saúde. O acesso é feito com a conta gov.br, e o serviço reúne informações como vacinas, exames e atendimentos que tenham sido enviados à rede.',
        'Vale conferir se o seu cadastro está correto e se as vacinas aparecem no histórico. Se faltar algum registro, procure a unidade de saúde que fez o atendimento e leve o comprovante em papel. Guarde também os laudos de exames feitos fora do SUS.',
        'Dados de saúde são protegidos pela Lei Geral de Proteção de Dados como informações sensíveis. Desconfie de mensagens ou ligações que peçam sua senha gov.br ou códigos recebidos no celular para "atualizar o cartão do SUS".',
      ],
    },
    {
      heading: 'Próximos passos e prazos',
      paragraphs: [
        'O Senado precisa analisar as alterações feitas pelos deputados. Se aprovar, o projeto segue para sanção ou veto da Presidência da República. Até lá, os novos direitos específicos do texto não estão em vigor.',
        'A implantação prevista é progressiva, com regras de transição do Ministério da Saúde e tratamento simplificado para pequenos municípios e estabelecimentos. Por isso, mesmo depois de uma eventual sanção, a integração completa entre hospitais, clínicas e postos não deve acontecer de um dia para o outro.',
      ],
    },
  ],
  faq: [
    {
      question: 'A nova regra já está valendo?',
      answer:
        'Não. A Câmara aprovou o texto em 8/12, mas ele volta ao Senado e depois depende de sanção.',
    },
    {
      question: 'Vão poder vender meus dados de saúde?',
      answer:
        'O texto aprovado proíbe a venda de dados pessoais compartilhados pela rede e admite cobrança só por serviços técnicos.',
    },
    {
      question: 'Vale para plano de saúde e hospital particular?',
      answer:
        'O texto prevê que as informações do cuidado acompanhem o paciente nos serviços públicos e privados, com implantação gradual.',
    },
  ],
  sources: [
    {
      label:
        'Agência Câmara: aprovado projeto que regulamenta em lei a Rede Nacional de Dados em Saúde',
      url: 'https://www.camara.leg.br/noticias/1327450-camara-aprova-projeto-que-regulamenta-em-lei-a-rede-nacional-de-dados-em-saude',
    },
    {
      label: 'Ministério da Saúde: Rede Nacional de Dados em Saúde',
      url: 'https://www.gov.br/saude/pt-br/composicao/seidigi/rnds',
    },
    {
      label: 'Ministério da Saúde: Meu SUS Digital',
      url: 'https://www.gov.br/saude/pt-br/composicao/seidigi/meususdigital',
    },
  ],
} as const satisfies NewsDocument;
