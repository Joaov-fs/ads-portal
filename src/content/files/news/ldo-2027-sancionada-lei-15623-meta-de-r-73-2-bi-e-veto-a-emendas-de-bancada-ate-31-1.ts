import type { NewsDocument } from '../../types';

export const newsLdo2027Sancionada = {
  kind: 'news',
  slug: 'ldo-2027-sancionada-lei-15623-meta-de-r-73-2-bi-e-veto-a-emendas-de-bancada-ate-31-1',
  title:
    'LDO 2027 é sancionada: meta de R$ 73,2 bi e veto ao prazo de 31/1 para emendas de bancada',
  description:
    'A Lei 15.623 fixa as regras do Orçamento de 2027 e mantém a meta de superávit. Lula vetou trechos sobre emendas, relatórios e crédito suplementar.',
  category: 'politica',
  coverImage: {
    src: '/images/news/ldo-2027-sancionada-lei-15623-meta-de-r-73-2-bi-e-veto-a-emendas-de-bancada-ate-31-1-foto.jpg',
    alt: 'Mesa diretora do plenário durante a sessão conjunta do Congresso, com a bandeira do Brasil à esquerda e parlamentares sentados e em pé atrás da bancada.',
    caption:
      'Mesa da sessão do Congresso que aprovou a LDO de 2027, em 17/12/2026.',
    credit: 'Foto: Ton Molina/Agência Senado',
    license: 'CC BY-SA 4.0',
    sourceUrl: 'https://www.flickr.com/photos/agenciasenado/55715188045/',
  },
  authorId: 'sara-souza',
  publishedAt: '2027-01-01',
  updatedAt: '2027-01-01',
  tags: ['ldo', 'orcamento', 'sancao', 'veto', 'meta-fiscal', 'emendas'],
  featuredCalculators: ['porcentagem'],
  inOneMinute: {
    whatHappened:
      'Lula sancionou em 31/12/2026 a Lei de Diretrizes Orçamentárias de 2027, aprovada pelo Congresso em 17/12, e vetou parte do texto em mensagem ao Congresso.',
    whatChangesForYou:
      'Nenhum benefício muda de valor agora. A lei define o teto de gastos e a meta fiscal que o governo precisa cumprir, o que pesa sobre o ritmo das obras e dos programas ao longo de 2027.',
    whatComesNext:
      'O Orçamento de 2027 também precisa ser sancionado. Os vetos à LDO voltam ao Congresso, que decide se os derruba ou os mantém em sessão conjunta.',
  },
  highlights: [
    {
      value: 'R$ 36,6 bi',
      label: 'Folga acima e abaixo da meta',
      note: 'A meta pode variar nessa faixa sem descumprimento.',
    },
    {
      value: '39,4%',
      label: 'Dos precatórios entram na meta',
      note: 'Parte dessas despesas é contada no cálculo do resultado.',
    },
    {
      value: '0,2%',
      label: 'Reserva de contingência mínima',
      note: 'Percentual da receita corrente líquida estimada.',
    },
  ],
  sections: [
    {
      heading: 'O que a Lei 15.623 manda cumprir em 2027',
      image: {
        src: '/images/news/ldo-2027-sancionada-lei-15623-meta-de-r-73-2-bi-e-veto-a-emendas-de-bancada-ate-31-1-detalhe.jpg',
        alt: 'Presidente e integrantes da mesa conversam durante a sessão do Congresso, com um deputado falando ao microfone em primeiro plano.',
        caption: 'Mesa diretora na sessão conjunta do Congresso de 17/12/2026.',
        credit: 'Foto: Ton Molina/Agência Senado',
        license: 'CC BY-SA 4.0',
        sourceUrl: 'https://www.flickr.com/photos/agenciasenado/55714771756/',
      },
      paragraphs: [
        'A Lei 15.623, de 31 de dezembro de 2026, foi publicada em edição extra do Diário Oficial da União no mesmo dia. Ela traz as diretrizes para elaborar e executar o Orçamento de 2027. Desde a notícia anterior do portal, que tratava da aprovação no Congresso em 17/12, o que mudou é a sanção e a lista de vetos.',
        'A meta é um superávit primário de R$ 73.216.092.959 para o Governo Central (art. 2º). Superávit primário é arrecadar mais do que se gasta, sem contar os juros da dívida. A lei aceita um intervalo: o limite superior é um superávit de R$ 109.824.139.439 e o inferior, de R$ 36.608.046.480.',
        'Na conta, a folga é simétrica. Subtraindo a meta do limite superior, 109,82 menos 73,22, sobram R$ 36,61 bilhões. Subtraindo o limite inferior da meta, 73,22 menos 36,61, dá os mesmos R$ 36,61 bilhões. O governo cumpre a regra se o resultado ficar dentro dessa faixa.',
        'O texto também permite descontar da meta parte dos gastos com precatórios, as dívidas da União reconhecidas pela Justiça: 39,4% das despesas com precatórios e requisições de pequeno valor previstas originalmente na lei orçamentária entram nesse cálculo (art. 2º, § 3º). Para o Orçamento de Investimento, que cobre as estatais, a meta é um déficit de R$ 7,56 bilhões (art. 3º).',
      ],
      table: {
        caption: 'Números fixados na Lei 15.623',
        columns: ['Item', 'O que a lei prevê'],
        rows: [
          ['Meta do Governo Central', 'Superávit de R$ 73.216.092.959'],
          ['Limite superior da meta', 'Superávit de R$ 109.824.139.439'],
          ['Limite inferior da meta', 'Superávit de R$ 36.608.046.480'],
          ['Orçamento de Investimento', 'Déficit de R$ 7.555.171.729'],
          [
            'Reserva de contingência',
            'No mínimo 0,2% da receita corrente líquida (art. 13)',
          ],
          [
            'Fundo Partidário',
            'Valor da lei orçamentária de 2023, corrigido pela LC 200/2023',
          ],
        ],
      },
    },
    {
      heading: 'O que Lula vetou',
      paragraphs: [
        'Na Mensagem nº 1.035, o governo vetou parcialmente o projeto por inconstitucionalidade e contrariedade ao interesse público. Entre os trechos barrados está o prazo de 31/1/2027 para as bancadas estaduais indicarem emendas (art. 91, § 1º, I). A justificativa é que a data deixaria de fora os parlamentares eleitos em 2026, que só tomam posse em 1º/2/2027.',
        'Também caiu a regra que obrigava o governo a divulgar em cinco dias os impedimentos técnicos às emendas (art. 79). O motivo apresentado foi a inviabilidade operacional. A aprovação no Congresso tinha destacado esse prazo; ele não vale na lei sancionada.',
        'Outro veto atinge as prerrogativas de ex-parlamentares sobre emendas (art. 84), com base na decisão do STF na ADPF 854. Foram barrados ainda dispositivos que ampliavam despesas, como residências funcionais e automóveis de representação (art. 18), e seis novos demonstrativos no relatório bimestral do governo (art. 73, § 6º, VIII a XIII).',
        'O governo vetou, por fim, as regras que direcionavam o esforço de limitação de gastos apenas ao Poder Executivo (art. 73, § 23), sob o argumento de que a consolidação fiscal deve envolver toda a União, e a possibilidade de crédito suplementar por Legislativo, Judiciário, MPU e DPU com base em excesso de arrecadação (art. 55).',
      ],
    },
    {
      heading: 'Prazos das emendas que seguem valendo',
      paragraphs: [
        'O calendário de execução das emendas foi mantido no art. 87. Depois da publicação da lei orçamentária, o sistema Siop abre em até 2 dias, os autores têm até 8 dias para indicar beneficiários e prioridades e o governo tem até 100 dias, contados do fim desse prazo, para executar, analisar e registrar impedimentos.',
        'Somando os três prazos, o ciclo pode chegar a 110 dias a partir da publicação da lei orçamentária de 2027. Nas emendas para a saúde, os repasses do Fundo Nacional de Saúde a entidades privadas sem fins lucrativos devem sair em até 30 dias, sob pena de devolução do dinheiro ao fundo (art. 47, § 11).',
      ],
    },
    {
      heading: 'O que muda para o cidadão e o que vem agora',
      paragraphs: [
        'Para quem recebe benefício ou paga imposto, a LDO não altera valores. O efeito é indireto: a meta e a reserva de contingência orientam quanto o governo pode gastar e o quanto pode bloquear se a arrecadação decepcionar. Quando há bloqueio, investimentos e custeio costumam sentir primeiro.',
        'Os vetos agora vão ao Congresso. Se parlamentares quiserem derrubar algum, a votação é em sessão conjunta, com maioria absoluta de deputados e senadores. O Orçamento de 2027, aprovado na mesma sessão de 17/12, é o próximo texto da fila de sanção.',
      ],
    },
  ],
  faq: [
    {
      question: 'A LDO já está valendo?',
      answer:
        'Sim. A Lei 15.623 foi sancionada e publicada em 31/12/2026. Ela vale para elaborar e executar o Orçamento de 2027, que ainda precisa ser sancionado.',
    },
    {
      question: 'O governo precisa fechar 2027 exatamente em R$ 73,2 bilhões?',
      answer:
        'Não. A meta tem um intervalo, de um superávit de R$ 36,6 bilhões a R$ 109,8 bilhões. Dentro dessa faixa, a meta é considerada cumprida.',
    },
    {
      question: 'O que acontece com os vetos?',
      answer:
        'Eles voltam ao Congresso, que pode derrubá-los ou mantê-los em sessão conjunta. Até a votação, os trechos vetados não valem.',
    },
  ],
  sources: [
    {
      label: 'Planalto: Lei nº 15.623, de 31 de dezembro de 2026',
      url: 'https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/lei/l15623.htm',
    },
    {
      label: 'Planalto: Mensagem de veto nº 1.035, de 31 de dezembro de 2026',
      url: 'https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/msg/vep/vep-1035-26.htm',
    },
    {
      label:
        'Agência Senado: LDO é aprovada com meta de superávit de R$ 73,2 bilhões',
      url: 'https://www12.senado.leg.br/noticias/materias/2026/12/17/ldo-e-aprovada-com-meta-de-superavit-de-r-73-2-bilhoes',
    },
  ],
} as const satisfies NewsDocument;
