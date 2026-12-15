import type { NewsDocument } from '../../types';

export const newsLdo2027Vetos1512 = {
  kind: 'news',
  slug: 'ldo-2027-congresso-vota-em-15-12-junto-com-34-vetos',
  title:
    'LDO de 2027 e vetos: sessão do Congresso prevista para 15/12 passa a 17/12',
  description:
    'Atualizado: a sessão do Congresso passou para 17/12, às 12h, com a LDO de 2027 e 36 vetos. A meta de superávit é de R$ 73,22 bilhões.',
  category: 'politica',
  coverImage: {
    src: '/images/news/ldo-2027-congresso-vota-em-15-12-junto-com-34-vetos.jpg',
    alt: 'Ilustração com documento da LDO de 2027, calendário de dezembro com o dia 15 marcado e folha de vetos.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'sara-souza',
  publishedAt: '2026-12-12',
  updatedAt: '2026-12-14',
  tags: ['ldo', 'orcamento', 'congresso', 'vetos', 'contas-publicas'],
  featuredCalculators: ['porcentagem'],
  highlights: [
    {
      value: '17/12',
      label: 'Nova data da sessão, às 12h',
      note: 'LDO e vetos na mesma pauta.',
    },
    {
      value: 'R$ 73,22 bi',
      label: 'Meta de superávit para 2027',
      note: 'Equivale a 0,5% do PIB.',
    },
    {
      value: '36',
      label: 'Vetos presidenciais na pauta',
      note: '30 parciais e 6 totais.',
    },
    {
      value: 'R$ 2,56 tri',
      label: 'Limite de despesa primária',
      note: 'Teto de gastos previsto para 2027.',
    },
  ],
  sections: [
    {
      heading: 'O que o Congresso vai votar',
      paragraphs: [
        'Atualização de 14/12: a sessão foi remarcada para 17/12, às 12h, e a pauta passou a ter 36 vetos, sendo 30 parciais e 6 totais.',
        'Deputados e senadores se reúnem em sessão conjunta. O principal item é o projeto da Lei de Diretrizes Orçamentárias (LDO) de 2027, o PLN 2/2026. A Comissão Mista de Orçamento aprovou o relatório final em 9/12, e o texto agora depende do plenário do Congresso.',
        'A mesma pauta traz os vetos do presidente da República, além de projetos de crédito e de resolução. Entre os vetos parciais citados estão trechos da Lei Geral do Esporte, do ECA Digital e do marco legal do transporte público coletivo urbano. Entre os vetos totais estão o uso do vale-cultura em atividades esportivas e as idades máximas para ingresso nas polícias militares e nos bombeiros militares estaduais.',
        'Para derrubar um veto, a Constituição exige a maioria absoluta nas duas Casas, ou seja, pelo menos 257 deputados e 41 senadores. Sem esses votos, o veto é mantido e o trecho vetado fica fora da lei.',
      ],
    },
    {
      heading: 'Os principais números da LDO de 2027',
      image: {
        src: '/images/news/ldo-2027-congresso-vota-em-15-12-junto-com-34-vetos-detalhe.jpg',
        alt: 'Detalhe do documento com a data da sessão, a meta de superávit, o limite de despesa e o número de vetos.',
        caption:
          'Números do parecer aprovado na comissão, em ilustração do PortalFina.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'A LDO é a lei que define as metas e as prioridades para montar o Orçamento do ano seguinte. O texto aprovado na comissão fixa meta de superávit primário de R$ 73,22 bilhões, ou 0,5% do PIB, com margem de tolerância de R$ 36,61 bilhões. Superávit primário é o que sobra quando a arrecadação supera as despesas, sem contar os juros da dívida.',
        'Na prática, a margem permite que o resultado fique em torno de R$ 36,61 bilhões, metade do centro da meta, sem que ela seja considerada descumprida. A conta é simples: R$ 73,22 bilhões menos R$ 36,61 bilhões.',
        'Ficam fora desse cálculo os precatórios e as requisições de pequeno valor, projetos estratégicos de defesa e gastos temporários em saúde e educação pagos pelo Fundo Social.',
      ],
      table: {
        caption: 'LDO 2027 como saiu da Comissão Mista de Orçamento',
        columns: ['Item', 'Valor'],
        rows: [
          ['Meta de superávit primário', 'R$ 73,22 bilhões (0,5% do PIB)'],
          ['Margem de tolerância', 'R$ 36,61 bilhões'],
          ['Limite de despesa primária', 'R$ 2,56 trilhões'],
          ['Déficit das estatais federais', 'R$ 7,56 bilhões'],
        ],
      },
    },
    {
      heading: 'O que muda para o cidadão',
      paragraphs: [
        'A LDO não libera dinheiro sozinha. Ela estabelece as regras para o Orçamento, que é a lei em que aparecem os valores de cada programa. As prioridades do texto incluem o Novo PAC e as agendas do plano plurianual, como combate à fome e às desigualdades, educação básica, atenção primária e especializada em saúde, geração de trabalho e renda e enfrentamento do desmatamento e da emergência climática.',
        'O relator também manteve proteções contra bloqueio para uma lista de despesas e acrescentou agências reguladoras, a Embrapa e a defesa sanitária animal e vegetal. Se for preciso conter gastos além do previsto, o corte recai apenas sobre despesas do Poder Executivo.',
        'O calendário é apertado. A previsão do Congresso é votar também o Orçamento de 2027 até 17/12, antes do recesso. A Constituição determina que a sessão legislativa não seja interrompida sem a aprovação da LDO, por isso o projeto costuma ter prioridade na pauta.',
      ],
    },
    {
      heading: 'Como acompanhar',
      paragraphs: [
        'A sessão pode ser acompanhada pelos canais oficiais do Senado e da Câmara. Se a LDO for aprovada, ela segue para sanção do presidente, que ainda pode vetar trechos. Mudanças feitas no plenário podem alterar os números desta reportagem.',
        'Quem tem interesse em um dos vetos deve conferir o resultado item a item: cada um é decidido separadamente, e a derrubada de um não afeta os demais.',
      ],
    },
  ],
  faq: [
    {
      question: 'O que é a LDO?',
      answer:
        'É a lei que define metas fiscais, prioridades e regras para o Orçamento do ano seguinte. Os valores de cada programa ficam na lei orçamentária anual.',
    },
    {
      question: 'Quantos votos são necessários para derrubar um veto?',
      answer:
        'A maioria absoluta nas duas Casas: pelo menos 257 deputados e 41 senadores.',
    },
  ],
  sources: [
    {
      label: 'Senado Notícias: LDO de 2027 e vetos na pauta do Congresso',
      url: 'https://www12.senado.leg.br/noticias/materias/2026/12/11/ldo-de-2027-e-vetos-presidenciais-estao-na-pauta-do-congresso-na-terca',
    },
    {
      label: 'Senado Notícias: comissão aprova a LDO de 2027',
      url: 'https://www12.senado.leg.br/noticias/materias/2026/12/09/comissao-mista-de-orcamento-aprova-lei-de-diretrizes-orcamentarias',
    },
    {
      label: 'Senado Notícias: previsão de votar o Orçamento até 17/12',
      url: 'https://www12.senado.leg.br/noticias/materias/2026/11/04/congresso-preve-votar-orcamento-de-2027-ate-17-de-dezembro',
    },
    {
      label: 'Constituição Federal: artigos 57 e 66',
      url: 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm',
    },
  ],
} as const satisfies NewsDocument;
