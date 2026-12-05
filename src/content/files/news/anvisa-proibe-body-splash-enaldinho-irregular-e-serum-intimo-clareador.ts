import type { NewsDocument } from '../../types';

export const newsAnvisaBodySplashSerum = {
  kind: 'news',
  slug: 'anvisa-proibe-body-splash-enaldinho-irregular-e-serum-intimo-clareador',
  title:
    'Anvisa proíbe body splash Enaldinho de fabricante irregular e manda recolher sérum íntimo',
  description:
    'Medida de 4/12 atinge o spray de 250 ml feito pelo CNPJ 57.078.645/0001-64 e o sérum clareador da Drudi Beauty. Veja como conferir o rótulo.',
  category: 'brasil',
  coverImage: {
    src: '/images/news/anvisa-proibe-body-splash-enaldinho-irregular-e-serum-intimo-clareador.jpg',
    alt: 'Frasco genérico de spray corporal, frasco de sérum, documento com a resolução da Anvisa de 4/12 e lupa.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'thales-xavier',
  publishedAt: '2026-12-05',
  updatedAt: '2026-12-05',
  tags: ['anvisa', 'cosmeticos', 'consumidor', 'saude', 'recolhimento'],
  featuredCalculators: ['porcentagem'],
  highlights: [
    {
      value: 'RE 4.732',
      label: 'Resolução da Anvisa de 2026',
      note: 'Publicada no Diário Oficial em 4/12.',
    },
    {
      value: '250 ml',
      label: 'Body splash atingido pela proibição',
      note: 'Versão do CNPJ 57.078.645/0001-64.',
    },
    {
      value: '2',
      label: 'Produtos alvo das medidas',
      note: 'Spray corporal e sérum íntimo clareador.',
    },
  ],
  sections: [
    {
      heading: 'O que a Anvisa decidiu em 4/12',
      paragraphs: [
        'A Agência Nacional de Vigilância Sanitária (Anvisa) publicou no Diário Oficial da União de 4 de dezembro a Resolução 4.732/2026, com medidas contra dois cosméticos irregulares.',
        'O primeiro é o Body Splash Spray Corporal Enaldinho, de 250 ml, fabricado pela empresa de CNPJ 57.078.645/0001-64. Todos os lotes feitos por ela tiveram a venda proibida, assim como a fabricação, a comercialização, a distribuição, a propaganda e o uso. A agência também determinou a apreensão do produto anunciado na plataforma Shopee.',
        'O motivo é que a empresa não está autorizada a fabricar cosméticos. Por isso, não há garantia sanitária sobre o que foi colocado no frasco.',
      ],
    },
    {
      heading: 'Como saber se o seu frasco é o irregular',
      image: {
        src: '/images/news/anvisa-proibe-body-splash-enaldinho-irregular-e-serum-intimo-clareador-detalhe.jpg',
        alt: 'Detalhe do documento com o CNPJ do fabricante irregular e a lupa de conferência.',
        caption:
          'A conferência do CNPJ no rótulo separa o lote irregular dos produtos regularizados.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'A marca no rótulo não basta. A própria Anvisa informa que a proibição não alcança produtos regularizados da mesma marca fabricados pelas empresas de CNPJ 06.056.591/0001-03 e 08.133.243/0001-00.',
        'Para conferir, procure no rótulo o CNPJ do fabricante. Se for o 57.078.645/0001-64, a orientação da agência é não consumir o produto. Isso vale mesmo que o frasco esteja fechado ou tenha sido dado de presente.',
        'Quem comprou pela internet pode guardar o anúncio, o comprovante de pagamento e a embalagem. Esses documentos ajudam numa reclamação à loja, à plataforma ou ao Procon.',
      ],
      table: {
        caption: 'CNPJs citados pela Anvisa para o body splash',
        columns: ['CNPJ do fabricante', 'Situação'],
        rows: [
          ['57.078.645/0001-64', 'Proibido: não usar'],
          ['06.056.591/0001-03', 'Produtos regularizados não são atingidos'],
          ['08.133.243/0001-00', 'Produtos regularizados não são atingidos'],
        ],
      },
    },
    {
      heading: 'O sérum íntimo clareador também saiu do mercado',
      paragraphs: [
        'A segunda medida atinge o Sérum Íntimo Clareador da marca Drudi Beauty, fabricado pela Asam Indústria e Comércio, Importação e Exportação de Cosméticos Ltda., de CNPJ 07.188.401/0001-66.',
        'Segundo a Anvisa, o produto não tem registro sanitário. A resolução determina o recolhimento e suspende a fabricação, a venda, a distribuição, a propaganda e o uso.',
        'Se você tem o item em casa, interrompa a aplicação. Em caso de ardor, irritação, manchas ou outra reação, procure atendimento de saúde e leve o produto ou uma foto do rótulo.',
      ],
    },
    {
      heading: 'Checklist para comprar cosmético sem susto',
      paragraphs: [
        'Antes de pagar, confira se o rótulo traz o nome e o CNPJ do fabricante, o número de lote, a validade e as instruções em português. Desconfie de preço muito abaixo do praticado e de anúncio sem identificação do vendedor.',
        'É possível pesquisar produtos e empresas no sistema de consultas do site da Anvisa. Em produtos infantis, vale redobrar o cuidado e preferir lojas que informam a origem.',
        'Na hora de pedir o dinheiro de volta, registre tudo por escrito. Em compras feitas fora da loja física, como pela internet, o Código de Defesa do Consumidor também prevê o direito de arrependimento em até 7 dias a partir do recebimento. Por exemplo, num pedido de R$ 45 mais R$ 15 de frete, a devolução por arrependimento nesse prazo abrange os R$ 60 pagos. Passado o prazo, o caminho é reclamar do problema do produto com o vendedor e, se preciso, no Procon ou no Consumidor.gov.br, quando a empresa participar da plataforma.',
        'A proibição é uma medida sanitária e não substitui a orientação de um serviço de saúde em caso de reação.',
      ],
    },
  ],
  faq: [
    {
      question: 'Todo body splash com o nome Enaldinho está proibido?',
      answer:
        'Não. A medida atinge o spray de 250 ml fabricado pelo CNPJ 57.078.645/0001-64. A Anvisa informa que produtos regularizados da marca feitos pelos outros CNPJs citados não são afetados.',
    },
    {
      question: 'Posso continuar usando o sérum que já comprei?',
      answer:
        'Não. A resolução suspende também o uso do produto e determina o recolhimento.',
    },
  ],
  sources: [
    {
      label: 'Anvisa: proibição de body splash fabricado por empresa irregular',
      url: 'https://www.gov.br/anvisa/pt-br/assuntos/noticias-anvisa/anvisa-proibe-body-splash-fabricado-por-empresa-irregular',
    },
    {
      label: 'SBT News: Anvisa proíbe venda de body splash e sérum íntimo',
      url: 'https://sbtnews.sbt.com.br/noticia/brasil/anvisa-proibe-comercializacao-de-body-splash-e-serum-intimo',
    },
    {
      label: 'Planalto: Código de Defesa do Consumidor, Lei 8.078/1990',
      url: 'https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm',
    },
  ],
} as const satisfies NewsDocument;
