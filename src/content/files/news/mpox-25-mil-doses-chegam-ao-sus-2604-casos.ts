import type { NewsDocument } from '../../types';

export const newsMpoxDosesChegamAoSus = {
  kind: 'news',
  slug: 'mpox-25-mil-doses-chegam-ao-sus-2604-casos',
  title:
    'Mpox: chegam ao SUS 25 mil doses de vacina, e país já soma 2.604 casos',
  description:
    'Lote anunciado em novembro chegou: permite vacinar mais de 60 mil pessoas em duas doses. Veja quem deve procurar o serviço de referência.',
  category: 'brasil',
  coverImage: {
    src: '/images/news/mpox-25-mil-doses-chegam-ao-sus-2604-casos.jpg',
    alt: 'Ficha sobre a vacina contra mpox com 25 mil doses recebidas, frascos, caixa e calendário de dezembro.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'thales-xavier',
  publishedAt: '2026-12-11',
  updatedAt: '2026-12-11',
  tags: ['mpox', 'vacina', 'saude', 'sus', 'saude-publica'],
  featuredCalculators: ['contador-de-dias', 'porcentagem'],
  highlights: [
    {
      value: '25 mil',
      label: 'Doses recebidas pelo SUS',
      note: 'Cada frasco permite até 5 aplicações.',
    },
    {
      value: '2.604',
      label: 'Casos de mpox no Brasil em 2026',
      note: 'Dados do Ministério da Saúde até 10/12.',
    },
    {
      value: '28 dias',
      label: 'Intervalo entre as duas doses',
      note: 'O esquema completo tem duas aplicações.',
    },
  ],
  sections: [
    {
      heading: 'O que mudou: o lote chegou',
      paragraphs: [
        'O Ministério da Saúde recebeu 25 mil doses de vacina contra mpox para o SUS, informou a Agência Brasil em 10/12. Em novembro, a pasta havia anunciado que o lote estava garantido e que a entrega levaria cerca de três semanas.',
        'Segundo o ministério, cada frasco permite até cinco aplicações. Com isso, mais de 60 mil pessoas podem ser imunizadas no esquema de duas doses, com intervalo de 28 dias.',
        'Um exemplo de calendário: quem receber a primeira dose em 15/12 deve voltar em 12/1/2027, 28 dias depois. A data efetiva depende do agendamento no serviço que atende o paciente.',
      ],
    },
    {
      heading: 'Quem deve procurar a vacina',
      image: {
        src: '/images/news/mpox-25-mil-doses-chegam-ao-sus-2604-casos-detalhe.jpg',
        alt: 'Detalhe da ficha com doses, pessoas atendidas e intervalo, ao lado de dois frascos de vacina.',
        caption:
          'A vacinação é voltada a grupos de risco, não a toda a população.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'A vacinação não é em massa. A Organização Mundial da Saúde recomenda imunizar grupos de risco, com prioridade para pessoas imunossuprimidas e pessoas que vivem com HIV ou aids com contagem baixa de CD4.',
        'Quem faz parte de um grupo de risco deve perguntar sobre a elegibilidade no serviço de referência onde já é acompanhado. Quem teve contato com um paciente com mpox deve procurar atendimento o quanto antes, para avaliar a vacinação após a exposição.',
        'Em orientação divulgada em novembro, o Ministério da Saúde também citava usuários de PrEP e profissionais de laboratório que manipulam amostras do vírus entre os grupos recomendados. Como a rede é organizada por estado e município, vale confirmar o local de aplicação com a secretaria de saúde.',
      ],
      table: {
        caption: 'O que fazer em cada situação',
        columns: ['Situação', 'Próximo passo'],
        rows: [
          [
            'Vive com HIV ou tem imunossupressão',
            'Consultar o serviço onde já é acompanhado',
          ],
          [
            'Teve contato com caso de mpox',
            'Procurar atendimento o quanto antes',
          ],
          ['Está com lesões na pele ou febre', 'Buscar um serviço de saúde'],
          ['Não está em grupo de risco', 'Seguir as medidas de prevenção'],
        ],
      },
    },
    {
      heading: 'Como está a doença em 2026',
      paragraphs: [
        'O ministério registra 2.604 casos e 2 mortes por mpox em 2026, até 10/12. O número de casos é 40,8% maior que o de todo o ano de 2025, que também teve 2 mortes.',
        'A comparação com o surto de 2022 mostra outro tamanho: naquele ano foram 10.633 casos e 14 mortes. Os 2.604 casos de 2026 representam uma queda de cerca de 75,5% em relação àquele total, mas o crescimento sobre 2025 explica a atenção das autoridades.',
        'Em 4/12, o balanço citado pelo governo era de 2.205 casos, 399 a menos que o atual. Como as publicações não informam a data de corte de cada contagem, a diferença não deve ser lida como o total de novos casos em seis dias.',
      ],
    },
    {
      heading: 'Sintomas e cuidados',
      paragraphs: [
        'Os sinais mais comuns são febre, lesões na pele e aumento dos gânglios. O período de incubação costuma ir de 3 a 16 dias e pode chegar a 21.',
        'Ao notar sintomas, procure uma unidade de saúde, evite contato próximo com outras pessoas até a avaliação e não compartilhe toalhas, roupas de cama ou objetos pessoais.',
        'A vacina é uma das ferramentas de proteção e não substitui a prevenção nem o atendimento médico. Quem tomou a primeira dose precisa completar o esquema na data indicada.',
      ],
    },
  ],
  faq: [
    {
      question: 'Qualquer pessoa pode tomar a vacina contra mpox?',
      answer:
        'Não. A aplicação no SUS é voltada a grupos de risco e a contatos avaliados pela equipe de saúde.',
    },
    {
      question: 'Quantas doses são necessárias?',
      answer: 'Duas doses, com intervalo de 28 dias entre elas.',
    },
  ],
  sources: [
    {
      label:
        'Agência Brasil: Ministério da Saúde recebe 25 mil doses de vacina contra mpox',
      url: 'https://agenciabrasil.ebc.com.br/saude/noticia/2026-12/ministerio-da-saude-recebe-25-mil-doses-de-vacina-contra-mpox',
    },
    {
      label:
        'Ministério da Saúde: ministério garante 25 mil doses de vacina após negociação internacional',
      url: 'https://www.gov.br/saude/pt-br/assuntos/noticias/2026/novembro/mpox-ministerio-da-saude-garante-25-mil-doses-de-vacina-apos-negociacao-internacional',
    },
  ],
} as const satisfies NewsDocument;
