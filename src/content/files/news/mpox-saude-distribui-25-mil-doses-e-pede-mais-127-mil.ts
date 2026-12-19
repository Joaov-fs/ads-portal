import type { NewsDocument } from '../../types';

export const newsMpoxSaudeDistribui25MilPede127Mil = {
  kind: 'news',
  slug: 'mpox-saude-distribui-25-mil-doses-e-pede-mais-127-mil',
  title: 'Mpox: Saúde distribui 25 mil doses a 18 estados e pede mais 127 mil',
  description:
    'Primeira fase leva 13.120 doses a 18 estados, e novos lotes são esperados a partir de janeiro. Veja o que muda na vacinação e quem tem prioridade.',
  category: 'brasil',
  coverImage: {
    src: '/images/news/mpox-saude-distribui-25-mil-doses-e-pede-mais-127-mil.jpg',
    alt: 'Ficha sobre a vacina contra mpox com 25 mil doses, primeira fase de 13.120 e novo pedido de 127 mil, ao lado de caixa e etiqueta.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'pedro-bueno-salvador',
  publishedAt: '2026-12-19',
  updatedAt: '2026-12-19',
  tags: ['mpox', 'vacina', 'saude', 'sus', 'saude-publica'],
  featuredCalculators: ['porcentagem', 'contador-de-dias'],
  highlights: [
    {
      value: '13.120',
      label: 'Doses na 1ª fase',
      note: 'Distribuídas a 18 estados a partir de 18/12.',
    },
    {
      value: '127 mil',
      label: 'Novo pedido de doses',
      note: 'Lotes previstos a partir de janeiro.',
    },
    {
      value: '5',
      label: 'Mortes por mpox em 2026',
      note: 'Três no Rio de Janeiro e duas em São Paulo.',
    },
  ],
  sections: [
    {
      heading: 'O que mudou desde o lote de 25 mil doses',
      paragraphs: [
        'O Ministério da Saúde começou em 18/12 a distribuir as 25 mil doses de vacina contra mpox que chegaram ao país. Esse é todo o volume que o fabricante havia disponibilizado ao Brasil até agora. Quando o lote foi anunciado, o portal mostrou que a chegada permitia ampliar a vacinação; a novidade é a divisão entre os estados e o pedido de um segundo lote.',
        'A primeira fase leva 13.120 doses a 18 estados. São Paulo recebe 3 mil, o Rio de Janeiro 3 mil e o Ceará 1,5 mil. Juntos, esses três estados somam 7.500 doses, cerca de 57% da primeira fase, e concentram 73,75% dos casos do país em 2026.',
        'As 5.620 doses restantes da primeira fase, a diferença entre 13.120 e 7.500, seguem para os outros 15 estados contemplados.',
      ],
    },
    {
      heading: 'Pedido de 127 mil doses e quando podem chegar',
      image: {
        src: '/images/news/mpox-saude-distribui-25-mil-doses-e-pede-mais-127-mil-detalhe.jpg',
        alt: 'Detalhe da ficha com doses a distribuir, primeira fase, novo pedido e previsão de lotes.',
        caption: 'Os 127 mil são um pedido: os lotes dependem da entrega.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'Na noite de 16/12, a Organização Pan-Americana da Saúde (Opas) informou que o laboratório dinamarquês sinalizou mais 127 mil doses. O ministério formalizou o pedido pelo Fundo Rotatório da Opas, e a previsão é de que os lotes cheguem a partir de janeiro.',
        'Se o pedido for atendido por inteiro, o Brasil passaria a contar com 152 mil doses entre o lote atual e o novo, a soma de 25 mil com 127 mil. Isso ainda é previsão: a chegada depende da entrega do fabricante.',
        'Um exemplo de prazo: quem tomar a primeira dose em 21/12 deve voltar em 18/1/2027 para a segunda, 28 dias depois, quando o esquema tem duas aplicações. A data efetiva depende do agendamento no serviço que atende o paciente.',
      ],
      table: {
        caption: 'Doses de mpox em números',
        columns: ['Item', 'Quantidade'],
        rows: [
          ['Lote atual', '25 mil doses'],
          ['Primeira fase de distribuição', '13.120 doses'],
          ['Destino a SP, RJ e CE', '7.500 doses'],
          ['Novo pedido à Opas', '127 mil doses'],
          ['Distribuídas desde 2023', 'mais de 93 mil doses'],
          ['Aplicadas desde 2023', '69,4 mil doses'],
        ],
      },
    },
    {
      heading: 'Nova orientação sobre como aplicar a vacina',
      paragraphs: [
        'O ministério também divulgou uma nova recomendação: a via subcutânea passa a ser a prioritária para pessoas que vivem com HIV ou aids e têm CD4 abaixo de 200 células por milímetro cúbico. Para os demais grupos citados, a aplicação continua intradérmica.',
        'Quem faz parte de um grupo de risco deve perguntar sobre a elegibilidade no serviço de referência onde já é acompanhado. A vacinação não é aberta a toda a população.',
        'Desde 2023, o ministério distribuiu mais de 93 mil doses, e 69,4 mil foram aplicadas, o equivalente a cerca de 75% do total. Em 2026, mais de 25 mil doses já foram aplicadas.',
      ],
    },
    {
      heading: 'Casos e mortes em 2026',
      paragraphs: [
        'O ministério informa cerca de 3 mil casos de mpox em 2026, uma queda de 71,7% em relação a 2022, quando foram 10.591 casos. As mortes são 5 este ano, contra 14 em 2022, queda de 64,3%.',
        'As cinco mortes de 2026 foram registradas no Rio de Janeiro (3) e em São Paulo (2). Na notícia anterior do portal, de 11/12, o balanço era de 2.604 casos e 2 mortes; os números do ministério agora são maiores.',
        'Ao notar febre, lesões na pele ou aumento dos gânglios, procure uma unidade de saúde, evite contato próximo até a avaliação e não compartilhe toalhas ou roupas de cama.',
      ],
    },
  ],
  faq: [
    {
      question: 'Qualquer pessoa pode tomar a vacina contra mpox?',
      answer:
        'Não. A aplicação no SUS é voltada a grupos de risco e a contatos avaliados pela equipe de saúde. Consulte o serviço de referência onde você é acompanhado.',
    },
    {
      question: 'Quando chegam as 127 mil doses pedidas?',
      answer:
        'O ministério prevê que os lotes cheguem a partir de janeiro, mas a data depende da entrega do fabricante.',
    },
  ],
  sources: [
    {
      label:
        'Ministério da Saúde: inicia distribuição das 25 mil novas doses da vacina e solicita mais 127 mil à Opas',
      url: 'https://www.gov.br/saude/pt-br/assuntos/noticias/2026/dezembro/mpox-ministerio-da-saude-inicia-distribuicao-das-25-mil-novas-doses-da-vacina-e-solicita-mais-127-mil-ao-fundo-da-organizacao-pan-americana-da-saude',
    },
    {
      label:
        'Agência Brasil: Saúde distribuirá 25 mil doses da vacina contra mpox a partir de sexta',
      url: 'https://agenciabrasil.ebc.com.br/saude/noticia/2026-12/saude-distribuira-25-mil-doses-da-vacina-contra-mpox-partir-de-sexta',
    },
  ],
} as const satisfies NewsDocument;
