import type { NewsDocument } from '../../types';

export const newsRsAvisoCheias16Dezembro = {
  kind: 'news',
  slug: 'rs-aviso-temporais-cheias-ate-16-12-rio-uruguai-inmet-300-mm',
  title:
    'RS tem aviso de temporais e cheias até 16/12, e o Inmet vê mais de 300 mm no Noroeste',
  description:
    'A Defesa Civil gaúcha atualizou o aviso até 23h59 de 16/12, com risco de cheia no rio Uruguai. Veja a chuva prevista até 21/12 e como se proteger.',
  category: 'brasil',
  coverImage: {
    src: '/images/news/rs-aviso-temporais-cheias-ate-16-12-rio-uruguai-inmet-300-mm.jpg',
    alt: 'Ilustração com folha de aviso de cheias, calendário de dezembro com o dia 16 marcado, nuvem com chuva e celular com o número da Defesa Civil.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'thales-xavier',
  publishedAt: '2026-12-15',
  updatedAt: '2026-12-15',
  tags: ['chuva', 'rio-grande-do-sul', 'defesa-civil', 'inmet', 'cheia'],
  featuredCalculators: ['contador-de-dias'],
  highlights: [
    {
      value: '16/12',
      label: 'Aviso vale até 23h59',
      note: 'Começou às 13h de 14/12.',
    },
    {
      value: '+300 mm',
      label: 'Pontos do Noroeste do RS',
      note: 'Previsão do Inmet de 14 a 21/12.',
    },
    {
      value: '30 a 80 mm',
      label: 'Chuva ainda prevista em 14/12',
      note: 'Noroeste, Norte e Nordeste gaúchos.',
    },
  ],
  sections: [
    {
      heading: 'O que a Defesa Civil do RS avisou',
      paragraphs: [
        'A Defesa Civil do Rio Grande do Sul divulgou em 14/12 a terceira atualização do Aviso Hidrometeorológico nº 27/2026. O documento vale das 13h de 14/12 até as 23h59 de 16/12 e reúne três tipos de risco: meteorológico, com temporais, granizo e rajadas de vento que podem passar de 80 km/h; hidrológico, com cheias e alagamentos; e geológico, com deslizamentos e queda de blocos de terra e pedra.',
        'As regiões citadas são Noroeste, Norte, Nordeste, Sul, Costa Doce, Oeste, Campanha, Central e Centro-Leste. Para o Noroeste, o Norte e o Nordeste, o aviso informa que os acumulados de chuva em 14/12 ainda podiam variar de 30 a 80 milímetros ao longo do dia.',
        'Esse aviso é diferente do alerta vermelho de tempestade que valeu até as 9h de 14/12. A novidade é o horizonte mais longo, até 16/12, e a atenção aos rios.',
      ],
    },
    {
      heading: 'O calendário da cheia no rio Uruguai',
      image: {
        src: '/images/news/rs-aviso-temporais-cheias-ate-16-12-rio-uruguai-inmet-300-mm-detalhe.jpg',
        alt: 'Detalhe do aviso com o número, a data final e o rio citado, ao lado do calendário de dezembro com o dia 16 marcado.',
        caption: 'O aviso gaúcho vale até 23h59 de 16/12.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'O aviso traz uma sequência para os rios. Em 15/12, os níveis em Dona Francisca e em Alegrete podem chegar ao limiar de alerta. Em 16/12, as cheias se propagam pelo rio Uruguai, com níveis elevados entre São Borja e Uruguaiana e possibilidade de atingir o limiar de inundação em Porto Mauá.',
        'Limiar é o nível do rio a partir do qual a Defesa Civil considera que há risco para quem mora ou trabalha perto da água. Os municípios que aparecem no texto são pontos de monitoramento, e a lista completa fica no aviso da Defesa Civil estadual.',
      ],
      table: {
        caption: 'Rios em observação, segundo o aviso',
        columns: ['Data', 'Local', 'O que se espera'],
        rows: [
          ['15/12', 'Dona Francisca e Alegrete', 'Possível limiar de alerta'],
          ['16/12', 'São Borja a Uruguaiana', 'Níveis elevados'],
          ['16/12', 'Porto Mauá', 'Possível limiar de inundação'],
        ],
      },
    },
    {
      heading: 'A previsão do Inmet para 14 a 21/12',
      paragraphs: [
        'Segundo o informativo semanal do Inmet, a Região Sul concentra os maiores volumes entre 14/12 e 21/12. Em pontos do Noroeste do Rio Grande do Sul, os acumulados podem passar de 300 milímetros. No Noroeste gaúcho, no Meio-Oeste e no centro de Santa Catarina e no Centro-Sul do Paraná, a previsão é de 100 a 200 milímetros. O litoral do Paraná e de Santa Catarina aparece com 50 a 80 milímetros, e a Campanha e o Sudeste gaúcho, com 20 a 40 milímetros.',
        'Um milímetro de chuva equivale a 1 litro de água em cada metro quadrado. Em um telhado de 80 metros quadrados, 300 milímetros somam 24.000 litros (80 x 300) que precisam escoar por calhas e ralos. Em um terreno de 200 metros quadrados sem drenagem, a mesma chuva soma 60.000 litros.',
        'Os valores são previsões e podem mudar, e nem toda cidade das regiões citadas terá o mesmo volume. Acompanhe os avisos atualizados antes de sair de casa ou de viajar.',
      ],
    },
    {
      heading: 'Como se proteger e onde pedir ajuda',
      paragraphs: [
        'A Defesa Civil orienta permanecer em local seguro durante os temporais, não atravessar áreas alagadas ou vias inundadas, mesmo de carro, e ficar longe de árvores, postes e estruturas durante as rajadas. Quem mora perto de rios deve acompanhar a subida do nível, e quem vive em encostas deve observar rachaduras, árvores ou postes inclinados e movimento de terra.',
        'Em emergência, ligue para a Defesa Civil municipal pelo 199 ou para o Corpo de Bombeiros pelo 193. Para receber alertas gratuitos no celular, envie o CEP da sua região por SMS para o número 40199.',
        'Tenha à mão documentos em saco plástico, remédios de uso contínuo, lanterna e carregador portátil. Se o aviso mandar sair de casa, vá para a casa de parentes ou para o abrigo indicado pelo município.',
      ],
    },
  ],
  faq: [
    {
      question: 'Até quando vale o aviso da Defesa Civil do RS?',
      answer:
        'Até as 23h59 de 16/12/2026, a contar das 13h de 14/12, salvo nova atualização.',
    },
    {
      question: 'Como receber alertas da Defesa Civil no celular?',
      answer:
        'Envie o CEP da sua região por SMS para 40199. O serviço é gratuito.',
    },
    {
      question: 'Quais telefones ligar em uma emergência?',
      answer: 'Defesa Civil no 199 e Corpo de Bombeiros no 193.',
    },
  ],
  sources: [
    {
      label:
        'Governo do RS: Defesa Civil alerta para mais temporais e risco de inundação',
      url: 'https://estado.rs.gov.br/defesa-civil-do-rs-alerta-para-mais-temporais-e-risco-de-inundacao-em-diferentes-regioes-do-estado',
    },
    {
      label: 'NSC Total: Inmet prevê chuva acima de 300 mm no Sul',
      url: 'https://www.nsctotal.com.br/tempo/inmet-preve-chuva-acima-de-300-milimetros-no-sul-em-semana-marcada-por-novo-ciclone-extratropical',
    },
    {
      label: 'Revista Cultivar: Inmet, previsão de 14 a 21 de dezembro de 2026',
      url: 'https://revistacultivar.com.br/noticias/inmet-previsao-do-tempo-entre-os-dias-14-a-21-de-dezembro-de-2026',
    },
    {
      label: 'Inmet: avisos meteorológicos',
      url: 'https://portal.inmet.gov.br/',
    },
  ],
} as const satisfies NewsDocument;
