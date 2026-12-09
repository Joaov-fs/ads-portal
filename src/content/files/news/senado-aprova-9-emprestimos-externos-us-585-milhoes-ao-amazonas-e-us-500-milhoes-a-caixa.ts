import type { NewsDocument } from '../../types';

export const newsSenadoNoveEmprestimosExternos = {
  kind: 'news',
  slug: 'senado-aprova-9-emprestimos-externos-us-585-milhoes-ao-amazonas-e-us-500-milhoes-a-caixa',
  title:
    'Senado aprova 9 empréstimos externos: US$ 585 milhões ao Amazonas e US$ 500 milhões à Caixa',
  description:
    'O Plenário do Senado aprovou em 8/12 nove pedidos de empréstimo internacional da União, de estados e de municípios. Veja valores, obras e próximo passo.',
  category: 'economia',
  coverImage: {
    src: '/images/news/senado-aprova-9-emprestimos-externos-us-585-milhoes-ao-amazonas-e-us-500-milhoes-a-caixa.jpg',
    alt: 'Ilustração com documento de empréstimos externos mostrando 9 projetos aprovados, calendário de dezembro com o dia 8 marcado e celular com a aprovação.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'thales-xavier',
  publishedAt: '2026-12-09',
  updatedAt: '2026-12-09',
  tags: [
    'senado',
    'emprestimo-externo',
    'contas-publicas',
    'banco-mundial',
    'bid',
  ],
  featuredCalculators: [],
  highlights: [
    {
      value: '9',
      label: 'Projetos de resolução aprovados',
      note: 'Plenário do Senado, em 8/12.',
    },
    {
      value: 'US$ 585 mi',
      label: 'Maior operação: Amazonas',
      note: 'Crédito com o Banco Mundial (PRS 68/2026).',
    },
    {
      value: 'US$ 500 mi',
      label: 'Caixa com o Bird',
      note: 'Transição energética em transporte urbano.',
    },
  ],
  sections: [
    {
      heading: 'O que o Senado aprovou em 8/12',
      paragraphs: [
        'O Plenário do Senado aprovou em 8/12 nove projetos de resolução que autorizam a contratação de empréstimos internacionais pela União, por estados e por municípios. Os pedidos vieram de mensagens da Presidência da República e tinham sido aprovados no mesmo dia pela Comissão de Assuntos Econômicos (CAE).',
        'Segundo a Agência Senado, os projetos agora seguem para promulgação. A autorização do Senado é uma etapa obrigatória: sem ela, a União, os estados e os municípios não podem fechar operações de crédito externo.',
        'O maior valor individual é o do governo do Amazonas, de US$ 585 milhões com o Banco Mundial. A Caixa Econômica Federal aparece em seguida, com até US$ 500 milhões com o Bird (Banco Mundial), com garantia da União, para financiar transição energética em transporte urbano e infraestrutura.',
      ],
    },
    {
      heading: 'Os nove projetos, um a um',
      image: {
        src: '/images/news/senado-aprova-9-emprestimos-externos-us-585-milhoes-ao-amazonas-e-us-500-milhoes-a-caixa-detalhe.jpg',
        alt: 'Detalhe da ilustração com a lista de números dos empréstimos externos aprovados: 9 projetos, US$ 585 milhões e US$ 500 milhões.',
        caption:
          'Resumo da votação do Senado em 8/12/2026, em ilustração do PortalFina.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'A tabela traz cada projeto de resolução (PRS) com a finalidade e o valor na moeda original. Os valores não foram convertidos para reais, porque o câmbio muda a cada dia e a fonte não traz essa conversão.',
      ],
      table: {
        caption: 'Empréstimos internacionais aprovados pelo Plenário',
        columns: ['PRS', 'Quem contrata e para quê', 'Valor'],
        rows: [
          [
            '62/2026',
            'Caixa: investimentos sustentáveis e baixo carbono, com o Banco Mundial',
            'US$ 500 milhões',
          ],
          [
            '65/2026',
            'Programa de Desenvolvimento e Resiliência da Região Sul (BRDE)',
            '€ 257,12 milhões',
          ],
          [
            '67/2026',
            'Joinville (SC): programa Educação que Transforma',
            'US$ 99,2 milhões',
          ],
          [
            '68/2026',
            'Governo do Amazonas, com o Banco Mundial',
            'US$ 585 milhões',
          ],
          ['69/2026', 'Florianópolis (SC), com o BID', 'US$ 120 milhões'],
          [
            '70/2026',
            'Piauí: Profisco III, modernização da gestão fiscal',
            'US$ 53 milhões',
          ],
          [
            '72/2026',
            'Camaragibe (PE): desenvolvimento e mobilidade urbana',
            'US$ 50 milhões',
          ],
          [
            '73/2026',
            'Curitiba: programa Curitiba Carbono Neutro',
            '€ 100 milhões',
          ],
          [
            '74/2026',
            'Niterói (RJ): Vida Nova no Morro',
            'US$ 117,1288 milhões',
          ],
        ],
      },
    },
    {
      heading: 'Quanto soma e o que isso significa',
      paragraphs: [
        'Somando as sete operações em dólar, o total é de US$ 1.524,33 milhões, ou cerca de US$ 1,52 bilhão. As duas operações em euro somam € 357,12 milhões. Como as moedas são diferentes, não faz sentido juntar os dois totais sem uma conversão.',
        'Empréstimo externo não é dinheiro de graça: o ente que contrata paga juros e devolve o principal ao longo de anos, geralmente em moeda estrangeira. Por isso, o Senado confere se o pedido cabe nos limites de endividamento. Para o contribuinte, o efeito aparece depois, nas obras e nos programas financiados e na dívida do ente que tomou o crédito.',
        'Para o morador de uma das cidades da lista, o que muda é a possibilidade de obras de mobilidade, educação e moradia sair do papel quando o contrato for assinado. Os prazos de liberação do dinheiro dependem da assinatura do contrato com cada banco, e as fontes não informam datas.',
      ],
    },
    {
      heading: 'Próximos passos',
      paragraphs: [
        'Com a promulgação das resoluções, cada governo pode negociar e assinar o contrato com o banco multilateral. Só depois disso o dinheiro começa a ser liberado, normalmente em etapas, conforme o andamento do projeto.',
        'O resumo da TV Senado traz valores diferentes dos da matéria da Agência Senado para alguns itens. Esta notícia segue a Agência Senado, que apresenta o detalhamento por projeto de resolução.',
      ],
    },
  ],
  faq: [
    {
      question: 'Quantos empréstimos o Senado aprovou?',
      answer:
        'Nove projetos de resolução, que autorizam operações de crédito internacional da União, de estados e de municípios.',
    },
    {
      question: 'Qual é o maior empréstimo da lista?',
      answer:
        'O do governo do Amazonas, de US$ 585 milhões com o Banco Mundial (PRS 68/2026).',
    },
    {
      question: 'O dinheiro já está liberado?',
      answer:
        'Não. Os projetos seguem para promulgação, e a liberação depende da assinatura dos contratos com os bancos.',
    },
  ],
  sources: [
    {
      label:
        'Agência Senado: Senado aprova pedidos de empréstimo internacional para União, estados e municípios',
      url: 'https://www12.senado.leg.br/noticias/materias/2026/12/08/senado-aprova-pedidos-de-emprestimo-internacional-para-uniao-estados-e-municipios',
    },
    {
      label:
        'Agência Senado: vai a Plenário empréstimo de US$ 585 milhões para o Amazonas',
      url: 'https://www12.senado.leg.br/noticias/materias/2026/12/08/vai-a-plenario-emprestimo-de-us-585-milhoes-para-amazonas-pagar-dividas',
    },
  ],
} as const satisfies NewsDocument;
