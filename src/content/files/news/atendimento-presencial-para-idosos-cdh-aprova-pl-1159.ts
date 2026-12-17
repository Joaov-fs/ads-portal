import type { NewsDocument } from '../../types';

export const newsAtendimentoPresencialIdosos = {
  kind: 'news',
  slug: 'atendimento-presencial-para-idosos-cdh-aprova-pl-1159',
  title:
    'Atendimento presencial para idosos em bancos e serviços avança no Senado',
  description:
    'Comissão do Senado aprovou em 17/12 o PL 1.159/2026, que impede trocar o balcão só por app para idosos. Veja o que falta para virar lei.',
  category: 'brasil',
  coverImage: {
    src: '/images/news/atendimento-presencial-para-idosos-cdh-aprova-pl-1159.jpg',
    alt: 'Ilustração com o projeto de atendimento presencial, celular, óculos, contas de água e luz e um cartão.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'thales-xavier',
  publishedAt: '2026-12-17',
  updatedAt: '2026-12-17',
  tags: ['idosos', 'consumidor', 'bancos', 'servicos-publicos', 'senado'],
  featuredCalculators: ['contador-de-dias', 'bpc'],
  highlights: [
    {
      value: 'PL 1.159',
      label: 'Projeto de 2026 aprovado na comissão',
    },
    { value: '180 dias', label: 'Prazo para valer depois de publicada' },
    { value: '5', label: 'Áreas de serviços citadas' },
  ],
  sections: [
    {
      heading: 'O que a comissão aprovou',
      paragraphs: [
        'A Comissão de Direitos Humanos do Senado aprovou em 17/12, por unanimidade, o Projeto de Lei 1.159/2026, do senador Jader Barbalho (MDB-PA), com relatoria da senadora Leany Lemos (PSB-DF). O texto muda o Estatuto da Pessoa Idosa para garantir atendimento presencial e apoio humano em serviços essenciais.',
        'A proposta alcança serviços como bancos, saúde, previdência, água e energia elétrica, mesmo quando eles já são oferecidos por aplicativo, site ou telefone automatizado. O atendimento no balcão precisaria continuar disponível de forma permanente, com equipe treinada.',
        'Para a pessoa idosa, fica proibido encerrar o atendimento presencial ou substituí-lo apenas por canais digitais ou automáticos. Uma das mudanças aceitas permite que o próprio usuário escolha entre o atendimento presencial, o digital ou o apoio humano.',
      ],
    },
    {
      heading: 'Água, luz e bancos: o que muda na prática',
      image: {
        src: '/images/news/atendimento-presencial-para-idosos-cdh-aprova-pl-1159-detalhe.jpg',
        alt: 'Detalhe do resumo do projeto sobre atendimento presencial para idosos.',
        caption: 'O projeto ainda não é lei e pode mudar durante a tramitação.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'Nos serviços de água e energia, em que o consumidor não pode escolher outra empresa, a exigência de manter atendimento presencial é expressa. A definição de serviços bancários também foi ampliada durante a análise na comissão.',
        'A preocupação é com quem tem dificuldade para usar celular, senha, reconhecimento facial ou menus automáticos. Situações comuns são contestar uma cobrança na conta de luz, desbloquear um cartão ou resolver uma pendência de benefício.',
        'Se virar lei, um idoso que receba uma cobrança indevida poderia resolver o problema com um atendente, em vez de ser obrigado a passar pelo aplicativo. Pelo Estatuto, é considerada idosa a pessoa com 60 anos ou mais.',
      ],
    },
    {
      heading: 'O que falta para virar lei',
      paragraphs: [
        'O projeto ainda não vale. A votação na comissão foi terminativa, o que significa que ele pode seguir direto para a Câmara dos Deputados, sem passar pelo plenário do Senado. Isso só muda se for apresentado recurso para a votação em plenário.',
        'Na Câmara, o texto ainda terá de ser analisado. Se os deputados alterarem o conteúdo, ele volta ao Senado. Depois, vai à sanção do presidente.',
        'Caso seja sancionado, a lei passa a valer 180 dias após a publicação. Por exemplo, uma publicação em 1º de março de 2027 levaria o início para o fim de agosto. A data é apenas hipotética, e a calculadora de dias do PortalFina ajuda a fazer a contagem quando houver publicação.',
      ],
    },
    {
      heading: 'O que o idoso pode fazer agora',
      paragraphs: [
        'Enquanto a proposta tramita, valem as regras atuais de cada setor e o Código de Defesa do Consumidor. O Estatuto da Pessoa Idosa já assegura atendimento preferencial, o que continua em vigor nos locais que têm balcão.',
        'Ao procurar um serviço, guarde o número de protocolo, anote data e horário e peça comprovante do que foi solicitado. Se o problema não for resolvido, o caminho é a ouvidoria da empresa, o Procon e a plataforma consumidor.gov.br.',
        'No caso de bancos, a reclamação também pode ser registrada no Banco Central. Nunca entregue senha ou cartão a desconhecidos que ofereçam ajuda na agência ou por telefone. Um familiar de confiança pode acompanhar o atendimento.',
        'No INSS, parte dos serviços pode ser pedida pelo telefone 135, e há atendimento nas agências com agendamento.',
      ],
    },
  ],
  faq: [
    {
      question: 'Os bancos já são obrigados a manter o balcão para idosos?',
      answer:
        'O projeto ainda não é lei. Ele precisa passar pela Câmara e pela sanção presidencial.',
    },
    {
      question: 'O aplicativo vai deixar de existir?',
      answer:
        'Não. O texto mantém os canais digitais e garante que o idoso possa ser atendido presencialmente.',
    },
  ],
  sources: [
    {
      label:
        'Agência Senado: CDH aprova garantia de atendimento presencial a idosos',
      url: 'https://www12.senado.leg.br/noticias/materias/2026/12/17/cdh-aprova-garantia-de-atendimento-presencial-a-idosos-em-servicos-essenciais',
    },
    {
      label: 'Planalto: Estatuto da Pessoa Idosa (Lei 10.741/2003)',
      url: 'https://www.planalto.gov.br/ccivil_03/leis/2003/l10.741.htm',
    },
  ],
} as const satisfies NewsDocument;
