import type { NewsDocument } from '../../types';

export const newsBigTechsCamaraAprovaPl4675 = {
  kind: 'news',
  slug: 'big-techs-camara-aprova-pl-4675-cade-placar-311-a-160',
  title:
    'Câmara aprova projeto das big techs por 311 a 160: o que o Cade poderá exigir e o que ainda falta',
  description:
    'O texto-base do PL 4.675/2025 passou na Câmara em 3/12 e vai ao Senado. Veja quais empresas podem ser alcançadas e o que pode mudar para o usuário.',
  category: 'politica',
  coverImage: {
    src: '/images/news/big-techs-camara-aprova-pl-4675-cade-placar-311-a-160.jpg',
    alt: 'Documento com os dados do PL 4675/2025, placar de votação, celular com aplicativos e livro da lei de concorrência.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'thales-xavier',
  publishedAt: '2026-12-03',
  updatedAt: '2026-12-03',
  tags: ['camara', 'big-techs', 'cade', 'mercados-digitais', 'pl-4675'],
  featuredCalculators: ['porcentagem'],
  highlights: [
    {
      value: '311 a 160',
      label: 'Placar na Câmara em 3/12',
      note: 'Houve ainda 2 abstenções.',
    },
    {
      value: 'R$ 50 bi',
      label: 'Faturamento mundial mínimo no ano',
      note: 'Corte de entrada para a análise do Cade.',
    },
    {
      value: 'R$ 5 bi',
      label: 'Faturamento mínimo no Brasil',
      note: 'Os valores são corrigidos pelo IPCA.',
    },
  ],
  sections: [
    {
      heading: 'O que a Câmara aprovou em 3/12',
      paragraphs: [
        'O Plenário da Câmara dos Deputados aprovou em 3 de dezembro o texto-base do Projeto de Lei 4.675/2025, que trata da concorrência nos mercados digitais. Segundo a Agência Brasil, foram 311 votos a favor, 160 contra e 2 abstenções. Os destaques, que são as tentativas de mudar trechos do texto, foram rejeitados, assim como o pedido para adiar a votação.',
        'O projeto é do Poder Executivo e foi aprovado na forma do substitutivo do relator, deputado Aliel Machado (PV-PR). Ele ainda não é lei: segue para o Senado e, se for aprovado, depende de sanção presidencial.',
        'Na notícia anterior do portal sobre o tema, a votação em Plenário ainda era esperada. O que mudou é que a Câmara concluiu essa etapa e o texto ganhou a versão final dos critérios que passa à análise dos senadores.',
      ],
    },
    {
      heading: 'Quais empresas podem entrar na mira do Cade',
      image: {
        src: '/images/news/big-techs-camara-aprova-pl-4675-cade-placar-311-a-160-detalhe.jpg',
        alt: 'Detalhe do documento com o placar e os patamares de faturamento do PL 4675/2025.',
        caption:
          'Placar e cortes de faturamento do projeto aprovado na Câmara em 3/12.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'Para chegar à análise, o grupo econômico precisa ter faturamento bruto anual de pelo menos R$ 50 bilhões no mundo e de R$ 5 bilhões no Brasil, segundo a Agência Brasil. Os valores são reajustados todo ano pelo IPCA. Em um exemplo hipotético, um grupo com R$ 60 bilhões no mundo e R$ 3 bilhões no Brasil ficaria fora do corte. Com R$ 6 bilhões no país, poderia ser analisado.',
        'Passar do corte não basta. O grupo precisa reunir ao mesmo tempo seis características, como atuar em mercados que conectam públicos diferentes, ter poder de mercado ligado ao efeito de rede, criar dependência de terceiros e ter acesso a grande volume de dados. A versão anterior do parecer exigia quatro critérios simultâneos; a final pede seis.',
        'A Agência Câmara informa que praticamente todas as grandes empresas de tecnologia citadas no debate, como Google, Apple, Meta, Amazon e Microsoft, poderiam se enquadrar no patamar de faturamento. Nenhuma é designada automaticamente.',
      ],
      table: {
        caption: 'Como funcionaria a análise',
        columns: ['Etapa', 'O que prevê o texto'],
        rows: [
          ['1. Corte de receita', 'R$ 50 bi no mundo e R$ 5 bi no Brasil'],
          ['2. Características', 'Seis requisitos cumulativos'],
          ['3. Análise', 'Nova superintendência especial no Cade'],
          ['4. Decisão', 'Tribunal do Cade'],
          ['5. Obrigações', 'Limitadas aos serviços citados na decisão'],
        ],
      },
    },
    {
      heading: 'O que pode mudar para quem usa aplicativos e lojas virtuais',
      paragraphs: [
        'Para a empresa designada, o Cade poderá definir obrigações especiais. Entre as possibilidades estão regras de transparência, portabilidade de dados e interoperabilidade, que é a capacidade de um serviço funcionar junto com outro. Também poderiam ser proibidos o favorecimento de produtos próprios, a venda vinculada de serviços e o uso do desenho da plataforma para manipular a escolha do usuário.',
        'Na prática, isso pode afetar, por exemplo, a ordem em que produtos aparecem em uma busca ou a facilidade de levar seus dados para um concorrente. Nada disso vale agora e cada obrigação dependeria de um processo no Cade, com a empresa podendo se defender.',
        'O texto também veda obrigações que violem a liberdade de expressão dos usuários de redes sociais. O projeto não trata de moderação de conteúdo.',
      ],
    },
    {
      heading: 'Argumentos a favor e contra',
      paragraphs: [
        'O relator sustenta que a medida protege pequenos comércios e desenvolvedores em um mercado concentrado em poucas empresas. Um estudo do Ministério da Fazenda citado pela Agência Brasil estima redução de custos de até R$ 50,6 bilhões para empresas que usam serviços das big techs. É uma estimativa, não um desconto garantido ao consumidor. Para dar uma ideia de proporção hipotética, uma empresa que gastasse R$ 10.000 por ano nesses serviços e conseguisse 5% de redução pouparia R$ 500, mas o projeto não fixa percentual algum.',
        'Entre os críticos, deputados argumentaram que o texto pode permitir interferência em buscadores e sistemas de recomendação, deixa aberta a lista de intervenções do Cade e pode afastar empresas. Partidos de oposição pediram o adiamento. O Senado ainda vai discutir esses pontos e pode alterar o projeto; se mudar, o texto volta à Câmara.',
      ],
    },
  ],
  faq: [
    {
      question: 'O projeto das big techs já está valendo?',
      answer:
        'Não. Em 3/12 ele foi aprovado na Câmara e seguiu para o Senado. Depois ainda depende de sanção presidencial.',
    },
    {
      question: 'O texto muda o que posso publicar nas redes sociais?',
      answer:
        'O foco é a concorrência entre empresas. O texto não trata de moderação de conteúdo e veda obrigações que violem a liberdade de expressão dos usuários.',
    },
    {
      question: 'O Cade poderá agir sozinho contra qualquer empresa?',
      answer:
        'Não. A empresa precisa superar os cortes de faturamento, reunir as seis características e passar por um processo, com decisão do Tribunal do Cade.',
    },
  ],
  sources: [
    {
      label:
        'Agência Câmara: Câmara aprova projeto que regulamenta concorrência de mercados digitais (3/12/2026)',
      url: 'https://www.camara.leg.br/noticias/1325823-camara-aprova-projeto-que-regulamenta-concorrencia-de-mercados-digitais',
    },
    {
      label:
        'Agência Brasil: Câmara aprova projeto para regular concorrência em mercados digitais (3/12/2026)',
      url: 'https://agenciabrasil.ebc.com.br/politica/noticia/2026-12/camara-aprova-projeto-para-regular-concorrencia-em-mercados-digitais',
    },
    {
      label: 'Câmara dos Deputados: ficha de tramitação do PL 4675/2025',
      url: 'https://www.camara.leg.br/proposicoesWeb/fichadetramitacao?idProposicao=2562481',
    },
  ],
} as const satisfies NewsDocument;
