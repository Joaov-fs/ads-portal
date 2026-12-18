import type { NewsDocument } from '../../types';

export const newsOrcamento2027Aprovado = {
  kind: 'news',
  slug: 'orcamento-2027-aprovado-r-7-5-trilhoes-vai-a-sancao',
  title:
    'Congresso aprova Orçamento de 2027 com R$ 7,5 trilhões; texto vai à sanção',
  description:
    'Congresso aprovou em 17/12 a LDO e o Orçamento de 2027. Veja saúde, educação, emendas, Bolsa Família e o salário mínimo que ainda depende de decreto.',
  category: 'politica',
  coverImage: {
    src: '/images/news/orcamento-2027-aprovado-r-7-5-trilhoes-vai-a-sancao.jpg',
    alt: 'Ilustração com documento do Orçamento de 2027, gráfico em alta, calculadora e cédula.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'sara-souza',
  publishedAt: '2026-12-18',
  updatedAt: '2026-12-18',
  tags: ['orcamento', 'ldo', 'congresso', 'salario-minimo', 'bolsa-familia'],
  featuredCalculators: ['bolsa-familia', 'inss', 'porcentagem'],
  highlights: [
    {
      value: 'R$ 7,5 tri',
      label: 'Despesas previstas em 2027',
      note: 'Inclui R$ 2,2 trilhões de emissões de títulos.',
    },
    {
      value: 'R$ 282,7 bi',
      label: 'Saúde no texto aprovado',
      note: 'Piso calculado: R$ 275,8 bilhões.',
    },
    {
      value: 'R$ 213,6 bi',
      label: 'Educação no texto aprovado',
      note: 'Piso constitucional: R$ 138,4 bilhões.',
    },
    {
      value: 'R$ 57,4 bi',
      label: 'Emendas atendidas',
      note: 'De 7.976 emendas apresentadas.',
    },
  ],
  sections: [
    {
      heading: 'O que o Congresso aprovou em 17/12',
      paragraphs: [
        'Deputados e senadores aprovaram, em sessão conjunta na quinta-feira, 17/12, a Lei de Diretrizes Orçamentárias (LDO) e a Lei Orçamentária Anual (LOA) de 2027. Os dois projetos seguem para sanção presidencial. A notícia da Agência Câmara foi publicada às 23h18 do mesmo dia e não informa o placar nem o prazo da sanção.',
        'O Orçamento prevê despesas de R$ 7,5 trilhões para 2027. Desse total, R$ 2,2 trilhões correspondem a emissões de títulos públicos, ou seja, a rolagem da dívida, e não a gasto com serviços. O limite de despesas do Executivo no arcabouço fiscal ficou em R$ 2,56 trilhões. As contas fecham com receitas maiores que despesas em R$ 108,5 bilhões, e a meta fiscal indicada na LDO é de R$ 73,2 bilhões.',
        'A LDO fixa as regras e metas para montar o Orçamento. A LOA é a lei que distribui o dinheiro entre as áreas. Enquanto a sanção não sai, o texto ainda não vale como lei.',
      ],
    },
    {
      heading: 'Saúde e educação: quanto passa do piso',
      image: {
        src: '/images/news/orcamento-2027-aprovado-r-7-5-trilhoes-vai-a-sancao-detalhe.jpg',
        alt: 'Detalhe do documento do Orçamento de 2027 com despesas, saúde, educação e próximo passo.',
        caption: 'Valores do texto aprovado pelo Congresso em 17/12.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'Na saúde, o piso tinha cálculo de R$ 275,8 bilhões, mas o texto aprovado prevê R$ 282,7 bilhões. A diferença é de R$ 6,9 bilhões. O relator da LOA, senador Eduardo Braga (MDB-AM), disse que o valor fica R$ 23 bilhões acima do de 2026.',
        'Na educação, o piso constitucional foi calculado em R$ 138,4 bilhões, e o projeto destina R$ 213,6 bilhões. São R$ 75,2 bilhões acima do mínimo exigido. O piso de investimentos ficou em R$ 88,7 bilhões.',
      ],
      table: {
        caption: 'Piso e valor aprovado para 2027',
        columns: ['Área', 'Piso calculado', 'Texto aprovado', 'Diferença'],
        rows: [
          ['Saúde', 'R$ 275,8 bi', 'R$ 282,7 bi', 'R$ 6,9 bi'],
          ['Educação', 'R$ 138,4 bi', 'R$ 213,6 bi', 'R$ 75,2 bi'],
        ],
      },
    },
    {
      heading: 'Emendas, Bolsa Família e salário mínimo',
      paragraphs: [
        'Foram apresentadas 7.976 emendas, e o texto atendeu R$ 57,4 bilhões. Outros R$ 11,3 bilhões em emendas estão em ações controladas pelo Executivo. Somados, os dois valores dão R$ 68,7 bilhões. A notícia cita ainda a possibilidade de corte de 10% prevista na Emenda Constitucional 143.',
        'Para o Bolsa Família, o relatório traz pedido de aumento de R$ 16,7 bilhões nas dotações, para pagar o reajuste feito neste ano. Desse montante, R$ 14,6 bilhões ficam condicionados a crédito, ou seja, dependem de ampliação posterior do limite de despesas.',
        'O Orçamento usa salário mínimo de R$ 1.741, mas os cálculos atuais indicam R$ 1.743. O valor definitivo será fixado por decreto presidencial. Com R$ 1.743, o piso sobe R$ 122 sobre os R$ 1.621 de 2026, o que muda INSS, BPC e seguro-desemprego.',
      ],
    },
    {
      heading: 'O que esperar até a sanção',
      paragraphs: [
        'Com a sanção, o governo publica a lei e o Executivo passa a executar o Orçamento a partir de janeiro. Se a inflação de janeiro a dezembro de 2026 superar a de julho de 2025 a junho de 2026, o limite de despesas poderá ser ampliado por crédito adicional.',
        'Para o leitor, o efeito direto vem do piso, que ainda precisa do decreto, e dos programas com dotação garantida. Vale conferir a lei sancionada antes de tratar qualquer valor como definitivo.',
      ],
    },
  ],
  faq: [
    {
      question: 'O Orçamento de 2027 já está valendo?',
      answer:
        'Ainda não. O Congresso aprovou em 17/12 e o texto segue para sanção presidencial.',
    },
    {
      question: 'Qual será o salário mínimo de 2027?',
      answer:
        'O Orçamento usa R$ 1.741, mas os cálculos atuais indicam R$ 1.743. O valor definitivo será fixado por decreto.',
    },
    {
      question: 'Quanto o Orçamento prevê para saúde e educação?',
      answer:
        'O texto aprovado prevê R$ 282,7 bilhões para saúde e R$ 213,6 bilhões para educação.',
    },
  ],
  sources: [
    {
      label:
        'Agência Câmara: Congresso aprova os projetos da LDO e do Orçamento de 2027',
      url: 'https://www.camara.leg.br/noticias/1331308-congresso-aprova-os-projetos-da-ldo-e-do-orcamento-de-2027',
    },
    {
      label:
        'Agência Câmara: Comissão Mista de Orçamento aprova Lei Orçamentária de 2027',
      url: 'https://www.camara.leg.br/noticias/1331116-comissao-mista-de-orcamento-aprova-lei-orcamentaria-de-2027-texto-sera-votado-agora-pelo-plenario-do-congresso-nacional',
    },
    {
      label:
        'Agência Brasil: Congresso aprova orçamento para 2027 com despesas de R$ 7,5 trilhões',
      url: 'https://agenciabrasil.ebc.com.br/politica/noticia/2026-12/congresso-aprova-orcamento-para-2027-com-despesas-de-r-75-trilhoes',
    },
  ],
} as const satisfies NewsDocument;
