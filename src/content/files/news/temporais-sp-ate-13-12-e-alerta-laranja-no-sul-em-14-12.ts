import type { NewsDocument } from '../../types';

export const newsTemporaisSpSul13e14Dezembro = {
  kind: 'news',
  slug: 'temporais-sp-ate-13-12-e-alerta-laranja-no-sul-em-14-12',
  title:
    'Temporais: São Paulo fica em alerta até 13/12 e Sul tem aviso laranja em 14/12',
  description:
    'Defesa Civil prevê até 60 mm de chuva em regiões de São Paulo até 13/12. No Sul, aviso laranja do Inmet cobre 838 municípios na manhã de 14/12.',
  category: 'brasil',
  coverImage: {
    src: '/images/news/temporais-sp-ate-13-12-e-alerta-laranja-no-sul-em-14-12.jpg',
    alt: 'Ilustração com quadro de alerta de temporais, nuvem com raio e chuva e celular com o telefone 199 da Defesa Civil.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'sara-souza',
  publishedAt: '2026-12-12',
  updatedAt: '2026-12-12',
  tags: ['chuva', 'temporal', 'inmet', 'defesa-civil', 'sao-paulo'],
  featuredCalculators: ['contador-de-dias'],
  highlights: [
    {
      value: '838',
      label: 'Municípios do Sul com aviso laranja',
      note: 'No PR, em SC e no RS, na manhã de 14/12.',
    },
    {
      value: '40 a 60 mm',
      label: 'Chuva prevista em áreas de SP',
      note: 'Inclui capital e Baixada Santista.',
    },
    {
      value: '100 km/h',
      label: 'Vento possível no Sul',
      note: 'Rajadas previstas entre 60 e 100 km/h.',
    },
  ],
  sections: [
    {
      heading: 'O que está previsto em São Paulo até 13/12',
      paragraphs: [
        'A Defesa Civil de São Paulo informou em 12/12 que o tempo deve seguir instável em todo o estado até 13/12. Em 13/12, há possibilidade de tempestades com raios, ventos fortes e queda de granizo em várias cidades.',
        'Os maiores volumes, de 40 a 60 milímetros, são esperados nas regiões de Araçatuba, Presidente Prudente, Barretos, Franca, Ribeirão Preto, Araraquara, Sorocaba e São José dos Campos, além da capital, da Região Metropolitana e da Baixada Santista. Nas regiões de São José do Rio Preto, Marília, Bauru, Itapeva e Registro, o acumulado previsto chega a 40 milímetros.',
        'Na região de Campinas, o alerta é para a elevação de rios, transbordamentos e deslizamentos de terra, principalmente onde o solo já está encharcado.',
        'Já houve estragos em 11/12 e 12/12. Segundo a Agência Brasil, um homem morreu atingido por um raio em Praia Grande. Rios transbordaram em São Luiz do Paraitinga e Piracicaba, houve inundação em Campinas e deslizamentos em Serra Negra e Guaratinguetá.',
      ],
      table: {
        caption: 'Chuva prevista em São Paulo até 13/12',
        columns: ['Região', 'Previsão'],
        rows: [
          ['Capital, Grande São Paulo e Baixada Santista', '40 a 60 mm'],
          ['Sorocaba e São José dos Campos', '40 a 60 mm'],
          ['Ribeirão Preto, Franca, Barretos e Araraquara', '40 a 60 mm'],
          ['Araçatuba e Presidente Prudente', '40 a 60 mm'],
          ['Rio Preto, Marília, Bauru, Itapeva e Registro', 'Até 40 mm'],
          ['Campinas', 'Risco de cheias e deslizamentos'],
        ],
      },
    },
    {
      heading: 'Sul tem aviso de perigo na manhã de 14/12',
      image: {
        src: '/images/news/temporais-sp-ate-13-12-e-alerta-laranja-no-sul-em-14-12-detalhe.jpg',
        alt: 'Detalhe do quadro de alerta com as datas e os volumes de chuva em São Paulo e no Sul.',
        caption:
          'Em São Paulo o alerta vai até 13/12. No Sul, o aviso é para a manhã de 14/12.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'O Instituto Nacional de Meteorologia (Inmet) emitiu um aviso laranja de tempestade, o nível de perigo, para a segunda-feira, 14/12, da meia-noite ao meio-dia. São 838 municípios do Rio Grande do Sul, de Santa Catarina e do Paraná. Porto Alegre, Caxias do Sul, Canoas, Pelotas e Cascavel estão na área.',
        'A previsão é de chuva de 30 a 60 milímetros por hora, ou de 50 a 100 milímetros no dia, com ventos de 60 a 100 quilômetros por hora e queda de granizo. Há risco de corte de energia, estragos em plantações, queda de árvores e alagamentos.',
        'A escala do Inmet tem três níveis: amarelo para perigo potencial, laranja para perigo e vermelho para grande perigo. Os avisos podem ser ampliados ou cancelados conforme a previsão muda, por isso vale consultar o site do instituto na noite de 13/12.',
      ],
    },
    {
      heading: 'Quanto é 60 milímetros de chuva na prática',
      paragraphs: [
        'Um milímetro de chuva equivale a 1 litro de água em cada metro quadrado. Em um telhado de 100 metros quadrados, 60 milímetros somam 6.000 litros de água, o equivalente a seis caixas d’água de 1.000 litros escoando pelas calhas.',
        'No Sul, o limite superior de 100 milímetros no dia levaria o mesmo telhado a receber 10.000 litros. Se a calha estiver entupida com folhas, essa água volta para o forro e para as paredes. Limpar calhas e ralos antes da chuva é um dos cuidados mais simples.',
      ],
    },
    {
      heading: 'Como se proteger e quem chamar',
      paragraphs: [
        'Durante rajadas de vento, não se abrigue debaixo de árvores e evite estacionar perto de torres e placas de propaganda. Se for seguro, desligue aparelhos elétricos e o quadro geral de energia. Em tempestade com raios, saia de áreas abertas, praias e piscinas e procure uma construção fechada.',
        'Não atravesse ruas alagadas a pé ou de carro. Quem mora em encosta deve observar rachaduras, portas que deixam de fechar, árvores ou postes inclinados e água barrenta descendo o morro. Diante desses sinais, saia do imóvel e avise as autoridades.',
        'A Defesa Civil atende pelo telefone 199 e o Corpo de Bombeiros pelo 193. Para quem tem viagem marcada entre 13/12 e 14/12, vale confirmar as condições da estrada e o horário do voo ou do ônibus antes de sair.',
      ],
    },
  ],
  faq: [
    {
      question: 'Até quando vai o alerta de temporais em São Paulo?',
      answer:
        'Pela Defesa Civil, o tempo deve seguir instável em todo o estado até 13/12/2026.',
    },
    {
      question: 'Quando vale o aviso laranja no Sul?',
      answer:
        'Da meia-noite ao meio-dia de 14/12/2026, em 838 municípios do Rio Grande do Sul, de Santa Catarina e do Paraná.',
    },
    {
      question: 'Que telefone ligar em caso de alagamento ou deslizamento?',
      answer:
        'Defesa Civil, no 199, ou Corpo de Bombeiros, no 193, em caso de risco imediato.',
    },
  ],
  sources: [
    {
      label:
        'Agência Brasil: Defesa Civil alerta para temporais no estado de SP até domingo',
      url: 'https://agenciabrasil.ebc.com.br/meio-ambiente/noticia/2026-12/defesa-civil-alerta-para-temporais-no-estado-de-sp-ate-domingo',
    },
    {
      label:
        'Jovem Pan: Inmet emite alerta laranja de tempestade para 3 estados',
      url: 'https://jovempan.com.br/brasil/inmet-alerta-laranja-tempestade-14-12-2026/',
    },
    {
      label:
        'Revista Fórum: alerta laranja de tempestade para Porto Alegre e Caxias do Sul',
      url: 'https://revistaforum.com.br/clima/alerta-tempestade-porto-alegre-14-12-2026/',
    },
    {
      label: 'Inmet: avisos meteorológicos',
      url: 'https://portal.inmet.gov.br/',
    },
  ],
} as const satisfies NewsDocument;
