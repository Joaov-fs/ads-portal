import type { NewsDocument } from '../../types';

export const newsFocus30Novembro2026 = {
  kind: 'news',
  slug: 'focus-30-novembro-ipca-2027-sobe-a-5-19-pib-de-2027-cai-a-0-90-e-dolar-vai-a-r-5-60',
  title:
    'Focus de 30/11: IPCA de 2027 sobe a 5,19%, PIB de 2027 cai a 0,90% e dólar de 2026 vai a R$ 5,60',
  description:
    'O boletim Focus elevou o IPCA de 2026 para 5,17% e o de 2027 para 5,19%, cortou o PIB de 2027 para 0,90% e subiu o dólar para R$ 5,60.',
  category: 'mercado',
  coverImage: {
    src: '/images/news/focus-30-novembro-ipca-2027-sobe-a-5-19-pib-de-2027-cai-a-0-90-e-dolar-vai-a-r-5-60.jpg',
    alt: 'Ficha do boletim Focus de 30/11 com IPCA de 2026 em 5,17%, IPCA de 2027 em 5,19%, PIB de 2027 em 0,90% e dólar de R$ 5,60, ao lado de calendário de novembro.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'pedro-bueno-salvador',
  publishedAt: '2026-11-30',
  updatedAt: '2026-11-30',
  tags: ['focus', 'selic', 'ipca', 'dolar', 'inflacao', 'juros', 'pib'],
  featuredCalculators: ['porcentagem', 'cdb-liquido', 'cdi'],
  highlights: [
    {
      value: 'R$ 5,60',
      label: 'Dólar no fim de 2026',
      note: 'Era R$ 5,55 no boletim de 23/11.',
    },
    {
      value: '5,19%',
      label: 'IPCA de 2027 no Focus',
      note: 'Era 5,12% na semana anterior.',
    },
    {
      value: '0,90%',
      label: 'PIB de 2027 no Focus',
      note: 'Era 1,00% na semana anterior.',
    },
    {
      value: '5,17%',
      label: 'IPCA de 2026',
      note: 'Era 5,15% na semana anterior.',
    },
  ],
  sections: [
    {
      heading: 'O que mudou no Focus desta segunda-feira',
      paragraphs: [
        'O boletim Focus, pesquisa semanal do Banco Central com as projeções de instituições financeiras, foi divulgado na segunda-feira, 30 de novembro. A mediana para o IPCA de 2026 subiu de 5,15% para 5,17%, e a de 2027, de 5,12% para 5,19%. Para 2028, o mercado manteve 4,00%.',
        'A Selic esperada para o fim de 2026 ficou em 13,75% ao ano e a de 2027, em 13,00%, as duas iguais às da semana anterior. O PIB de 2026 permaneceu em 1,70%, enquanto o de 2027 foi reduzido de 1,00% para 0,90%.',
        'O dólar no fim de 2026 passou de R$ 5,55 para R$ 5,60, e o de 2027 ficou em R$ 5,50. A balança comercial de 2026 foi projetada em saldo de US$ 80,50 bilhões, e a de 2027, em US$ 79,95 bilhões.',
      ],
      table: {
        caption: 'Projeções do boletim Focus (mediana)',
        columns: ['Indicador', 'Focus de 23/11', 'Focus de 30/11'],
        rows: [
          ['IPCA de 2026', '5,15%', '5,17%'],
          ['IPCA de 2027', '5,12%', '5,19%'],
          ['Selic no fim de 2026', '13,75%', '13,75%'],
          ['Selic no fim de 2027', '13,00%', '13,00%'],
          ['PIB de 2026', '1,70%', '1,70%'],
          ['PIB de 2027', '1,00%', '0,90%'],
          ['Dólar no fim de 2026', 'R$ 5,55', 'R$ 5,60'],
          ['Dólar no fim de 2027', 'R$ 5,50', 'R$ 5,50'],
        ],
      },
    },
    {
      heading: 'Inflação em alta, dólar mais caro e crescimento menor',
      image: {
        src: '/images/news/focus-30-novembro-ipca-2027-sobe-a-5-19-pib-de-2027-cai-a-0-90-e-dolar-vai-a-r-5-60-detalhe.jpg',
        alt: 'Detalhe da ficha do Focus de 30/11 com IPCA de 2026 em 5,17%, IPCA de 2027 em 5,19%, PIB de 2027 em 0,90% e dólar de R$ 5,60.',
        caption: 'Os números centrais do Focus de 30 de novembro de 2026.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'Os três movimentos da semana apontam para o mesmo lado. A inflação esperada subiu em 2026 e em 2027, o dólar ficou mais caro e o crescimento de 2027 foi cortado. A projeção do IPCA de 2026, de 5,17%, segue acima do teto da meta, de 4,5%.',
        'Dólar mais caro encarece produtos importados, combustíveis e insumos, e tende a pressionar os preços. Foi o que o mercado passou a embutir na inflação de 2027, agora em 5,19%.',
        'Com inflação esperada acima da meta, o Banco Central tem pouco espaço para cortar juros, e a Selic de 2027 continua em 13,00%. Juros altos por mais tempo encarecem o crédito e o financiamento e mantêm elevado o rendimento da renda fixa.',
        'O corte do PIB de 2027 para 0,90% indica uma economia esperando crescer menos no ano que vem. O Focus é uma pesquisa de expectativas, não uma decisão, e as projeções podem mudar a cada segunda-feira.',
      ],
    },
    {
      heading: 'Quanto isso muda no seu bolso',
      paragraphs: [
        'Na inflação, uma cesta de R$ 1.000 em 2027 passaria a custar R$ 1.051,90 com IPCA de 5,19%, e não R$ 1.051,20 como no boletim anterior, com 5,12%. A diferença é de R$ 0,70 a cada R$ 1.000.',
        'No câmbio, US$ 1.000 no fim de 2026 custariam R$ 5.600, R$ 50 a mais do que a R$ 5,55 projetados uma semana antes. Para quem tem compra parcelada em dólar, viagem ou mensalidade de serviço no exterior, o efeito aparece direto no orçamento.',
        'Na renda fixa, como a Selic de 2027 não mudou, o cenário é o mesmo da semana anterior. Com o CDI cerca de 0,10 ponto abaixo da Selic, um CDB a 100% do CDI rende cerca de R$ 1.064,25 líquidos em 12 meses a cada R$ 10.000 com a Selic em 13,00% (CDI de 12,90%), já descontado o IR de 17,5%, alíquota de prazos acima de 360 dias.',
        'Os cálculos são simplificados, com um ano fechado e juros simples, só para comparar cenários. Para o seu caso, use a calculadora de CDB líquido.',
      ],
      table: {
        caption: 'Exemplos em reais com as projeções do Focus',
        columns: ['Exemplo', 'Focus de 23/11', 'Focus de 30/11'],
        rows: [
          ['Cesta de R$ 1.000 em 2027', 'R$ 1.051,20', 'R$ 1.051,90'],
          ['US$ 1.000 no fim de 2026', 'R$ 5.550', 'R$ 5.600'],
          [
            'CDB a 100% do CDI, R$ 10.000 em 12 meses',
            'R$ 1.064,25',
            'R$ 1.064,25',
          ],
        ],
      },
    },
  ],
  faq: [
    {
      question: 'O Focus define a taxa Selic?',
      answer:
        'Não. O Focus reúne o que as instituições esperam. Quem decide a Selic é o Copom, que se reúne a cada 45 dias aproximadamente.',
    },
    {
      question: 'O dólar vai mesmo fechar 2026 a R$ 5,60?',
      answer:
        'É a mediana das projeções do mercado em 30/11, e pode mudar. A cotação do dia é definida pelo mercado de câmbio.',
    },
    {
      question: 'Preciso mudar meu investimento por causa do Focus?',
      answer:
        'A Selic esperada para 2027 não mudou nesta semana. Para a reserva de emergência, o mais importante é ter liquidez diária e comparar o rendimento líquido.',
    },
  ],
  sources: [
    {
      label: 'Banco Central do Brasil: boletim Focus',
      url: 'https://www.bcb.gov.br/publicacoes/focus',
    },
    {
      label:
        'BPMoney: Boletim Focus, mercado eleva previsão de inflação para 5,17% em 2026',
      url: 'https://bpmoney.com.br/mercado/boletim-focus-mercado-eleva-previsao-de-inflacao-para-517-em-2026/',
    },
    {
      label: 'TMC: Boletim Focus, IPCA, Selic, PIB e projeções de novembro',
      url: 'https://tmc.com.br/economia/boletim-focus-ipca-selic-pib-projecoes-novembro/',
    },
  ],
} as const satisfies NewsDocument;
