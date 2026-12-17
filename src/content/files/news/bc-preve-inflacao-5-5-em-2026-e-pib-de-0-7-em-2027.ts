import type { NewsDocument } from '../../types';

export const newsRpmDezembro2026 = {
  kind: 'news',
  slug: 'bc-preve-inflacao-5-5-em-2026-e-pib-de-0-7-em-2027',
  title:
    'BC vê inflação de 5,5% em 2026 e corta à metade o PIB de 2027, para 0,7%',
  description:
    'Relatório do Banco Central de 17/12 sobe a inflação de 2027 para 5,1% e reduz o PIB. Veja o que isso significa para salário e orçamento.',
  category: 'mercado',
  coverImage: {
    src: '/images/news/bc-preve-inflacao-5-5-em-2026-e-pib-de-0-7-em-2027.jpg',
    alt: 'Ilustração com relatório do Banco Central sobre inflação e PIB, gráfico, calculadora e moedas.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'thales-xavier',
  publishedAt: '2026-12-17',
  updatedAt: '2026-12-17',
  tags: ['inflacao', 'ipca', 'pib', 'selic', 'banco-central'],
  featuredCalculators: ['porcentagem', 'cdb-liquido', 'tesouro-selic'],
  highlights: [
    {
      value: '5,5%',
      label: 'Inflação projetada para 2026',
      note: 'Em setembro, a estimativa era de 5,2%.',
    },
    {
      value: '0,7%',
      label: 'PIB projetado para 2027',
      note: 'Antes, o Banco Central previa 1,4%.',
    },
    {
      value: '5,1%',
      label: 'Inflação projetada para 2027',
      note: 'Estimativa anterior: 3,9%.',
    },
    {
      value: '13,75%',
      label: 'Selic atual ao ano',
      note: 'Mantida pelo Copom em dezembro.',
    },
  ],
  sections: [
    {
      heading: 'O que o Banco Central passou a prever',
      paragraphs: [
        'O Banco Central divulgou em 17/12 o Relatório de Política Monetária de dezembro, documento trimestral com as projeções da instituição para a economia. O recado principal é que os preços devem subir mais e a atividade deve crescer menos do que o BC calculava em setembro.',
        'Para 2026, a projeção do IPCA, o índice oficial de inflação, passou de 5,2% para 5,5%. Para 2027, saltou de 3,9% para 5,1%. Para 2028, a estimativa é de 3,4%, contra 3,1% antes.',
        'No crescimento, a previsão do PIB de 2026 recuou de 1,8% para 1,7%. A de 2027 caiu pela metade, de 1,4% para 0,7%. Segundo o relatório, um dos motivos é o menor impulso que 2026 deixa de herança para o ano seguinte.',
      ],
      table: {
        caption: 'Projeções do Banco Central: setembro e dezembro de 2026',
        columns: ['Indicador', 'Antes', 'Agora'],
        rows: [
          ['IPCA 2026', '5,2%', '5,5%'],
          ['IPCA 2027', '3,9%', '5,1%'],
          ['IPCA 2028', '3,1%', '3,4%'],
          ['PIB 2026', '1,8%', '1,7%'],
          ['PIB 2027', '1,4%', '0,7%'],
        ],
      },
    },
    {
      heading: 'A meta deve ser descumprida por mais tempo',
      image: {
        src: '/images/news/bc-preve-inflacao-5-5-em-2026-e-pib-de-0-7-em-2027-detalhe.jpg',
        alt: 'Detalhe do resumo com as novas projeções de inflação e PIB.',
        caption:
          'As principais projeções do relatório divulgado em 17/12/2026.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'A meta de inflação é de 3% ao ano, com tolerância até 4,5%. As projeções de 5,5% em 2026 e de 5,1% em 2027 ficam acima desse limite. Pelo relatório, a inflação só volta ao intervalo permitido no primeiro trimestre de 2028.',
        'O BC também calcula a chance de o índice passar do teto. Para 2026, ela subiu de 90% para 100%. Para 2027, foi de 33% para 67%. Para o segundo trimestre de 2028, passou de 6% para 26%.',
        'Entre os fatores que pressionam os preços estão a desvalorização do real desde outubro, a mudança nas regras de jornada de trabalho e os efeitos do El Niño sobre os alimentos. Do outro lado, o reajuste do Bolsa Família e a suspensão das bets ajudam a sustentar o consumo.',
      ],
    },
    {
      heading: 'Quanto isso pesa no bolso: exemplo em reais',
      paragraphs: [
        'A conta abaixo é uma simulação com as projeções do BC, e não um índice já apurado. Se uma lista de compras e contas custava R$ 3.000 no fim de 2025 e acompanhasse uma inflação de 5,5%, passaria a custar R$ 3.165 no fim de 2026. São R$ 165 a mais por mês.',
        'Aplicando depois os 5,1% previstos para 2027, o mesmo conjunto chegaria a R$ 3.326,42. Em dois anos, a alta acumulada seria de R$ 326,42, ou cerca de 10,9%.',
        'O mesmo raciocínio vale para o salário. Quem ganhava R$ 3.000 precisa receber R$ 3.165 só para manter o poder de compra depois de uma inflação de 5,5%. Um reajuste menor que isso significa perda real, mesmo que o valor no holerite tenha aumentado. A calculadora de porcentagem do PortalFina ajuda a refazer a conta com o seu valor.',
      ],
    },
    {
      heading: 'Juros, crédito e emprego em 2027',
      paragraphs: [
        'A Selic está em 13,75% ao ano, após o Copom manter a taxa na reunião de dezembro. Inflação projetada acima da meta reduz o espaço para cortes, como a ata do Comitê já havia sinalizado. Na prática, financiamentos, cartão e empréstimos tendem a continuar caros, e a renda fixa segue com rendimento alto.',
        'O relatório prevê um 2027 mais fraco em quase todas as frentes. O consumo das famílias deve crescer 0,7%, metade do 1,4% esperado antes. O investimento passou de 1,5% para 0,5%.',
        'Por setor, a agropecuária deve ficar estável, a indústria crescer 0,9% e os serviços, 0,8%. Economia mais lenta costuma significar menos vagas abertas e negociações salariais mais difíceis. Por isso, vale evitar parcelas longas que dependam de renda extra e reforçar a reserva de emergência.',
        'São projeções, que o Banco Central revisa a cada trimestre conforme saem os dados de preços, atividade e câmbio.',
      ],
    },
  ],
  faq: [
    {
      question: 'A inflação de 5,5% em 2026 já está confirmada?',
      answer:
        'Não. É a projeção do Banco Central. O número oficial do ano é o IPCA calculado pelo IBGE e divulgado em janeiro.',
    },
    {
      question: 'O relatório muda a Selic?',
      answer:
        'Não. Quem define a taxa é o Copom, em suas reuniões. O relatório mostra o cenário que o BC considera.',
    },
  ],
  sources: [
    {
      label: 'Banco Central: Relatório de Política Monetária',
      url: 'https://www.bcb.gov.br/publicacoes/rpm',
    },
    {
      label: 'BM&C News: BC corta pela metade a projeção do PIB de 2027',
      url: 'https://bmcnews.com.br/economia/bc-corta-pela-metade-projecao-pib-ve-inflacao-acima-meta-2/',
    },
    {
      label:
        'CNN Brasil: BC reduz projeção de crescimento do PIB de 2027 para 0,7%',
      url: 'https://www.cnnbrasil.com.br/economia/money/macroeconomia/banco-central-reduz-projecao-de-crescimento-do-pib-de-2027-para-07/',
    },
    {
      label: 'SpaceMoney: projeção do PIB em 2027 cai a 0,7% e inflação sobe',
      url: 'https://www.spacemoney.com.br/economia/macroeconomia/bc-pib-2027-inflacao',
    },
  ],
} as const satisfies NewsDocument;
