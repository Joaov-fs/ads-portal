import type { NewsDocument } from '../../types';

export const newsTemporalAvisoAmarelo11Estados = {
  kind: 'news',
  slug: 'temporal-inmet-aviso-amarelo-2999-cidades-11-estados-ate-15-12',
  title:
    'Temporal: Inmet põe 2.999 cidades de 11 estados em aviso amarelo até 15/12',
  description:
    'Aviso do Inmet vale de 13/12 a 15/12, com chuva de até 50 mm no dia, ventos de 40 a 60 km/h e granizo. Veja os estados e como se proteger.',
  category: 'brasil',
  coverImage: {
    src: '/images/news/temporal-inmet-aviso-amarelo-2999-cidades-11-estados-ate-15-12.jpg',
    alt: 'Ilustração com quadro de aviso de temporal por estado, nuvem com raio e granizo e calendário de dezembro com os dias 13, 14 e 15 marcados.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'thales-xavier',
  publishedAt: '2026-12-13',
  updatedAt: '2026-12-13',
  tags: ['chuva', 'temporal', 'granizo', 'inmet', 'defesa-civil'],
  featuredCalculators: ['contador-de-dias'],
  highlights: [
    {
      value: '2.999',
      label: 'Cidades em aviso amarelo',
      note: 'Em 11 estados, de 13/12 a 15/12.',
    },
    {
      value: 'Até 50 mm',
      label: 'Chuva prevista no dia',
      note: 'Ou de 20 a 30 milímetros por hora.',
    },
    {
      value: '40 a 60 km/h',
      label: 'Vento previsto',
      note: 'Há chance de queda de granizo.',
    },
    {
      value: '147',
      label: 'Cidades em aviso de calor',
      note: 'Alerta vermelho em 5 estados até 14/12.',
    },
  ],
  sections: [
    {
      heading: 'Onde o aviso vale e até quando',
      paragraphs: [
        'O Instituto Nacional de Meteorologia (Inmet) mantém um aviso amarelo de tempestade para 2.999 cidades de 11 estados, contando o Distrito Federal, entre 13/12 e 15/12. O amarelo é o primeiro dos três níveis do instituto e indica perigo potencial.',
        'Minas Gerais, São Paulo e Rio Grande do Sul somam 1.853 dos municípios da lista, ou cerca de 6 em cada 10. O período mais crítico muda conforme o estado: em São Paulo e no Sul é 13/12, em Goiás é 14/12, e em Minas Gerais, no Rio de Janeiro e no Espírito Santo é 15/12.',
        'Estar em um estado da lista não significa que todas as cidades dele estão incluídas, nem que vai chover o tempo todo. O site de avisos do Inmet mostra a área exata de cada alerta, que pode ser ampliado, rebaixado ou cancelado conforme a previsão muda.',
      ],
      table: {
        caption: 'Cidades em aviso amarelo por estado',
        columns: ['Estado', 'Cidades', 'Dia mais crítico'],
        rows: [
          ['Minas Gerais', '711', '15/12'],
          ['São Paulo', '645', '13/12'],
          ['Rio Grande do Sul', '497', '13/12'],
          ['Paraná', '399', '13/12'],
          ['Santa Catarina', '295', '13/12'],
          ['Goiás', '203', '14/12'],
          ['Rio de Janeiro', '92', '15/12'],
          ['Mato Grosso do Sul', '79', '13/12'],
          ['Espírito Santo', '61', '15/12'],
          ['Mato Grosso', '16', '13/12'],
          ['Distrito Federal', '1', '13/12'],
        ],
      },
    },
    {
      heading: 'O que o aviso amarelo prevê',
      image: {
        src: '/images/news/temporal-inmet-aviso-amarelo-2999-cidades-11-estados-ate-15-12-detalhe.jpg',
        alt: 'Detalhe do quadro de aviso com as cidades por estado e os dias mais críticos.',
        caption:
          'O dia mais crítico muda de um estado para outro entre 13/12 e 15/12.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'A previsão é de chuva de 20 a 30 milímetros por hora, ou de até 50 milímetros no dia, com ventos de 40 a 60 quilômetros por hora e queda de granizo. O risco de corte de energia, estragos em plantações, queda de galhos e alagamentos é considerado baixo, mas existe.',
        'Um milímetro de chuva equivale a 1 litro de água em cada metro quadrado. Em um telhado de 100 metros quadrados, 50 milímetros somam 5.000 litros escoando pelas calhas, o mesmo que cinco caixas d’água de 1.000 litros. Se a calha estiver entupida, essa água pode voltar para o forro.',
        'No Sul, vale acompanhar também os avisos mais graves. Em 12/12, mostramos um aviso laranja, o nível de perigo, para municípios dos três estados na manhã de 14/12. Quando há mais de um alerta para a mesma cidade, siga o de nível mais alto.',
      ],
    },
    {
      heading: 'Calor continua com alerta vermelho em 147 cidades',
      paragraphs: [
        'Enquanto parte do país se prepara para a chuva, outra segue sob calor forte. O alerta vermelho de onda de calor do Inmet, o de grande perigo, cobre 147 cidades em 13/12 e 14/12: 104 na Bahia, 20 em Minas Gerais, 8 em Goiás, 8 no Piauí e 7 no Tocantins.',
        'O aviso indica temperaturas 5 graus acima da média por mais de cinco dias, com risco à saúde. No Piauí, as máximas podem chegar a 41 °C. A recomendação prática é beber água ao longo do dia, evitar sol e esforço físico nas horas mais quentes e observar crianças e idosos. Em caso de emergência de saúde, ligue 192.',
      ],
    },
    {
      heading: 'Como se proteger e quem chamar',
      paragraphs: [
        'Durante rajadas de vento, não se abrigue debaixo de árvores, porque há risco de queda de galhos e de descargas elétricas. Também evite estacionar perto de torres de transmissão e placas de propaganda e não use aparelhos ligados à tomada durante a tempestade.',
        'Não atravesse ruas alagadas a pé ou de carro. Quem mora perto de encostas deve observar rachaduras, árvores ou postes inclinados e água barrenta descendo o morro. Diante desses sinais, saia do imóvel e avise as autoridades.',
        'A Defesa Civil atende pelo telefone 199 e o Corpo de Bombeiros pelo 193. Quem vai pegar estrada ou voar entre 13/12 e 15/12 deve confirmar as condições da via e o horário da viagem antes de sair de casa.',
      ],
    },
  ],
  faq: [
    {
      question: 'Até quando vale o aviso amarelo de tempestade?',
      answer:
        'De 13/12 a 15/12/2026, com o dia mais crítico variando conforme o estado.',
    },
    {
      question: 'Aviso amarelo é o mais grave?',
      answer:
        'Não. A escala do Inmet começa no amarelo, de perigo potencial, passa pelo laranja, de perigo, e chega ao vermelho, de grande perigo.',
    },
    {
      question: 'Quais telefones ligar em uma emergência?',
      answer:
        'Defesa Civil no 199, Corpo de Bombeiros no 193 e SAMU no 192 para emergências de saúde.',
    },
  ],
  sources: [
    {
      label:
        'O Tempo: aviso amarelo de tempestade em quase 3 mil cidades até 15/12',
      url: 'https://www.otempo.com.br/tempo/2026/12/13/tempestades-com-granizo-e-ventos-de-ate-60-km-h-poem-quase-3-mil-cidades-em-alerta-amarelo-ate-terca-15',
    },
    {
      label: 'O Tempo: onda de calor em 147 cidades de 5 estados até 14/12',
      url: 'https://www.otempo.com.br/tempo/2026/12/13/onda-de-calor-castiga-5-estados-e-147-cidades-ate-segunda-14-veja-se-a-sua-esta-em-alerta-vermelho',
    },
    {
      label:
        'Agência Brasil: Inmet publica aviso de temporal para o Sul do país',
      url: 'https://agenciabrasil.ebc.com.br/meio-ambiente/noticia/2026-12/inmet-publica-aviso-meteorologico-de-temporal-para-o-sul-do-pais',
    },
    {
      label: 'Inmet: avisos meteorológicos',
      url: 'https://portal.inmet.gov.br/',
    },
  ],
} as const satisfies NewsDocument;
