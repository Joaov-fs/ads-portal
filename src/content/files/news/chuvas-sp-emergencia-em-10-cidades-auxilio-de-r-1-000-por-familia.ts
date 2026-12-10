import type { NewsDocument } from '../../types';

export const newsChuvasSpEmergencia10Cidades = {
  kind: 'news',
  slug: 'chuvas-sp-emergencia-em-10-cidades-auxilio-de-r-1-000-por-familia',
  title:
    'Chuvas em SP: emergência em 10 cidades, auxílio de R$ 1.000 por família e crédito de R$ 100 milhões',
  description:
    'Decreto vale por 180 dias nas regiões de Campinas e Piracicaba. Veja a lista das cidades, as medidas anunciadas e como receber alertas.',
  category: 'brasil',
  coverImage: {
    src: '/images/news/chuvas-sp-emergencia-em-10-cidades-auxilio-de-r-1-000-por-familia.jpg',
    alt: 'Decreto de emergência com a lista de medidas, celular com alerta de temporal pelo número 40199, guarda-chuva e calendário de dezembro.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'sara-souza',
  publishedAt: '2026-12-10',
  updatedAt: '2026-12-10',
  tags: ['chuvas', 'sao-paulo', 'defesa-civil', 'emergencia', 'campinas'],
  featuredCalculators: ['contador-de-dias'],
  highlights: [
    {
      value: '10',
      label: 'Cidades em emergência',
      note: 'Regiões de Campinas e Piracicaba.',
    },
    {
      value: 'R$ 1.000',
      label: 'Auxílio anunciado por família',
      note: 'Para despesas emergenciais.',
    },
    {
      value: 'R$ 100 mi',
      label: 'Linhas de crédito',
      note: 'Desenvolve SP e Banco do Povo.',
    },
    {
      value: '180 dias',
      label: 'Validade do decreto',
    },
  ],
  sections: [
    {
      heading: 'Quais cidades estão em emergência',
      paragraphs: [
        'O governo de São Paulo decretou em 9/12 situação de emergência em dez municípios atingidos pelos temporais de 6 e 7 de dezembro. O decreto vale por 180 dias.',
        'A lista tem Americana, Capivari, Corumbataí, Mombuca, Monte Mor, Nova Odessa, Piracicaba, Rafard, Santa Bárbara d’Oeste e Sumaré.',
        'Na prática, a situação de emergência facilita o acesso das prefeituras a recursos do estado para responder aos estragos. Ela não paga nada automaticamente a quem mora nessas cidades.',
        'No balanço da Defesa Civil de 8/12, a região somava 402 desabrigados, que dependem de abrigo, e 1.290 desalojados, que saíram de casa e foram para outro lugar. Em Capivari, cerca de 1.200 residências tinham sido afetadas.',
      ],
    },
    {
      heading: 'O que foi anunciado para famílias e empresas',
      image: {
        src: '/images/news/chuvas-sp-emergencia-em-10-cidades-auxilio-de-r-1-000-por-familia-detalhe.jpg',
        alt: 'Detalhe da ilustração: decreto com auxílio de R$ 1.000 por família, crédito de R$ 100 milhões e validade de 180 dias.',
        caption: 'Principais medidas anunciadas pelo governo paulista.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'O pacote inclui um auxílio de R$ 1.000 por família para despesas emergenciais, pago com recursos da Secretaria de Desenvolvimento Social. Os textos oficiais consultados não informam as regras de seleção nem a forma de pedir. Por isso, a orientação é procurar a assistência social ou a Defesa Civil da sua prefeitura.',
        'Também foram anunciados R$ 100 milhões em linhas de crédito pelo Desenvolve SP e pelo Banco do Povo, para municípios e população atingida. Juros, prazos e limites não tinham sido detalhados nas páginas consultadas. Crédito é empréstimo e precisa ser devolvido, então vale comparar a parcela com a renda antes de assinar.',
        'Entre as demais medidas estão a ida do Poupatempo móvel às cidades, o reforço de repasses para a saúde e o envio de ajuda humanitária, com cestas básicas, colchões e kits de higiene e limpeza. O programa Bom Prato entregou 1.250 refeições entre 7 e 9/12 em Nova Odessa, Sumaré e Monte Mor.',
      ],
      table: {
        caption: 'Medidas anunciadas para a região atingida',
        columns: ['Medida', 'O que prevê'],
        rows: [
          ['Auxílio emergencial', 'R$ 1.000 por família'],
          ['Crédito', 'R$ 100 milhões no total'],
          ['Decreto de emergência', '10 municípios por 180 dias'],
          ['Alimentação', '1.250 refeições entre 7 e 9/12'],
        ],
      },
    },
    {
      heading: 'Chuva continua em outras partes do estado',
      paragraphs: [
        'Os temporais de 9/12 provocaram alagamentos e interdição de casas em outros municípios. Em Itapetininga, cinco casas foram inundadas. Em Jacareí, foram 12 residências, sem registro de desalojados. Em Ribeirão Pires, duas casas foram interditadas por deslizamento.',
        'A previsão da Defesa Civil para 10/12 é de uma nova frente fria, com chuva ganhando força ao longo do dia e rajadas de vento na faixa leste do estado, onde fica a capital.',
        'Para entender os números de chuva: 1 milímetro equivale a 1 litro de água em cada metro quadrado. O acumulado de 99 mm em 12 horas medido em Valparaíso e Bento de Abreu significa que um telhado de 50 metros quadrados recebeu cerca de 4.950 litros. É água que precisa escoar por calhas e ralos, por isso vale mantê-los limpos.',
      ],
    },
    {
      heading: 'Como se proteger e receber os avisos',
      paragraphs: [
        'Para receber alertas gratuitos por SMS, envie uma mensagem com o seu CEP para o número 40199. Em caso de emergência, ligue 199 para a Defesa Civil ou 193 para o Corpo de Bombeiros.',
        'Não atravesse ruas alagadas, a pé ou de carro, e mantenha distância de rios e córregos. Durante raios, procure um local fechado. Com vento forte, recolha objetos soltos em quintais e varandas.',
        'Quem teve a casa atingida pode fotografar os danos, guardar notas de compras emergenciais e registrar o caso na Defesa Civil do município. Esses documentos ajudam a comprovar a perda em pedidos de atendimento.',
      ],
    },
  ],
  faq: [
    {
      question: 'Quem tem direito ao auxílio de R$ 1.000?',
      answer:
        'O governo anunciou o valor por família atingida para despesas emergenciais, mas os textos consultados não detalham as regras. Procure a assistência social da sua cidade.',
    },
    {
      question: 'A situação de emergência libera o saque do FGTS?',
      answer:
        'As páginas oficiais consultadas não anunciam saque do FGTS. Não conte com esse dinheiro sem um aviso da prefeitura ou da Caixa.',
    },
  ],
  sources: [
    {
      label:
        'Agência SP: situação de emergência em dez cidades atingidas pelas chuvas',
      url: 'https://www.agenciasp.sp.gov.br/defesa-civil/governo-de-sao-paulo-decreta-situacao-de-emergencia-em-dez-cidades-atingidas-pelas-chuvas-nas-regioes-de-campinas-e-piracicaba/',
    },
    {
      label: 'Agência SP: pacote de medidas para a região de Campinas',
      url: 'https://www.agenciasp.sp.gov.br/defesa-civil/governo-de-sp-anuncia-pacote-de-medidas-para-cidades-atingidas-pelas-chuvas-na-regiao-de-campinas/',
    },
    {
      label: 'Agência SP: alertas de temporal e orientações da Defesa Civil',
      url: 'https://www.agenciasp.sp.gov.br/defesa-civil/defesa-civil-envia-51-alertas-de-temporal-nesta-quarta-feira-9-e-mantem-gabinete-especial-da-operacao-el-nino-mobilizado/',
    },
    {
      label: 'Agência Brasil: chuvas deixam moradores desalojados em SP',
      url: 'https://agenciabrasil.ebc.com.br/meio-ambiente/noticia/2026-12/chuvas-deixam-moradores-desalojados-em-municipios-paulistas',
    },
  ],
} as const satisfies NewsDocument;
