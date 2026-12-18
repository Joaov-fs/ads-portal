import type { NewsDocument } from '../../types';

export const newsLdo2027Aprovada = {
  kind: 'news',
  slug: 'ldo-2027-aprovada-meta-de-r-73-2-bi-o-que-nao-pode-ser-cortado',
  title: 'LDO 2027 aprovada: meta de R$ 73,2 bi e o que não pode ser cortado',
  description:
    'Congresso aprovou em 17/12 a LDO de 2027. Veja a meta de superávit, as despesas protegidas de bloqueio e as regras para emendas Pix.',
  category: 'politica',
  coverImage: {
    src: '/images/news/ldo-2027-aprovada-meta-de-r-73-2-bi-o-que-nao-pode-ser-cortado.jpg',
    alt: 'Documento da LDO 2027 com a meta de superávit de R$ 73,2 bilhões, gráfico, calculadora, cédula e moedas sobre fundo azul.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'thales-xavier',
  publishedAt: '2026-12-18',
  updatedAt: '2026-12-18',
  tags: ['ldo', 'orcamento', 'congresso', 'meta-fiscal', 'politica'],
  featuredCalculators: ['porcentagem'],
  highlights: [
    {
      value: 'R$ 73,2 bi',
      label: 'Meta de superávit em 2027',
      note: 'Equivale a 0,5% do PIB.',
    },
    {
      value: '71',
      label: 'Despesas livres de bloqueio',
      note: 'No texto original, antes das inclusões do plenário.',
    },
    {
      value: '5 dias',
      label: 'Prazo para o governo explicar',
      note: 'Impedimentos técnicos a emendas, após o registro.',
    },
  ],
  sections: [
    {
      heading: 'O que o Congresso aprovou em 17/12',
      paragraphs: [
        'O Congresso Nacional aprovou em 17/12 a Lei de Diretrizes Orçamentárias de 2027 (LDO), o projeto PLN 2/2026. O relator foi o senador Eduardo Gomes (PL-TO). A comissão mista já tinha aprovado o relatório em 9/12, e o plenário alterou o texto antes de votar. Agora o projeto segue para sanção presidencial.',
        'A LDO não distribui o dinheiro. Ela fixa as metas e as regras que o Orçamento do ano seguinte precisa respeitar. A meta de 2027 é um superávit primário de R$ 73,2 bilhões, o equivalente a 0,5% do PIB. Superávit primário é arrecadar mais do que se gasta, sem contar os juros da dívida.',
        'A previsão de despesas que acompanha o texto é de R$ 7,5 trilhões. Em uma conta simples, a meta de R$ 73,2 bilhões equivale a cerca de 1% desse total (73,2 dividido por 7.500). Se 0,5% do PIB é R$ 73,2 bilhões, o PIB usado como base na conta é de aproximadamente R$ 14,6 trilhões.',
      ],
    },
    {
      heading: 'Quais despesas ficam livres de bloqueio',
      image: {
        src: '/images/news/ldo-2027-aprovada-meta-de-r-73-2-bi-o-que-nao-pode-ser-cortado-detalhe.jpg',
        alt: 'Detalhe da ilustração: documento da LDO 2027 com meta de R$ 73,2 bilhões, 0,5% do PIB, corte extra só no Executivo e próximo passo de sanção.',
        caption: 'Resumo das regras aprovadas para a LDO de 2027.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'Quando a arrecadação vem abaixo do previsto, o governo pode bloquear parte das despesas ao longo do ano. É o contingenciamento. A LDO lista o que não pode ser bloqueado. O projeto original trazia 71 despesas nessa lista.',
        'O texto aprovado acrescentou agências reguladoras, a pesquisa e a infraestrutura da Embrapa, a defesa agropecuária e o seguro rural. Uma emenda de plenário protegeu ainda universidades, institutos federais e a defesa civil.',
        'Há uma regra que vale para os três Poderes. Os bloqueios adicionais necessários para atingir o centro da meta deverão incidir exclusivamente sobre as despesas do Poder Executivo. Os limites de gastos com pessoal seguem as regras da Emenda Constitucional 143, de 2026, com base nas dotações de 2026 corrigidas pela inflação.',
      ],
      table: {
        caption: 'Principais pontos da LDO 2027 aprovada',
        columns: ['Tema', 'O que a LDO prevê'],
        rows: [
          ['Meta de superávit primário', 'R$ 73,2 bilhões (0,5% do PIB)'],
          ['Bloqueio adicional de despesas', 'Só nas despesas do Executivo'],
          [
            'Despesas protegidas incluídas no plenário',
            'Universidades, institutos federais e defesa civil',
          ],
          [
            'Despesas protegidas incluídas no texto',
            'Reguladoras, Embrapa, defesa agropecuária e seguro rural',
          ],
          ['Situação', 'Segue para sanção presidencial'],
        ],
      },
    },
    {
      heading: 'Emendas Pix, PixMEI e Pé-de-Meia Universitário',
      paragraphs: [
        'O texto aprovado traz regras de transparência para as emendas parlamentares. O governo deve divulgar, em até cinco dias após o registro, os impedimentos técnicos que travam a execução de cada emenda.',
        'Nas chamadas emendas Pix, os planos de trabalho, os relatórios de gestão e os extratos ficam disponíveis para consulta pública, sem necessidade de cadastro. Qualquer cidadão poderá acompanhar para onde foi o dinheiro.',
        'A LDO também autoriza créditos especiais para o PixMEI e para o Pé-de-Meia Universitário. Essa autorização, porém, depende de leis específicas: sem elas, o dinheiro não é liberado.',
      ],
    },
    {
      heading: 'O que muda para o cidadão e o que vem agora',
      paragraphs: [
        'Para o cidadão, a LDO não muda o valor de nenhum benefício de imediato. O efeito aparece ao longo de 2027: se o governo precisar bloquear gastos para cumprir a meta, as áreas protegidas pela lista tendem a ser poupadas, e o corte recai sobre as demais despesas do Executivo.',
        'O Orçamento de 2027, aprovado na mesma sessão, já foi tratado em outra matéria do portal. Os dois textos dependem de sanção presidencial para valer como lei.',
      ],
    },
  ],
  faq: [
    {
      question: 'A LDO já está valendo?',
      answer:
        'Ainda não. O texto foi aprovado pelo Congresso em 17/12 e segue para sanção presidencial. Só depois da sanção e da publicação ele passa a valer como lei.',
    },
    {
      question: 'O que é contingenciamento?',
      answer:
        'É o bloqueio de parte das despesas do orçamento durante o ano, quando a arrecadação fica abaixo do previsto. A LDO define quais despesas não podem ser bloqueadas.',
    },
    {
      question: 'Qual é a diferença entre LDO e Orçamento?',
      answer:
        'A LDO define metas e regras. A Lei Orçamentária Anual (LOA) é a que distribui o dinheiro entre as áreas.',
    },
  ],
  sources: [
    {
      label:
        'Agência Senado: LDO é aprovada com meta de superávit de R$ 73,2 bilhões',
      url: 'https://www12.senado.leg.br/noticias/materias/2026/12/17/ldo-e-aprovada-com-meta-de-superavit-de-r-73-2-bilhoes',
    },
    {
      label: 'Agência Senado: Congresso Nacional aprova Orçamento 2027',
      url: 'https://www12.senado.leg.br/noticias/materias/2026/12/17/congresso-nacional-aprova-orcamento-2027',
    },
    {
      label:
        'Agência Câmara: Congresso aprova os projetos da LDO e do Orçamento de 2027',
      url: 'https://www.camara.leg.br/noticias/1331308-congresso-aprova-os-projetos-da-ldo-e-do-orcamento-de-2027',
    },
  ],
} as const satisfies NewsDocument;
