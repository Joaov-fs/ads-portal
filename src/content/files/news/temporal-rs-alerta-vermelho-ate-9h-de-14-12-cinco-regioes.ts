import type { NewsDocument } from '../../types';

export const newsTemporalRsAlertaVermelho14Dezembro = {
  kind: 'news',
  slug: 'temporal-rs-alerta-vermelho-ate-9h-de-14-12-cinco-regioes',
  title: 'Temporal no RS: alerta vermelho vale das 21h de 13/12 às 9h de 14/12',
  description:
    'Inmet prevê chuva acima de 100 mm no dia, vento de mais de 100 km/h e granizo em cinco regiões do RS até as 9h de 14/12. Veja como se proteger.',
  category: 'brasil',
  coverImage: {
    src: '/images/news/temporal-rs-alerta-vermelho-ate-9h-de-14-12-cinco-regioes.jpg',
    alt: 'Ilustração com o aviso vermelho do Inmet para o Rio Grande do Sul, nuvem com raio e granizo, celular e calendário com os dias 13 e 14 de dezembro marcados.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'pedro-bueno-salvador',
  publishedAt: '2026-12-13',
  updatedAt: '2026-12-13',
  tags: ['temporal', 'rio-grande-do-sul', 'inmet', 'defesa-civil', 'granizo'],
  featuredCalculators: ['contador-de-dias'],
  highlights: [
    {
      value: '21h às 9h',
      label: 'Vigência do alerta vermelho',
      note: 'Da noite de 13/12 à manhã de 14/12.',
    },
    {
      value: '100 mm',
      label: 'Chuva no dia pode passar disso',
      note: 'Ou mais de 60 milímetros por hora.',
    },
    {
      value: '100 km/h',
      label: 'Vento pode passar disso',
      note: 'Há previsão de granizo.',
    },
    {
      value: '5',
      label: 'Regiões do RS no vermelho',
      note: 'Entre elas a Centro Ocidental, de Santa Maria.',
    },
  ],
  sections: [
    {
      heading: 'Onde o alerta vermelho vale',
      paragraphs: [
        'O Instituto Nacional de Meteorologia (Inmet) emitiu um aviso vermelho de tempestade, o de grande perigo, para parte do Rio Grande do Sul. Ele vale das 21h de 13/12 até as 9h de 14/12, ou seja, atravessa a madrugada, quando é mais difícil perceber a chegada do temporal.',
        'O aviso alcança cinco regiões do estado: Sudoeste, Centro Ocidental, Noroeste, Sudeste e Centro Oriental Rio-grandense. Santa Maria está entre as cidades incluídas. A previsão é de chuva de mais de 60 milímetros por hora ou de mais de 100 milímetros no dia, ventos acima de 100 quilômetros por hora e queda de granizo.',
        'O vermelho é o mais alto dos três níveis do Inmet. Ele indica risco de alagamentos, queda de árvores, estragos em plantações, interrupção de energia e transtornos nas estradas.',
      ],
    },
    {
      heading: 'O que mudou em relação aos avisos anteriores',
      image: {
        src: '/images/news/temporal-rs-alerta-vermelho-ate-9h-de-14-12-cinco-regioes-detalhe.jpg',
        alt: 'Detalhe do quadro do aviso vermelho com horários de início e fim e telefones de emergência.',
        caption:
          'O aviso vermelho começa às 21h de 13/12 e termina às 9h de 14/12.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'Na manhã de 13/12, mostramos um aviso amarelo de tempestade em 11 estados. Antes disso, havia um aviso laranja para o Sul na manhã de 14/12. A novidade é o nível vermelho em áreas do Rio Grande do Sul, com vento e chuva mais fortes do que nos alertas anteriores.',
        'Os avisos convivem. Quem está fora das cinco regiões do vermelho ainda pode estar em uma área laranja ou amarela. Quando há mais de um alerta para a mesma cidade, siga o de nível mais alto e confira a área exata no site de avisos do Inmet, porque o instituto pode ampliar, rebaixar ou cancelar o aviso.',
      ],
      table: {
        caption: 'Avisos de tempestade do Inmet em 13/12 e 14/12',
        columns: ['Nível', 'Onde', 'Validade', 'Previsão'],
        rows: [
          [
            'Vermelho',
            'Cinco regiões do RS',
            '21h de 13/12 às 9h de 14/12',
            'Acima de 100 mm no dia e 100 km/h',
          ],
          [
            'Laranja',
            'RS e partes de SC e PR',
            'Até 23h59 de 13/12',
            'Até 100 mm no dia e 100 km/h',
          ],
          [
            'Amarelo',
            'Região Sul e partes de SP e MS',
            'Até 23h59 de 14/12',
            'Até 50 mm no dia e 60 km/h',
          ],
        ],
      },
    },
    {
      heading: 'Quanta água 100 milímetros representam',
      paragraphs: [
        'Um milímetro de chuva equivale a 1 litro de água em cada metro quadrado. Com 100 milímetros, um telhado de 100 metros quadrados recebe 10.000 litros, o mesmo que dez caixas d’água de 1.000 litros. Se as calhas e os ralos estiverem entupidos, parte dessa água pode voltar para dentro de casa.',
        'A Defesa Civil do estado já havia informado, em 11/12, que há previsão de chuva na maior parte do território gaúcho em 13/12 e 14/12, com risco de alagamentos e cheias e níveis de atenção e de alerta para rios da metade norte. Quem mora perto de rios e arroios deve acompanhar o nível da água mesmo depois que a chuva perder força.',
      ],
    },
    {
      heading: 'Como se proteger durante a madrugada',
      paragraphs: [
        'Antes de dormir, recolha objetos que o vento possa arrastar, feche portas e janelas, deixe o celular carregado e separe documentos e remédios de uso contínuo em um local alto e de fácil acesso. Se possível, desligue os aparelhos elétricos e o quadro geral de energia durante a tempestade.',
        'Não se abrigue debaixo de árvores e não estacione perto de torres de transmissão ou placas de propaganda. Não atravesse ruas, pontes ou passagens alagadas, a pé ou de carro. Se precisar pegar estrada na manhã de 14/12, confirme as condições da via antes de sair.',
        'Em caso de emergência, ligue para a Defesa Civil no 199 ou para o Corpo de Bombeiros no 193. Para emergências de saúde, o telefone é o 192. Fio caído deve ser tratado como energizado: mantenha distância e avise a distribuidora de energia.',
      ],
    },
  ],
  faq: [
    {
      question: 'Até quando vale o alerta vermelho no Rio Grande do Sul?',
      answer: 'Das 21h de 13/12 às 9h de 14/12/2026.',
    },
    {
      question: 'Quais regiões estão no alerta vermelho?',
      answer:
        'Sudoeste, Centro Ocidental, Noroeste, Sudeste e Centro Oriental Rio-grandense.',
    },
    {
      question: 'Quais telefones ligar em uma emergência?',
      answer:
        'Defesa Civil no 199, Corpo de Bombeiros no 193 e SAMU no 192 para emergências de saúde.',
    },
  ],
  sources: [
    {
      label: 'Sampi: Inmet emite alerta de grande perigo para tempestades',
      url: 'https://sampi.net.br/nacional/noticias/3025070/brasil-e-mundo/2026/12/inmet-emite-alerta-de-grande-perigo-para-tempestades-no-brasil',
    },
    {
      label: 'O Tempo: alerta vermelho de tempestade em Santa Maria e região',
      url: 'https://www.otempo.com.br/tempo/2026/12/13/alerta-vermelho-de-tempestade-em-santa-maria-e-regiao-ventos-de-100-km-h-e-granizo-inmet-emite-aviso',
    },
    {
      label: 'Defesa Civil do RS: condições hidrológicas para os próximos dias',
      url: 'https://www.defesacivil.rs.gov.br/centro-de-monitoramento-da-defesa-civil-atualiza-as-condicoes-hidrologicas-para-os-proximos-dias-6b1c21f93d982',
    },
    {
      label: 'Inmet: avisos meteorológicos',
      url: 'https://portal.inmet.gov.br/',
    },
  ],
} as const satisfies NewsDocument;
