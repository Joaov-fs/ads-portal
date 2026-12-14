import type { NewsDocument } from '../../types';

export const newsTemporalLaranja15Dezembro = {
  kind: 'news',
  slug: 'temporal-inmet-alerta-laranja-15-12-872-cidades-pr-sc-sp-ms',
  title:
    'Temporal em 15/12: Inmet põe 872 cidades de PR, SC, SP e MS em alerta laranja',
  description:
    'Aviso vale das 0h às 23h59 de 15/12, com ventos de até 100 km/h, granizo e chuva de até 100 mm no dia. Veja como se preparar.',
  category: 'brasil',
  coverImage: {
    src: '/images/news/temporal-inmet-alerta-laranja-15-12-872-cidades-pr-sc-sp-ms.jpg',
    alt: 'Ilustração com folha de aviso de tempestade, calendário de dezembro com o dia 15 marcado, nuvem com raio e celular com o número da Defesa Civil.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'pedro-bueno-salvador',
  publishedAt: '2026-12-14',
  updatedAt: '2026-12-14',
  tags: ['chuva', 'temporal', 'granizo', 'inmet', 'defesa-civil'],
  featuredCalculators: ['contador-de-dias'],
  highlights: [
    {
      value: '872',
      label: 'Cidades em alerta laranja',
      note: 'No PR, em SC, em SP e em MS.',
    },
    {
      value: '15/12',
      label: 'Dia de validade do aviso',
      note: 'Das 0h às 23h59.',
    },
    {
      value: '100 km/h',
      label: 'Vento que pode chegar',
      note: 'A faixa prevista começa em 60 km/h.',
    },
    {
      value: 'Até 100 mm',
      label: 'Chuva prevista no dia',
      note: 'Ou de 30 a 60 milímetros por hora.',
    },
  ],
  sections: [
    {
      heading: 'Onde o alerta vale em 15/12',
      paragraphs: [
        'O Instituto Nacional de Meteorologia (Inmet) emitiu um alerta laranja de tempestade para 872 municípios do Paraná, de Santa Catarina, de São Paulo e de Mato Grosso do Sul. O aviso começa à 0h e termina às 23h59 de 15/12.',
        'Entre as capitais, Curitiba, Florianópolis e Campo Grande estão na área de risco. Estar em um dos quatro estados não significa que a sua cidade entrou na lista: o aviso cobre regiões específicas, que podem ser consultadas no site do Inmet.',
        'O alerta amplia o cenário para o Sudeste e o Centro-Oeste em relação ao aviso laranja da manhã de 14/12, concentrado no Rio Grande do Sul, em Santa Catarina e no Paraná. Em 15/12, o Rio Grande do Sul não aparece entre os estados citados, e São Paulo e Mato Grosso do Sul entram na lista.',
      ],
    },
    {
      heading: 'O que pode acontecer',
      image: {
        src: '/images/news/temporal-inmet-alerta-laranja-15-12-872-cidades-pr-sc-sp-ms-detalhe.jpg',
        alt: 'Detalhe do aviso de tempestade com nível laranja, número de cidades, vento e chuva, ao lado do calendário.',
        caption: 'O aviso laranja vale durante todo o dia 15/12.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'A previsão é de chuva de 30 a 60 milímetros por hora, ou de 50 a 100 milímetros no dia, com ventos intensos de 60 a 100 quilômetros por hora e queda de granizo. Há risco de corte de energia elétrica, estragos em plantações, queda de árvores e alagamentos.',
        'Um milímetro de chuva equivale a 1 litro de água em cada metro quadrado. Em um telhado de 80 metros quadrados, 100 milímetros somam 8.000 litros escoando pelas calhas. Folhas e entulho no caminho podem fazer a água voltar para dentro de casa, por isso vale limpar calhas e ralos antes da chuva começar.',
        'O laranja é o segundo dos três níveis de aviso do Inmet e indica perigo. Abaixo dele está o amarelo, de perigo potencial, e acima o vermelho, de grande perigo. O instituto pode ampliar, rebaixar ou cancelar um aviso conforme a previsão muda, então confira a situação na manhã de 15/12.',
      ],
      table: {
        caption: 'Níveis de aviso do Inmet',
        columns: ['Cor', 'Nível', 'O que fazer'],
        rows: [
          ['Amarelo', 'Perigo potencial', 'Acompanhar as atualizações'],
          ['Laranja', 'Perigo', 'Preparar a casa e evitar exposição'],
          ['Vermelho', 'Grande perigo', 'Seguir a Defesa Civil'],
        ],
      },
    },
    {
      heading: 'Como se proteger antes e durante o temporal',
      paragraphs: [
        'Antes da chuva, recolha objetos soltos de varandas e quintais, feche bem janelas e deixe o celular carregado. Documentos importantes podem ficar em um saco plástico, em lugar alto, principalmente em áreas que já alagaram.',
        'Durante rajadas de vento, não se abrigue debaixo de árvores, porque há risco de queda de galhos e de descargas elétricas. Se possível, desligue da tomada os aparelhos elétricos e o quadro geral de energia.',
        'Não atravesse ruas alagadas a pé ou de carro, já que a água pode esconder buracos e ter correnteza. Quem mora perto de encostas deve observar rachaduras, postes ou árvores inclinados e água barrenta descendo o morro. Diante desses sinais, saia do imóvel e avise as autoridades.',
      ],
    },
    {
      heading: 'Telefones úteis e quem vai viajar',
      paragraphs: [
        'A Defesa Civil atende pelo telefone 199 e o Corpo de Bombeiros pelo 193. Em emergência de saúde, o número do SAMU é o 192. Fios caídos na rua devem ser tratados como energizados: mantenha distância e ligue para a distribuidora de energia.',
        'Quem tem viagem de carro, ônibus ou avião em 15/12 nesses estados deve confirmar as condições da estrada ou o status do voo antes de sair de casa. Também vale combinar com a família um ponto de contato caso falte luz ou sinal de celular.',
      ],
    },
  ],
  faq: [
    {
      question: 'Até que horas vale o alerta laranja de 15/12?',
      answer: 'Das 0h às 23h59 de 15/12/2026, salvo mudança feita pelo Inmet.',
    },
    {
      question: 'Todas as cidades dos quatro estados estão no aviso?',
      answer:
        'Não. São 872 municípios no Paraná, em Santa Catarina, em São Paulo e em Mato Grosso do Sul. A lista exata está nos avisos do Inmet.',
    },
    {
      question: 'Quais telefones ligar em uma emergência?',
      answer: 'Defesa Civil no 199, Corpo de Bombeiros no 193 e SAMU no 192.',
    },
  ],
  sources: [
    {
      label: 'Jovem Pan: alerta laranja do Inmet para 4 estados em 15/12',
      url: 'https://jovempan.com.br/brasil/inmet-alerta-laranja-tempestade-15-12-2026/',
    },
    {
      label: 'CNN Brasil: avisos do Inmet para o Sul em 13 e 14/12',
      url: 'https://www.cnnbrasil.com.br/nacional/sul/inmet-emite-tres-alertas-de-tempestade-para-o-sul-rs-tem-risco-maximo/',
    },
    {
      label: 'Inmet: avisos meteorológicos',
      url: 'https://portal.inmet.gov.br/',
    },
  ],
} as const satisfies NewsDocument;
