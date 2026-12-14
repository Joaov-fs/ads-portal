import type { NewsDocument } from '../../types';

export const newsItrCalamidadeLei15574 = {
  kind: 'news',
  slug: 'itr-2027-calamidade-publica-lei-15574-area-considerada-utilizada',
  title:
    'ITR: lei nova trata área rural atingida por calamidade como utilizada no cálculo do imposto',
  description:
    'A Lei 15.574 vale para quem perdeu safra ou pasto em calamidade decretada no ano anterior ao imposto. Veja o efeito na alíquota do ITR.',
  category: 'economia',
  coverImage: {
    src: '/images/news/itr-2027-calamidade-publica-lei-15574-area-considerada-utilizada.jpg',
    alt: 'Mapa de propriedade rural com área alagada, documento da Lei 15.574 e calculadora.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'pedro-bueno-salvador',
  publishedAt: '2026-12-13',
  updatedAt: '2026-12-13',
  tags: ['economia', 'impostos', 'itr', 'agro', 'calamidade'],
  featuredCalculators: ['porcentagem'],
  highlights: [
    {
      value: '15.574',
      label: 'Número da lei',
      note: 'Publicada no Diário Oficial em 7/12.',
    },
    {
      value: '0,03% a 20%',
      label: 'Alíquotas do ITR',
      note: 'Variam com a área total e o grau de utilização.',
    },
    {
      value: '1º de janeiro',
      label: 'Fato gerador',
      note: 'Data que define o ITR de cada ano.',
    },
  ],
  sections: [
    {
      heading: 'O que diz a nova lei',
      paragraphs: [
        'O presidente Lula sancionou a Lei 15.574, de 2026, publicada no Diário Oficial da União em 7/12. Ela altera a Lei 9.393, de 1996, que regula o Imposto sobre a Propriedade Territorial Rural (ITR).',
        'Pelo texto, a área de imóveis rurais situada em local atingido por calamidade pública, que resulte em frustração de safra ou destruição de pastagem, é considerada efetivamente utilizada. A calamidade precisa ter sido decretada pelo poder público no ano anterior ao do fato gerador do imposto, e os prejuízos precisam ser comprovados.',
        'A lei antiga já previa o tratamento para áreas em calamidade. A nova redação deixa expresso que o decreto deve ser do ano anterior. Como o fato gerador do ITR é 1º de janeiro, uma calamidade decretada em 2026 é a que pode contar para o ITR de 2027.',
        'O projeto nasceu no Senado em 2010, de autoria do então senador Antônio Carlos Valadares, passou pela Câmara e foi à sanção depois de aprovado na Comissão de Constituição e Justiça, em junho de 2026.',
      ],
    },
    {
      heading: 'Por que o grau de utilização muda o imposto',
      image: {
        src: '/images/news/itr-2027-calamidade-publica-lei-15574-area-considerada-utilizada-detalhe.jpg',
        alt: 'Detalhe do mapa da propriedade com a área atingida destacada.',
        caption:
          'Área com safra frustrada pode contar como utilizada no cálculo.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'O ITR não usa uma alíquota única. Ela depende de duas coisas: o tamanho total do imóvel e o grau de utilização, que é o percentual da área aproveitável efetivamente usada. Quanto mais terra é aproveitada, menor a alíquota.',
        'É por isso que uma enchente, uma seca ou outro desastre pesa no imposto. Se a área perdida deixasse de contar como usada, o grau de utilização cairia e a propriedade poderia pular para uma faixa bem mais cara, justamente no ano seguinte ao prejuízo.',
        'A tabela abaixo mostra as alíquotas para um imóvel com área total maior que 200 e até 500 hectares, conforme o anexo da Lei 9.393.',
      ],
      table: {
        caption: 'ITR para imóveis de mais de 200 até 500 hectares',
        columns: ['Grau de utilização', 'Alíquota anual'],
        rows: [
          ['Maior que 80%', '0,10%'],
          ['Maior que 65% até 80%', '0,60%'],
          ['Maior que 50% até 65%', '1,30%'],
          ['Maior que 30% até 50%', '2,30%'],
          ['Até 30%', '3,30%'],
        ],
      },
    },
    {
      heading: 'Exemplo em reais',
      paragraphs: [
        'Imagine um imóvel de 300 hectares, com 250 hectares aproveitáveis e valor da terra nua tributável de R$ 3 milhões. Valor da terra nua é o preço do solo, sem construções, lavouras e pastagens plantadas. Os números são hipotéticos.',
        'Se apenas 100 hectares contassem como utilizados, o grau de utilização seria de 40%. A alíquota ficaria em 2,30% e o ITR, em R$ 69 mil no ano.',
        'Agora suponha que outros 110 hectares, onde a safra foi frustrada por uma calamidade decretada no ano anterior, sejam considerados utilizados. A área usada vai a 210 hectares, ou 84% da aproveitável. A alíquota cai para 0,10% e o imposto passa a R$ 3 mil, uma diferença de R$ 66 mil.',
        'O tamanho do efeito muda muito de um imóvel para outro. Em propriedades pequenas ou que já tinham utilização alta nas demais áreas, a diferença pode ser pequena ou nenhuma.',
      ],
    },
    {
      heading: 'O que o produtor precisa guardar',
      paragraphs: [
        'A lei não dá isenção, não muda a tabela de alíquotas e não vale só porque houve chuva forte ou estiagem. É preciso que exista o decreto de calamidade pública, que o imóvel esteja na área atingida e que haja frustração de safra ou destruição de pastagem.',
        'Vale reunir desde já o decreto publicado, laudos técnicos, fotos com data, notas de compra de insumos, comunicação de perda ao seguro rural e registros de produção. Esses papéis ajudam a comprovar o prejuízo caso a Receita Federal peça explicações.',
        'Também convém separar no mapa da propriedade a área atingida das demais, com o tamanho em hectares, porque é esse número que entra na conta do grau de utilização. Em caso de dúvida sobre como preencher a declaração, consulte um contador ou a Receita Federal antes do envio.',
      ],
    },
  ],
  faq: [
    {
      question: 'A lei zera o ITR de quem foi atingido?',
      answer:
        'Não. Ela faz a área atingida contar como utilizada no cálculo, o que pode reduzir a alíquota, mas o imposto continua sendo cobrado.',
    },
    {
      question: 'Uma calamidade de 2026 vale para qual ITR?',
      answer:
        'Pela regra do ano anterior ao fato gerador, para o ITR com fato gerador em 1º de janeiro de 2027.',
    },
  ],
  sources: [
    {
      label: 'Agência Senado: lei altera cálculo do ITR em calamidade pública',
      url: 'https://www12.senado.leg.br/noticias/materias/2026/12/08/lei-altera-calculo-do-itr-para-imoveis-rurais-atingidos-por-calamidade-publica',
    },
    {
      label: 'Agência Câmara: ITR para imóveis atingidos por calamidade',
      url: 'https://www.camara.leg.br/noticias/1327078-lei-altera-calculo-do-itr-para-imoveis-rurais-atingidos-por-calamidade-publica',
    },
    {
      label: 'Planalto: Lei 9.393/1996, regras e alíquotas do ITR',
      url: 'https://www.planalto.gov.br/ccivil_03/leis/l9393.htm',
    },
  ],
} as const satisfies NewsDocument;
