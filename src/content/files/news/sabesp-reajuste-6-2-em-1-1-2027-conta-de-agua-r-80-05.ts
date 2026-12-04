import type { NewsDocument } from '../../types';

export const newsSabespReajusteJaneiro2027 = {
  kind: 'news',
  slug: 'sabesp-reajuste-6-2-em-1-1-2027-conta-de-agua-r-80-05',
  title:
    'Conta da Sabesp sobe 6,2% em 1/1/2027: residencial básica vai a R$ 80,05',
  description:
    'Reajuste da Sabesp vale em 371 municípios a partir de 1/1/2027. Veja quanto ficam as tarifas residencial, social e vulnerável e faça a conta.',
  category: 'brasil',
  coverImage: {
    src: '/images/news/sabesp-reajuste-6-2-em-1-1-2027-conta-de-agua-r-80-05.jpg',
    alt: 'Conta de água com os novos valores, calendário de janeiro de 2027 e uma torneira pingando.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'sara-souza',
  publishedAt: '2026-12-04',
  updatedAt: '2026-12-04',
  tags: ['sabesp', 'conta-de-agua', 'sao-paulo', 'tarifas', 'consumidor'],
  featuredCalculators: ['porcentagem'],
  highlights: [
    {
      value: '6,2%',
      label: 'Reajuste da tarifa da Sabesp',
      note: '4,6% de inflação e 1,5% de ganho real.',
    },
    {
      value: 'R$ 80,05',
      label: 'Residencial com até 10 m³',
      note: 'Hoje o valor de referência é R$ 75,39.',
    },
    {
      value: '1/1/2027',
      label: 'Início da nova tarifa',
      note: 'Vale em 371 municípios atendidos.',
    },
  ],
  sections: [
    {
      heading: 'O que foi anunciado',
      paragraphs: [
        'As tarifas de água e esgoto da Sabesp terão reajuste de 6,2% a partir de 1º de janeiro de 2027 nos 371 municípios de São Paulo atendidos pela companhia. O percentual foi divulgado no começo de dezembro e é formado por 4,6% de inflação do período e 1,5% de ganho real.',
        'O governo paulista informa que vai usar R$ 4 bilhões do Fundo de Apoio à Universalização do Saneamento (Fausp) para segurar o aumento. Sem esse aporte, o reajuste seria de cerca de 20,8%, considerando a inflação, ou de 16,2% acima dela, pelos números do próprio governo.',
        'Quem mora em município atendido por outra empresa ou por serviço municipal de água não é alcançado por esse percentual. O nome do prestador aparece no alto da fatura.',
      ],
    },
    {
      heading: 'Quanto ficam as tarifas',
      image: {
        src: '/images/news/sabesp-reajuste-6-2-em-1-1-2027-conta-de-agua-r-80-05-detalhe.jpg',
        alt: 'Detalhe da conta de água com os valores das tarifas e o calendário de janeiro.',
        caption: 'Novos valores de referência a partir de 1/1/2027.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'Os valores de referência divulgados são para famílias com consumo de até 10 metros cúbicos, com água e esgoto. Na categoria residencial, a conta passa de R$ 75,39 para R$ 80,05, diferença de R$ 4,66 por mês. Em 12 meses, se o consumo se mantiver nessa faixa, são R$ 55,92 a mais.',
        'Na Tarifa Social, o valor vai de R$ 21,37 para R$ 22,70, acréscimo de R$ 1,33 por mês ou R$ 15,96 em um ano. Na Tarifa Vulnerável, passa de R$ 16,30 para R$ 17,31, R$ 1,01 a mais por mês ou R$ 12,12 em um ano.',
      ],
      table: {
        caption: 'Tarifas de referência da Sabesp, consumo de até 10 m³',
        columns: ['Categoria', 'Atual', 'A partir de 1/1/2027', 'Diferença'],
        rows: [
          ['Residencial', 'R$ 75,39', 'R$ 80,05', 'R$ 4,66'],
          ['Social', 'R$ 21,37', 'R$ 22,70', 'R$ 1,33'],
          ['Vulnerável', 'R$ 16,30', 'R$ 17,31', 'R$ 1,01'],
        ],
      },
    },
    {
      heading: 'Como estimar a sua conta',
      paragraphs: [
        'Para ter uma ideia do impacto, multiplique o valor atual da fatura por 1,062. Uma conta de R$ 150 passaria a cerca de R$ 159,30, ou R$ 9,30 a mais por mês. Uma de R$ 250 iria a aproximadamente R$ 265,50, R$ 15,50 a mais.',
        'A conta é uma aproximação. O valor real depende do volume consumido no mês, da faixa de consumo, da categoria do imóvel e de eventuais outras cobranças na fatura. Como a cobrança sobe por faixas, gastar menos água pode reduzir a conta mais do que o reajuste a aumenta.',
        'Para comparação, se não houvesse o aporte do fundo, a mesma conta de R$ 150 chegaria a cerca de R$ 181,26 com o percentual de 20,84% informado pelo governo.',
      ],
    },
    {
      heading: 'O que fazer até janeiro',
      paragraphs: [
        'Vale conferir na fatura em qual categoria o imóvel está cadastrado. Famílias de baixa renda que acreditam cumprir os requisitos da Tarifa Social ou da Tarifa Vulnerável e não recebem o desconto devem consultar a Sabesp sobre as condições e manter o Cadastro Único atualizado. O direito depende de atender às regras de cada categoria.',
        'Também compensa procurar vazamentos. Um teste simples é fechar todas as torneiras, não usar a descarga e observar se o hidrômetro continua girando. Se continuar, há indício de perda na instalação interna.',
        'Quem desconfiar de erro na cobrança deve primeiro registrar reclamação na Sabesp e guardar o número do protocolo. Sem solução, é possível procurar a ouvidoria da Arsesp, a agência que regula o serviço, ou o Procon.',
      ],
    },
  ],
  faq: [
    {
      question: 'Quando o reajuste começa a valer?',
      answer:
        'Em 1º de janeiro de 2027, nos 371 municípios atendidos pela Sabesp.',
    },
    {
      question: 'Toda conta vai subir exatamente R$ 4,66?',
      answer:
        'Não. Esse é o aumento do valor de referência residencial com consumo de até 10 m³. Contas maiores sobem mais em reais.',
    },
  ],
  sources: [
    {
      label:
        'Agência SP: tarifa da Sabesp fica 17,24% abaixo do valor projetado para o modelo estatal',
      url: 'https://www.agenciasp.sp.gov.br/meio-ambiente/tarifa-da-sabesp-fica-1724-abaixo-do-valor-projetado-para-o-modelo-estatal/',
    },
    {
      label:
        'Agência Brasil: conta de água ficará mais cara a partir de 1º de janeiro em São Paulo',
      url: 'https://agenciabrasil.ebc.com.br/radioagencia-nacional/economia/audio/2026-12/conta-de-agua-ficara-mais-cara-partir-de-1o-de-janeiro-em-sao-paulo',
    },
    {
      label: 'Exame: Sabesp terá reajuste de 6,2% na tarifa de água em SP',
      url: 'https://exame.com/brasil/sabesp-tera-reajuste-de-62-na-tarifa-de-agua-em-sp-a-partir-de-janeiro/',
    },
  ],
} as const satisfies NewsDocument;
