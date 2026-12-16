import type { NewsDocument } from '../../types';

export const newsTemporalLaranja16Dezembro = {
  kind: 'news',
  slug: 'temporal-inmet-alerta-laranja-16-12-sp-mg-rj-pr',
  title:
    'Inmet: alerta laranja de temporal em SP, MG, RJ e PR em 16/12, com granizo',
  description:
    'Aviso prevê até 100 mm de chuva no dia, vento de até 100 km/h e granizo. Veja os estados, o horário na capital paulista e como se proteger.',
  category: 'brasil',
  coverImage: {
    src: '/images/news/temporal-inmet-alerta-laranja-16-12-sp-mg-rj-pr.jpg',
    alt: 'Ilustração com um aviso de tempestade em nível laranja, calendário com o dia 16/12 marcado e celular com nuvem e raio.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'thales-xavier',
  publishedAt: '2026-12-16',
  updatedAt: '2026-12-16',
  tags: ['chuva', 'temporal', 'granizo', 'inmet', 'defesa-civil'],
  featuredCalculators: ['contador-de-dias'],
  highlights: [
    {
      value: '100 km/h',
      label: 'Rajadas de vento previstas',
      note: 'No nível laranja, em 16/12.',
    },
    {
      value: '100 mm',
      label: 'Chuva possível no dia',
      note: 'Faixa de 50 a 100 mm.',
    },
    {
      value: '199',
      label: 'Telefone da Defesa Civil',
      note: 'Bombeiros atendem no 193.',
    },
  ],
  sections: [
    {
      heading: 'Onde o alerta laranja vale em 16/12',
      paragraphs: [
        'O Instituto Nacional de Meteorologia (Inmet) emitiu alerta laranja de tempestade para mais de 1.100 cidades na quarta-feira, 16/12. A área inclui partes de São Paulo, Minas Gerais, Rio de Janeiro, Paraná, Espírito Santo, Goiás e Mato Grosso do Sul.',
        'As contagens publicadas variam conforme o horário da consulta, porque o Inmet pode ampliar ou reduzir a área ao longo do dia. Por isso, o mais seguro é procurar o nome da sua cidade no mapa oficial de avisos, em vez de olhar apenas o estado.',
        'Laranja é o nível de perigo, acima do amarelo, que indica perigo potencial, e abaixo do vermelho, de grande perigo. Ele não significa que todas as cidades listadas terão granizo ou estragos, mas pede atenção redobrada.',
      ],
    },
    {
      heading: 'Quanto pode chover e qual a força do vento',
      image: {
        src: '/images/news/temporal-inmet-alerta-laranja-16-12-sp-mg-rj-pr-detalhe.jpg',
        alt: 'Detalhe do aviso ilustrado com chuva de 30 a 60 mm por hora, vento de 60 a 100 km/h e granizo.',
        caption: 'Os volumes previstos no alerta laranja.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'O aviso prevê chuva de 30 a 60 mm por hora, ou de 50 a 100 mm no dia, com ventos de 60 a 100 km/h e possibilidade de granizo. Há risco de corte de energia, queda de árvores, alagamentos e perdas em plantações.',
        'Para ter uma ideia, 1 mm de chuva equivale a 1 litro de água em cada metro quadrado. Uma chuva de 50 mm sobre um telhado de 80 metros quadrados joga cerca de 4 mil litros nas calhas. Folhas e lixo acumulados podem fazer essa água voltar para dentro de casa.',
        'Além do laranja, há um alerta amarelo mais amplo, para 3.511 cidades de 17 estados, de 16/12 a 19/12. Nesse nível, a previsão é de 20 a 30 mm por hora, ou até 50 mm no dia, com vento de 40 a 60 km/h e granizo.',
      ],
      table: {
        caption: 'Diferença entre os dois níveis de aviso',
        columns: ['Item', 'Amarelo', 'Laranja'],
        rows: [
          ['Chuva por hora', '20 a 30 mm', '30 a 60 mm'],
          ['Chuva no dia', 'Até 50 mm', '50 a 100 mm'],
          ['Vento', '40 a 60 km/h', '60 a 100 km/h'],
          ['Granizo', 'Possível', 'Possível'],
        ],
      },
    },
    {
      heading: 'Na capital paulista, atenção a partir do meio-dia',
      paragraphs: [
        'Na cidade de São Paulo, o alerta laranja vale das 12h às 23h59 de 16/12. Para 17/12, a previsão é de alerta amarelo durante todo o dia. A Defesa Civil estadual indica acumulados de até 100 mm em algumas localidades entre os dois dias.',
        'O solo já recebeu bastante água: até 15/12, a capital somava 127,5 mm em dezembro, ou 69,3% dos 184 mm esperados para o mês inteiro, segundo dados do Centro de Gerenciamento de Emergências. Na noite de 14/12, enxurradas deixaram vítimas na cidade.',
        'Quem depende de transporte deve considerar sair mais cedo, evitar trajetos por vias que costumam alagar e avisar a família sobre o caminho. Trabalhadores ao ar livre e motociclistas precisam de um abrigo seguro quando começarem os raios.',
      ],
    },
    {
      heading: 'O que fazer antes e durante o temporal',
      paragraphs: [
        'Antes da chuva, limpe calhas e ralos, recolha objetos soltos da varanda, carregue o celular e separe documentos e remédios em um saco fechado. Para receber avisos da Defesa Civil por SMS, envie o CEP da sua casa para o número 40199.',
        'Durante a tempestade, não se abrigue sob árvores, não estacione perto de torres, postes ou placas de propaganda e mantenha distância de fios caídos. Não atravesse ruas alagadas a pé ou de carro. Se possível, desligue aparelhos da tomada e o quadro geral de energia.',
        'Quem mora em encosta deve observar rachaduras, portas que passam a emperrar, postes inclinados e água barrenta descendo do morro. Ao notar esses sinais, saia do local e ligue para a Defesa Civil, no 199, ou para os Bombeiros, no 193.',
        'Se houver prejuízo com queda de energia, anote o horário da interrupção, fotografe os aparelhos danificados e registre o protocolo na distribuidora. Esses registros ajudam no pedido de ressarcimento. Quem tem seguro residencial deve conferir se a apólice cobre vendaval, granizo e alagamento, porque as coberturas variam de contrato para contrato.',
      ],
    },
  ],
  faq: [
    {
      question:
        'Alerta laranja significa que vai cair granizo na minha cidade?',
      answer:
        'Não necessariamente. Indica que há condição para chuva intensa, vento forte e granizo na área do aviso.',
    },
    {
      question: 'Como receber os avisos da Defesa Civil no celular?',
      answer: 'Envie um SMS com o CEP da sua residência para o número 40199.',
    },
  ],
  sources: [
    {
      label:
        'O Tempo: tempestade com granizo atinge 1.354 cidades sob alerta laranja',
      url: 'https://otempo.com.br/tempo/2026/12/16/tempestade-com-granizo-atinge-1-354-cidades-sob-alerta-laranja-e-nem-todas-ficam-com-o-mesmo-risco',
    },
    {
      label:
        'Revista Fórum: alerta laranja de tempestade do Inmet para 16 de dezembro',
      url: 'https://revistaforum.com.br/clima/alerta-tempestade-sao-paulo-16-12-2026',
    },
    {
      label:
        'São Paulo Agora: frente fria traz risco de temporais à capital paulista',
      url: 'https://spagora.com.br/cotidiano/clima/frente-fria-sp-temporais-16-17-dezembro-2026',
    },
    {
      label: 'Inmet: avisos meteorológicos',
      url: 'https://portal.inmet.gov.br/',
    },
  ],
} as const satisfies NewsDocument;
