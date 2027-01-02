import type { NewsDocument } from '../../types';

export const newsInmetTempestade2Janeiro = {
  kind: 'news',
  slug: 'inmet-aviso-tempestade-21-estados-2-1-calor-vermelho-ate-5-1',
  title:
    'Inmet: aviso de tempestade em 21 estados em 2/1 e calor de grande perigo no Norte até 5/1',
  description:
    'Aviso amarelo vale até 23h59 de 2/1; litoral do Sul tem alerta laranja com até 100 mm, e quatro estados do Norte seguem em calor extremo até 5/1.',
  category: 'brasil',
  coverImage: {
    src: '/images/news/inmet-aviso-tempestade-21-estados-2-1-calor-vermelho-ate-5-1-foto.jpg',
    alt: 'Nuvens escuras e carregadas sobre o mar em um dia de chuva em Fortaleza, com um navio ao longe.',
    caption: 'Céu fechado sobre o mar em dia de chuva, em Fortaleza (CE).',
    credit: 'Foto: RonaldoMorais',
    license: 'CC BY-SA 4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Chuva_em_Fortaleza.jpg',
  },
  authorId: 'sara-souza',
  publishedAt: '2027-01-02',
  updatedAt: '2027-01-02',
  tags: ['inmet', 'tempestade', 'calor', 'defesa-civil', 'chuva'],
  featuredCalculators: ['contador-de-dias'],
  inOneMinute: {
    whatHappened:
      'O Inmet divulgou na sexta-feira (1º/1) aviso amarelo de tempestade para 21 estados no sábado (2/1) e manteve alerta vermelho de calor para quatro estados do Norte até 5/1.',
    whatChangesForYou:
      'Quem mora em área de aviso deve evitar abrigo sob árvores e ruas alagáveis; no litoral de SC, PR e sul de SP a chuva pode chegar a 100 mm, e no Norte o calor pede água e pausa ao sol.',
    whatComesNext:
      'O aviso de tempestade vale até 23h59 de 2/1 e pode ser renovado ou ampliado; o de calor segue até 23h59 de 5/1. O mapa oficial de avisos mostra o nome da sua cidade.',
  },
  highlights: [
    {
      value: '3.000 litros',
      label: 'Água de 100 mm em 30 m²',
      note: 'Conta do quintal: 1 mm é 1 litro por m².',
    },
    {
      value: '242',
      label: 'Cidades com baixa umidade',
      note: 'Aviso amarelo, com maior área na Bahia.',
    },
    {
      value: '40 °C',
      label: 'Calor possível no Norte',
      note: 'Até 5 graus acima do esperado.',
    },
  ],
  sections: [
    {
      heading: 'Quais estados estão sob aviso de tempestade em 2/1',
      paragraphs: [
        'O Instituto Nacional de Meteorologia (Inmet) colocou 21 estados sob aviso amarelo de tempestade no sábado, 2/1. O nível amarelo indica perigo potencial. Ficaram de fora Rio Grande do Sul, Espírito Santo, Distrito Federal, Acre, Roraima e Amapá.',
        'As contagens variam conforme o horário da consulta, porque o Inmet pode ampliar ou reduzir a área ao longo do dia. Na versão divulgada na véspera, por exemplo, a lista chegava a 24 estados e 2.376 municípios. Por isso, vale conferir o nome da sua cidade no mapa oficial de avisos, e não só o estado.',
        'O aviso vale das 0h às 23h59 de 2/1. Entre as capitais citadas nessa versão estão Curitiba, Florianópolis, São Paulo, Campo Grande, Cuiabá, Palmas, Porto Velho, Manaus e Teresina.',
      ],
    },
    {
      heading: 'Quanto pode chover e onde o alerta é laranja',
      image: {
        src: '/images/news/inmet-aviso-tempestade-21-estados-2-1-calor-vermelho-ate-5-1-detalhe.jpg',
        alt: 'Nuvens densas e escuras cobrem o céu sobre o mar, com a linha do horizonte na parte de baixo da foto.',
        caption: 'Nuvens carregadas sobre o mar, em Fortaleza (CE).',
        credit: 'Foto: RonaldoMorais',
        license: 'CC BY-SA 4.0',
        sourceUrl:
          'https://commons.wikimedia.org/wiki/File:Chuva_em_Fortaleza.jpg',
      },
      paragraphs: [
        'No nível amarelo, a previsão é de chuva de 20 a 30 mm por hora, ou até 50 mm no dia, com ventos de 40 a 60 km/h e possibilidade de granizo. Há risco baixo de queda de energia, de galhos e de alagamentos pontuais.',
        'O litoral de Santa Catarina, do Paraná e o litoral sul de São Paulo têm alerta laranja, o nível de perigo, por acumulado de chuva de até 100 mm. Para ter uma ideia, 1 mm equivale a 1 litro de água por metro quadrado: 100 mm sobre um quintal de 30 metros quadrados são 3.000 litros, que precisam escoar por ralos e calhas.',
        'Se a água não escoa, ela volta para dentro de casa. Limpar ralos e calhas antes da chuva e guardar documentos, remédios e eletrônicos em lugar alto reduz o prejuízo.',
      ],
      table: {
        caption: 'Avisos do Inmet em vigor, segundo a Agência Brasil',
        columns: ['Aviso', 'Nível', 'Onde', 'Até quando'],
        rows: [
          [
            'Tempestade',
            'Amarelo',
            '21 estados, com exceção de RS, ES, DF, AC, RR e AP',
            '23h59 de 2/1',
          ],
          [
            'Acumulado de chuva',
            'Laranja',
            'Litoral de SC e PR e litoral sul de SP',
            '2/1',
          ],
          [
            'Baixa umidade',
            'Amarelo',
            '242 cidades, sobretudo na Bahia',
            '2/1',
          ],
          [
            'Onda de calor',
            'Vermelho',
            'Quatro estados do Norte',
            '23h59 de 5/1',
          ],
        ],
      },
    },
    {
      heading: 'Calor de grande perigo no Norte até 5/1',
      paragraphs: [
        'Em contraste com a chuva, quatro estados do Norte continuam sob alerta vermelho, o nível de grande perigo, por onda de calor até as 23h59 de 5/1. As temperaturas podem ficar até 5 graus acima do esperado e chegar a 40 graus.',
        'A área de calor extremo inclui 24 cidades: o sudeste de Roraima, o extremo norte do Pará, o noroeste do Amazonas e o oeste do Amapá.',
        'Em dias assim, a orientação é beber água mesmo sem sede, evitar o sol entre 10h e 16h, usar roupas leves e nunca deixar crianças, idosos ou animais dentro de carros fechados. Quem trabalha ao ar livre deve fazer pausas em local com sombra.',
        'Há ainda um aviso amarelo de baixa umidade para 242 cidades em 2/1, com a maior área na Bahia, além de Tocantins, Piauí, Pernambuco, Goiás e Minas Gerais. Com o ar seco, é recomendável hidratar-se, umedecer o ambiente e evitar queimadas.',
      ],
    },
    {
      heading: 'O que fazer durante a tempestade',
      paragraphs: [
        'Não se abrigue sob árvores, não estacione perto de torres, postes ou placas e mantenha distância de fios caídos. Evite atravessar ruas alagadas a pé ou de carro e, se possível, desligue aparelhos da tomada.',
        'Para receber alertas da Defesa Civil por SMS, envie o CEP da sua casa para o número 40199. Em emergência, a Defesa Civil atende no 199 e o Corpo de Bombeiros, no 193.',
        'Se a tempestade causar prejuízo, fotografe os danos e anote o horário da queda de energia. Esses registros ajudam em pedidos de ressarcimento e de cobertura do seguro residencial, que varia de contrato para contrato.',
      ],
    },
  ],
  faq: [
    {
      question:
        'Aviso amarelo significa que vai haver estragos na minha cidade?',
      answer:
        'Não necessariamente. Amarelo indica perigo potencial: há condição para chuva forte, vento e granizo, mas o risco de danos é baixo.',
    },
    {
      question: 'Como consultar os avisos da minha cidade?',
      answer:
        'No portal do Inmet, na página de avisos, é possível procurar o nome do município. Pelo celular, o SMS da Defesa Civil no 40199 também avisa sobre riscos.',
    },
  ],
  sources: [
    {
      label:
        'Agência Brasil: Inmet emite aviso de perigo para tempestade neste sábado em 21 estados',
      url: 'https://agenciabrasil.ebc.com.br/meio-ambiente/noticia/2027-01/inmet-emite-aviso-de-perigo-para-tempestade-neste-sabado-em-21-estados',
    },
    {
      label:
        'Jovem Pan: Inmet emite alerta amarelo de tempestade para 24 estados',
      url: 'https://jovempan.com.br/brasil/inmet-alerta-amarelo-tempestade-02-01-2027/',
    },
    {
      label: 'Inmet: avisos meteorológicos',
      url: 'https://portal.inmet.gov.br/',
    },
  ],
} as const satisfies NewsDocument;
