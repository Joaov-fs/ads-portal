import type { NewsDocument } from '../../types';

export const newsAmazoniaQueimadasNovembro2026 = {
  kind: 'news',
  slug: 'amazonia-pior-novembro-queimadas-em-22-anos-areas-embargadas',
  title:
    'Amazônia tem o pior novembro de queimadas em 22 anos e Amapá está todo em emergência',
  description:
    'Foram 21.638 focos em novembro na Amazônia. Os 16 municípios do Amapá estão em emergência e o governo diz que vai embargar áreas queimadas.',
  category: 'brasil',
  coverImage: {
    src: '/images/news/amazonia-pior-novembro-queimadas-em-22-anos-areas-embargadas.jpg',
    alt: 'Quadro com focos de queimadas na Amazônia, gráfico, calendário de novembro, etiqueta de áreas embargadas e lupa.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'sara-souza',
  publishedAt: '2026-12-03',
  updatedAt: '2026-12-03',
  tags: ['amazonia', 'queimadas', 'amapa', 'para', 'saude'],
  featuredCalculators: ['porcentagem', 'contador-de-dias'],
  highlights: [
    {
      value: '21.638',
      label: 'Focos em novembro na Amazônia',
      note: 'Maior número para o mês em 22 anos.',
    },
    {
      value: '70.125',
      label: 'Focos na Amazônia em 2026',
      note: 'Em todo o ano de 2025 foram 43.131.',
    },
    {
      value: '16',
      label: 'Municípios do Amapá em emergência',
      note: 'São todos os municípios do estado.',
    },
  ],
  sections: [
    {
      heading: 'O que mostram os dados de novembro',
      paragraphs: [
        'A Amazônia registrou 21.638 focos de queimadas em novembro, segundo o Instituto Nacional de Pesquisas Espaciais (Inpe). É o maior número para um mês de novembro em 22 anos e o terceiro pior da série iniciada em 1998, atrás apenas de 2004, com 26.424 focos, e 2002, com 23.660.',
        'O acumulado de 2026 já chega a 70.125 focos no bioma, acima dos 43.131 de todo o ano de 2025. O comportamento é fora do comum: normalmente o pico ocorre em agosto e setembro e os focos caem a partir de outubro. Neste ano, a curva subiu até novembro. A redução das chuvas e a seca mais intensa, associadas ao El Niño forte, favorecem o fogo.',
        'O Pará concentrou a maior parte dos registros do mês, com 14.582 focos, e nove dos dez municípios mais atingidos ficam no estado. Portel liderou, com 1.250, seguido de Almeirim, com 1.231. Mazagão, no Amapá, aparece na lista com 485.',
      ],
    },
    {
      heading: 'Emergência no Amapá, no Amazonas e no Pará',
      image: {
        src: '/images/news/amazonia-pior-novembro-queimadas-em-22-anos-areas-embargadas-detalhe.jpg',
        alt: 'Detalhe do quadro com os focos de queimadas de novembro e do ano.',
        caption: 'Os números do Inpe sobre queimadas na Amazônia em 2026.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'Os 16 municípios do Amapá estão em situação de emergência por causa dos incêndios e da estiagem. Oiapoque, Mazagão, Vitória do Jari e Laranjal do Jari estão entre os mais afetados. Em 2026, o estado soma mais de 3,2 mil focos ativos, contra 765 no mesmo período de 2025, uma alta de 325%.',
        'No Amazonas, 38 municípios têm reconhecimento federal de emergência por incêndios florestais. No Pará, 103 municípios declararam emergência pelo fogo. Em Santarém (PA), a medida vale até maio de 2027, e os casos de intoxicação por fumaça chegaram a 218 no ano, sendo 38 registrados em um único dia, 30/11.',
        'O Ministério da Integração e do Desenvolvimento Regional aprovou R$ 65 milhões para assistência humanitária no Amapá, no Amazonas e no Pará. Para o Amapá, o governo federal também aprovou 18 planos de ação emergencial, que somam R$ 19 milhões para logística, aeronaves, ferramentas e equipamentos de proteção dos brigadistas.',
      ],
      table: {
        caption: 'Recursos anunciados para o combate e a assistência',
        columns: ['Destino', 'Valor'],
        rows: [
          [
            'Assistência humanitária no Amapá, Amazonas e Pará',
            'R$ 65 milhões',
          ],
          ['18 planos de ação emergencial no Amapá', 'R$ 19 milhões'],
          [
            'Fundo Amazônia ao ICMBio, em 154 unidades de conservação',
            'R$ 94 milhões',
          ],
        ],
      },
    },
    {
      heading: 'Áreas queimadas serão embargadas',
      paragraphs: [
        'Em visita de uma comitiva de ministros a Santarém, em 1º/12, o Ministério do Meio Ambiente informou que Ibama e ICMBio estão embargando áreas atingidas pelos incêndios, para que sejam restauradas e não possam ser exploradas economicamente. O uso dessas áreas deverá ser monitorado e punido. Autoridades federais e estaduais investigam a possível origem criminosa de incêndios.',
        'O Fundo Amazônia vai destinar cerca de R$ 94 milhões ao ICMBio para prevenir e combater o fogo em 154 unidades de conservação federais. Em uma média simples, só para dar a dimensão, isso equivale a cerca de R$ 610 mil por unidade. A divisão real dos recursos não segue necessariamente essa conta.',
        'O Ministério Público Federal também entrou na Justiça, em 30/11, para cobrar resposta às queimadas, com ação que cita a União, órgãos federais, o estado do Pará e 28 prefeituras.',
      ],
    },
    {
      heading: 'Como se proteger da fumaça e a quem recorrer',
      paragraphs: [
        'Quem está em região com muita fumaça deve reduzir atividades físicas ao ar livre, manter portas e janelas fechadas nos horários de maior concentração e beber água com frequência. Crianças, idosos, gestantes e pessoas com asma ou doenças do coração precisam de atenção redobrada.',
        'Falta de ar, chiado no peito, dor no peito, tontura ou confusão mental são motivos para procurar atendimento de saúde sem demora. Em urgências, ligue para o Samu, no 192. Ao ver um foco de incêndio, acione o Corpo de Bombeiros, no 193, e não tente combater chamas grandes por conta própria.',
        'Produtores e moradores devem consultar o órgão ambiental do estado antes de usar fogo em qualquer manejo. Queima sem autorização pode gerar multa, embargo da área e responsabilização criminal.',
      ],
    },
  ],
  faq: [
    {
      question: 'Por que as queimadas aumentaram em novembro de 2026?',
      answer:
        'A chuva reduzida e a seca mais intensa, associadas ao El Niño forte, favorecem o fogo. Autoridades também investigam a origem criminosa de parte dos incêndios.',
    },
    {
      question: 'O que significa embargar uma área queimada?',
      answer:
        'É proibir o uso econômico do local, que deve ficar disponível para restauração. Segundo o governo, o descumprimento será punido.',
    },
    {
      question: 'Para onde ligar ao ver um incêndio?',
      answer:
        'Para o Corpo de Bombeiros, no 193. Se alguém passar mal com a fumaça, o Samu atende no 192.',
    },
  ],
  sources: [
    {
      label:
        'Agência Brasil: Amazônia tem o pior mês de novembro em queimadas em 22 anos',
      url: 'https://agenciabrasil.ebc.com.br/meio-ambiente/noticia/2026-12/queimadas-amazonia-tem-o-pior-mes-de-novembro-em-22-anos',
    },
    {
      label: 'Agência Brasil: Áreas queimadas na Amazônia serão embargadas',
      url: 'https://agenciabrasil.ebc.com.br/meio-ambiente/noticia/2026-12/areas-queimadas-na-amazonia-serao-embargadas-para-evitar-uso-economico',
    },
    {
      label:
        'Radioagência Nacional: Amapá decreta emergência nos 16 municípios devido às queimadas',
      url: 'https://agenciabrasil.ebc.com.br/radioagencia-nacional/geral/audio/2026-12/amapa-decreta-emergencia-nos-16-municipios-devido-queimadas',
    },
    {
      label: 'Inpe: Programa Queimadas',
      url: 'https://terrabrasilis.dpi.inpe.br/queimadas/portal/',
    },
  ],
} as const satisfies NewsDocument;
