import type { NewsDocument } from '../../types';

export const newsTemporais6e7DezembroInmet = {
  kind: 'news',
  slug: 'temporais-6-e-7-de-dezembro-alerta-laranja-do-inmet-em-6-estados',
  title:
    'Temporais em 6/12: alerta laranja do Inmet alcança 6 estados e chuva segue em 7/12',
  description:
    'Aviso de tempestade para 6/12 inclui áreas de PR, SC, SP, MG, MS e RJ, com 1.256 municípios. Veja os volumes previstos e como se proteger.',
  category: 'brasil',
  coverImage: {
    src: '/images/news/temporais-6-e-7-de-dezembro-alerta-laranja-do-inmet-em-6-estados.jpg',
    alt: 'Aviso de tempestade com os dados do alerta de 6 de dezembro, calendário com os dias 6 e 7 marcados, celular com o número 199 e guarda-chuva.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'sara-souza',
  publishedAt: '2026-12-05',
  updatedAt: '2026-12-05',
  tags: ['chuva', 'tempestade', 'inmet', 'alerta', 'defesa-civil'],
  featuredCalculators: ['contador-de-dias'],
  highlights: [
    {
      value: '1.256',
      label: 'Municípios no alerta de 6/12',
      note: 'Em áreas de seis estados.',
    },
    {
      value: '50 a 100 mm',
      label: 'Chuva prevista no dia',
      note: 'Ou 30 a 60 mm em uma hora.',
    },
    {
      value: '60 a 100 km/h',
      label: 'Faixa das rajadas de vento',
      note: 'Há possibilidade de granizo.',
    },
    {
      value: '199',
      label: 'Telefone da Defesa Civil',
      note: 'Corpo de Bombeiros: 193.',
    },
  ],
  sections: [
    {
      heading: 'Onde vale o alerta de tempestade em 6/12',
      paragraphs: [
        'O Instituto Nacional de Meteorologia (Inmet) colocou em alerta laranja, de perigo para tempestades, áreas de Paraná, Santa Catarina, São Paulo, Minas Gerais, Mato Grosso do Sul e Rio de Janeiro em 6 de dezembro. O aviso vale das 0h01 às 23h59 e alcança 1.256 municípios, incluindo a cidade de São Paulo.',
        'O alerta não cobre o território inteiro de cada estado. Segundo o Inmet, as áreas em nível laranja são o oeste de Santa Catarina, grande parte do Paraná e de São Paulo, o sudeste de Mato Grosso do Sul, o sul e o sudeste de Minas Gerais e o sudoeste do Rio de Janeiro. Há ainda avisos amarelos, de perigo potencial, em diversas áreas até 7 de dezembro.',
        'No Sudeste, o instituto pede atenção especial em 6/12 para a Região Metropolitana de São Paulo, a Zona da Mata Mineira e a Região Serrana do Rio de Janeiro, onde há risco de alagamentos, enxurradas e deslizamentos. O cuidado é maior nos locais em que o solo já está encharcado pelas chuvas anteriores.',
        'Em relação ao aviso para São Paulo que publicamos antes, a novidade é o alcance: o alerta para 6/12 envolve mais cinco estados, e a previsão de instabilidade segue para 7/12.',
      ],
    },
    {
      heading: 'Quanto pode chover e o que isso significa na prática',
      image: {
        src: '/images/news/temporais-6-e-7-de-dezembro-alerta-laranja-do-inmet-em-6-estados-detalhe.jpg',
        alt: 'Detalhe do aviso de tempestade ilustrado, com municípios, volume de chuva e velocidade do vento.',
        caption:
          'Resumo do alerta para 6/12, em ilustração do PortalFina com dados atribuídos ao Inmet.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'O aviso prevê chuva de 30 a 60 milímetros por hora ou de 50 a 100 milímetros no dia, ventos de 60 a 100 quilômetros por hora e queda de granizo. Entre os riscos estão corte de energia, queda de árvores, alagamentos e estragos em plantações.',
        'Cada milímetro de chuva equivale a 1 litro de água por metro quadrado. Um exemplo: sobre um telhado de 60 metros quadrados, 50 milímetros representam 3.000 litros de água. Com 100 milímetros, são 6.000 litros. Toda essa água precisa passar pelas calhas e pelos ralos, por isso a limpeza deles faz diferença.',
        'Os valores são uma previsão e variam de um bairro para outro. Uma cidade incluída no aviso pode registrar menos chuva, e uma pancada localizada pode alagar uma rua em pouco tempo.',
      ],
      table: {
        caption: 'Água sobre um telhado conforme o volume de chuva',
        columns: ['Área do telhado', '50 mm', '100 mm'],
        rows: [
          ['40 m²', '2.000 litros', '4.000 litros'],
          ['60 m²', '3.000 litros', '6.000 litros'],
          ['100 m²', '5.000 litros', '10.000 litros'],
        ],
      },
    },
    {
      heading: 'Como fica o tempo em 7/12',
      paragraphs: [
        'A previsão indica que as chuvas continuam no Sudeste em 7 de dezembro, podendo atingir Mato Grosso do Sul e Paraná. No Sul, a instabilidade permanece no Paraná e no leste de Santa Catarina.',
        'No Rio Grande do Sul e no centro e oeste catarinense, a nebulosidade diminui, mas ainda podem ocorrer chuvas isoladas. Como 7/12 é uma segunda-feira, vale conferir as condições do trajeto antes de sair para o trabalho ou para a escola.',
        'Os avisos do Inmet são atualizados conforme as condições mudam. Antes de pegar estrada ou marcar uma atividade ao ar livre, consulte a versão mais recente para o seu município.',
      ],
    },
    {
      heading: 'O que fazer antes, durante e depois do temporal',
      paragraphs: [
        'Antes da chuva, recolha objetos soltos em varandas e quintais, limpe calhas se for possível fazer isso em segurança e deixe o celular carregado. Guarde documentos e remédios em um local alto e fácil de alcançar.',
        'Durante o temporal, evite se abrigar embaixo de árvores, não estacione perto de placas e torres e não tente atravessar ruas alagadas a pé ou de carro. Em caso de falta de energia, fique longe de fios caídos e avise a distribuidora.',
        'Quem mora em encosta deve observar rachaduras novas, portas que passam a emperrar, postes ou árvores inclinados e água barrenta descendo do morro. Diante desses sinais, saia do imóvel e ligue para a Defesa Civil no 199. Em emergências, o Corpo de Bombeiros atende no 193. Para receber avisos por SMS, envie o CEP para 40199.',
        'Se houver prejuízo, fotografe os danos e anote o horário. Quem tem seguro residencial ou do carro deve conferir na apólice se vendaval, granizo e alagamento estão cobertos antes de contratar reparos.',
      ],
    },
  ],
  faq: [
    {
      question: 'Quais estados estão no alerta laranja de 6/12?',
      answer:
        'Há áreas em alerta no Paraná, em Santa Catarina, em São Paulo, em Minas Gerais, em Mato Grosso do Sul e no Rio de Janeiro.',
    },
    {
      question: 'O que significa o alerta laranja?',
      answer:
        'É o nível de perigo do Inmet, acima do amarelo, de perigo potencial. Pede atenção a alagamentos, queda de árvores e corte de energia.',
    },
    {
      question: 'Como receber os avisos da Defesa Civil no celular?',
      answer:
        'Envie um SMS com o número do CEP para 40199. O cadastro é gratuito.',
    },
  ],
  sources: [
    {
      label:
        'Inmet: nova rodada de chuvas e tempestades no Sudeste, Centro-Oeste e Sul',
      url: 'https://portal.inmet.gov.br/noticias/nova-rodada-de-chuvas-e-tempestades-atinge-sudeste-centro-oeste-e-sul-neste-fim-de-semana',
    },
    {
      label:
        'Agência Brasil: tempestades atingem Sudeste, Centro-Oeste e Sul no fim de semana',
      url: 'https://agenciabrasil.ebc.com.br/meio-ambiente/noticia/2026-12/tempestades-atingem-sudeste-centro-oeste-e-sul-neste-fim-de-semana',
    },
    {
      label:
        'Jovem Pan: Inmet emite alerta laranja de tempestade para 6 estados em 6/12',
      url: 'https://jovempan.com.br/brasil/inmet-alerta-laranja-tempestade-06-12-2026/',
    },
  ],
} as const satisfies NewsDocument;
