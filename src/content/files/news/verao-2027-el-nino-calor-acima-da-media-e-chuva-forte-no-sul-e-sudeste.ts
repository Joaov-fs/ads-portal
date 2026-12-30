import type { NewsDocument } from '../../types';

export const newsVerao2027ElNino = {
  kind: 'news',
  slug: 'verao-2027-el-nino-calor-acima-da-media-e-chuva-forte-no-sul-e-sudeste',
  title:
    'Verão 2027 terá calor acima da média e chuva forte no Sul e no Sudeste, prevê o Inmet',
  description:
    'Prognóstico de janeiro a março aponta mais calor em quase todo o país e chuva acima da média no Sul e no Sudeste. Veja o que fazer e como receber alertas.',
  category: 'brasil',
  coverImage: {
    src: '/images/news/verao-2027-el-nino-calor-acima-da-media-e-chuva-forte-no-sul-e-sudeste.jpg',
    alt: 'Ilustração com documento sobre o verão de 2027, nuvem de chuva, sol, termômetro e celular com o número 40199 da Defesa Civil.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'sara-souza',
  publishedAt: '2026-12-30',
  updatedAt: '2026-12-30',
  tags: ['el-nino', 'verao', 'chuva', 'calor', 'inmet', 'defesa-civil'],
  featuredCalculators: ['contador-de-dias'],
  inOneMinute: {
    whatHappened:
      'Inmet, CPTEC/INPE e Funceme divulgaram em 18/12 o prognóstico do trimestre, e a Defesa Civil Nacional reforçou o aviso em 25/12.',
    whatChangesForYou:
      'Quem mora no Sul e no Sudeste deve contar com temporais mais frequentes; no resto do país, com calor mais forte e dias secos no Norte.',
    whatComesNext:
      'O verão vai até 20/03/2027. Cadastre o CEP para receber alertas e acompanhe os avisos do Inmet, que são atualizados todos os dias.',
  },
  highlights: [
    {
      value: '49%',
      label: 'Chance de El Niño forte',
      note: 'Estimativa do centro americano CPC/NOAA para janeiro a março.',
    },
    {
      value: '200 mm',
      label: 'Chuva acima da média em MG',
      note: 'Pode ser superada no trimestre, segundo o Inmet.',
    },
    {
      value: '2,29 °C',
      label: 'Águas do Pacífico mais quentes',
      note: 'Região Niño 3.4 em novembro, acima da média.',
    },
    {
      value: '40199',
      label: 'SMS para alertas da Defesa Civil',
      note: 'Basta enviar o CEP.',
    },
  ],
  sections: [
    {
      heading: 'O que o prognóstico do verão aponta',
      paragraphs: [
        'O Inmet, o CPTEC/INPE e a Funceme divulgaram em 18/12 a previsão para janeiro, fevereiro e março de 2027. O verão começou em 21/12/2026 e termina em 20/03/2027. A conclusão geral é que o trimestre deve ser mais quente do que a média em quase todo o Brasil.',
        'A chuva não vai se distribuir de forma igual. No Sul e no Sudeste, o volume deve ficar acima da média em todos os estados do Sudeste e em todas as áreas do Sul. No Norte, o cenário é o contrário: chuva abaixo da média em toda a região, com déficit mais severo no Pará e no norte do Tocantins.',
        'A previsão é uma tendência para o trimestre inteiro e não um aviso de temporal para um dia específico. Para saber se uma tempestade chega à sua cidade em determinada data, vale acompanhar os avisos do Inmet e da Defesa Civil, que mudam conforme o tempo.',
      ],
    },
    {
      heading: 'Região por região: onde chove mais e onde esquenta',
      image: {
        src: '/images/news/verao-2027-el-nino-calor-acima-da-media-e-chuva-forte-no-sul-e-sudeste-detalhe.jpg',
        alt: 'Detalhe da ilustração: documento com as tendências do verão 2027 e nuvem de chuva.',
        caption:
          'Tendências do trimestre de janeiro a março de 2027, segundo o prognóstico de 18/12.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'No Sudeste, as temperaturas podem ficar até 2 °C acima da média, e em Minas Gerais o acumulado de chuva pode superar a média do trimestre em mais de 200 mm. No Sul, o desvio positivo de chuva chega a 200 mm no Rio Grande do Sul, no oeste de Santa Catarina e no Paraná.',
        'No Nordeste, o padrão é irregular. Entre o Maranhão e o Ceará, a chuva pode ficar até 300 mm abaixo da média, enquanto o sul da Bahia pode receber até 200 mm a mais. No Centro-Oeste, o prognóstico também é irregular e o próprio Inmet indica confiabilidade baixa em parte da região.',
      ],
      table: {
        caption: 'Tendência do trimestre janeiro a março de 2027',
        columns: ['Região', 'Chuva', 'Temperatura'],
        rows: [
          ['Sul', 'Acima da média', 'Até 2 °C acima no Paraná'],
          ['Sudeste', 'Acima da média em todos os estados', 'Até 2 °C acima'],
          ['Norte', 'Abaixo da média', '3 °C ou mais acima em áreas'],
          ['Nordeste', 'Irregular', 'Acima da média'],
          ['Centro-Oeste', 'Irregular', 'Mais de 2 °C acima em MT e MS'],
        ],
      },
    },
    {
      heading: 'Por que o El Niño pesa nessa previsão',
      paragraphs: [
        'O prognóstico leva em conta o El Niño, fenômeno em que as águas do Pacífico ficam mais quentes e mudam o regime de chuvas e de temperatura no Brasil. Em novembro, a região do Pacífico chamada Niño 3.4 estava 2,29 °C acima da média.',
        'Segundo o CPC, centro de previsão climática dos Estados Unidos, há 49% de chance de o El Niño ter intensidade forte entre janeiro e março e 32% de chance de ele chegar à categoria muito forte. Em termos simples, a probabilidade de um verão fora do normal é alta, mas a intensidade exata só se confirma ao longo dos meses.',
      ],
    },
    {
      heading: 'Como se preparar e receber alertas',
      paragraphs: [
        'A Defesa Civil orienta, em dias de calor, beber água mesmo sem sede, evitar exercício e exposição ao sol das 10h às 17h e buscar atendimento em caso de problemas respiratórios. Antes de períodos de chuva forte, guarde documentos em sacos plásticos fechados e coloque objetos em lugares altos.',
        'Durante a chuva, não atravesse ruas alagadas. Depois, limpe e desinfete a casa e não use água de poço ou de fontes naturais atingidas pela enchente. Para receber alertas oficiais no celular, envie um SMS para 40199 com o seu CEP.',
        'Em emergência, ligue para o Corpo de Bombeiros (193) ou para a Defesa Civil (199). Para acompanhar quantos dias faltam até o fim do verão, em 20/03/2027, use a calculadora de contagem de dias do portal.',
      ],
    },
  ],
  faq: [
    {
      question: 'A previsão garante chuva forte na minha cidade?',
      answer:
        'Não. O prognóstico indica a tendência do trimestre para uma região. Temporais específicos são avisados pelo Inmet e pela Defesa Civil com poucos dias de antecedência.',
    },
    {
      question: 'Como me cadastro nos alertas da Defesa Civil?',
      answer:
        'Envie um SMS para 40199 com o seu CEP. O serviço é gratuito e avisa sobre riscos como chuva forte e deslizamentos na sua região.',
    },
    {
      question: 'Até quando vai o verão de 2027?',
      answer:
        'A estação termina em 20/03/2027, e o prognóstico divulgado em 18/12 cobre de janeiro a março.',
    },
  ],
  sources: [
    {
      label:
        'Inmet: verão deve ter calor acima da média em quase todo o país e mais chuva no Sudeste',
      url: 'https://portal.inmet.gov.br/noticias/ver%C3%A3o-deve-ter-calor-acima-da-m%C3%A9dia-em-quase-todo-o-pa%C3%ADs-e-mais-chuva-no-sudeste',
    },
    {
      label:
        'Agência Gov: dicas para se proteger dos efeitos extremos do El Niño neste verão',
      url: 'https://agenciagov.ebc.com.br/noticias/202612/confira-dicas-para-se-proteger-dos-efeitos-extremos-do-el-nino-neste-verao',
    },
    {
      label:
        'Ministério da Integração e do Desenvolvimento Regional: Defesa Civil',
      url: 'https://www.gov.br/mdr/pt-br',
    },
  ],
} as const satisfies NewsDocument;
