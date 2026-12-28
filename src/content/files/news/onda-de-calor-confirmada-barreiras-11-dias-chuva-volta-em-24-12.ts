import type { NewsDocument } from '../../types';

export const newsOndaDeCalorConfirmadaBarreiras = {
  kind: 'news',
  slug: 'onda-de-calor-confirmada-barreiras-11-dias-chuva-volta-em-24-12',
  title:
    'Inmet confirma onda de calor: Barreiras (BA) tem 11 dias seguidos e a chuva só volta em 24/12',
  description:
    'Inmet confirma onda de calor em cinco estações da BA e de MG: 16 locais passaram de 40 °C em 17/12 e a chuva deve voltar a partir de 24/12.',
  category: 'brasil',
  coverImage: {
    src: '/images/news/onda-de-calor-confirmada-barreiras-11-dias-chuva-volta-em-24-12-foto.jpg',
    alt: 'Pedestre atravessa avenida de Brasília sob tempo seco e céu esbranquiçado.',
    caption: 'Brasília em setembro de 2024, com mais de 140 dias sem chuva.',
    credit: 'Foto: Leopoldo Silva/Agência Senado',
    license: 'CC BY 2.0',
    sourceUrl: 'https://www.flickr.com/photos/agenciasenado/53999006782/',
  },
  authorId: 'pedro-bueno-salvador',
  publishedAt: '2026-12-20',
  updatedAt: '2026-12-20',
  tags: ['calor', 'inmet', 'saude', 'bahia', 'minas-gerais'],
  featuredCalculators: ['contador-de-dias'],
  inOneMinute: {
    whatHappened:
      'O Inmet confirmou onda de calor no oeste da Bahia e no norte de Minas, com máximas pelo menos 5 °C acima do normal por vários dias seguidos.',
    whatChangesForYou:
      'Se você mora ou vai viajar para a região, beba água mesmo sem sede e evite o sol nas horas mais quentes. Em caso de confusão mental ou desmaio, ligue 192.',
    whatComesNext:
      'O tempo segue seco e quente até 23/12. A chuva deve voltar na véspera de Natal, principalmente no oeste baiano. Confira o aviso da sua cidade no site do Inmet.',
  },
  highlights: [
    {
      value: '16 locais',
      label: 'Com 40 °C ou mais em 17/12',
      note: 'Eram 6 locais em 16/12.',
    },
    {
      value: '41,5 °C',
      label: 'Máxima de 17/12',
      note: 'Em Oeiras (PI).',
    },
    {
      value: '3 milhões',
      label: 'Pessoas sob aviso vermelho',
      note: 'Oeste da BA e divisas com MG, GO, TO e PI.',
    },
  ],
  sections: [
    {
      heading: 'O que o Inmet confirmou',
      paragraphs: [
        'O Instituto Nacional de Meteorologia (Inmet) informou em 18/12 que a onda de calor foi confirmada em cinco estações do oeste da Bahia e do norte de Minas Gerais. O critério do instituto é de anomalia de temperatura máxima de 5 °C ou mais acima do esperado por pelo menos cinco dias consecutivos.',
        'Barreiras, na Bahia, soma 11 dias seguidos nessa condição até 17/12, desde 7/12, com anomalia de até 7,6 °C. Em Minas, Montes Claros (duas estações) e Espinosa somam 7 dias, desde 11/12. Salinas tem 6 dias, desde 12/12, com a maior anomalia registrada, de 8,6 °C.',
        'A conta de Barreiras é simples: de 7/12 a 17/12 são 11 dias contados um a um, e cada um deles ficou pelo menos 5 °C acima do normal para a época.',
      ],
      table: {
        caption: 'Estações com onda de calor confirmada até 17/12',
        columns: ['Estação', 'Dias seguidos', 'Início', 'Anomalia'],
        rows: [
          ['Barreiras (BA)', '11', '7/12', 'até 7,6 °C'],
          ['Montes Claros (MG), duas estações', '7', '11/12', 'não divulgada'],
          ['Espinosa (MG)', '7', '11/12', 'não divulgada'],
          ['Salinas (MG)', '6', '12/12', '8,6 °C'],
        ],
      },
    },
    {
      heading: '16 locais passaram de 40 °C em 17/12',
      image: {
        src: '/images/news/onda-de-calor-confirmada-barreiras-11-dias-chuva-volta-em-24-12-detalhe.jpg',
        alt: 'O Congresso Nacional encoberto por névoa seca.',
        caption: 'Tempo seco em Brasília em setembro de 2024.',
        credit: 'Foto: Leopoldo Silva/Agência Senado',
        license: 'CC BY 2.0',
        sourceUrl: 'https://www.flickr.com/photos/agenciasenado/53999006932/',
      },
      paragraphs: [
        'O número de localidades com máxima de 40 °C ou mais saltou de 6, em 16/12, para 16, em 17/12. As maiores temperaturas do dia foram de 41,5 °C em Oeiras (PI) e de 41,2 °C em São João do Piauí (PI).',
        'O aviso vermelho de onda de calor, o nível de grande perigo, vale desde 9/12 para o extremo oeste da Bahia e para municípios de Minas Gerais, Goiás, Tocantins e Piauí próximos à divisa com a Bahia. A área reúne cerca de 3 milhões de pessoas, e o aviso estava previsto até sábado, 19/12. Como ele pode ser prorrogado ou encerrado, vale conferir a situação do seu município no site de avisos do Inmet.',
      ],
    },
    {
      heading: 'Quando o calor alivia',
      paragraphs: [
        'A previsão do Inmet é de que o calor continue. Entre domingo, 20/12, e quarta-feira, 23/12, as chuvas diminuem de forma significativa em parte do Matopiba, região que reúne Maranhão, Tocantins, Piauí e Bahia, e do Centro-Oeste, o que mantém o tempo seco e quente.',
        'A partir de quinta-feira, 24/12, a expectativa é de retorno das chuvas, principalmente no oeste da Bahia. Quem viaja para as festas de fim de ano nessas regiões deve levar em conta que o alívio, segundo a previsão, só chega na véspera de Natal.',
      ],
    },
    {
      heading: 'Como se proteger e quando chamar o SAMU',
      paragraphs: [
        'O Ministério da Saúde recomenda beber água com frequência, mesmo sem sede, usar roupas leves e claras, evitar o sol nas horas mais quentes do dia e usar protetor solar. Idosos, crianças, gestantes e pessoas com doenças crônicas merecem atenção redobrada.',
        'Dor de cabeça forte, tontura, náusea, pele quente e seca e pulso acelerado são sinais de alerta. Em caso de confusão mental, desmaio ou convulsão, ligue para o SAMU, no 192. Nunca deixe criança, idoso ou animal dentro de carro fechado.',
      ],
    },
  ],
  faq: [
    {
      question: 'O que o Inmet considera uma onda de calor?',
      answer:
        'Anomalia de temperatura máxima de 5 °C ou mais por pelo menos cinco dias consecutivos.',
    },
    {
      question: 'Quando a chuva deve voltar ao oeste da Bahia?',
      answer:
        'A previsão do Inmet indica retorno das chuvas a partir de 24/12, principalmente no oeste da Bahia. Antes disso, entre 20/12 e 23/12, o tempo deve seguir seco em parte do Matopiba e do Centro-Oeste.',
    },
    {
      question: 'Onde vejo o aviso para a minha cidade?',
      answer:
        'No site de avisos do Inmet, que mostra os municípios atingidos e é atualizado ao longo do dia.',
    },
  ],
  sources: [
    {
      label:
        'Inmet: onda de calor é confirmada em áreas da Bahia e de Minas Gerais',
      url: 'https://portal.inmet.gov.br/noticias/temperaturas-elevadas-no-nordeste-e-sudeste-onda-de-calor-%C3%A9-confirmada-em-%C3%A1reas-da-bahia-e-de-minas-gerais',
    },
    {
      label: 'Inmet: avisos meteorológicos em vigor',
      url: 'https://avisos.inmet.gov.br/',
    },
    {
      label: 'Agência Brasil: Inmet emite alerta vermelho por onda de calor',
      url: 'https://agenciabrasil.ebc.com.br/meio-ambiente/noticia/2026-12/inmet-emite-alerta-vermelho-para-cinco-estados-por-onda-de-calor',
    },
    {
      label: 'Ministério da Saúde: ondas de calor',
      url: 'https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/o/ondas-de-calor',
    },
  ],
} as const satisfies NewsDocument;
