import type { NewsDocument } from '../../types';

export const newsInssAutonomoVence15Dezembro = {
  kind: 'news',
  slug: 'inss-autonomo-competencia-novembro-vence-15-12-quanto-pagar',
  title:
    'INSS de autônomo e facultativo vence em 15/12: quanto pagar e qual código usar',
  description:
    'Guia de novembro vence em 15/12. No salário mínimo, sai por R$ 324,20, R$ 178,31 ou R$ 81,05, conforme o plano. Veja os códigos e o custo do atraso.',
  category: 'beneficios',
  coverImage: {
    src: '/images/news/inss-autonomo-competencia-novembro-vence-15-12-quanto-pagar.jpg',
    alt: 'Ilustração com guia do INSS listando códigos e valores, calendário de dezembro com o dia 15 marcado, calculadora e cédula.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'pedro-bueno-salvador',
  publishedAt: '2026-12-13',
  updatedAt: '2026-12-13',
  tags: ['inss', 'autonomo', 'contribuicao', 'gps', 'previdencia'],
  featuredCalculators: ['inss-autonomo'],
  highlights: [
    {
      value: '15/12',
      label: 'Vencimento da guia de novembro',
      note: 'Para autônomos e facultativos.',
    },
    {
      value: 'R$ 324,20',
      label: 'Plano normal no salário mínimo',
      note: 'Alíquota de 20% sobre R$ 1.621.',
    },
    {
      value: 'R$ 178,31',
      label: 'Plano simplificado',
      note: 'Alíquota de 11% sobre R$ 1.621.',
    },
    {
      value: 'R$ 1.695,11',
      label: 'Contribuição máxima',
      note: '20% sobre o teto de R$ 8.475,55.',
    },
  ],
  sections: [
    {
      heading: 'Quem precisa pagar até 15/12',
      paragraphs: [
        'A contribuição ao INSS referente a novembro vence em 15/12, uma terça-feira, para quem recolhe por conta própria pela Guia da Previdência Social (GPS). A regra é pagar até o dia 15 do mês seguinte ao de referência. Quando não há expediente bancário na data, o prazo passa para o primeiro dia útil seguinte.',
        'Entram nesse grupo o contribuinte individual, que é o autônomo que trabalha por conta própria, e o segurado facultativo, que não tem atividade remunerada e contribui para manter a proteção da Previdência, como estudantes e pessoas que cuidam da própria casa.',
        'O microempreendedor individual não usa essa guia. A contribuição dele vai dentro do DAS do MEI, que vence no dia 20 do mês seguinte. Quem presta serviço para uma empresa também costuma ter o INSS descontado e recolhido pela própria contratante.',
      ],
    },
    {
      heading: 'Quanto pagar e qual código usar',
      image: {
        src: '/images/news/inss-autonomo-competencia-novembro-vence-15-12-quanto-pagar-detalhe.jpg',
        alt: 'Detalhe da guia com os códigos 1007, 1163 e 1929 e o vencimento em 15/12.',
        caption:
          'O código informa ao INSS qual plano você escolheu ao fazer o pagamento.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'O valor depende da alíquota e da base escolhida. Em 2026, a base vai do salário mínimo, de R$ 1.621, ao teto de R$ 8.475,55. No plano normal, de 20%, um autônomo que declara R$ 3.000 paga R$ 600. No mínimo, paga R$ 324,20.',
        'No plano simplificado, de 11%, a base é sempre o salário mínimo, e a guia sai por R$ 178,31. Já o facultativo de baixa renda paga 5%, ou R$ 81,05, mas só se não tiver renda própria, se dedicar apenas ao trabalho em casa e pertencer a família inscrita no Cadastro Único com renda de até dois salários mínimos, hoje R$ 3.242.',
        'Os códigos abaixo são os de pagamento mensal. Há versões trimestrais, com outros números, para quem recolhe sobre o salário mínimo.',
      ],
      table: {
        caption: 'GPS mensal sobre o salário mínimo de R$ 1.621',
        columns: ['Quem paga', 'Código', 'Alíquota', 'Valor'],
        rows: [
          ['Autônomo, plano normal', '1007', '20%', 'R$ 324,20'],
          ['Autônomo, plano simplificado', '1163', '11%', 'R$ 178,31'],
          ['Facultativo, plano normal', '1406', '20%', 'R$ 324,20'],
          ['Facultativo, plano simplificado', '1473', '11%', 'R$ 178,31'],
          ['Facultativo de baixa renda', '1929', '5%', 'R$ 81,05'],
        ],
      },
    },
    {
      heading: 'O que o plano mais barato não dá',
      paragraphs: [
        'Quem recolhe 11% ou 5% não conta esse período para aposentadoria por tempo de contribuição nem para a certidão usada em outro regime de previdência. Nesses planos, o direito é à aposentadoria por idade, além dos demais benefícios para quem cumpre os requisitos.',
        'É possível completar a diferença depois, com códigos próprios de complementação. No caso do autônomo no plano simplificado, o complemento é de 9% do salário mínimo, ou R$ 145,89 por mês, no código 1295, sem contar os acréscimos cobrados pelo atraso.',
        'A escolha do plano muda o custo do ano. Em 12 meses sobre o mínimo, os 20% somam R$ 3.890,40 e os 11% somam R$ 2.139,72, uma diferença de R$ 1.750,68. Antes de optar pelo mais barato, vale conferir no Meu INSS o seu tempo já registrado e a regra de aposentadoria que você pretende usar.',
      ],
    },
    {
      heading: 'Como emitir a guia e o que acontece no atraso',
      paragraphs: [
        'A GPS pode ser gerada pelo Meu INSS, que leva ao sistema de cálculo da Receita Federal. É preciso informar a categoria, o número do NIT, PIS ou Pasep, a competência, no caso 11/2026, e o valor da base. Depois do pagamento, confira o lançamento no extrato de contribuições, o CNIS.',
        'Pagar depois do prazo gera multa de 0,33% por dia de atraso, limitada a 20%, e juros pela taxa Selic quando o pagamento passa para os meses seguintes. Em uma guia de R$ 600 paga em 28/12, são 13 dias corridos de atraso: a multa fica em 4,29%, ou R$ 25,74, e o total vai a R$ 625,74.',
        'O atraso também pode afetar a contagem de carência, que é o número mínimo de contribuições exigido para alguns benefícios. Por isso, quem está começando a contribuir deve dar atenção redobrada ao vencimento e pedir orientação pela central 135 se tiver meses em aberto.',
      ],
    },
  ],
  faq: [
    {
      question: 'Até quando pagar o INSS de novembro como autônomo?',
      answer:
        'Até 15/12/2026. O MEI segue outro calendário, com o DAS vencendo no dia 20 do mês seguinte.',
    },
    {
      question: 'Posso pagar sobre um valor maior que o salário mínimo?',
      answer:
        'Sim, no plano de 20%, até o teto de R$ 8.475,55. Os planos de 11% e de 5% valem só sobre o salário mínimo.',
    },
    {
      question: 'Quem não trabalha pode contribuir?',
      answer:
        'Sim, como segurado facultativo, desde que não tenha atividade que o obrigue a contribuir em outra categoria.',
    },
  ],
  sources: [
    {
      label: 'INSS: cálculo da Guia da Previdência Social',
      url: 'https://www.gov.br/inss/pt-br/direitos-e-deveres/inscricao-e-contribuicao/calculo-da-guia-da-previdencia-social-gps',
    },
    {
      label: 'INSS: tabela de contribuição mensal de 2026',
      url: 'https://www.gov.br/inss/pt-br/direitos-e-deveres/inscricao-e-contribuicao/tabela-de-contribuicao-mensal',
    },
    {
      label: 'INSS: códigos de pagamento de contribuição',
      url: 'https://www.gov.br/inss/pt-br/direitos-e-deveres/inscricao-e-contribuicao/tabela-de-codigos-de-pagamento-de-contribuicao-previdenciaria',
    },
    {
      label: 'Receita Federal: incidência de acréscimos legais na GPS',
      url: 'https://www.gov.br/receitafederal/pt-br/assuntos/orientacao-tributaria/pagamentos-e-parcelamentos/emissao-e-pagamento-de-darf-das-gps-e-dae/gps-guia-da-previdencia-social-orientacoes-1/incidencia-de-acrescimos-legais',
    },
  ],
} as const satisfies NewsDocument;
