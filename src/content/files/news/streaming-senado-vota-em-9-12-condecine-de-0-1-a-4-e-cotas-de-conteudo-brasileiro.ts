import type { NewsDocument } from '../../types';

export const newsStreamingSenadoPauta9Dezembro = {
  kind: 'news',
  slug: 'streaming-senado-vota-em-9-12-condecine-de-0-1-a-4-e-cotas-de-conteudo-brasileiro',
  title:
    'Streaming: Senado pauta para 9/12 Condecine de 0,1% a 4% e cotas de conteúdo brasileiro',
  description:
    'Projeto sobre streaming entra na pauta do Plenário do Senado em 9/12, com Condecine de 0,1% a 4% e cotas de conteúdo brasileiro, ainda sem votação.',
  category: 'politica',
  coverImage: {
    src: '/images/news/streaming-senado-vota-em-9-12-condecine-de-0-1-a-4-e-cotas-de-conteudo-brasileiro.jpg',
    alt: 'Documento com pontos do projeto do streaming, calendário de dezembro com o dia 9 marcado e celular com vídeo.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'thales-xavier',
  publishedAt: '2026-12-06',
  updatedAt: '2026-12-06',
  tags: ['streaming', 'senado', 'condecine', 'congresso', 'audiovisual'],
  featuredCalculators: ['porcentagem'],
  highlights: [
    {
      value: '9/12',
      label: 'Pauta do Plenário do Senado',
      note: 'Sessão deliberativa de quarta-feira.',
    },
    {
      value: '0,1% a 4%',
      label: 'Faixa da Condecine',
      note: 'Conforme o faturamento anual, segundo a Agência Senado.',
    },
    {
      value: '9 semanas',
      label: 'Janela do cinema',
      note: 'Prazo entre a estreia em sala e o streaming.',
    },
  ],
  sections: [
    {
      heading: 'O que o Senado tem na pauta de 9/12',
      paragraphs: [
        'O projeto que regula os serviços de streaming audiovisual (PL 2.331/2022, de autoria do senador Nelsinho Trad, do PSD-MS) foi incluído na Ordem do Dia da sessão deliberativa do Plenário do Senado de 9/12, uma quarta-feira. A inclusão consta na página de tramitação do Senado, com atualização de 4/12. O registro informa que a pauta está pendente de requerimento de urgência, ou seja, a votação ainda depende desse passo.',
        'O texto volta ao Senado porque a Câmara dos Deputados aprovou um substitutivo, com mudanças em relação à versão original. Agora os senadores decidem se aceitam ou rejeitam essas alterações. Se a Casa concordar, o projeto segue para sanção; se a pauta for adiada, a votação fica para a semana seguinte, antes do recesso parlamentar.',
        'Pauta marcada não é aprovação. Até aqui, nada muda para as plataformas nem para quem assiste: as regras só valem depois de votação, sanção e publicação da lei.',
      ],
    },
    {
      heading: 'O que o texto prevê para as plataformas',
      image: {
        src: '/images/news/streaming-senado-vota-em-9-12-condecine-de-0-1-a-4-e-cotas-de-conteudo-brasileiro-detalhe.jpg',
        alt: 'Detalhe do documento com votação em 9/12, faixa de Condecine, isenção e janela do cinema.',
        caption: 'Pontos do projeto segundo a Agência Senado.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'Segundo a Agência Senado, o projeto cobra a Condecine, contribuição para o desenvolvimento do cinema nacional, de serviços de vídeo sob demanda, de televisão por aplicativo e de compartilhamento de conteúdo audiovisual. As alíquotas vão de 0,1% a 4%, conforme o faturamento anual. Ficam fora serviços exclusivamente religiosos, jornalísticos, educativos, de jogos eletrônicos ou de comunicação pública.',
        'Plataformas pequenas têm isenção: as que faturam até R$ 4,8 milhões por ano ou têm menos de 200 mil usuários. A empresa pode deduzir até 60% do tributo se investir diretamente na produção de conteúdo brasileiro ou na capacitação de mão de obra local.',
        'O projeto também fixa cotas de conteúdo nacional nos catálogos, começando em 2% um ano após a publicação da norma e chegando a 10% no sétimo ano, e proíbe a oferta de filmes no streaming antes de nove semanas da estreia nas salas brasileiras. Se virar lei, a cobrança tributária começaria 90 dias após a publicação, e as regras de catálogo, em 180 dias.',
      ],
      table: {
        caption: 'Principais pontos do projeto do streaming',
        columns: ['Ponto', 'O que prevê'],
        rows: [
          ['Condecine', '0,1% a 4%, conforme o faturamento anual'],
          [
            'Isenção',
            'Até R$ 4,8 milhões por ano ou menos de 200 mil usuários',
          ],
          [
            'Dedução',
            'Até 60% do tributo, com investimento em conteúdo nacional',
          ],
          ['Cota de conteúdo brasileiro', 'De 2% no 1º ano a 10% no 7º ano'],
          ['Janela do cinema', 'Nove semanas após a estreia nas salas'],
        ],
      },
    },
    {
      heading: 'O que muda para quem assiste',
      paragraphs: [
        'A Condecine é cobrada da empresa, não aparece como item na fatura do assinante. Se as plataformas vão repassar o custo ao preço das mensalidades é uma decisão comercial de cada uma, que o projeto não determina e que ninguém pode afirmar de antemão.',
        'Um exemplo hipotético ajuda a entender a conta: uma plataforma com faturamento de R$ 100 milhões por ano que se enquadrasse na alíquota máxima de 4% teria uma contribuição de R$ 4 milhões. Se investisse em conteúdo brasileiro e usasse a dedução máxima de 60%, o valor cairia para R$ 1,6 milhão. Os números são só ilustrativos, porque a faixa de cada empresa depende do texto final.',
        'No catálogo, a tendência prevista é de mais títulos brasileiros em destaque ao longo dos anos, e a janela de nove semanas pode atrasar a chegada de filmes de cinema ao streaming. Quem quer comparar percentuais pode usar a calculadora de porcentagem do portal.',
      ],
    },
    {
      heading: 'Quais são os próximos passos',
      paragraphs: [
        'Em 9/12, o Plenário do Senado pode votar o texto, se o requerimento de urgência for apresentado e aprovado. Se os senadores aceitarem o substitutivo da Câmara, o projeto vai à sanção presidencial, e o presidente tem 15 dias úteis para sancionar ou vetar. Se rejeitarem parte das mudanças, a versão do Senado prevalece nesses pontos.',
        'O acompanhamento pode ser feito na página de tramitação do PL 2.331/2022 no site do Senado e na transmissão da TV Senado. O PortalFina atualiza o assunto quando houver votação.',
      ],
    },
  ],
  faq: [
    {
      question: 'O projeto do streaming já foi aprovado?',
      answer:
        'Não. Ele está na pauta do Plenário do Senado de 9/12, com pedido de urgência pendente, e ainda precisa ser votado.',
    },
    {
      question: 'A mensalidade do streaming vai subir?',
      answer:
        'O projeto cobra a Condecine das empresas, não do assinante. Eventual repasse de preço depende de cada plataforma.',
    },
    {
      question: 'Quem fica isento da contribuição?',
      answer:
        'Plataformas com faturamento de até R$ 4,8 milhões por ano ou com menos de 200 mil usuários, segundo a Agência Senado.',
    },
  ],
  sources: [
    {
      label:
        'Senado Federal: tramitação do PL 2.331/2022 (Substitutivo da Câmara)',
      url: 'https://www25.senado.leg.br/web/atividade/materias/-/materia/171663',
    },
    {
      label:
        'Agência Senado: projeto que regulamenta e tributa serviços de streaming retorna ao Senado',
      url: 'https://www12.senado.leg.br/noticias/materias/2026/01/29/projeto-que-regulamenta-e-tributa-servicos-de-streaming-retorna-ao-senado',
    },
    {
      label: 'Senado Federal: agenda do Plenário',
      url: 'https://www25.senado.leg.br/web/atividade/plenario',
    },
  ],
} as const satisfies NewsDocument;
