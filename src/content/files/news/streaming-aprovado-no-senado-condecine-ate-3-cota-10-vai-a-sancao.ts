import type { NewsDocument } from '../../types';

export const newsStreamingAprovadoSenado = {
  kind: 'news',
  slug: 'streaming-aprovado-no-senado-condecine-ate-3-cota-10-vai-a-sancao',
  title:
    'Senado aprova lei do streaming com taxa de até 3% e cota de 10% de conteúdo brasileiro',
  description:
    'Texto vai à sanção. Plataformas pagarão Condecine, terão cota gradual de obras brasileiras e o prazo no cinema saiu do projeto.',
  category: 'politica',
  coverImage: {
    src: '/images/news/streaming-aprovado-no-senado-condecine-ate-3-cota-10-vai-a-sancao.jpg',
    alt: 'Ilustração com o resumo do projeto do streaming ao lado de uma TV, controle remoto e dinheiro.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'pedro-bueno-salvador',
  publishedAt: '2026-12-10',
  updatedAt: '2026-12-10',
  tags: ['streaming', 'senado', 'condecine', 'congresso', 'audiovisual'],
  featuredCalculators: ['porcentagem'],
  highlights: [
    {
      value: 'até 3%',
      label: 'Condecine para o streaming',
      note: 'Sobre o faturamento bruto no Brasil.',
    },
    {
      value: '10%',
      label: 'Cota de obras brasileiras',
      note: 'Alcançada de forma gradual.',
    },
    {
      value: 'até 0,8%',
      label: 'Plataformas de vídeos',
      note: 'Caso de YouTube e TikTok.',
    },
    {
      value: '180 dias',
      label: 'Prazo para registro na Ancine',
      note: 'Contado a partir da lei.',
    },
  ],
  sections: [
    {
      heading: 'O que o Senado aprovou em 9/12',
      paragraphs: [
        'O Plenário do Senado aprovou em 9 de dezembro o PL 2.331/2022, que regula os serviços de streaming no Brasil. A votação foi em regime de urgência, com relatoria do senador Eduardo Gomes (PL-TO). O autor da proposta original é o senador Nelsinho Trad (PSD-MS). O texto agora segue para sanção presidencial.',
        'A principal mudança é que as plataformas passam a recolher a Condecine, contribuição que financia o cinema e o audiovisual nacional. Para streaming e TV por aplicativo, a alíquota é progressiva, de zero a 3% do faturamento bruto no país, incluindo publicidade. Para plataformas de compartilhamento de vídeos, como YouTube e TikTok, vai até 0,8%.',
        'Em relação ao que estava previsto antes da votação, houve duas diferenças que merecem atenção: o teto da taxa ficou em 3%, e não em 4% como na versão da Câmara, e saiu a janela de nove semanas entre a estreia no cinema e a chegada ao streaming.',
      ],
    },
    {
      heading: 'Cota de conteúdo brasileiro e quem fica de fora',
      image: {
        src: '/images/news/streaming-aprovado-no-senado-condecine-ate-3-cota-10-vai-a-sancao-detalhe.jpg',
        alt: 'Detalhe do resumo do PL 2.331: taxa de até 3% no streaming, até 0,8% em vídeos, cota de 10% e sanção.',
        caption:
          'Pontos aprovados pelo Senado em 9 de dezembro de 2026, em ilustração do PortalFina.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'Os catálogos terão de reservar pelo menos 10% para obras brasileiras, sendo no mínimo metade de produtoras independentes. A exigência é gradual: começa em 2% um ano depois de a lei entrar em vigor e sobe 1,6 ponto percentual a cada ano até chegar a 10%.',
        'Ficam livres da cota as plataformas com menos de 200 mil usuários no Brasil ou que já tenham mais de 700 títulos brasileiros no catálogo. Empresas com faturamento abaixo de R$ 4,8 milhões por ano são isentas da Condecine.',
        'Também não entram nas regras conteúdos jornalísticos, transmissões de esportes ao vivo, jogos eletrônicos, conteúdo religioso, videoaulas e vídeos amadores sem remuneração publicados por usuários comuns.',
      ],
      table: {
        caption: 'Principais pontos aprovados pelo Senado',
        columns: ['Ponto', 'O que prevê'],
        rows: [
          ['Streaming e TV por app', 'Condecine de zero a 3%'],
          ['Compartilhamento de vídeos', 'Condecine de zero a 0,8%'],
          ['Isenção', 'Faturamento abaixo de R$ 4,8 milhões'],
          ['Cota brasileira', 'De 2% até 10% do catálogo'],
          ['Desconto', 'Até 60% com licenciamento ou capacitação'],
          ['Registro na Ancine', 'Em até 180 dias'],
        ],
      },
    },
    {
      heading: 'Como funciona o desconto da taxa',
      paragraphs: [
        'As plataformas de vídeo sob demanda e de TV por aplicativo podem abater até 60% do valor devido se aplicarem recursos no licenciamento de obras de produtoras brasileiras independentes ou em capacitação. Produção própria não dá direito ao abatimento. Quem tiver mais da metade do catálogo nacional paga metade da taxa.',
        'Um exemplo hipotético ajuda a entender o tamanho da conta. Uma empresa com faturamento de R$ 100 milhões por ano e alíquota efetiva de 3% deveria R$ 3 milhões. Usando o desconto máximo de 60%, recolheria R$ 1,2 milhão. Como a tabela é progressiva, o valor real de cada empresa depende da faixa em que ela se encaixa.',
        'O dinheiro vai para o Fundo Setorial do Audiovisual. Pelo menos 30% devem ir a produtoras independentes do Norte, Nordeste e Centro-Oeste, e 20% a produtoras do Sul, de Minas Gerais e do Espírito Santo.',
      ],
    },
    {
      heading: 'O que muda para quem assiste',
      paragraphs: [
        'Nada muda de imediato. O projeto ainda precisa ser sancionado e publicado, e várias obrigações têm prazo ou implantação gradual. O presidente pode sancionar o texto inteiro ou vetar partes, e os vetos ainda são analisados pelo Congresso.',
        'A taxa é cobrada das empresas. O projeto não fixa preço de assinatura, e não há como afirmar se alguma plataforma vai repassar o custo. Para quem paga uma mensalidade de R$ 40, por exemplo, um repasse integral de 3% seria de R$ 1,20, uma conta apenas ilustrativa.',
        'Nos catálogos, a tendência é de mais obras brasileiras ao longo dos próximos anos. O texto também impede que fabricantes de televisores escondam os canais abertos na tela inicial dos aparelhos.',
      ],
    },
  ],
  faq: [
    {
      question: 'A lei do streaming já está valendo?',
      answer:
        'Não. O texto foi aprovado pelo Senado e seguiu para sanção presidencial. Vale depois de publicado, com prazos próprios.',
    },
    {
      question: 'O YouTube entra nas regras?',
      answer:
        'Sim, como plataforma de compartilhamento de vídeos, com Condecine de até 0,8%.',
    },
    {
      question: 'A mensalidade vai aumentar?',
      answer:
        'O projeto não determina preços. Um eventual repasse depende de cada empresa.',
    },
  ],
  sources: [
    {
      label:
        'Agência Senado: Senado aprova regulação do streaming, que vai à sanção',
      url: 'https://www12.senado.leg.br/noticias/materias/2026/12/09/senado-aprova-regulacao-do-streaming-que-vai-a-sancao',
    },
    {
      label: 'Senado Federal: tramitação do PL 2.331/2022',
      url: 'https://www25.senado.leg.br/web/atividade/materias/-/materia/171663',
    },
  ],
} as const satisfies NewsDocument;
