import type { NewsDocument } from '../../types';

export const newsLdo2027ComissaoAprova = {
  kind: 'news',
  slug: 'ldo-2027-comissao-aprova-meta-de-superavit-de-r-73-2-bilhoes',
  title:
    'LDO 2027: comissão aprova meta de superávit de R$ 73,2 bilhões e sessão do Congresso é cancelada',
  description:
    'Regras do Orçamento de 2027 passaram na comissão em 9/12 e ainda dependem do Congresso. Veja a meta fiscal e o que pode mudar.',
  category: 'politica',
  coverImage: {
    src: '/images/news/ldo-2027-comissao-aprova-meta-de-superavit-de-r-73-2-bilhoes.jpg',
    alt: 'Documento da LDO 2027 com a meta fiscal, calculadora, calendário de dezembro com o dia 9 marcado e moedas.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'pedro-bueno-salvador',
  publishedAt: '2026-12-10',
  updatedAt: '2026-12-10',
  tags: ['ldo', 'orcamento', 'congresso', 'meta-fiscal', 'politica'],
  featuredCalculators: ['porcentagem'],
  highlights: [
    {
      value: 'R$ 73,2 bi',
      label: 'Meta de superávit em 2027',
      note: 'Equivale a 0,5% do PIB.',
    },
    {
      value: 'R$ 36,6 bi',
      label: 'Margem de tolerância',
    },
    {
      value: 'R$ 2,56 tri',
      label: 'Limite de despesas primárias',
    },
    {
      value: 'R$ 7,56 bi',
      label: 'Déficit previsto para estatais',
      note: 'Meta das estatais federais.',
    },
  ],
  sections: [
    {
      heading: 'O que foi aprovado e o que falta',
      paragraphs: [
        'A Comissão Mista de Orçamento, formada por deputados e senadores, aprovou em 9/12 o relatório final da Lei de Diretrizes Orçamentárias de 2027, o PLN 2/2026. O relator é o senador Eduardo Gomes (PL-TO).',
        'A LDO não distribui o dinheiro ainda. Ela define as regras e as prioridades que o Orçamento do ano seguinte precisa seguir.',
        'O texto agora depende do plenário do Congresso. A sessão conjunta marcada para 10/12, que votaria a LDO e 28 vetos presidenciais, foi cancelada pelo presidente do Senado, Davi Alcolumbre. Até a publicação desta notícia, não havia nova data.',
      ],
    },
    {
      heading: 'Qual é a meta para as contas de 2027',
      image: {
        src: '/images/news/ldo-2027-comissao-aprova-meta-de-superavit-de-r-73-2-bilhoes-detalhe.jpg',
        alt: 'Detalhe da ilustração: documento da LDO 2027 com meta de R$ 73,2 bilhões, margem de R$ 36,6 bilhões e limite de R$ 2,56 trilhões.',
        caption: 'Os principais números fiscais do relatório.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'A meta é um superávit primário de R$ 73,22 bilhões, ou 0,5% do PIB. Superávit primário é arrecadar mais do que se gasta, sem contar os juros da dívida.',
        'Há uma margem de tolerância de R$ 36,61 bilhões. Na prática, a meta fica entre R$ 36,61 bilhões e R$ 109,83 bilhões de saldo positivo. A conta é a meta menos e mais a margem.',
        'Alguns gastos ficam fora do cálculo, como parte dos precatórios e das requisições de pequeno valor, projetos estratégicos de defesa e despesas temporárias de saúde e educação pagas pelo Fundo Social. Por isso o resultado que conta para a meta pode ser diferente do caixa total.',
        'Se a arrecadação decepcionar, o governo pode bloquear parte dos gastos. Pela regra, o corte extra recai só sobre o Executivo e não passa do necessário para alcançar o centro da meta.',
      ],
      table: {
        caption: 'Principais números da LDO 2027 no relatório aprovado',
        columns: ['Item', 'Valor'],
        rows: [
          ['Meta de superávit primário', 'R$ 73,22 bilhões'],
          ['Margem de tolerância', 'R$ 36,61 bilhões'],
          ['Limite de despesas primárias', 'R$ 2,56 trilhões'],
          ['Meta das estatais federais', 'déficit de R$ 7,56 bilhões'],
        ],
      },
    },
    {
      heading: 'O que o relator mudou',
      paragraphs: [
        'O anexo de prioridades cresceu depois de 1.504 emendas: passou de 46 objetivos ligados a 26 programas para 125 objetivos em 60 programas. Estar na lista indica preferência, mas não garante o dinheiro.',
        'O relatório incluiu entre as despesas protegidas de bloqueio as agências reguladoras, a pesquisa e a estrutura da Embrapa, a defesa agropecuária e o seguro rural.',
        'Municípios de até 65 mil habitantes ficam dispensados de comprovar que estão em dia com a União. As emendas Pix passam a ter planos de trabalho e extratos disponíveis para consulta pública.',
        'O texto também permite créditos adicionais para o Pix MEI e para o Pé-de-Meia Universitário. E dá aos Correios 30 dias, depois da publicação do Orçamento de 2027, para apresentar um plano de reequilíbrio.',
      ],
    },
    {
      heading: 'Como isso afeta o cidadão',
      paragraphs: [
        'Nada muda no bolso de imediato. A LDO prepara o terreno para o Orçamento, que é onde aparecem os valores de saúde, educação, obras e programas.',
        'A meta importa porque limita quanto pode ser gasto. Quando há bloqueio, obras e serviços sem proteção legal podem andar mais devagar ao longo do ano.',
        'Se a sua cidade tem até 65 mil habitantes, a regra de adimplência pode facilitar repasses por convênio, caso o texto seja mantido. Vale acompanhar a votação no plenário antes de contar com qualquer mudança.',
      ],
    },
  ],
  faq: [
    {
      question: 'A LDO 2027 já está valendo?',
      answer:
        'Não. Ela passou na Comissão Mista de Orçamento em 9/12 e ainda precisa ser votada pelo Congresso e sancionada.',
    },
    {
      question: 'Qual a diferença entre LDO e Orçamento?',
      answer:
        'A LDO fixa as regras, a meta fiscal e as prioridades. O Orçamento anual define quanto vai para cada área.',
    },
  ],
  sources: [
    {
      label:
        'Agência Senado: Comissão Mista de Orçamento aprova Lei de Diretrizes Orçamentárias',
      url: 'https://www12.senado.leg.br/noticias/materias/2026/12/09/comissao-mista-de-orcamento-aprova-lei-de-diretrizes-orcamentarias',
    },
    {
      label: 'Agência Senado: Davi cancela sessão do Congresso',
      url: 'https://www12.senado.leg.br/noticias/materias/2026/12/10/davi-cancela-sessao-do-congresso-prevista-para-quinta-feira',
    },
    {
      label: 'Agência Senado: pauta do Congresso com LDO e 28 vetos',
      url: 'https://www12.senado.leg.br/noticias/materias/2026/12/09/congresso-pode-votar-nesta-quinta-projeto-da-ldo-e-28-vetos-presidenciais',
    },
  ],
} as const satisfies NewsDocument;
