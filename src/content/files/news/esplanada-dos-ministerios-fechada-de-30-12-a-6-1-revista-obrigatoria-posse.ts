import type { NewsDocument } from '../../types';

export const newsEsplanadaFechada = {
  kind: 'news',
  slug: 'esplanada-dos-ministerios-fechada-de-30-12-a-6-1-revista-obrigatoria-posse',
  title:
    'Esplanada dos Ministérios fica fechada de 30/12 a 6/1, com revista obrigatória na entrada',
  description:
    'O GDF fecha a Esplanada a partir das 23h de 30/12 até 6/1, com cercas, controle de acesso e revista pessoal. Os shows de 31/12 e 1º/1 exigem ingresso gratuito.',
  category: 'brasil',
  coverImage: {
    src: '/images/news/esplanada-dos-ministerios-fechada-de-30-12-a-6-1-revista-obrigatoria-posse-foto.jpg',
    alt: 'Prédios dos ministérios na Esplanada, em Brasília, iluminados à noite e refletidos em um espelho d’água.',
    caption: 'Esplanada dos Ministérios à noite, em foto de 18/12/2026.',
    credit: 'Foto: Jonas Pereira/Agência Senado',
    license: 'CC BY-SA 4.0',
    sourceUrl: 'https://www.flickr.com/photos/agenciasenado/55721047248/',
  },
  authorId: 'pedro-bueno-salvador',
  publishedAt: '2026-12-29',
  updatedAt: '2026-12-29',
  tags: ['brasilia', 'esplanada', 'reveillon', 'posse', 'seguranca'],
  featuredCalculators: ['contador-de-dias'],
  inOneMinute: {
    whatHappened:
      'O Governo do Distrito Federal anunciou, em 29/12/2026, que a Esplanada ficará fechada ao público, com cercamento, para reforçar a segurança no Réveillon e na posse presidencial.',
    whatChangesForYou:
      'Quem pretende ir à festa ou passar pela região precisa chegar com antecedência, entrar por pontos definidos e passar por revista pessoal feita pela Polícia Militar. Os shows pedem ingresso gratuito retirado antes.',
    whatComesNext:
      'O acesso volta ao normal depois do período de fechamento. Até lá, o GDF orienta o público a chegar cedo para evitar filas e a conferir as regras de entrada.',
  },
  highlights: [
    {
      value: '23h',
      label: 'Horário do início do fechamento',
      note: 'Vale a partir da noite de quarta-feira, 30/12.',
    },
    {
      value: '15h',
      label: 'Início dos shows nos dois dias',
      note: 'As apresentações são gratuitas, com ingresso retirado antes.',
    },
  ],
  sections: [
    {
      heading: 'O que o GDF decidiu sobre a Esplanada',
      paragraphs: [
        'O Governo do Distrito Federal (GDF) determinou o fechamento da Esplanada dos Ministérios a partir das 23h de quarta-feira, 30/12/2026, até 6/1/2027. A operação é coordenada pela Secretaria de Segurança Pública do DF e tem dois objetivos declarados: reforçar a segurança na virada do ano e no período que antecede a posse presidencial.',
        'Segundo a Agência Brasil, a medida foi anunciada depois de uma mochila aparentemente abandonada ser encontrada no local na segunda-feira, 28/12. O texto da reportagem não detalha o que havia na mochila e não cita decreto ou portaria com número, apenas a ordem do governo distrital.',
        'A posse presidencial está marcada para 5 de janeiro, data que o portal já noticiou depois da diplomação no Tribunal Superior Eleitoral. O fechamento vai até 6/1, um dia depois, o que cobre o período do evento.',
      ],
    },
    {
      heading: 'Como funciona o acesso e a revista',
      image: {
        src: '/images/news/esplanada-dos-ministerios-fechada-de-30-12-a-6-1-revista-obrigatoria-posse-detalhe.jpg',
        alt: 'Congresso Nacional iluminado à noite, com as duas torres e as cúpulas refletidas na água.',
        caption: 'Congresso Nacional iluminado, em foto de 18/12/2026.',
        credit: 'Foto: Jonas Pereira/Agência Senado',
        license: 'CC BY-SA 4.0',
        sourceUrl: 'https://www.flickr.com/photos/agenciasenado/55721325185/',
      },
      paragraphs: [
        'A área será cercada com gradis e tapumes, com controle de acesso. A entrada principal fica no gramado central, perto do Museu Nacional da República. Pessoas com deficiência têm um acesso separado, pela calçada próxima à Via N1.',
        'Na entrada, a revista pessoal é obrigatória e será feita pela Polícia Militar do Distrito Federal (PMDF). O monitoramento fica a cargo do Centro Integrado de Operações de Brasília, com o uso das câmeras do programa DF 360.',
        'Para quem pretende assistir às apresentações de 31/12 e 1º/1, os shows começam às 15h e são gratuitos, mas é preciso retirar o ingresso antes, pela plataforma Sympla. O GDF recomenda chegar com antecedência para evitar filas, já que a revista pode demorar nos horários de maior movimento.',
      ],
      table: {
        caption: 'Resumo das regras de acesso',
        columns: ['Item', 'Regra informada pelo GDF'],
        rows: [
          ['Fechamento', 'Das 23h de 30/12 até 6/1'],
          ['Entrada principal', 'Gramado central, perto do Museu Nacional'],
          ['Acesso de pessoas com deficiência', 'Calçada perto da Via N1'],
          ['Revista', 'Pessoal e obrigatória, pela PMDF'],
          ['Ingresso dos shows', 'Gratuito, retirado antes pelo Sympla'],
        ],
      },
    },
    {
      heading: 'O que o leitor deve fazer antes de sair de casa',
      paragraphs: [
        'Quem mora ou trabalha perto da Esplanada deve conferir com antecedência os caminhos disponíveis, porque o cercamento muda a circulação a pé na região durante o período. Servidores e visitantes de órgãos públicos devem consultar cada ministério para saber se haverá expediente ou atendimento nas datas.',
        'Quem vai aos shows deve retirar o ingresso gratuito com antecedência, levar o mínimo de itens e estar preparado para a revista. O governo local não detalhou, na informação divulgada, a lista de objetos proibidos. Por isso, o mais seguro é seguir as orientações oficiais divulgadas pelo GDF e pela PMDF no dia.',
        'Se houver mudança de horário, de ponto de entrada ou de regra, o que vale é o aviso mais recente dos órgãos de segurança do Distrito Federal. Use o contador de dias do portal para acompanhar quantos dias restam até a reabertura da área.',
      ],
    },
  ],
  faq: [
    {
      question: 'Até quando a Esplanada fica fechada?',
      answer:
        'O fechamento começa às 23h de 30/12/2026 e vai até 6/1/2027, segundo o GDF.',
    },
    {
      question: 'Preciso de ingresso para os shows?',
      answer:
        'Sim. As apresentações de 31/12 e 1º/1 são gratuitas, mas o ingresso deve ser retirado antes pelo Sympla. Os shows começam às 15h.',
    },
    {
      question: 'Há acesso para pessoas com deficiência?',
      answer:
        'Sim. Há uma entrada separada, pela calçada próxima à Via N1, segundo a informação do GDF.',
    },
  ],
  sources: [
    {
      label:
        'Agência Brasil: Esplanada dos Ministérios ficará fechada desta quarta até 6 de janeiro',
      url: 'https://agenciabrasil.ebc.com.br/politica/noticia/2026-12/esplanada-dos-ministerios-ficara-fechada-desta-quarta-ate-6-de-janeiro',
    },
    {
      label: 'Governo do Distrito Federal',
      url: 'https://www.df.gov.br/',
    },
  ],
} as const satisfies NewsDocument;
