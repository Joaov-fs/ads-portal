import type { NewsDocument } from '../../types';

export const newsBcNeon471MilChavesPix = {
  kind: 'news',
  slug: 'bc-neon-471-mil-chaves-pix-dados-cadastrais-expostos',
  title:
    'BC comunica exposição de dados de 471 mil chaves Pix da Neon: senhas e saldos não foram acessados',
  description:
    'Nome, CPF e dados da conta foram obtidos por terceiro nos sistemas da Neon Pagamentos. O BC diz que não há acesso a saldo e orienta contra golpes.',
  category: 'financas',
  coverImage: {
    src: '/images/news/bc-neon-471-mil-chaves-pix-dados-cadastrais-expostos.jpg',
    alt: 'Documento sobre o incidente com chaves Pix, etiqueta de 471 mil e celular com a tela de dados cadastrais.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'thales-xavier',
  publishedAt: '2026-12-31',
  updatedAt: '2026-12-31',
  tags: ['pix', 'banco-central', 'golpes', 'vazamento', 'neon'],
  featuredCalculators: ['simulador-de-emprestimo'],
  inOneMinute: {
    whatHappened:
      'O Banco Central divulgou comunicado sobre falhas nos sistemas da Neon Pagamentos que permitiram a um terceiro obter dados cadastrais de chaves Pix.',
    whatChangesForYou:
      'Quem tem conta ou fez Pix com a Neon deve redobrar a atenção com mensagens e ligações. O BC diz que os dados não permitem pagar nem acessar a conta.',
    whatComesNext:
      'O BC informou o caso à ANPD. Até lá, desconfie de qualquer contato pedindo códigos, senhas ou transferências, e use só os canais oficiais do seu banco.',
  },
  highlights: [
    {
      value: '119 dias',
      label: 'Duração da obtenção indevida',
      note: 'De 1º/8 a 27/11 de 2026, segundo o BC.',
    },
    {
      value: '4 canais',
      label: 'Onde BC e bancos não pedem dados',
      note: 'Aplicativo de mensagem, ligação, SMS e e-mail.',
    },
  ],
  sections: [
    {
      heading: 'O que o Banco Central informou',
      paragraphs: [
        'O Banco Central divulgou, em dezembro, um comunicado sobre uma ocorrência com chaves Pix. Segundo o texto oficial, os dados estavam sob a guarda e a responsabilidade da Neon Pagamentos S.A., instituição de pagamento, e foram expostos em razão de falhas pontuais nos sistemas dessa instituição. A Agência Brasil noticiou o caso com o número de 471 mil chaves Pix atingidas.',
        'De acordo com o comunicado, um terceiro não autorizado obteve as informações entre 1º de agosto e 27 de novembro de 2026, um intervalo de 119 dias. O Banco Central também informou a ocorrência à Autoridade Nacional de Proteção de Dados (ANPD).',
        'O comunicado cita chaves de clientes de algumas instituições, e não só de correntistas da Neon. Por isso, o caminho mais seguro é conferir os avisos do seu próprio banco ou instituição de pagamento.',
      ],
    },
    {
      heading: 'Quais dados foram expostos e quais não foram',
      image: {
        src: '/images/news/bc-neon-471-mil-chaves-pix-dados-cadastrais-expostos-detalhe.jpg',
        alt: 'Detalhe do documento com o número de chaves, o período e o tipo de dado exposto.',
        caption:
          'O BC classifica as informações como exclusivamente de natureza cadastral.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'O Banco Central afirma que as informações obtidas são exclusivamente de natureza cadastral. Isso inclui o nome do usuário, o CPF, a instituição de relacionamento, a agência, o número e o tipo da conta, além de estatísticas de fraude do usuário e da chave Pix consultada.',
        'Segundo o BC, não foram acessados dados sigilosos, como senhas, informações de movimentações ou saldos, nem outras informações de natureza bancária, fiscal ou patrimonial. O comunicado acrescenta que os dados expostos não permitem fazer pagamentos ou transferências, nem acessar a conta.',
      ],
      table: {
        caption: 'O que o comunicado do BC diz sobre os dados',
        columns: ['Informação', 'Situação segundo o BC'],
        rows: [
          ['Nome e CPF', 'Exposto'],
          ['Instituição, agência, número e tipo da conta', 'Exposto'],
          ['Estatísticas de fraude da chave', 'Exposto'],
          ['Senhas', 'Não acessadas'],
          ['Movimentações e saldos', 'Não acessados'],
        ],
      },
    },
    {
      heading: 'Por que dado cadastral também gera risco de golpe',
      paragraphs: [
        'Mesmo sem acesso à conta, nome, CPF e dados bancários ajudam o golpista a parecer legítimo. Uma mensagem que cita seu nome completo e o banco onde você tem conta passa mais confiança do que um aviso genérico. É assim que nascem golpes como o falso funcionário do banco, a cobrança de uma suposta taxa e a oferta de empréstimo com pagamento adiantado.',
        'O Banco Central pede atenção a eventuais mensagens maliciosas com tentativa de obter dados adicionais e lembra que nem o BC nem as instituições participantes do Pix enviam comunicações adicionais aos usuários por aplicativos de mensagens, chamadas telefônicas, SMS ou e-mail.',
        'Um exemplo prático: se alguém liga dizendo que sua chave Pix foi exposta e pede para você transferir R$ 500 para uma conta segura, trata-se de golpe. Nenhuma instituição precisa que você mova dinheiro para protegê-lo. Antes de qualquer proposta de crédito, compare o custo real na calculadora de empréstimo do PortalFina.',
      ],
    },
    {
      heading: 'O que fazer agora',
      paragraphs: [
        'Não é preciso trocar a chave Pix só por causa do comunicado, já que o BC diz que os dados não dão acesso à conta. Ainda assim, vale tomar cuidados simples: ative a verificação em duas etapas no aplicativo do banco, defina limites para o Pix, desconfie de pressa e de pedidos de código, e confirme qualquer aviso ligando para o número impresso no cartão ou usando o aplicativo oficial.',
        'Se você recebeu uma mensagem suspeita, não clique em links nem responda. O comunicado indica os canais do Banco Central para contato, como o Fale Conosco, e quem perdeu dinheiro deve procurar a instituição de imediato e registrar boletim de ocorrência.',
      ],
    },
  ],
  faq: [
    {
      question: 'Alguém consegue movimentar minha conta com esses dados?',
      answer:
        'Segundo o Banco Central, não. As informações expostas não permitem pagamentos ou transferências nem o acesso à conta, e senhas e saldos não foram acessados.',
    },
    {
      question: 'Preciso trocar minha chave Pix?',
      answer:
        'O comunicado não pede a troca. O cuidado principal é com golpes: desconfie de mensagens, ligações e SMS que citem seus dados e peçam códigos ou transferências.',
    },
    {
      question: 'O Banco Central vai me avisar por WhatsApp ou ligação?',
      answer:
        'Não. O BC diz que nem ele nem as instituições participantes do Pix enviam comunicações adicionais por aplicativos de mensagens, ligações, SMS ou e-mail.',
    },
  ],
  sources: [
    {
      label:
        'Banco Central: comunicado sobre ocorrência com chaves Pix na Neon Pagamentos',
      url: 'https://www.bcb.gov.br/content/estabilidadefinanceira/pix/Incidentes%20DICT/BC_comunica_ocorrencia_Pix-23.pdf',
    },
    {
      label:
        'Agência Brasil: BC comunica exposição de dados de 471 mil chaves Pix',
      url: 'https://agenciabrasil.ebc.com.br/economia/noticia/2026-12/bc-comunica-exposicao-de-dados-de-471-mil-chaves-pix',
    },
    {
      label: 'Banco Central: Fale Conosco',
      url: 'https://www.bcb.gov.br/acessoinformacao/faleconosco',
    },
  ],
} as const satisfies NewsDocument;
