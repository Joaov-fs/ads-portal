import type { NewsDocument } from '../../types';

export const newsReceitaDesenhosSus = {
  kind: 'news',
  slug: 'receita-medica-com-desenhos-no-sus-a-partir-de-janeiro',
  title: 'SUS terá receita médica com desenhos e vídeos a partir de janeiro',
  description:
    'Ministério da Saúde assina acordo para receituário com ilustrações, QR Code, vídeos e braile no e-SUS APS. Veja para quem serve e o que falta.',
  category: 'brasil',
  coverImage: {
    src: '/images/news/receita-medica-com-desenhos-no-sus-a-partir-de-janeiro.jpg',
    alt: 'Ilustração de uma receita médica com desenhos de sol e lua indicando horários, cartelas de remédio e celular.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'thales-xavier',
  publishedAt: '2026-12-17',
  updatedAt: '2026-12-17',
  tags: ['saude', 'sus', 'remedios', 'acessibilidade'],
  featuredCalculators: ['contador-de-dias'],
  highlights: [
    {
      value: 'Janeiro',
      label: 'Previsão nas unidades de saúde',
      note: 'Dentro do prontuário e-SUS APS.',
    },
    {
      value: '40 milhões',
      label: 'Analfabetos ou analfabetos funcionais',
      note: 'Com 15 anos ou mais, pelo Inaf 2024.',
    },
    {
      value: '80%+',
      label: 'Equipes de Saúde da Família',
      note: 'Usam o prontuário eletrônico.',
    },
  ],
  sections: [
    {
      heading: 'O que o Ministério da Saúde anunciou',
      paragraphs: [
        'O Ministério da Saúde assinou em 16/12 um acordo de cooperação para desenvolver e avaliar um receituário acessível no Sistema Único de Saúde (SUS). A proposta é que a receita explique o tratamento com ilustrações e vídeos, além do texto, para pessoas com baixo letramento, dificuldade visual ou dificuldade de compreensão.',
        'O acordo é com a Saúde para Todos, ligada à plataforma Cuidado para Todos, idealizada pelo médico de Família e Comunidade Lucas Cardim. A experiência começou em 2020, em Petrolina (PE), como ferramenta de código aberto para prescrições acessíveis.',
        'Segundo a Secretaria de Atenção Primária, a plataforma deve estar disponível nas unidades de saúde a partir de janeiro, dentro do prontuário eletrônico e-SUS APS. O médico poderá acessar os recursos durante a consulta e entregar ao paciente as orientações sobre os remédios e os horários.',
      ],
    },
    {
      heading: 'Como será a receita acessível',
      image: {
        src: '/images/news/receita-medica-com-desenhos-no-sus-a-partir-de-janeiro-detalhe.jpg',
        alt: 'Detalhe da ilustração da receita com horários representados por desenhos de sol e lua e um QR Code.',
        caption:
          'Exemplo ilustrativo de receita com apoio visual, criado pelo PortalFina.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'O material prevê ilustrações educativas, recursos visuais para mostrar doses e horários, QR Codes que levam a vídeos explicativos e tradução em braile, além de ajustes para quem tem baixa visão. A ideia é reduzir erros no uso dos medicamentos e melhorar a adesão ao tratamento.',
        'Na prática, um desenho de sol, por exemplo, pode ajudar a marcar o remédio da manhã, e o da lua, o da noite. Esse é só um exemplo do tipo de recurso. Os modelos oficiais ainda serão padronizados com as equipes participantes.',
        'O público é grande: o Ministério cita o Inaf 2024, indicador segundo o qual cerca de 40 milhões de brasileiros com 15 anos ou mais são analfabetos ou analfabetos funcionais, ou seja, têm dificuldade para compreender textos simples do dia a dia.',
      ],
      table: {
        caption: 'Recursos previstos no receituário',
        columns: ['Recurso', 'Para que serve'],
        rows: [
          ['Ilustrações', 'Mostrar doses e horários'],
          ['Vídeos por QR Code', 'Explicar o uso do remédio'],
          ['Braile', 'Atender quem tem deficiência visual'],
          ['Ajustes visuais', 'Ajudar quem tem baixa visão'],
        ],
      },
    },
    {
      heading: 'O que ainda não está definido',
      paragraphs: [
        'O modelo será avaliado e validado na Atenção Primária antes de eventual ampliação. As etapas incluem conhecer o perfil das equipes e dos pacientes, padronizar os desenhos e avaliar o conteúdo com métodos reconhecidos. Também haverá material para capacitar os profissionais.',
        'O Ministério fala em possível implantação progressiva, sem cronograma por cidade ou estado. O anúncio também não informa se o uso será obrigatório para os médicos. Por isso, em janeiro, a oferta pode variar de uma unidade para outra.',
      ],
    },
    {
      heading: 'O que fazer na consulta',
      paragraphs: [
        'Quem tem dificuldade para ler pode, desde já, pedir ao profissional que explique a receita em voz alta e repita os horários com as próprias palavras para confirmar o entendimento. Levar um familiar e todos os remédios em uso também ajuda a evitar doses repetidas.',
        'Se a unidade já oferecer a receita com desenhos em 2027, peça a versão visual e guarde-a junto dos remédios. Em caso de dúvida sobre dose ou horário, procure a unidade de saúde ou um farmacêutico antes de tomar o medicamento.',
      ],
    },
  ],
  faq: [
    {
      question: 'A receita com desenhos já vale em todo o país?',
      answer:
        'Não há garantia disso. A previsão é de disponibilidade nas unidades a partir de janeiro, com avaliação e possível ampliação gradual.',
    },
    {
      question: 'O paciente paga alguma coisa?',
      answer:
        'O anúncio trata de um recurso do SUS, usado no prontuário das unidades. Não há previsão de cobrança.',
    },
    {
      question: 'A receita comum deixa de existir?',
      answer:
        'Nada no anúncio diz isso. Os desenhos e vídeos são um apoio para explicar a prescrição.',
    },
  ],
  sources: [
    {
      label: 'Ministério da Saúde: acordo para receituário acessível no SUS',
      url: 'https://www.gov.br/saude/pt-br/assuntos/noticias/2026/dezembro/ministerio-da-ministerio-da-saude-firma-acordo-para-desenvolver-receituario-acessivel-a-usuarios-do-sus',
    },
    {
      label:
        'Agência Brasil: médicos do SUS poderão usar receitas com desenhos a partir de janeiro',
      url: 'https://agenciabrasil.ebc.com.br/saude/noticia/2026-12/medicos-do-sus-poderao-usar-receitas-com-desenhos-partir-de-janeiro',
    },
  ],
} as const satisfies NewsDocument;
