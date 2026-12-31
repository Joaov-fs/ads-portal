import type { NewsDocument } from '../../types';

export const newsChuvaSulInmetJaneiro2027 = {
  kind: 'news',
  slug: 'chuva-no-sul-ate-4-de-janeiro-rs-tem-100-a-200-mm-e-178-ocorrencias',
  title:
    'Chuva no Sul até 4/1: RS terá 100 a 200 mm e a Defesa Civil já registra 178 ocorrências',
  description:
    'O Inmet prevê os maiores acumulados do país no Sul até 4/1, e o Rio Grande do Sul é o estado mais afetado. Veja áreas, números, rios em risco e o que fazer.',
  category: 'brasil',
  coverImage: {
    src: '/images/news/chuva-no-sul-ate-4-de-janeiro-rs-tem-100-a-200-mm-e-178-ocorrencias-foto.jpg',
    alt: 'Equipe de resgate e moradores em rua alagada de Porto Alegre, com barco e água na altura dos joelhos.',
    credit: 'Foto: Lechatjaune',
    license: 'CC BY-SA 4.0',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Enchentes_RS_-_2024.jpg',
  },
  authorId: 'thales-xavier',
  publishedAt: '2026-12-31',
  updatedAt: '2026-12-31',
  tags: ['chuva', 'inmet', 'defesa-civil', 'rio-grande-do-sul', 'sul'],
  featuredCalculators: ['contador-de-dias'],
  inOneMinute: {
    whatHappened:
      'O Inmet avisou que a Região Sul terá os maiores volumes de chuva do país até 4 de janeiro, e a Defesa Civil gaúcha já soma ocorrências e mortes desde o fim de semana.',
    whatChangesForYou:
      'Quem mora ou viaja pelo Sul, sobretudo no Rio Grande do Sul, deve evitar áreas alagáveis, estradas com árvores e encostas, e acompanhar os alertas oficiais antes de sair.',
    whatComesNext:
      'A previsão vale até 4/1. A Defesa Civil do estado monitora os rios Ibicuí e Jacuí, e novos avisos podem sair conforme o nível da água.',
  },
  highlights: [
    {
      value: '250 mm',
      label: 'Máximo em pontos isolados',
      note: 'Noroeste do Rio Grande do Sul, segundo a previsão do Inmet.',
    },
    {
      value: '165',
      label: 'Municípios com ocorrências',
      note: 'Contagem da Defesa Civil gaúcha desde 28/12.',
    },
    {
      value: '2 rios',
      label: 'Com risco muito alto',
      note: 'Ibicuí, em Manoel Viana, e Jacuí, em Cachoeira do Sul.',
    },
  ],
  sections: [
    {
      heading: 'Onde a chuva deve ser mais forte até 4 de janeiro',
      paragraphs: [
        'O Instituto Nacional de Meteorologia (Inmet) prevê que a Região Sul terá os maiores acumulados de chuva do país até 4 de janeiro. O Rio Grande do Sul é o estado mais afetado, com 100 a 200 milímetros no período, podendo chegar a 250 milímetros em pontos isolados do noroeste gaúcho.',
        'No litoral e no centro-sul do Paraná e no meio-oeste de Santa Catarina, a previsão é de 60 a 150 milímetros na semana, em geral em pancadas. No restante da região, os volumes ficam entre 30 e 80 milímetros.',
        'Um milímetro de chuva equivale a um litro de água por metro quadrado. Na prática, um telhado de 100 metros quadrados recebe de 10 mil a 20 mil litros ao longo de 100 a 200 milímetros, e é essa água que precisa escoar por calhas, ruas e rios.',
      ],
      table: {
        caption: 'Previsão do Inmet para a Região Sul até 4/1',
        columns: ['Área', 'Chuva prevista'],
        rows: [
          ['Rio Grande do Sul', '100 a 200 mm, até 250 mm no noroeste'],
          [
            'Litoral e centro-sul do PR e meio-oeste de SC',
            '60 a 150 mm, em pancadas',
          ],
          ['Demais áreas do Sul', '30 a 80 mm'],
        ],
      },
    },
    {
      heading: 'O que a Defesa Civil já registra no Rio Grande do Sul',
      image: {
        src: '/images/news/chuva-no-sul-ate-4-de-janeiro-rs-tem-100-a-200-mm-e-178-ocorrencias-detalhe.jpg',
        alt: 'Vista aérea de bairro de Porto Alegre com ruas e casas alagadas ao lado de um rio de águas barrentas.',
        caption:
          'Área alagada de Porto Alegre, em foto de arquivo de 17/5/2024, da Prefeitura de Porto Alegre. A imagem não mostra o temporal atual.',
        credit: 'Foto: Giulian Serafim/PMPA',
        license: 'CC0',
        sourceUrl:
          'https://commons.wikimedia.org/wiki/File:IBPA_135328_-_Sobrevoo_sobre_%C3%A1reas_alagadas_de_Porto_Alegre._-_2024-05-17_-_Giulian_Serafim-PMPA.jpg',
      },
      paragraphs: [
        'Segundo a Defesa Civil do estado, desde 28/12 foram 178 ocorrências em 165 municípios, entre vendavais, chuvas intensas, inundações, alagamentos e deslizamentos.',
        'As chuvas de 30/12 deixaram mortos e feridos. Na RS 331, entre Erechim e Gaurama, uma árvore caiu sobre um veículo, com uma morte e um ferido. Em Cachoeira do Sul, a cobertura de um galpão caiu sobre quatro pessoas, com uma morte e três feridos.',
        'A Defesa Civil estadual classifica como muito alto o risco de inundação do Rio Ibicuí, em Manoel Viana, e do Rio Jacuí, em Cachoeira do Sul. Moradores dessas áreas devem seguir as orientações dos agentes locais.',
      ],
    },
    {
      heading: 'Como se proteger e onde pedir ajuda',
      paragraphs: [
        'Evite atravessar ruas alagadas a pé ou de carro: poucos centímetros de correnteza já derrubam uma pessoa, e a água pode esconder buracos e fios. Em estradas, reduza a velocidade e evite parar sob árvores e placas.',
        'Quem vive perto de rios ou em encostas deve deixar o local ao receber o alerta oficial, levando documentos e remédios. Desligue a energia da casa antes de a água subir, se for seguro.',
        'Em emergência, o telefone da Defesa Civil é 199 e o do Corpo de Bombeiros é 193. Para receber avisos por mensagem de texto, o cidadão pode cadastrar o CEP pelo número 40199.',
      ],
    },
  ],
  faq: [
    {
      question: 'Até quando vai a previsão de chuva forte no Sul?',
      answer:
        'A previsão do Inmet vale até 4 de janeiro. Os volumes mais altos são esperados no Rio Grande do Sul.',
    },
    {
      question: 'Quanto é 100 milímetros de chuva?',
      answer:
        'Equivale a 100 litros de água por metro quadrado. Em um telhado de 100 metros quadrados, são 10 mil litros.',
    },
    {
      question: 'Como receber alertas da Defesa Civil?',
      answer:
        'Envie o CEP da sua região por mensagem de texto ao número 40199. Em emergência, ligue 199 (Defesa Civil) ou 193 (Bombeiros).',
    },
  ],
  sources: [
    {
      label:
        'Agência Brasil: Sul do país terá maiores volumes de chuva até 4 de janeiro',
      url: 'https://agenciabrasil.ebc.com.br/geral/noticia/2026-12/sul-do-pais-tera-maiores-volumes-de-chuva-ate-4-de-janeiro',
    },
    {
      label: 'Inmet: previsão do tempo e avisos',
      url: 'https://portal.inmet.gov.br/',
    },
    {
      label: 'Defesa Civil do Rio Grande do Sul',
      url: 'https://www.defesacivil.rs.gov.br/',
    },
  ],
} as const satisfies NewsDocument;
