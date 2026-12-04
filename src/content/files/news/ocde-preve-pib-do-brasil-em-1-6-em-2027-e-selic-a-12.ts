import type { NewsDocument } from '../../types';

export const newsOcdePibBrasil2027Selic12 = {
  kind: 'news',
  slug: 'ocde-preve-pib-do-brasil-em-1-6-em-2027-e-selic-a-12',
  title:
    'OCDE prevê PIB do Brasil em 1,6% em 2027 e Selic a 12% no fim do ano que vem',
  description:
    'Relatório da OCDE de 4/12 corta a previsão de crescimento de 2027, vê inflação de 4,5% e corte mais lento dos juros. Veja o efeito no bolso.',
  category: 'economia',
  coverImage: {
    src: '/images/news/ocde-preve-pib-do-brasil-em-1-6-em-2027-e-selic-a-12.jpg',
    alt: 'Documento com projeções para o Brasil, gráfico do PIB de 2026 a 2028, xícara, moedas e óculos.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'pedro-bueno-salvador',
  publishedAt: '2026-12-04',
  updatedAt: '2026-12-04',
  tags: ['pib', 'selic', 'inflacao', 'juros', 'economia'],
  featuredCalculators: ['cdi', 'juros-compostos', 'porcentagem'],
  highlights: [
    {
      value: '1,6%',
      label: 'PIB do Brasil previsto para 2027',
      note: 'Em setembro, a projeção era de 1,9%.',
    },
    {
      value: '12%',
      label: 'Selic prevista para o fim de 2027',
      note: 'Em 2028, a projeção é de 10,5%.',
    },
    {
      value: '4,5%',
      label: 'Inflação média prevista para 2027',
      note: 'A meta do Banco Central é de 3%.',
    },
  ],
  sections: [
    {
      heading: 'Crescimento menor no ano que vem',
      paragraphs: [
        'A Organização para a Cooperação e Desenvolvimento Econômico, a OCDE, divulgou em 4 de dezembro de 2026 um novo relatório de perspectivas econômicas. Para o Brasil, a previsão de crescimento do Produto Interno Bruto em 2027 caiu de 1,9%, estimativa de setembro, para 1,6%.',
        'Para 2026, a organização projeta alta de 1,8%, abaixo dos 2% que apontava em setembro. Em 2028, a economia voltaria a ganhar algum ritmo, com avanço de 2%. A revisão saiu dois dias depois de o IBGE mostrar queda de 0,4% do PIB no terceiro trimestre em relação ao segundo.',
        'Na comparação com outros países do G20 citados no relatório, o Brasil fica em 2027 acima de Rússia, com 0,5%, e África do Sul, com 1,4%, mas atrás de México, com 2%, Argentina, com 2,1%, China, com 4,3%, e Índia, com 6,9%.',
      ],
      table: {
        caption: 'Projeções da OCDE para o Brasil',
        columns: ['Indicador', '2026', '2027', '2028'],
        rows: [
          ['Crescimento do PIB', '1,8%', '1,6%', '2,0%'],
          ['Inflação média anual', '4,7%', '4,5%', '3,2%'],
          ['Selic no fim do ano', 'não informada', '12%', '10,5%'],
        ],
      },
    },
    {
      heading: 'Juros devem cair, só que devagar',
      image: {
        src: '/images/news/ocde-preve-pib-do-brasil-em-1-6-em-2027-e-selic-a-12-detalhe.jpg',
        alt: 'Detalhe da ilustração: projeções de PIB, Selic e IPCA e gráfico com 2027 em destaque.',
        caption:
          'O ano de 2027 aparece como o de menor crescimento no período.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'A taxa básica de juros está em 13,75% desde setembro. A OCDE projeta Selic de 12% no fim de 2027 e de 10,5% no fim de 2028, com redução mais lenta do que esperava antes. Um dos motivos é a pressão sobre os preços de importados ligada ao conflito no Oriente Médio.',
        'Para quem investe, um exemplo simples: R$ 10.000 rendendo exatamente 13,75% ao ano geram R$ 1.375 brutos em 12 meses. A 12%, seriam R$ 1.200, uma diferença de R$ 175. Com Imposto de Renda de 17,5%, faixa para aplicações de 361 a 720 dias, o ganho líquido passaria de R$ 1.134,38 para R$ 990.',
        'A conta é uma ilustração com taxa fixa. Na vida real a Selic muda ao longo do ano e cada produto paga um percentual próprio do CDI. Para quem deve, a queda lenta indica que o crédito pode continuar caro por mais tempo, o que pede cautela antes de assumir parcelas longas.',
      ],
    },
    {
      heading: 'Inflação e dívida pública no radar',
      paragraphs: [
        'A OCDE estima inflação média de 4,7% em 2026, 4,5% em 2027 e 3,2% em 2028. Como referência, uma compra que custa R$ 1.000 e subisse 4,5% passaria a R$ 1.045. A meta perseguida pelo Banco Central é de 3% ao ano.',
        'A dívida pública, segundo a projeção, pode chegar a 86,6% do PIB em 2028. A organização recomenda conter o avanço das despesas obrigatórias, reduzir benefícios tributários, reforçar a credibilidade da política fiscal e adotar ajustes de médio prazo.',
        'Entre os riscos, o relatório aponta um conflito mais longo no Oriente Médio, que manteria combustíveis e fertilizantes caros, e um fenômeno El Niño forte em 2027, capaz de tirar cerca de 0,1 ponto percentual do PIB por causa do impacto na agricultura.',
      ],
    },
    {
      heading: 'Como usar a previsão no planejamento',
      paragraphs: [
        'Projeção não é garantia. Serve como cenário para preparar o orçamento. Com crescimento menor e juros ainda altos, três medidas ajudam: montar ou reforçar a reserva de emergência, evitar o rotativo do cartão e comparar o custo efetivo total antes de pegar empréstimo.',
        'Quem tem contrato corrigido por inflação, como aluguel, deve conferir qual índice está previsto, porque o número da OCDE é uma média anual do índice de preços ao consumidor e não substitui o índice do contrato. A calculadora de juros compostos ajuda a simular quanto uma aplicação mensal pode acumular com taxas diferentes.',
      ],
    },
  ],
  faq: [
    {
      question: 'Quanto a OCDE prevê para o PIB do Brasil em 2027?',
      answer:
        'A previsão divulgada em 4 de dezembro de 2026 é de 1,6%, contra 1,9% estimados em setembro.',
    },
    {
      question: 'A Selic vai mesmo cair para 12%?',
      answer:
        'É uma projeção para o fim de 2027. A decisão cabe ao Comitê de Política Monetária do Banco Central, a cada reunião.',
    },
  ],
  sources: [
    {
      label:
        'Times Brasil: OCDE reduz previsão de crescimento do Brasil para 1,6% em 2027 (4/12/2026)',
      url: 'https://timesbrasil.com.br/brasil/ocde-reduz-previsao-de-crescimento-do-brasil-para-16-em-2027/',
    },
    {
      label:
        'Exame: OCDE vê Selic, inflação e dívida pesando no crescimento (4/12/2026)',
      url: 'https://exame.com/economia/ocde-brasil-resistiu-as-instabilidades-mas-selic-inflacao-e-divida-pesam-no-crescimento/',
    },
    {
      label:
        'InfoMoney: OCDE eleva projeção do PIB de 2026 e rebaixa a de 2027 (23/9/2026)',
      url: 'https://www.infomoney.com.br/economia/ocde-eleva-projecao-para-o-pib-do-brasil-em-2026-e-rebaixa-a-de-2027/',
    },
    {
      label: 'OCDE: perspectivas econômicas (Economic Outlook)',
      url: 'https://www.oecd.org/en/topics/sub-issues/economic-outlook.html',
    },
  ],
} as const satisfies NewsDocument;
