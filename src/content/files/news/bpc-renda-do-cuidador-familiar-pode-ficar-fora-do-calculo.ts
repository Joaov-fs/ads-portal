import type { NewsDocument } from '../../types';

export const newsBpcRendaCuidadorSug26 = {
  kind: 'news',
  slug: 'bpc-renda-do-cuidador-familiar-pode-ficar-fora-do-calculo',
  title:
    'BPC: comissão do Senado aprova tirar da conta até 1 salário mínimo de quem cuida na família',
  description:
    'A CDH aprovou a SUG 26/2026, que exclui do cálculo do BPC até 1 salário mínimo do familiar cuidador. A regra ainda não vale. Veja a conta em reais.',
  category: 'beneficios',
  coverImage: {
    src: '/images/news/bpc-renda-do-cuidador-familiar-pode-ficar-fora-do-calculo.jpg',
    alt: 'Ilustração da sugestão sobre o BPC, folha de renda da família e calculadora com R$ 405,25.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'pedro-bueno-salvador',
  publishedAt: '2026-12-09',
  updatedAt: '2026-12-09',
  tags: ['bpc', 'loas', 'idosos', 'pcd', 'senado'],
  featuredCalculators: ['bpc', 'porcentagem'],
  highlights: [
    {
      value: 'R$ 1.621',
      label: 'Renda que sairia da conta',
      note: 'Até um salário mínimo do familiar cuidador.',
    },
    {
      value: 'R$ 405,25',
      label: 'Limite de renda por pessoa',
      note: 'Um quarto do salário mínimo de 2026.',
    },
    {
      value: '65 anos',
      label: 'Idade mínima do idoso',
      note: 'Ou pessoa com deficiência.',
    },
  ],
  sections: [
    {
      heading: 'O que a comissão aprovou em 9/12',
      paragraphs: [
        'A Comissão de Direitos Humanos (CDH) do Senado aprovou na quarta-feira, 9 de dezembro, a Sugestão 26/2026. Pelo texto, a renda de até um salário mínimo de quem cuida de um parente idoso, com 65 anos ou mais, ou com deficiência deixa de entrar no cálculo do Benefício de Prestação Continuada (BPC).',
        'Para a regra valer, o cuidador teria de ser do mesmo grupo familiar e prestar o cuidado de forma habitual. A aplicação ainda dependeria de regulamentação. A mudança alteraria a Lei Orgânica da Assistência Social (Lei 8.742/1993).',
        'A ideia surgiu em fevereiro de 2026, proposta por uma cidadã de São Paulo no portal e-Cidadania, e recebeu mais de 20 mil apoios. O texto original falava em até dois salários mínimos e só para cuidadores de pessoas com deficiência. O relator, senador Flávio Arns (PSB-PR), reduziu o valor para um salário mínimo e incluiu os idosos.',
      ],
    },
    {
      heading: 'A regra ainda não vale',
      image: {
        src: '/images/news/bpc-renda-do-cuidador-familiar-pode-ficar-fora-do-calculo-detalhe.jpg',
        alt: 'Detalhe da ilustração: SUG 26/2026 com a renda fora do cálculo e o aviso de que ainda não está em vigor.',
        caption:
          'A sugestão vira projeto de lei da comissão e segue em análise.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'Com a aprovação na CDH, a sugestão passa a ser um projeto de lei da comissão. Ele ainda precisa avançar no Senado, ser votado na Câmara dos Deputados e receber a sanção presidencial. Não há data para as próximas etapas.',
        'Até lá, o INSS analisa os pedidos pelas regras atuais. Quem teve o benefício negado por causa da renda não passa a ter direito com essa votação.',
      ],
    },
    {
      heading: 'Como a renda é calculada e o que mudaria',
      paragraphs: [
        'O BPC paga um salário mínimo por mês, R$ 1.621,00 em 2026, a idosos a partir de 65 anos e a pessoas com deficiência de famílias de baixa renda. O limite geral é de um quarto do salário mínimo por pessoa, ou R$ 405,25.',
        'Imagine uma casa com três pessoas: um pai de 68 anos sem renda, que pede o BPC, uma filha solteira que cuida dele e ganha R$ 1.621,00 e um filho solteiro sem renda. Pela conta atual, R$ 1.621,00 divididos por três dão R$ 540,33 por pessoa. O valor passa do limite.',
        'Se a proposta virar lei e só o salário da filha sair da conta, a renda considerada cai para zero. A família ficaria dentro do limite, desde que cumpra os outros requisitos. A forma exata de aplicar a regra dependeria da regulamentação.',
        'Se o filho ganhasse R$ 900,00, a renda por pessoa, sem o salário da cuidadora, seria de R$ 300,00. Se ele ganhasse R$ 1.500,00, seria de R$ 500,00, acima do limite.',
      ],
      table: {
        caption: 'Exemplo de família com três pessoas',
        columns: ['Situação', 'Renda por pessoa'],
        rows: [
          ['Regra atual, com o salário da filha', 'R$ 540,33'],
          ['Proposta, sem o salário da filha', 'R$ 0,00'],
          ['Proposta, filho ganha R$ 900,00', 'R$ 300,00'],
          ['Proposta, filho ganha R$ 1.500,00', 'R$ 500,00'],
        ],
      },
    },
    {
      heading: 'O que fazer enquanto o projeto tramita',
      paragraphs: [
        'Mantenha o Cadastro Único atualizado e o CPF de todos da casa regularizado, porque os dois são exigidos para pedir e manter o BPC. O pedido pode ser feito pelo aplicativo Meu INSS ou pela Central 135.',
        'A lei atual já deixa fora da conta, para o BPC de outro idoso ou pessoa com deficiência da família, o benefício de até um salário mínimo recebido por idoso com 65 anos ou mais ou por pessoa com deficiência. Vale conferir esse ponto antes de somar a renda. A calculadora de BPC do portal ajuda a fazer a simulação.',
      ],
    },
  ],
  faq: [
    {
      question: 'O salário do cuidador já pode ser descontado no BPC?',
      answer:
        'Não. A CDH aprovou a sugestão em 9/12, mas a mudança ainda precisa virar lei.',
    },
    {
      question: 'O cuidador precisaria ser da família?',
      answer:
        'Sim. O texto exige que ele seja do mesmo grupo familiar e cuide de forma habitual.',
    },
  ],
  sources: [
    {
      label:
        'Agência Senado: renda de cuidador familiar pode deixar de contar no cálculo do BPC',
      url: 'https://www12.senado.leg.br/noticias/materias/2026/12/09/renda-de-cuidador-familiar-pode-deixar-de-contar-no-calculo-do-bpc',
    },
    {
      label:
        'Câmara dos Deputados: Lei 8.742/1993, Lei Orgânica da Assistência Social',
      url: 'https://www2.camara.leg.br/legin/fed/lei/1993/lei-8742-7-dezembro-1993-363163-normaatualizada-pl.html',
    },
  ],
} as const satisfies NewsDocument;
