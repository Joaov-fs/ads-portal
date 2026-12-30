import type { NewsDocument } from '../../types';

export const newsLei15618MotoristasProfissionais = {
  kind: 'news',
  slug: 'lei-15618-sancionada-sem-vetos-motoristas-profissionais-e-agro-carga-acima-do-limite-em-propriedade',
  title:
    'Lei 15.618 é sancionada sem vetos: padrão do fabricante vale para motoristas profissionais',
  description:
    'A lei que muda o Código de Trânsito já vale: o padrão do fabricante vira referência de segurança do motorista e a carga em área rural privada pode passar do limite.',
  category: 'trabalho',
  coverImage: {
    src: '/images/news/lei-15618-sancionada-sem-vetos-motoristas-profissionais-e-agro-carga-acima-do-limite-em-propriedade-foto.jpg',
    alt: 'Caminhão com dois tanques de carga em uma avenida à beira de uma lagoa, sob céu azul.',
    caption: 'Caminhão de carga em avenida de cidade brasileira, em 2018.',
    credit: 'Foto: Moacir Ximenes',
    license: 'CC0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Scania_Brasil.JPG',
  },
  authorId: 'pedro-bueno-salvador',
  publishedAt: '2026-12-30',
  updatedAt: '2026-12-30',
  tags: ['motorista', 'caminhoneiro', 'seguranca-no-trabalho', 'ctb', 'agro'],
  featuredCalculators: ['insalubridade', 'horas-extras'],
  inOneMinute: {
    whatHappened:
      'O presidente Lula sancionou sem vetos o projeto aprovado pelo Senado, e a Lei 15.618 foi publicada no Diário Oficial da União de quarta-feira, 30/12, já em vigor.',
    whatChangesForYou:
      'A lei não cria adicional nem muda o salário do motorista. Ela passa a usar as especificações homologadas do fabricante como referência e libera carga acima do limite das vias públicas em área rural privada.',
    whatComesNext:
      'Empresas e motoristas devem conferir o texto no Diário Oficial e o manual homologado dos veículos. As demais normas de segurança e saúde no trabalho continuam valendo.',
  },
  highlights: [
    {
      value: '21 dias',
      label: 'Do voto no Senado à sanção',
      note: 'O projeto foi aprovado em 8/12 e sancionado em 29/12.',
    },
    {
      value: '2 viagens',
      label: 'No exemplo, em vez de 3',
      note: 'Conta ilustrativa para carga de 120 toneladas dentro da fazenda.',
    },
  ],
  sections: [
    {
      heading: 'O que a Lei 15.618 muda no Código de Trânsito',
      paragraphs: [
        'A Lei 15.618, de 2026, altera o Código de Trânsito Brasileiro (CTB). Segundo a Agência Senado, ela foi publicada no Diário Oficial da União de quarta-feira, 30/12, depois de sancionada sem vetos na terça-feira, 29/12, e já está em vigor.',
        'O texto vem do PL 1.134/2025, do deputado Reginaldo Lopes (PT-MG), com relatoria do senador Laércio Oliveira (PP-SE) no Senado. A notícia anterior do PortalFina tratava da aprovação em plenário. O fato novo é que o projeto agora é lei.',
        'Pela regra, as especificações dos fabricantes, homologadas pela autoridade competente, passam a ser a referência para as características construtivas e técnicas dos veículos. A lei ressalva que isso vale sem prejuízo das demais normas de segurança e saúde no trabalho.',
      ],
    },
    {
      heading: 'Carga acima do limite das vias, só dentro da propriedade rural',
      image: {
        src: '/images/news/lei-15618-sancionada-sem-vetos-motoristas-profissionais-e-agro-carga-acima-do-limite-em-propriedade-detalhe.jpg',
        alt: 'Detalhe de uma carreta com dois tanques de carga atrelados a um cavalo mecânico vermelho.',
        caption:
          'Carreta com dois tanques de carga em via urbana, em 2018: nas vias públicas, os limites de peso continuam valendo.',
        credit: 'Foto: Moacir Ximenes',
        license: 'CC0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Scania_Brasil.JPG',
      },
      paragraphs: [
        'A lei também trata do agronegócio. No transporte de cargas dentro de propriedades rurais, em áreas não abertas à circulação pública, caminhões e máquinas agrícolas podem levar carga acima dos limites das vias públicas, desde que respeitados os limites técnicos dos veículos.',
        'Segundo o relator, sem essa permissão as empresas teriam de dividir a carga em mais viagens. Nas estradas e ruas abertas ao público, os limites de peso do CTB seguem valendo, sem mudança.',
        'Um exemplo ilustrativo, com números inventados só para a conta: se uma fazenda precisa levar 120 toneladas de grãos entre dois pontos internos, um caminhão limitado a 45 toneladas por viagem faria 3 viagens (120 dividido por 45 dá 2,67, arredondado para cima). Se o limite técnico do veículo for de 60 toneladas, são 2 viagens.',
      ],
      table: {
        caption: 'O que muda e o que continua igual',
        columns: ['Ponto', 'Situação'],
        rows: [
          [
            'Parâmetro de segurança',
            'Especificações homologadas do fabricante',
          ],
          ['Normas de segurança e saúde no trabalho', 'Continuam valendo'],
          ['Carga em via pública', 'Limites do CTB continuam'],
          [
            'Carga em área rural privada',
            'Pode passar do limite das vias, até o limite técnico',
          ],
          ['Vigência', 'Imediata, desde a publicação'],
        ],
      },
    },
    {
      heading: 'O que muda para o motorista e para a empresa',
      paragraphs: [
        'Para o motorista empregado, a lei não mexe em salário nem cria adicional. Quando há discussão sobre insalubridade, por ruído ou vibração, o direito depende das normas trabalhistas e da avaliação técnica do ambiente, caso a caso.',
        'Para a empresa e para o autônomo, vale guardar o manual e os documentos de homologação do veículo, além dos registros de manutenção e dos exames ocupacionais. Eles ajudam em fiscalização e em eventual discussão trabalhista.',
        'A matéria da Agência Senado não informa multas, valores nem prazo de adaptação. Quem tiver dúvida sobre um caso concreto deve consultar o texto da lei no Diário Oficial ou o sindicato da categoria.',
      ],
    },
  ],
  faq: [
    {
      question: 'A Lei 15.618 já está valendo?',
      answer:
        'Sim. Ela foi publicada no Diário Oficial da União em 30/12/2026 e, segundo a Agência Senado, já está em vigor.',
    },
    {
      question: 'A lei muda o salário ou cria adicional para motorista?',
      answer:
        'Não. O texto trata do parâmetro técnico de segurança e saúde. Adicionais dependem das normas trabalhistas e de cada caso.',
    },
    {
      question:
        'Caminhão pode levar carga acima do limite em qualquer estrada?',
      answer:
        'Não. A permissão vale só para áreas rurais privadas, não abertas à circulação pública, e dentro dos limites técnicos do veículo.',
    },
  ],
  sources: [
    {
      label:
        'Agência Senado: Novos parâmetros de segurança para motoristas profissionais entram em vigor',
      url: 'https://www12.senado.leg.br/noticias/materias/2026/12/30/novos-parametros-de-seguranca-para-motoristas-profissionais-entram-em-vigor',
    },
    {
      label: 'Planalto: leis ordinárias de 2026',
      url: 'https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/lei/_leis2026.htm',
    },
    {
      label: 'Planalto: Código de Trânsito Brasileiro (Lei 9.503/1997)',
      url: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm',
    },
  ],
} as const satisfies NewsDocument;
