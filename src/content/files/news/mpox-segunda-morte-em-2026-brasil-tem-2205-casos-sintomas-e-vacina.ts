import type { NewsDocument } from '../../types';

export const newsMpoxSegundaMorte2026 = {
  kind: 'news',
  slug: 'mpox-segunda-morte-em-2026-brasil-tem-2205-casos-sintomas-e-vacina',
  title:
    'Mpox: Rio confirma a segunda morte do ano e Brasil soma 2.205 casos em 2026',
  description:
    'Estado do Rio confirmou o óbito em 4/12. Veja os sintomas, quem pode tomar a vacina no SUS e como contar o prazo de observação após um contato.',
  category: 'brasil',
  coverImage: {
    src: '/images/news/mpox-segunda-morte-em-2026-brasil-tem-2205-casos-sintomas-e-vacina.jpg',
    alt: 'Documento com os números da mpox em 2026, calendário de dezembro, frasco de vacina e lupa.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'thales-xavier',
  publishedAt: '2026-12-05',
  updatedAt: '2026-12-05',
  tags: ['mpox', 'vacina', 'saude', 'sus', 'rio-de-janeiro'],
  featuredCalculators: ['contador-de-dias', 'porcentagem'],
  highlights: [
    {
      value: '2.205',
      label: 'Casos confirmados no Brasil em 2026',
      note: 'Número do Ministério da Saúde citado em 4/12.',
    },
    {
      value: '2',
      label: 'Mortes por mpox no ano',
      note: 'As duas no estado do Rio de Janeiro.',
    },
    {
      value: '634',
      label: 'Casos no estado do Rio',
      note: 'Painel estadual, com 666 em investigação.',
    },
    {
      value: '21 dias',
      label: 'Incubação máxima',
      note: 'Em geral vai de 3 a 16 dias.',
    },
  ],
  sections: [
    {
      heading: 'O que foi confirmado em 4 de dezembro',
      paragraphs: [
        'A Secretaria de Estado de Saúde do Rio de Janeiro confirmou, em 4/12, a segunda morte por mpox no estado em 2026. É também a segunda morte pela doença no país neste ano. Segundo a Agência Brasil, a vítima era um homem de 20 a 39 anos, que estava internado em estado grave e tinha uma doença imunossupressora anterior, ou seja, uma condição que reduz as defesas do organismo.',
        'A primeira morte de 2026 ocorreu na capital fluminense em outubro e foi confirmada em novembro. No balanço nacional, o Ministério da Saúde soma 2.205 casos confirmados, a maioria em homens de 30 a 39 anos. É o maior número de registros desde o surto de 2022, ano em que o país teve mais de 10,5 mil casos e 14 mortes.',
        'O avanço foi rápido. Em 16/11, a Agência Brasil informava 1.099 casos no país. A diferença para os 2.205 citados em 4/12 é de 1.106 casos, o que equivale a pouco mais que o dobro. As publicações não informam a data de corte de cada contagem, por isso a comparação serve como ordem de grandeza, e não como ritmo semanal exato.',
      ],
    },
    {
      heading: 'Quantos casos o estado do Rio registra',
      image: {
        src: '/images/news/mpox-segunda-morte-em-2026-brasil-tem-2205-casos-sintomas-e-vacina-detalhe.jpg',
        alt: 'Detalhe da ilustração: documento com os números da mpox no Brasil e no estado do Rio em 2026.',
        caption: 'Números divulgados pela Agência Brasil em 4/12/2026.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'O painel estadual aponta 634 casos confirmados no Rio de Janeiro em 2026 e outros 666 em investigação. Em 16/11, eram 396 confirmados no estado. São 238 casos a mais, alta de cerca de 60% em menos de três semanas. Em todo o ano passado, o estado teve 118 notificações positivas.',
        'Segundo as autoridades estaduais, 500 profissionais de saúde foram capacitados e os municípios recebem suporte técnico. Em novembro, o portal mostrou que a cidade do Rio chegou a suspender a vacinação por falta de doses. O Ministério da Saúde informou ter adquirido 25 mil doses, em um mercado em que o fabricante tem capacidade limitada.',
      ],
      table: {
        caption: 'Mpox em 2026: como os números mudaram',
        columns: ['Recorte', 'Em 16/11', 'Em 4/12'],
        rows: [
          ['Casos confirmados no Brasil', '1.099', '2.205'],
          ['Casos confirmados no estado do Rio', '396', '634'],
          ['Mortes no país', '1', '2'],
        ],
      },
    },
    {
      heading: 'Sintomas, transmissão e o que fazer em caso de suspeita',
      paragraphs: [
        'O sinal mais comum são lesões ou erupções na pele e nas mucosas, como bolhas e feridas. Elas podem aparecer no rosto, nas mãos, nos pés e na região genital. Também podem surgir ínguas, febre, dor de cabeça, dores musculares, calafrios e cansaço. Algumas pessoas têm poucas lesões e nem chegam a ter febre. O quadro costuma durar de duas a quatro semanas.',
        'A transmissão ocorre principalmente por contato físico próximo e direto com lesões, pele, secreções e fluidos de uma pessoa infectada, inclusive em relações sexuais. Roupas, toalhas, roupas de cama e utensílios contaminados também transmitem, assim como gotículas em contato próximo e prolongado.',
        'Quem tiver sintomas, ou teve contato com um caso suspeito ou confirmado, deve procurar uma unidade de saúde. Até a avaliação, a orientação é evitar contato próximo com outras pessoas, não compartilhar objetos pessoais, lavar as mãos com frequência e não espremer as lesões. Não há remédio específico: o tratamento alivia os sintomas e acompanha possíveis complicações.',
        'Um exemplo de contagem: o período de incubação vai, em geral, de 3 a 16 dias e pode chegar a 21. Quem teve contato com um caso confirmado em 5/12 deve ficar atento a sinais pelo menos até 26/12, data que corresponde a 21 dias depois. O contador de dias do portal ajuda a refazer a conta com outra data.',
      ],
    },
    {
      heading: 'Quem pode tomar a vacina no SUS',
      paragraphs: [
        'O Brasil não faz vacinação em massa contra mpox. A vacina é destinada a grupos específicos, como pessoas que vivem com HIV ou aids, usuários de PrEP, profissionais de laboratório que manipulam amostras do vírus e pessoas com contato de risco médio ou alto com casos suspeitos ou confirmados, depois de avaliação da vigilância em saúde.',
        'O esquema tem duas doses, com intervalo de 28 dias. Quem tomar a primeira em 7/12, por exemplo, completa os 28 dias em 4/1/2027. Os locais e o cronograma são definidos por estados e municípios, por isso vale confirmar na secretaria de saúde da sua cidade antes de sair de casa.',
      ],
    },
  ],
  faq: [
    {
      question: 'Preciso tomar a vacina contra mpox agora?',
      answer:
        'Só quem está nos grupos definidos pelo Ministério da Saúde ou teve contato de risco, após avaliação. Não há vacinação para toda a população.',
    },
    {
      question: 'Mpox é transmitida pelo ar?',
      answer:
        'Não predominantemente. A principal via é o contato próximo e direto com lesões e fluidos. Gotículas em contato próximo e prolongado e objetos contaminados também podem transmitir.',
    },
    {
      question: 'Onde procurar atendimento?',
      answer:
        'Em uma unidade de saúde, especialmente se houver lesões na pele com febre ou ínguas, ou contato recente com um caso.',
    },
  ],
  sources: [
    {
      label: 'Agência Brasil: Rio de Janeiro registra segunda morte por mpox',
      url: 'https://agenciabrasil.ebc.com.br/saude/noticia/2026-12/rio-de-janeiro-registra-segunda-morte-por-mpox',
    },
    {
      label:
        'Radioagência Nacional: Brasil registra segunda morte por mpox no Rio de Janeiro',
      url: 'https://agenciabrasil.ebc.com.br/radioagencia-nacional/saude/audio/2026-12/brasil-registra-segunda-morte-por-mpox-no-rio-de-janeiro',
    },
    {
      label:
        'Agência Brasil: com quase 400 casos, Rio passa a atualizar diariamente os dados',
      url: 'https://agenciabrasil.ebc.com.br/saude/noticia/2026-11/mpox-com-quase-400-casos-rio-passa-atualizar-diariamente-os-dados',
    },
    {
      label: 'Ministério da Saúde: perguntas frequentes sobre mpox',
      url: 'https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/m/mpox/faq',
    },
  ],
} as const satisfies NewsDocument;
