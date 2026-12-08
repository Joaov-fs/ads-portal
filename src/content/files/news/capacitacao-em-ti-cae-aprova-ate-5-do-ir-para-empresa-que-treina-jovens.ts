import type { NewsDocument } from '../../types';

export const newsCapacitacaoTiCaeIncentivoIr = {
  kind: 'news',
  slug: 'capacitacao-em-ti-cae-aprova-ate-5-do-ir-para-empresa-que-treina-jovens',
  title:
    'Curso de TI pago pela empresa: comissão do Senado aprova desconto de até 5% no IR para treinar jovens',
  description:
    'PL 3.040/2025 permite que empresas do lucro real deduzam do IR os custos de capacitar empregados de 18 a 29 anos em tecnologia. Texto não é lei.',
  category: 'trabalho',
  coverImage: {
    src: '/images/news/capacitacao-em-ti-cae-aprova-ate-5-do-ir-para-empresa-que-treina-jovens.jpg',
    alt: 'Ilustração com o resumo do PL 3.040/2025, um notebook com linhas de código, calculadora e cédulas ilustrativas.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'thales-xavier',
  publishedAt: '2026-12-08',
  updatedAt: '2026-12-08',
  tags: ['emprego', 'qualificacao', 'tecnologia', 'senado', 'imposto-de-renda'],
  featuredCalculators: ['porcentagem', 'salario-liquido'],
  highlights: [
    {
      value: '5%',
      label: 'Limite de dedução do IR devido',
      note: 'Para empresas tributadas pelo lucro real.',
    },
    {
      value: '18 a 29',
      label: 'Idade dos empregados capacitados',
      note: 'Cursos de tecnologia da informação.',
    },
    {
      value: 'R$ 100 mi',
      label: 'Teto anual de renúncia federal',
      note: 'Limite previsto no projeto.',
    },
  ],
  sections: [
    {
      heading: 'O que a comissão do Senado aprovou em 8/12',
      paragraphs: [
        'A Comissão de Assuntos Econômicos (CAE) do Senado aprovou em 8/12 o projeto de lei 3.040/2025, que cria um incentivo para empresas que treinam jovens empregados em tecnologia da informação e comunicação. O texto permite deduzir até 5% do Imposto de Renda devido.',
        'O público são empregados de 18 a 29 anos. Entre os temas aceitos estão programação, desenvolvimento de software e inteligência artificial. Uma emenda incluiu estudos de Indústria 4.0, modelo em que sistemas digitais acompanham a produção, testam mudanças em simulações e apoiam decisões.',
        'O projeto é do senador Marcelo Castro (MDB-PI) e teve relatório do senador Fernando Dueire (PSD-PE). A justificativa apresentada pelo relator é que a falta de profissionais de tecnologia limita o aumento da produtividade e que o desconto reduz o custo de treinar.',
      ],
    },
    {
      heading: 'O que entra na dedução e quem pode usar',
      image: {
        src: '/images/news/capacitacao-em-ti-cae-aprova-ate-5-do-ir-para-empresa-que-treina-jovens-detalhe.jpg',
        alt: 'Detalhe da ilustração com os pontos do projeto: idade, dedução, tipo de empresa, teto anual e próximo passo.',
        caption:
          'Os principais pontos do PL 3.040/2025 aprovado na CAE, em ilustração do PortalFina.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'Poderão ser deduzidos os custos diretos do programa, como material didático, instrutores e infraestrutura, a remuneração dos empregados durante o período de capacitação e os pagamentos feitos em acordos de cooperação ou convênios.',
        'O curso não pode ser feito de qualquer forma. Os programas precisam ser desenvolvidos e executados em parceria com instituições públicas de ensino superior, institutos federais, escolas técnicas públicas estaduais ou municipais, Senai ou Senat.',
        'O benefício vale para empresas tributadas pelo lucro real, regime em geral usado por companhias maiores. Negócios no Simples Nacional ou no lucro presumido ficariam fora.',
      ],
      table: {
        caption: 'Regras do projeto aprovado na CAE',
        columns: ['Item', 'O que diz o texto'],
        rows: [
          ['Quem é treinado', 'Empregados de 18 a 29 anos'],
          ['Quem deduz', 'Empresa tributada pelo lucro real'],
          ['Limite', 'Até 5% do Imposto de Renda devido'],
          ['Teto nacional', 'R$ 100 milhões por ano em renúncia'],
          ['Parceiros', 'Ensino público, Senai ou Senat'],
        ],
      },
    },
    {
      heading: 'Exemplo em reais: quanto a empresa poderia abater',
      paragraphs: [
        'Considere uma empresa do lucro real que deve R$ 400 mil de Imposto de Renda no ano. O limite de 5% corresponde a R$ 20 mil. Se ela gastar R$ 15 mil com um curso que atenda às regras, os R$ 15 mil cabem no limite. Se gastar R$ 30 mil, a dedução para em R$ 20 mil e os outros R$ 10 mil saem do caixa sem o incentivo.',
        'A conta é uma ilustração do percentual previsto. O detalhamento de como o cálculo seria feito na prática dependeria do texto final e de regulamentação da Receita Federal.',
        'Para o trabalhador, o projeto não cria pagamento nem direito automático a curso. O efeito possível é indireto: com custo menor, mais empresas podem decidir oferecer formação a quem já está contratado. Quem tem entre 18 e 29 anos e quer mudar de área pode perguntar ao setor de recursos humanos se há programas de capacitação e parcerias com instituições de ensino.',
      ],
    },
    {
      heading: 'O que falta para virar lei',
      paragraphs: [
        'O texto segue para a Câmara dos Deputados, a menos que haja um pedido para que seja votado antes no plenário do Senado. Na Câmara, ainda passará por análise e votação. Se for modificado, volta ao Senado. Só depois da aprovação nas duas Casas segue para sanção presidencial.',
        'Até lá, nada muda no Imposto de Renda das empresas nem nas obrigações de empregadores e empregados. Quem encontrar anúncio prometendo curso gratuito ou vaga garantida por causa desse projeto deve desconfiar e não pagar taxa de inscrição.',
      ],
    },
  ],
  faq: [
    {
      question: 'O incentivo para treinar jovens já está valendo?',
      answer:
        'Não. O projeto foi aprovado na Comissão de Assuntos Econômicos do Senado e ainda depende da Câmara e de sanção presidencial.',
    },
    {
      question: 'Toda empresa poderia deduzir o curso?',
      answer:
        'Não. Pelo texto, só empresas tributadas pelo lucro real, com limite de até 5% do Imposto de Renda devido.',
    },
    {
      question: 'O trabalhador pode exigir o curso?',
      answer:
        'Não. O projeto cria um incentivo para a empresa, não uma obrigação de oferecer capacitação.',
    },
  ],
  sources: [
    {
      label:
        'Agência Senado: avança incentivo fiscal a empresa que capacita jovens em TI',
      url: 'https://www12.senado.leg.br/noticias/materias/2026/12/08/avanca-incentivo-fiscal-a-empresa-que-capacita-empregados-jovens-em-ti',
    },
    {
      label:
        'TV Senado: CAE aprova redução no IR a empresas que capacitam jovens em TIC',
      url: 'https://www12.senado.leg.br/tv/programas/noticias-1/2026/12/cae-aprova-reducao-no-ir-a-empresas-que-oferecem-capacitacao-para-jovens-em-tic',
    },
  ],
} as const satisfies NewsDocument;
