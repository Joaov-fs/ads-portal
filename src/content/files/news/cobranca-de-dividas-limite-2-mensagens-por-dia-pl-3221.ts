import type { NewsDocument } from '../../types';

export const newsCobrancaLimiteMensagensPl3221 = {
  kind: 'news',
  slug: 'cobranca-de-dividas-limite-2-mensagens-por-dia-pl-3221',
  title:
    'Cobrança de dívida: comissão do Senado limita mensagens a 2 por dia em cada canal',
  description:
    'PL 3.221/2021 define horários para ligações de cobrança, limita mensagens e proíbe cobrar dívida paga ou prescrita. Texto ainda não vale.',
  category: 'financas',
  coverImage: {
    src: '/images/news/cobranca-de-dividas-limite-2-mensagens-por-dia-pl-3221.jpg',
    alt: 'Ilustração com ficha do projeto sobre cobrança, celular com mensagem, relógio e boleto.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'thales-xavier',
  publishedAt: '2026-12-16',
  updatedAt: '2026-12-16',
  tags: ['dividas', 'consumidor', 'senado', 'golpes', 'credito'],
  featuredCalculators: ['juros-simples', 'simulador-de-emprestimo'],
  highlights: [
    {
      value: '2',
      label: 'Mensagens por dia em cada canal',
      note: 'Intervalo mínimo de 4 horas.',
    },
    {
      value: '8h às 20h',
      label: 'Ligações em dias úteis',
      note: 'Aos sábados, das 9h às 16h.',
    },
    {
      value: '90 dias',
      label: 'Guarda mínima das gravações',
      note: 'O consumidor pode pedir o áudio.',
    },
  ],
  sections: [
    {
      heading: 'O que a comissão aprovou em 16/12',
      paragraphs: [
        'A Comissão de Fiscalização e Controle (CTFC) do Senado aprovou em 16/12 um texto que limita a cobrança de dívidas por telefone e por mensagem. É a versão alternativa do senador Dr. Hiran (PP-RR) para o Projeto de Lei 3.221/2021, do senador Oriovisto Guimarães (PSDB-PR).',
        'A votação na comissão é terminativa. Isso significa que o projeto segue para a Câmara dos Deputados sem passar pelo plenário do Senado, a não ser que senadores apresentem recurso pedindo essa votação.',
        'As regras ainda não valem. Para virar lei, o texto precisa passar pela Câmara e receber a sanção do presidente. Se os deputados mudarem o conteúdo, ele volta ao Senado.',
        'As regras de cobrança alcançam empresas e entidades públicas ou privadas que cobram de forma sistemática. Quem faz a cobrança em nome de outra empresa age por conta do credor original e precisa dizer quem ele é.',
      ],
    },
    {
      heading: 'Em que horários a empresa poderá cobrar',
      image: {
        src: '/images/news/cobranca-de-dividas-limite-2-mensagens-por-dia-pl-3221-detalhe.jpg',
        alt: 'Detalhe da ficha com os limites de cobrança previstos.',
        caption:
          'O texto limita horários de ligação e a quantidade de mensagens.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'Pelo texto, as ligações de cobrança ficam restritas ao período das 8h às 20h nos dias úteis e das 9h às 16h aos sábados. Aos domingos e feriados, só com autorização prévia e expressa do consumidor.',
        'Para SMS, e-mail, aplicativos de conversa e meios parecidos, o limite é de duas mensagens por dia em cada canal, com intervalo mínimo de quatro horas entre elas. Como a conta é feita por canal, uma pessoa poderia receber até duas por SMS e outras duas por e-mail no mesmo dia.',
        'Na prática, quem recebesse a primeira mensagem de texto às 9h só poderia receber a segunda, pelo mesmo canal, a partir das 13h. Os limites não se aplicam a respostas enviadas quando o próprio consumidor pede o contato.',
      ],
      table: {
        caption: 'Como ficaria a cobrança pelo texto aprovado na comissão',
        columns: ['Situação', 'Regra prevista'],
        rows: [
          ['Ligação em dia útil', 'Das 8h às 20h'],
          ['Ligação no sábado', 'Das 9h às 16h'],
          ['Domingo e feriado', 'Só com autorização expressa'],
          ['Mensagens', 'Até 2 por dia em cada canal'],
          ['Intervalo entre mensagens', 'Pelo menos 4 horas'],
        ],
      },
    },
    {
      heading: 'O que fica proibido na cobrança',
      paragraphs: [
        'O texto veda linguagem ameaçadora, ofensiva ou discriminatória. Também proíbe contato para exigir pagamento de dívida já quitada, prescrita ou que não existe.',
        'Falar com parentes, vizinhos ou colegas só será permitido para atualizar cadastro, sem revelar dados da dívida. No começo do contato, a empresa terá de se identificar e informar quem é o credor.',
        'As ligações gravadas devem ser guardadas por pelo menos 90 dias e entregues ao consumidor quando ele pedir. A empresa também precisará oferecer um canal gratuito para reclamações.',
        'A proposta original era diferente: previa limite de cinco ligações por dívida e multa de R$ 1 mil por chamada a mais, paga ao consumidor. Esses pontos saíram do texto aprovado, e a Agência Senado não informa valor de multa na nova versão.',
      ],
    },
    {
      heading: 'Cadastro de telefones e selo contra golpe',
      paragraphs: [
        'O projeto cria o Cadastro Único Telefônico, que reúne os números ligados a cada CPF ou CNPJ. O consumidor receberia um aviso pelo gov.br sempre que uma linha nova fosse registrada em seu nome, o que ajuda a descobrir um chip aberto por golpista.',
        'Também está previsto um sistema para confirmar se o número que liga é verdadeiro, com exibição de um selo. Os procedimentos ficariam a cargo da Anatel. As operadoras teriam de conferir a identidade do cliente ao ativar uma linha, trocar de operadora ou transferir a titularidade.',
        'Enquanto o projeto tramita, vale confirmar a dívida direto com o credor, pelos canais oficiais, antes de pagar qualquer boleto ou Pix recebido por mensagem. Para uma dívida de R$ 1.200, por exemplo, um boleto falso pago significa perder os R$ 1.200 e continuar devendo o mesmo valor ao credor.',
      ],
    },
  ],
  faq: [
    {
      question: 'O limite de duas mensagens já está valendo?',
      answer:
        'Não. O texto passou por uma comissão do Senado e ainda precisa da Câmara e da sanção presidencial.',
    },
    {
      question: 'A empresa poderá ligar no domingo?',
      answer:
        'Pelo projeto, somente se o consumidor tiver dado autorização prévia e expressa.',
    },
  ],
  sources: [
    {
      label:
        'Agência Senado: comissão limita mensagens de cobrança a duas por dia em cada canal',
      url: 'https://www12.senado.leg.br/noticias/materias/2026/12/16/comissao-limita-mensagens-de-cobranca-a-duas-por-dia-em-cada-canal',
    },
    {
      label: 'Senado Federal: tramitação do PL 3.221/2021',
      url: 'https://www25.senado.leg.br/web/atividade/materias/-/materia/149871',
    },
  ],
} as const satisfies NewsDocument;
