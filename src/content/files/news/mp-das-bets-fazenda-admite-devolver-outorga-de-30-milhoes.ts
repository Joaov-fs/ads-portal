import type { NewsDocument } from '../../types';

export const newsMpBetsDevolucaoOutorga = {
  kind: 'news',
  slug: 'mp-das-bets-fazenda-admite-devolver-outorga-de-30-milhoes',
  title:
    'Fazenda admite devolver outorga de R$ 30 milhões para aprovar fim das bets',
  description:
    'Governo aceita negociar a devolução da taxa paga pelas bets para aprovar a MP 1.394/2026, que vale até 4/3/2027. Nada foi decidido.',
  category: 'politica',
  coverImage: {
    src: '/images/news/mp-das-bets-fazenda-admite-devolver-outorga-de-30-milhoes.jpg',
    alt: 'Ilustração com documento da MP das bets, calendário de março de 2027 com o dia 4 marcado, notas e moedas.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'sara-souza',
  publishedAt: '2026-12-17',
  updatedAt: '2026-12-17',
  tags: ['bets', 'apostas', 'medida-provisoria', 'congresso', 'saldo'],
  featuredCalculators: ['juros-compostos', 'porcentagem'],
  highlights: [
    {
      value: 'R$ 30 mi',
      label: 'Outorga paga por empresa',
      note: 'Licença de cinco anos, com até três marcas.',
    },
    { value: '04/03/2027', label: 'Prazo para o Congresso votar a MP' },
    { value: 'R$ 60 mi', label: 'Saldo de apostadores ainda pendente' },
    { value: '99', label: 'Emendas apresentadas à MP' },
  ],
  sections: [
    {
      heading: 'O que o ministro da Fazenda disse em 17/12',
      paragraphs: [
        'O ministro da Fazenda, Dario Durigan, afirmou em 17/12 que o governo está aberto a negociar a devolução das outorgas pagas pelas empresas de apostas. A outorga é o valor cobrado para autorizar a operação no mercado de apostas de quota fixa. Cada empresa pagou R$ 30 milhões, por uma licença de cinco anos, com direito a até três marcas.',
        'A devolução poderia entrar em um acordo com o Congresso para aprovar a Medida Provisória 1.394/2026, que proibiu as bets no país. "Vejo com bons olhos que a gente possa tratar disso como um acerto", disse o ministro, segundo a Agência Brasil.',
        'Não há decisão. A fala indica disposição para negociar, mas não define quanto seria devolvido, a quais empresas, em que prazo nem com qual dinheiro. Qualquer regra sobre isso precisa constar do texto aprovado ou de ato oficial.',
        'A MP proíbe a exploração, a oferta, a intermediação e a publicidade das apostas de quota fixa no território nacional, o que alcança apostas esportivas e jogos online. Ela também criou um comitê interinstitucional de fiscalização, voltado a bloquear sites ilegais, congelar contas e compartilhar informações entre órgãos.',
      ],
    },
    {
      heading: 'Em que pé está a MP no Congresso',
      image: {
        src: '/images/news/mp-das-bets-fazenda-admite-devolver-outorga-de-30-milhoes-detalhe.jpg',
        alt: 'Documento sobre a MP 1.394/2026 ao lado do calendário de março de 2027.',
        caption:
          'O prazo registrado pelo Congresso para a MP termina em 4/3/2027.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'A MP foi publicada em 25/9 e tem força de lei desde então. O Congresso prorrogou a vigência em novembro, e o prazo registrado para a votação vai até 4/3/2027. Em 17/12, a página oficial da matéria ainda indicava que a comissão mista, formada por deputados e senadores, aguardava instalação. Depois da comissão, o texto precisa passar pelos plenários da Câmara e do Senado.',
        'Foram apresentadas 99 emendas. Uma delas, a de número 29, do deputado Julio Arcoverde (PP-PI), propõe que o fim da atividade não dê direito à devolução da outorga, o caminho oposto ao que o ministro admitiu negociar. Emenda é uma proposta de mudança e só vale se for aprovada.',
        'Em 14/12, o senador Eduardo Girão (Novo-CE) cobrou em plenário a votação da MP antes que ela perca a validade. Se uma medida provisória não vira lei no prazo, ela deixa de valer, e a Constituição prevê que o Congresso discipline por decreto legislativo os efeitos do período em que esteve em vigor.',
        'A MP também é contestada no Supremo Tribunal Federal por entidades do setor de apostas. O ministro Luiz Fux suspendeu as ações relacionadas em todo o país, a pedido da Procuradoria-Geral da República, até o plenário julgar o mérito. Até 17/12, o Congresso e o STF não haviam mudado a proibição.',
      ],
      table: {
        caption: 'Calendário e situação da MP 1.394/2026',
        columns: ['Data', 'O que aconteceu ou está previsto'],
        rows: [
          ['25/9/2026', 'Publicação da MP que proíbe as bets'],
          ['11/11/2026', 'Publicada a prorrogação por 60 dias'],
          ['17/12/2026', 'Fazenda admite negociar devolução da outorga'],
          ['4/3/2027', 'Fim do prazo para o Congresso votar'],
        ],
      },
    },
    {
      heading: 'O que muda para quem apostava',
      paragraphs: [
        'Para o apostador, a fala de 17/12 não altera a regra: a proibição continua em vigor, e apostar em sites que seguem operando no país é usar uma plataforma ilegal, sem garantia de receber prêmio ou recuperar depósito. Segundo Durigan, o combate a esses sites é agora a prioridade: "Não se trata mais de regulação, se trata de repressão."',
        'A discussão sobre a outorga envolve dinheiro pago pelas empresas ao governo, e não os saldos das pessoas. Em 26/9, havia cerca de R$ 2,1 bilhões de apostadores em contas ligadas às bets. O montante pendente caiu para cerca de R$ 60 milhões, com a devolução intermediada pela Caixa. Pela conta do portal, isso equivale a menos de 3% do total inicial (60 divididos por 2.100).',
        'Quem ainda tem saldo a receber deve buscar informação somente nos canais oficiais da Caixa e do Ministério da Fazenda. Não pague taxa para "liberar" dinheiro e não informe senha do banco ou da conta gov.br a quem entrar em contato por mensagem.',
        'Um exemplo de planejamento: quem gastava R$ 100 por mês em apostas e passa a guardar o mesmo valor junta R$ 1.200 em 12 meses, sem contar rendimento. A calculadora de juros compostos ajuda a simular quanto essa reserva pode render.',
      ],
    },
  ],
  faq: [
    {
      question: 'As bets voltaram a ser permitidas?',
      answer:
        'Não. A MP 1.394/2026 segue em vigor. A conversa sobre devolver a outorga busca apoio para aprovar a proibição.',
    },
    {
      question: 'O apostador vai receber os R$ 30 milhões?',
      answer:
        'Não. Esse valor é a outorga paga por cada empresa ao governo. O saldo dos apostadores é outro dinheiro.',
    },
    {
      question: 'O que acontece se o Congresso não votar até 4/3/2027?',
      answer:
        'A medida provisória perde a validade, e o Congresso pode regular por decreto legislativo os efeitos do período em que ela valeu.',
    },
  ],
  sources: [
    {
      label: 'Agência Brasil: governo pode devolver outorgas às bets',
      url: 'https://agenciabrasil.ebc.com.br/economia/noticia/2026-12/governo-pode-devolver-outorgas-para-facilitar-fim-das-bets',
    },
    {
      label: 'Congresso Nacional: tramitação da MP 1.394/2026',
      url: 'https://www.congressonacional.leg.br/materias/medidas-provisorias/-/mpv/175871',
    },
    {
      label: 'Agência Brasil: Congresso prorroga a MP das bets',
      url: 'https://agenciabrasil.ebc.com.br/politica/noticia/2026-11/congresso-prorroga-por-60-dias-mp-que-proibe-bets-no-pais',
    },
    {
      label: 'Agência Senado: Girão pede votação da MP das bets',
      url: 'https://www12.senado.leg.br/noticias/materias/2026/12/14/girao-pede-votacao-da-mp-que-proibe-as-bets-antes-que-ela-perca-a-validade',
    },
    {
      label: 'Constituição Federal, artigo 62',
      url: 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm',
    },
  ],
} as const satisfies NewsDocument;
