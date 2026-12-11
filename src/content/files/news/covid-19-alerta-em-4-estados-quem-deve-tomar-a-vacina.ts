import type { NewsDocument } from '../../types';

export const newsCovidAlertaQuatroEstados = {
  kind: 'news',
  slug: 'covid-19-alerta-em-4-estados-quem-deve-tomar-a-vacina',
  title:
    'Covid-19: DF, RJ, ES e MG entram em alerta; veja quem deve tomar a vacina',
  description:
    'Ministério da Saúde vê alta de casos graves de Covid-19 e prevê mais 2,69 milhões de doses em dezembro. Confira quem deve se vacinar no SUS.',
  category: 'brasil',
  coverImage: {
    src: '/images/news/covid-19-alerta-em-4-estados-quem-deve-tomar-a-vacina.jpg',
    alt: 'Folha com os grupos da vacina da Covid-19 no SUS, dois frascos, seringa e calendário de dezembro de 2026.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'pedro-bueno-salvador',
  publishedAt: '2026-12-11',
  updatedAt: '2026-12-11',
  tags: ['covid-19', 'vacinacao', 'saude', 'sus', 'ministerio-da-saude'],
  featuredCalculators: ['contador-de-dias'],
  highlights: [
    {
      value: '4',
      label: 'Unidades da federação em alerta',
      note: 'DF, RJ, ES e MG.',
    },
    {
      value: '2,69 mi',
      label: 'Doses extras em dezembro',
      note: 'Previsão do Ministério da Saúde.',
    },
    {
      value: '58%',
      label: 'Óbitos por SRAG ligados à Covid',
      note: 'Nas últimas quatro semanas analisadas.',
    },
  ],
  sections: [
    {
      heading: 'Onde os casos estão subindo',
      paragraphs: [
        'O Ministério da Saúde informou em 11 de dezembro que mantém o alerta para o aumento de casos de Covid-19. Distrito Federal, Rio de Janeiro, Espírito Santo e Minas Gerais entraram no nível de alerta para a síndrome respiratória aguda grave (SRAG), o quadro que costuma levar à internação.',
        'A alta se concentra no centro e no sul do país: Goiás, Mato Grosso, Mato Grosso do Sul, Distrito Federal, Minas Gerais, São Paulo, Rio de Janeiro, Espírito Santo, Paraná, Santa Catarina e Rio Grande do Sul. O avanço também começa em estados do Nordeste, como Bahia, Pernambuco e Sergipe.',
        'Nas últimas quatro semanas analisadas, o coronavírus respondeu por 35,7% dos casos de SRAG e por 58% dos óbitos. Para comparação, o número de casos graves de Covid-19 em 2026 ficou 81% abaixo do de 2023, e o de mortes, 88% abaixo.',
        'O movimento já aparecia no boletim InfoGripe, da Fiocruz, divulgado em 3 de dezembro, que apontava aumento de casos graves no Distrito Federal e em dez estados. A comparação com anos anteriores mostra que o patamar é menor, mas o recorte das últimas semanas indica que a circulação do vírus voltou a pesar nas internações.',
      ],
      table: {
        caption: 'Casos graves e mortes por Covid-19',
        columns: ['Indicador', '2023', '2026'],
        rows: [
          ['Casos de SRAG por Covid-19', '22.776', '4.178'],
          ['Óbitos', '4.086', '494'],
        ],
      },
    },
    {
      heading: 'Quem deve tomar a vacina no SUS',
      image: {
        src: '/images/news/covid-19-alerta-em-4-estados-quem-deve-tomar-a-vacina-detalhe.jpg',
        alt: 'Detalhe da folha com o esquema da vacina da Covid-19 para cada grupo.',
        caption: 'Grupos da vacinação em ilustração do PortalFina.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'A vacina é gratuita, mas a frequência muda conforme o grupo. Idosos tomam uma dose por ano, mesmo que já tenham recebido outras, respeitando pelo menos seis meses desde a última. Imunocomprometidos a partir de 5 anos tomam uma dose a cada seis meses.',
        'Um exemplo: um idoso que tomou a última dose em 10 de maio de 2026 completou o intervalo mínimo de seis meses em 10 de novembro. Se ainda não recebeu a dose do período, vale procurar a unidade de saúde com o cartão de vacinação para conferir.',
        'Pessoas com comorbidades, como algumas doenças crônicas, seguem orientações específicas de cada grupo. Em caso de dúvida, a orientação é perguntar na Unidade Básica de Saúde.',
      ],
      table: {
        caption: 'Esquema informado pelo Ministério da Saúde',
        columns: ['Grupo', 'Doses'],
        rows: [
          ['60 anos ou mais', 'uma por ano'],
          ['Imunocomprometidos a partir de 5 anos', 'uma a cada seis meses'],
          ['Gestantes', 'uma a cada gestação'],
          ['6 meses a menores de 5 anos', 'duas ou três'],
        ],
      },
    },
    {
      heading: 'Mais doses e o que fazer se tiver sintomas',
      paragraphs: [
        'Segundo o ministério, 9,2 milhões de doses foram aplicadas no país em 2026. Para dezembro, estão previstas mais 2,69 milhões de doses extras, para atender os pedidos dos estados. A disponibilidade em cada posto depende da distribuição local, por isso vale confirmar antes de sair de casa.',
        'Quem está no grupo de risco e tem sintomas respiratórios deve procurar atendimento logo. O SUS oferece o antiviral nirmatrelvir com ritonavir a pacientes de alto risco, e o tratamento precisa começar nos primeiros cinco dias de sintomas, com avaliação médica.',
        'Falta de ar, cansaço intenso ou piora rápida são sinais para buscar um serviço de urgência. Também ajudam a reduzir o contágio a lavagem das mãos, os ambientes ventilados e o uso de máscara por quem está com sintomas.',
      ],
    },
  ],
  faq: [
    {
      question: 'A vacina da Covid-19 é de graça?',
      answer:
        'Sim. Para os grupos do calendário, a dose é aplicada gratuitamente no SUS.',
    },
    {
      question: 'Idoso que já tomou várias doses precisa de outra?',
      answer:
        'Pode precisar. A orientação é de uma dose por ano para quem tem 60 anos ou mais, com intervalo mínimo de seis meses desde a última.',
    },
  ],
  sources: [
    {
      label:
        'Agência Gov: Ministério da Saúde mantém alerta para aumento de casos de Covid-19',
      url: 'https://agenciagov.ebc.com.br/noticias/202612/covid-19-ministerio-da-saude-mantem-alerta-para-aumento-de-casos-da-doenca-reforca-medidas-de-prevencao-e-a-vacinacao-dos-grupos-recomendados',
    },
    {
      label:
        'Agência Brasil: casos graves de Covid-19 aumentam em dez estados e no DF, diz Fiocruz',
      url: 'https://agenciabrasil.ebc.com.br/saude/noticia/2026-12/casos-graves-de-covid-19-aumentam-em-dez-estados-e-no-df-diz-fiocruz',
    },
  ],
} as const satisfies NewsDocument;
