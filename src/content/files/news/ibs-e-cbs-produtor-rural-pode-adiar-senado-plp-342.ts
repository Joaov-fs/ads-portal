import type { NewsDocument } from '../../types';

export const newsIbsCbsDiferimentoProdutorRural = {
  kind: 'news',
  slug: 'ibs-e-cbs-produtor-rural-pode-adiar-senado-plp-342',
  title:
    'IBS e CBS: Senado aprova opção de o produtor adiar o imposto na venda in natura',
  description:
    'PLP 342/2026 passou por 48 a 8 e segue para a Câmara. O imposto sobre produtos in natura pode ser recolhido pelo comprador, na etapa seguinte.',
  category: 'economia',
  coverImage: {
    alt: 'Ilustração com quadro sobre IBS e CBS no campo, caixa de produtos, nota fiscal e dinheiro.',
    src: '/images/news/ibs-e-cbs-produtor-rural-pode-adiar-senado-plp-342.jpg',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'sara-souza',
  publishedAt: '2026-12-17',
  updatedAt: '2026-12-17',
  tags: ['reforma-tributaria', 'ibs', 'cbs', 'agro', 'senado'],
  featuredCalculators: ['juros-compostos', 'porcentagem'],
  highlights: [
    {
      value: '48 a 8',
      label: 'Placar no Senado',
      note: 'Votação em 16/12.',
    },
    {
      value: '342/2026',
      label: 'Número do PLP',
      note: 'Ainda vai à Câmara.',
    },
    {
      value: 'R$ 100 mil',
      label: 'Venda do exemplo',
      note: 'Valor hipotético.',
    },
  ],
  sections: [
    {
      heading: 'O que o Senado aprovou',
      paragraphs: [
        'O Plenário do Senado aprovou em 16/12, por 48 votos a 8, o Projeto de Lei Complementar 342/2026. Ele permite que o produtor adie o pagamento do IBS e da CBS nas vendas de produtos in natura para outras empresas. São os dois novos tributos sobre consumo criados pela reforma tributária.',
        'Alcança produtos agropecuários, aquícolas, pesqueiros, florestais e extrativistas vegetais in natura, isto é, sem industrialização. Hoje esse adiamento, chamado de diferimento, vale só para insumos agropecuários e aquícolas.',
        'A proposta é do senador Jayme Campos (União-MT) e teve parecer favorável do relator Wellington Fagundes (PL-MT). Ainda não é lei: precisa passar pela Câmara dos Deputados. O governo foi contra a versão aprovada, sob o argumento de que as emendas agravam o projeto, inclusive com efeitos fiscais.',
      ],
    },
    {
      heading: 'Como funciona o adiamento, com exemplo',
      paragraphs: [
        'O diferimento é opcional. O fornecedor decide a cada operação, e a escolha precisa constar na nota fiscal eletrônica. Em vez de recolher o tributo na origem, ele deixa a cobrança para o comprador, na etapa seguinte da cadeia. Os créditos de IBS e CBS do vendedor não são anulados.',
        'O imposto não some. O texto não reduz alíquota nem base de cálculo: muda apenas o momento e quem faz o recolhimento.',
        'Imagine, só para ilustrar, uma venda de R$ 100.000 em que os tributos somassem R$ 10.000. Esse percentual é hipotético, não é a alíquota do setor. Se o produtor precisasse bancar os R$ 10.000 durante três meses com um crédito a 1,5% ao mês, pagaria cerca de R$ 457 de juros compostos. Com o diferimento, esse custo de caixa deixaria de existir para ele.',
        'O autor do projeto usa essa lógica: cobrar na origem cria um custo financeiro que acaba incorporado aos preços. Não há, nas fontes consultadas, estimativa de quanto o preço dos alimentos poderia mudar.',
      ],
      image: {
        src: '/images/news/ibs-e-cbs-produtor-rural-pode-adiar-senado-plp-342-detalhe.jpg',
        alt: 'Detalhe do quadro com o placar de 48 a 8 e o próximo passo na Câmara.',
        caption:
          'O projeto foi aprovado no Senado em 16/12 e agora vai à Câmara.',
        credit: 'Ilustração: PortalFina',
      },
      table: {
        caption: 'Antes e depois, se o texto virar lei',
        columns: ['Ponto', 'Regra atual', 'Proposta aprovada no Senado'],
        rows: [
          [
            'Quem pode adiar',
            'Insumos agropecuários e aquícolas',
            'Também produtos in natura',
          ],
          ['Escolha', 'Limitada aos insumos', 'Opcional, a cada operação'],
          [
            'Carga de imposto',
            'Sem mudança',
            'Sem mudança de alíquota ou base',
          ],
        ],
      },
    },
    {
      heading: 'O que muda para cooperativas',
      paragraphs: [
        'O parecer incluiu regras para as cooperativas. O associado entrega a produção à cooperativa com alíquota zero, e é a cooperativa que faz a venda tributada. Também há transferência de créditos entre associados e cooperativas, limitada ao saldo credor apurado no mês.',
        'As emendas preveem ainda dedução de despesas financeiras no Imposto de Renda das empresas e na CSLL, além de não incidência desses tributos, do PIS/Pasep e da Cofins sobre resultados de aplicações financeiras das cooperativas de crédito.',
      ],
    },
    {
      heading: 'O que o produtor deve fazer agora',
      paragraphs: [
        'Nada muda nas notas fiscais por causa desse projeto enquanto ele não for aprovado pela Câmara e virar lei complementar. Quem vende produtos in natura pode usar o período para conversar com o contador sobre o regime de IBS e CBS em que está e sobre o efeito no fluxo de caixa.',
        'Vale lembrar que a opção é voltada a operações entre contribuintes do regime regular dos novos tributos. Para o consumidor que compra no mercado ou na feira, o texto não cria cobrança nem desconto direto.',
      ],
    },
  ],
  faq: [
    {
      question: 'O imposto do produtor rural acabou?',
      answer:
        'Não. O projeto apenas permite adiar o recolhimento para a etapa seguinte, sem reduzir alíquota.',
    },
    {
      question: 'A regra já está valendo?',
      answer:
        'Não. O texto foi aprovado no Senado e ainda precisa passar pela Câmara.',
    },
  ],
  sources: [
    {
      label:
        'Senado Notícias: projeto permite que produtor rural adie IBS e CBS',
      url: 'https://www12.senado.leg.br/noticias/materias/2026/12/17/projeto-permite-que-produtor-rural-adie-ibs-e-cbs-na-venda-de-produtos-in-natura',
    },
    {
      label:
        'Diário do Comércio: Senado aprova adiamento de IBS e CBS sobre produtos agropecuários',
      url: 'https://diariodocomercio.com.br/legislacao/senado-aprova-produtos-agropecuarios/',
    },
  ],
} as const satisfies NewsDocument;
