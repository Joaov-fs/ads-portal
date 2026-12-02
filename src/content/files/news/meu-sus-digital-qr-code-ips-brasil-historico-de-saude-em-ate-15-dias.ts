import type { NewsDocument } from '../../types';

export const newsMeuSusDigitalQrCode2026 = {
  kind: 'news',
  slug: 'meu-sus-digital-qr-code-ips-brasil-historico-de-saude-em-ate-15-dias',
  title:
    'Meu SUS Digital terá QR Code para compartilhar histórico de saúde em até 15 dias',
  description:
    'O app Meu SUS Digital vai gerar o IPS Brasil, resumo de saúde em QR Code válido por 72 horas e protegido por senha. Veja como deve funcionar.',
  category: 'brasil',
  coverImage: {
    src: '/images/news/meu-sus-digital-qr-code-ips-brasil-historico-de-saude-em-ate-15-dias.jpg',
    alt: 'Ficha com dados do IPS Brasil, QR Code e celular com o Meu SUS Digital mostrando validade de 72 horas, sobre fundo azul.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'pedro-bueno-salvador',
  publishedAt: '2026-12-02',
  updatedAt: '2026-12-02',
  tags: ['sus', 'meu-sus-digital', 'saude', 'gov-br', 'qr-code'],
  featuredCalculators: ['contador-de-dias'],
  highlights: [
    {
      value: '72 horas',
      label: 'Validade do QR Code',
      note: 'Depois disso o acesso expira.',
    },
    {
      value: '15 dias',
      label: 'Previsão de chegada',
      note: 'Segundo o Ministério da Saúde, sem data fixa.',
    },
    {
      value: '4 tentativas',
      label: 'Erros de senha até o bloqueio',
      note: 'Após isso o acesso é bloqueado.',
    },
    {
      value: '6 bilhões',
      label: 'Registros na rede de dados',
      note: 'Rede Nacional de Dados em Saúde.',
    },
  ],
  sections: [
    {
      heading: 'O que o Meu SUS Digital vai permitir',
      paragraphs: [
        'O ministro da Saúde, Alexandre Padilha, anunciou em 30 de novembro, em Brasília, que o aplicativo Meu SUS Digital vai permitir que o paciente compartilhe um resumo do histórico de saúde por meio de um QR Code. A apresentação foi feita na abertura do 2º Simpósio Internacional de Transformação Digital no SUS.',
        'A ideia é facilitar o atendimento de quem precisa de cuidado fora da cidade onde costuma se tratar, ou até no exterior. Em vez de levar papéis, o paciente mostra o código ao profissional, que acessa o resumo.',
        'A previsão da pasta é que o recurso esteja disponível no aplicativo em até 15 dias, contados a partir do anúncio. Não há data fixa, então vale atualizar o app e conferir se a opção apareceu.',
      ],
    },
    {
      heading: 'O que traz o documento IPS Brasil',
      image: {
        src: '/images/news/meu-sus-digital-qr-code-ips-brasil-historico-de-saude-em-ate-15-dias-detalhe.jpg',
        alt: 'Detalhe da ficha com o documento IPS Brasil, validade de 72 horas do QR Code e quatro tentativas de senha.',
        caption: 'Os pontos principais do novo recurso do Meu SUS Digital.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'O documento se chama IPS Brasil, sigla de Sumário Internacional do Paciente. Ele reúne informações já registradas na Rede Nacional de Dados em Saúde: alergias, vacinas, medicamentos, exames, condições de saúde, procedimentos realizados e sinais vitais, conforme os registros disponíveis de cada pessoa.',
        'Segundo o Ministério da Saúde, a rede já reúne mais de 6 bilhões de registros e recebe informações de mais de 80% das unidades básicas de saúde. Quanto mais completo o registro nas unidades, mais útil tende a ser o resumo.',
        'Receitas, atestados e certificados que exigem assinatura ou validação continuam sendo emitidos separadamente, e não fazem parte do IPS Brasil.',
      ],
      table: {
        caption: 'Como o QR Code do IPS Brasil funciona, segundo o ministério',
        columns: ['Ponto', 'Regra'],
        rows: [
          ['Acesso ao documento', 'CPF e autenticação pelo gov.br'],
          ['Compartilhamento', 'QR Code temporário, protegido por senha'],
          ['Validade', '72 horas'],
          ['Bloqueio', 'Após quatro tentativas incorretas de senha'],
          ['Quem acessa o documento', 'Somente o titular do CPF'],
        ],
      },
    },
    {
      heading: 'Como se preparar e quais cuidados tomar',
      paragraphs: [
        'Quem já usa o Meu SUS Digital deve manter o aplicativo atualizado e a conta gov.br com acesso funcionando, já que o login depende do CPF e dessa autenticação. Quem ainda não tem o app pode instalá-lo e entrar com a conta gov.br antes de precisar.',
        'Como o QR Code vale por 72 horas, o prazo cobre três dias contados da geração. Um código gerado às 10h de uma segunda-feira, por exemplo, deixa de valer às 10h de quinta-feira. Compartilhe só com o profissional que vai atender e a senha de forma separada, para reduzir o risco de uso indevido.',
        'Informações de saúde são dados sensíveis. Evite enviar o QR Code por aplicativos de mensagem para pessoas que você não conhece e desconfie de contatos que peçam o código ou a senha por telefone ou mensagem.',
      ],
    },
  ],
  faq: [
    {
      question: 'Quando o QR Code do Meu SUS Digital estará disponível?',
      answer:
        'A previsão do Ministério da Saúde é de até 15 dias a partir do anúncio, sem data fixa. Atualize o aplicativo para ver quando a opção aparecer.',
    },
    {
      question: 'Quanto tempo vale o QR Code?',
      answer:
        'O código é temporário e vale por 72 horas. Ele é protegido por senha e bloqueado após quatro tentativas incorretas.',
    },
    {
      question: 'O IPS Brasil substitui receitas e atestados?',
      answer:
        'Não. Receitas, atestados e certificados que exigem assinatura ou validação continuam sendo emitidos separadamente.',
    },
  ],
  sources: [
    {
      label:
        'Agência Brasil: Meu SUS Digital permitirá compartilhar histórico de saúde por QR Code',
      url: 'https://agenciabrasil.ebc.com.br/radioagencia-nacional/saude/audio/2026-12/meu-sus-digital-permitira-compartilhar-historico-de-saude-por-qr-code',
    },
    {
      label: 'Ministério da Saúde',
      url: 'https://www.gov.br/saude/pt-br',
    },
  ],
} as const satisfies NewsDocument;
