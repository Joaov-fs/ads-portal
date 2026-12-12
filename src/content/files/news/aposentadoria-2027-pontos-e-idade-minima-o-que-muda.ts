import type { NewsDocument } from '../../types';

export const newsAposentadoriaRegras2027 = {
  kind: 'news',
  slug: 'aposentadoria-2027-pontos-e-idade-minima-o-que-muda',
  title:
    'Aposentadoria em 2027: pontos sobem para 94 e 104, e idade mínima para 60 e 65 anos',
  description:
    'Regras de transição do INSS mudam em janeiro. Quem completar os requisitos de 2026 até 31/12 garante o direito. Veja pontos, idades e pedágios.',
  category: 'beneficios',
  coverImage: {
    src: '/images/news/aposentadoria-2027-pontos-e-idade-minima-o-que-muda.jpg',
    alt: 'Ilustração com tabela de regras de aposentadoria de 2027, calendário de dezembro e calculadora.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'pedro-bueno-salvador',
  publishedAt: '2026-12-12',
  updatedAt: '2026-12-12',
  tags: ['inss', 'aposentadoria', 'previdencia', 'beneficios'],
  featuredCalculators: ['inss', 'contador-de-dias'],
  highlights: [
    {
      value: '94 e 104',
      label: 'Pontos em 2027',
      note: 'Mulheres e homens, na soma de idade e contribuição.',
    },
    {
      value: '60 e 65',
      label: 'Idade mínima progressiva em 2027',
      note: 'Mulheres e homens, em anos.',
    },
    {
      value: '31/12',
      label: 'Data para garantir a regra de 2026',
      note: 'Vale para quem completar todos os requisitos.',
    },
  ],
  sections: [
    {
      heading: 'O que muda em 1º de janeiro',
      paragraphs: [
        'Duas regras de transição do INSS ficam mais exigentes em 2027. Na regra de pontos, a soma da idade com o tempo de contribuição sobe de 93 para 94 entre as mulheres e de 103 para 104 entre os homens. Na idade mínima progressiva, a exigência passa de 59 anos e 6 meses para 60 anos (mulheres) e de 64 anos e 6 meses para 65 anos (homens).',
        'O tempo mínimo de contribuição continua em 30 anos para mulheres e 35 para homens nas duas regras. Não é uma nova reforma: o Ministério da Previdência Social informa que se trata do calendário automático previsto na Emenda Constitucional 103, de 2019.',
        'A aposentadoria por idade de quem já contribuía antes da reforma não muda: 62 anos para mulheres e 65 para homens, com pelo menos 15 anos de contribuição.',
      ],
      table: {
        caption: 'Regras de transição do INSS: 2026 e 2027',
        columns: ['Regra', '2026', '2027'],
        rows: [
          ['Pontos, mulheres', '93', '94'],
          ['Pontos, homens', '103', '104'],
          ['Idade mínima, mulheres', '59 anos e 6 meses', '60 anos'],
          ['Idade mínima, homens', '64 anos e 6 meses', '65 anos'],
        ],
      },
    },
    {
      heading: 'Direito adquirido: quem cumprir até 31/12 não perde a regra',
      image: {
        src: '/images/news/aposentadoria-2027-pontos-e-idade-minima-o-que-muda-detalhe.jpg',
        alt: 'Detalhe da tabela com os pontos e as idades mínimas de 2027.',
        caption:
          'Conferir as datas do seu histórico evita pedir na regra errada.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'Segundo o INSS, quem completar todos os requisitos de uma modalidade até 31/12/2026 tem direito adquirido e pode pedir o benefício depois, mesmo com os critérios novos de 2027. Não é preciso correr para protocolar antes da virada: o que conta é a data em que as condições foram cumpridas.',
        'Exemplo pela idade progressiva: uma mulher que já tem 59 anos e 6 meses e 30 anos de contribuição em dezembro cumpre a regra de 2026. Se completar essas marcas só em janeiro, precisará ter 60 anos.',
        'Exemplo pelos pontos: um homem de 64 anos com 39 de contribuição soma 103 e atinge a exigência de 2026. Já um homem de 63 anos com 39 de contribuição soma 102 e não chega lá em 2026. Um ano depois, com 64 de idade e 40 de contribuição, ele soma 104 e alcança a regra de 2027. Como idade e contribuição avançam juntas, o segurado ganha 2 pontos por ano, enquanto a exigência sobe 1.',
      ],
    },
    {
      heading: 'Pedágios, professores e quanto o benefício pode valer',
      paragraphs: [
        'As regras de pedágio não mudam em 2027. A de 50% é para quem, em 13/11/2019, tinha mais de 28 anos de contribuição (mulheres) ou mais de 33 (homens): exige 30 ou 35 anos mais metade do tempo que faltava, sem idade mínima. A de 100% exige 57 anos (mulheres) ou 60 (homens), 30 ou 35 anos de contribuição e o dobro do tempo que faltava. Se faltavam 2 anos, são 4 anos a mais a cumprir.',
        'Para professores da educação infantil, do ensino fundamental e do médio no INSS, a regra de pontos passa em 2027 a 89 (mulheres) e 99 (homens), com mínimo de 25 e 30 anos de magistério.',
        'O valor também merece conta. Nas regras de pontos e de idade progressiva, a reforma prevê 60% da média das contribuições, mais 2 pontos percentuais por ano que passar de 15 anos (mulheres) ou de 20 anos (homens). Com média de R$ 3.000, uma mulher com 30 anos de contribuição chega a 90%, ou R$ 2.700. Um homem com 35 anos chega aos mesmos 90%.',
      ],
    },
    {
      heading: 'Como conferir a sua situação',
      paragraphs: [
        'Entre no Meu INSS, pelo site ou aplicativo, e escolha a opção de simular aposentadoria. O sistema analisa as regras de transição com base no que está registrado. O resultado é uma estimativa e não garante o direito ao benefício.',
        'Antes de confiar na simulação, abra o CNIS, o extrato de contribuições, e procure vínculos sem data de saída, meses sem salário registrado e períodos que ficaram de fora, como contribuições antigas como autônomo. Guarde carteira de trabalho, carnês e holerites para pedir a correção. Em caso de dúvida, o telefone 135 atende segurados.',
      ],
    },
  ],
  faq: [
    {
      question: 'Preciso pedir a aposentadoria antes de 31/12?',
      answer:
        'Não. Segundo o INSS, basta ter completado todos os requisitos até essa data. O pedido pode ser feito depois.',
    },
    {
      question: 'As regras de pedágio ficam mais duras em 2027?',
      answer:
        'Não. Os pedágios de 50% e de 100% mantêm as mesmas exigências no ano que vem.',
    },
    {
      question: 'Muda a aposentadoria por idade?',
      answer:
        'Para quem já contribuía antes da reforma, continuam 62 anos para mulheres e 65 para homens, com 15 anos de contribuição.',
    },
  ],
  sources: [
    {
      label: 'INSS: conheça as novas regras para se aposentar em 2027',
      url: 'https://www.gov.br/inss/pt-br/noticias/inss-2027-conheca-as-novas-regras-para-se-aposentar',
    },
    {
      label:
        'Ministério da Previdência Social: perguntas e respostas sobre 2027',
      url: 'https://www.gov.br/previdencia/pt-br/noticias/2026/novembro/o-ministerio-da-previdencia-social-preparou-um-perguntas-e-respostas-sobre-as-regras-para-aposentadoria-em-2027',
    },
    {
      label: 'Planalto: Emenda Constitucional 103, de 2019',
      url: 'https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc103.htm',
    },
  ],
} as const satisfies NewsDocument;
