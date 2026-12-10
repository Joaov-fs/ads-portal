import type { NewsDocument } from '../../types';

export const newsInssAlertaGolpesProvaDeVida = {
  kind: 'news',
  slug: 'inss-alerta-golpes-prova-de-vida-sem-ligacao-nem-link',
  title:
    'Golpe da prova de vida: INSS alerta que não liga, não manda link e não vai à casa do segurado',
  description:
    'Instituto avisa que não pede comprovação de vida por telefone, link ou visita. Veja como conferir sua situação pelo Meu INSS, banco ou Central 135.',
  category: 'beneficios',
  coverImage: {
    src: '/images/news/inss-alerta-golpes-prova-de-vida-sem-ligacao-nem-link.jpg',
    alt: 'Ilustração com avisos sobre a prova de vida, um celular com mensagem falsa, um cartão de benefício e uma lupa.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'sara-souza',
  publishedAt: '2026-12-10',
  updatedAt: '2026-12-10',
  tags: ['inss', 'prova-de-vida', 'golpe', 'aposentados', 'beneficios'],
  featuredCalculators: ['inss', 'bpc'],
  highlights: [
    {
      value: '135',
      label: 'Central telefônica do INSS',
      note: 'Canal oficial para tirar dúvidas.',
    },
    {
      value: '22,4 mi',
      label: 'Provas de vida pelo cruzamento eleitoral',
      note: 'Benefícios atualizados em 2026.',
    },
    {
      value: '1 ano',
      label: 'Validade da comprovação',
      note: 'Conta da última atualização.',
    },
  ],
  sections: [
    {
      heading: 'O que o INSS avisou em 10 de dezembro',
      paragraphs: [
        'O Instituto Nacional do Seguro Social (INSS) alertou em 10/12 para golpes que usam a prova de vida como isca. O recado é direto: o instituto não faz ligações telefônicas nem envia mensagens com links pedindo a comprovação. Também não manda representantes à casa do segurado para recolher documentos, senhas ou dados bancários.',
        'A prova de vida é a confirmação anual de que o beneficiário está vivo, para que o pagamento continue indo para a pessoa certa. Hoje, boa parte dessa confirmação é feita pelo cruzamento de dados entre órgãos do governo, sem que o aposentado precise sair de casa.',
        'Em 2026, mais de 22,4 milhões de benefícios tiveram a prova de vida atualizada a partir de dados compartilhados entre a Justiça Eleitoral e o INSS. Quem não votou não tem o benefício bloqueado nem cancelado só por isso.',
      ],
    },
    {
      heading: 'Como reconhecer a abordagem falsa',
      image: {
        src: '/images/news/inss-alerta-golpes-prova-de-vida-sem-ligacao-nem-link-detalhe.jpg',
        alt: 'Detalhe do quadro de avisos: o INSS não liga, não envia link e não faz visita para pedir senha.',
        caption:
          'O que o INSS informa que não faz ao tratar da prova de vida, em ilustração do PortalFina.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'O golpe costuma chegar como mensagem ou ligação com tom de urgência, avisando que o benefício será cortado se a pessoa não clicar em um endereço, informar a senha ou confirmar o número da conta. Com esses dados, criminosos podem tentar acessar o Meu INSS, contratar empréstimos ou desviar o pagamento.',
        'Se receber um contato assim, não clique, não responda e não envie foto de documento nem do rosto. Encerre a ligação e procure você mesmo o canal oficial. Na dúvida, peça ajuda a um familiar de confiança antes de fazer qualquer coisa.',
        'Se os dados já foram entregues, troque a senha da conta gov.br, avise o banco que paga o benefício, registre boletim de ocorrência e confira no extrato do Meu INSS se apareceu empréstimo que você não pediu.',
      ],
      table: {
        caption: 'O que é golpe e o que é canal oficial',
        columns: ['Situação', 'Como tratar'],
        rows: [
          ['Ligação pedindo prova de vida', 'Desligue: o INSS não liga'],
          ['Mensagem com link', 'Não clique'],
          ['Visita para recolher senha ou documento', 'Não atenda ao pedido'],
          ['Aviso na caixa de entrada do app Gov.br', 'Canal oficial'],
          ['Dúvida sobre a situação', 'Meu INSS, banco ou Central 135'],
        ],
      },
    },
    {
      heading: 'Como conferir se a sua prova de vida está em dia',
      paragraphs: [
        'No aplicativo ou no site Meu INSS, procure o serviço Prova de Vida para ver a situação. Quando disponível, é possível fazer a confirmação ali mesmo, com reconhecimento facial. O banco que paga o benefício também oferece o procedimento na agência ou no aplicativo, e a Central 135 informa se há pendência.',
        'Os contatos oficiais incluem ainda o WhatsApp do Governo do Brasil, identificado com o selo azul de conta verificada, e a caixa de mensagens do aplicativo Gov.br.',
        'A comprovação vale por um ano a partir da última atualização e não depende do mês de aniversário do beneficiário. Se você fez o procedimento no banco e ele continua aparecendo como pendente, espere a atualização. Se o aviso persistir, procure o banco ou a Central 135.',
      ],
    },
    {
      heading: 'Quanto um golpe pode custar',
      paragraphs: [
        'Para ter uma ideia do estrago, imagine um benefício de R$ 1.621 por mês, o valor do salário mínimo de 2026. Se o criminoso conseguir contratar um empréstimo com parcela de R$ 300, o segurado passa a receber R$ 1.321. Em 12 meses, são R$ 3.600 a menos, enquanto a contratação não for contestada.',
        'O exemplo é hipotético, mas mostra por que vale conferir o extrato de pagamento todo mês. Quanto antes um desconto estranho for percebido, mais cedo é possível pedir o bloqueio e a apuração.',
      ],
    },
  ],
  faq: [
    {
      question: 'O INSS liga para pedir prova de vida?',
      answer:
        'Não. O instituto informa que não faz ligações, não envia links e não manda representantes às casas para isso.',
    },
    {
      question: 'Não votei em 2026. Meu benefício será bloqueado?',
      answer:
        'Não por causa disso. A falta de voto não bloqueia nem cancela o benefício. Consulte o Meu INSS para ver se há pendência.',
    },
    {
      question: 'Por quanto tempo vale a prova de vida?',
      answer:
        'Por um ano a partir da última atualização, sem ligação com o mês de aniversário.',
    },
  ],
  sources: [
    {
      label: 'Agência Brasil: INSS alerta para golpes sobre a prova de vida',
      url: 'https://agenciabrasil.ebc.com.br/economia/noticia/2026-12/inss-alerta-para-golpes-relacionados-prova-de-vida',
    },
    {
      label:
        'INSS: aposentadorias lideraram a comprovação de vida nas eleições',
      url: 'https://www.gov.br/inss/pt-br/assuntos/noticias/aposentadorias-lideraram-a-comprovacao-de-vida-do-inss-nas-eleicoes-de-2026',
    },
  ],
} as const satisfies NewsDocument;
