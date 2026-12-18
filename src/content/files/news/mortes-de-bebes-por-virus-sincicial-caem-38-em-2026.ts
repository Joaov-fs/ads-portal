import type { NewsDocument } from '../../types';

export const newsVsrMortesBebes2026 = {
  kind: 'news',
  slug: 'mortes-de-bebes-por-virus-sincicial-caem-38-em-2026',
  title:
    'Mortes de bebês por vírus sincicial caem 38,6% em 2026; vacina de gestante é no SUS',
  description:
    'Ministério da Saúde registrou 113 mortes em 2026, contra 184 em 2025. Vacina no SUS é indicada a partir da 28ª semana de gestação.',
  category: 'brasil',
  coverImage: {
    alt: 'Ilustração com números da queda de mortes por vírus sincicial, gráfico, frasco de vacina e caderneta da gestante.',
    src: '/images/news/mortes-de-bebes-por-virus-sincicial-caem-38-em-2026.jpg',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'sara-souza',
  publishedAt: '2026-12-17',
  updatedAt: '2026-12-17',
  tags: ['saude', 'vacinacao', 'sus', 'gestante', 'bronquiolite'],
  featuredCalculators: ['contador-de-dias', 'salario-maternidade'],
  highlights: [
    {
      value: '38,6%',
      label: 'Queda nas mortes de bebês',
      note: 'Menores de seis meses.',
    },
    {
      value: '113',
      label: 'Mortes em 2026',
      note: 'Contra 184 em 2025.',
    },
    {
      value: '28ª semana',
      label: 'Início da vacinação',
      note: 'Indicada para gestantes.',
    },
  ],
  sections: [
    {
      heading: 'O que mostram os dados do Ministério da Saúde',
      paragraphs: [
        'As mortes de bebês menores de seis meses associadas ao vírus sincicial respiratório (VSR) caíram 38,6% entre 2025 e 2026. Até a 47ª semana epidemiológica deste ano, o Ministério da Saúde contabilizou 113 mortes no SUS, contra 184 no mesmo período do ano anterior. São 71 óbitos a menos.',
        'Os casos graves no mesmo grupo passaram de 21.068 para 11.766, redução de 44,2%, ou 9.302 casos a menos. Entre crianças de até 4 anos, as mortes recuaram 29,6% e os casos graves, 19,3%.',
        'O VSR é um dos principais causadores de bronquiolite, inflamação das pequenas vias aéreas que atinge principalmente crianças menores de 2 anos. O ministério relaciona a melhora à vacinação de gestantes, iniciada no SUS em dezembro de 2025. Mais de 2,1 milhão de doses já foram aplicadas.',
      ],
      table: {
        caption: 'Bebês menores de 6 meses, até a semana 47',
        columns: ['Indicador', '2025', '2026', 'Variação'],
        rows: [
          ['Mortes', '184', '113', 'queda de 38,6%'],
          ['Casos graves', '21.068', '11.766', 'queda de 44,2%'],
        ],
      },
    },
    {
      heading: 'Quem pode se vacinar e quando',
      paragraphs: [
        'A vacina é indicada para gestantes a partir da 28ª semana de gravidez e está disponível na rede pública. A ideia é que a mãe produza anticorpos e os transfira ao bebê ainda na barriga, protegendo os primeiros meses de vida. Para saber se está no momento certo, procure uma unidade de saúde com a caderneta da gestante.',
        'Um exemplo ajuda a se organizar. A 28ª semana começa depois de 27 semanas completas, ou 189 dias. Contando a partir de uma última menstruação em 1º de julho de 2026, a gestante entra na 28ª semana em 6 de janeiro de 2027. A idade gestacional confirmada no pré-natal, inclusive por ultrassom, é a que vale.',
        'Segundo o ministério, estudos clínicos apontaram eficácia de 81,8% na prevenção de doença respiratória grave nos primeiros 90 dias do bebê. Na rede privada, a vacina pode custar até R$ 1,5 mil, enquanto no SUS a aplicação não tem cobrança.',
      ],
      image: {
        src: '/images/news/mortes-de-bebes-por-virus-sincicial-caem-38-em-2026-detalhe.jpg',
        alt: 'Detalhe do quadro com mortes em 2025 e 2026 e a semana indicada para a vacina.',
        caption: 'A vacina é indicada a partir da 28ª semana de gestação.',
        credit: 'Ilustração: PortalFina',
      },
    },
    {
      heading: 'Bebês prematuros têm outra proteção',
      paragraphs: [
        'Além da vacina da gestante, o SUS oferece o nirsevimabe, um anticorpo aplicado diretamente na criança. Ele é indicado para recém-nascidos prematuros, com até 36 semanas e 6 dias de gestação, e para crianças de até 23 meses com determinadas condições de saúde, como cardiopatias congênitas e doenças pulmonares crônicas.',
        'É uma dose única, com proteção por até seis meses, oferecida principalmente em maternidades e nos Centros de Referência para Imunobiológicos Especiais (CRIE). A equipe da maternidade ou da unidade de saúde avalia se a criança se enquadra.',
      ],
    },
    {
      heading: 'Quando procurar atendimento',
      paragraphs: [
        'A vacinação reduz o risco, mas não elimina a possibilidade de o bebê adoecer. Dificuldade para respirar, chiado, afundamento entre as costelas, lábios arroxeados, recusa para mamar ou sonolência fora do comum pedem atendimento imediato. Em emergência, ligue 192 para o Samu.',
        'Cuidados simples também ajudam: lavar as mãos antes de pegar a criança, evitar contato com pessoas resfriadas e manter o ambiente sem fumaça de cigarro. Para a família, a dica prática é anotar no pré-natal a data em que começa a 28ª semana e levar o cartão de vacinação às consultas.',
      ],
    },
  ],
  faq: [
    {
      question: 'A vacina contra o VSR é paga no SUS?',
      answer:
        'Não. Para gestantes com indicação, a aplicação na rede pública não tem cobrança.',
    },
    {
      question: 'Quem perdeu a 28ª semana ainda pode se vacinar?',
      answer:
        'A indicação é a partir da 28ª semana. Procure a unidade de saúde para avaliar o seu caso.',
    },
  ],
  sources: [
    {
      label:
        'Agência Brasil: mortes de bebês por vírus sincicial caem 38% entre 2025 e 2026',
      url: 'https://agenciabrasil.ebc.com.br/saude/noticia/2026-12/mortes-de-bebes-por-virus-sincicial-cai-38-entre-2025-e-2026',
    },
    {
      label: 'Agência Gov: vacinação de gestantes no SUS e uso do nirsevimabe',
      url: 'https://agenciagov.ebc.com.br/noticias/202607/vacinacao-de-gestantes-no-sus-reduz-pela-metade-os-casos-graves-de-bronquiolite-em-bebes-menores-de-6-meses',
    },
    {
      label: 'Agência Brasil: vacinação de gestantes contra VSR',
      url: 'https://agenciabrasil.ebc.com.br/saude/noticia/2026-05/brasil-vacina-mais-de-1-milhao-de-gestantes-contra-vsr-em-bebes',
    },
  ],
} as const satisfies NewsDocument;
