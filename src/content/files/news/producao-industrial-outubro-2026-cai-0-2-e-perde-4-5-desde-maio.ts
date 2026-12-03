import type { NewsDocument } from '../../types';

export const newsProducaoIndustrialOutubro2026 = {
  kind: 'news',
  slug: 'producao-industrial-outubro-2026-cai-0-2-e-perde-4-5-desde-maio',
  title:
    'Produção industrial cai 0,2% em outubro e já perde 4,5% desde maio, mostra IBGE',
  description:
    'A indústria recuou 0,2% em outubro e 2,8% na comparação com outubro de 2025. O resultado veio abaixo do esperado e 15 de 25 ramos produziram menos.',
  category: 'economia',
  coverImage: {
    src: '/images/news/producao-industrial-outubro-2026-cai-0-2-e-perde-4-5-desde-maio.jpg',
    alt: 'Quadro da produção industrial com queda de 0,2% em outubro, gráfico em declínio, calculadora, caixa e moedas.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'pedro-bueno-salvador',
  publishedAt: '2026-12-03',
  updatedAt: '2026-12-03',
  tags: ['industria', 'ibge', 'economia', 'pib', 'emprego'],
  featuredCalculators: ['porcentagem', 'seguro-desemprego'],
  highlights: [
    {
      value: '-0,2%',
      label: 'Outubro contra setembro',
      note: 'O mercado esperava alta de 0,5%.',
    },
    {
      value: '-2,8%',
      label: 'Contra outubro de 2025',
      note: 'A projeção era de queda de 1,8%.',
    },
    {
      value: '-4,5%',
      label: 'Perda acumulada desde maio',
      note: 'Pelos dados com ajuste sazonal.',
    },
  ],
  sections: [
    {
      heading: 'O que o IBGE divulgou em 3/12',
      paragraphs: [
        'A produção industrial brasileira caiu 0,2% em outubro na comparação com setembro, já descontados os efeitos típicos de cada época do ano. Os dados são da Pesquisa Industrial Mensal, do IBGE, divulgada em 3/12. O resultado surpreendeu: a projeção de economistas ouvidos pela Reuters era de alta de 0,5%.',
        'Na comparação com outubro de 2025, a queda foi de 2,8%, também pior que a expectativa de recuo de 1,8%. Desde maio, a perda acumulada chega a 4,5%, e a indústria voltou a ficar abaixo do nível que tinha em fevereiro de 2020, antes da pandemia, o que não ocorria desde maio de 2024.',
        'De janeiro a outubro, o setor ainda está praticamente parado, com alta de 0,1% sobre o mesmo período de 2025. Já o acumulado em 12 meses passou de alta de 0,2% até setembro para queda de 0,1% até outubro. O resultado de setembro foi revisado de queda de 0,8% para queda de 0,9%.',
      ],
    },
    {
      heading: 'Quais setores puxaram a queda',
      image: {
        src: '/images/news/producao-industrial-outubro-2026-cai-0-2-e-perde-4-5-desde-maio-detalhe.jpg',
        alt: 'Detalhe do quadro com as variações da produção industrial em outubro.',
        caption:
          'Os principais percentuais da produção industrial em outubro de 2026.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'Entre setembro e outubro, 15 dos 25 ramos pesquisados produziram menos. As maiores influências negativas vieram da metalurgia, com recuo de 3,4%, e da fabricação de veículos, com queda de 2,0%. Máquinas e equipamentos caíram 1,7% e informática e eletrônicos, 3,7%.',
        'Do outro lado, derivados de petróleo e biocombustíveis subiram 2,4%, depois de dois meses de queda, e alimentos avançaram 0,7%.',
        'Na comparação anual, o quadro é mais duro: alimentos produziram 4,0% menos, máquinas e equipamentos, 12,0% menos, informática e eletrônicos, 17,6% menos, e vestuário, 15,0% menos. Veículos, com alta de 3,9%, e as indústrias extrativas, com 1,6%, ajudaram a segurar o índice.',
      ],
      table: {
        caption: 'Produção industrial por categoria em outubro de 2026',
        columns: ['Categoria', 'Contra setembro', 'Contra outubro de 2025'],
        rows: [
          ['Bens de capital (máquinas)', '-0,8%', '-8,1%'],
          ['Bens intermediários', '-0,2%', '-0,9%'],
          ['Bens de consumo duráveis', '-2,6%', '-2,9%'],
          ['Semi e não duráveis', '+0,4%', '-6,6%'],
          ['Indústria geral', '-0,2%', '-2,8%'],
        ],
      },
    },
    {
      heading: 'O que explica a perda de fôlego',
      paragraphs: [
        'Segundo o IBGE, a queda dos últimos meses eliminou o ganho que a indústria havia construído nos quatro primeiros meses de 2026. O instituto relaciona o menor dinamismo aos juros altos, que encarecem o crédito, além do endividamento e da inadimplência.',
        'A Selic está em 13,75% ao ano, e o Copom faz sua última reunião de 2026 nos dias 8 e 9 de dezembro. O dado da indústria saiu um dia depois de o IBGE informar que o PIB caiu 0,4% no terceiro trimestre, a primeira queda desde 2021.',
        'A fraqueza também é disseminada. No acumulado do ano, só 8 dos 25 ramos e 38% dos 789 produtos pesquisados mostram aumento de produção. Bens de capital, que indicam o apetite das empresas por investir, acumulam queda de 5,4%.',
      ],
    },
    {
      heading: 'Como isso chega ao seu bolso',
      paragraphs: [
        'Para entender o tamanho da perda, imagine uma fábrica que produzia o equivalente a R$ 100.000 por mês em abril, a preços constantes, e acompanhou exatamente a média da indústria. Com a queda de 4,5% desde maio, ela estaria produzindo cerca de R$ 95.500, ou R$ 4.500 a menos por mês. É um exemplo de volume: o índice não mede preços nem faturamento.',
        'Menos produção pode significar menos turnos, menos horas extras e contratações adiadas, sobretudo nas fábricas dos ramos que mais recuaram. Isso não quer dizer que haverá demissões em toda a indústria, e o mercado de trabalho tem indicadores próprios, como o Caged e a Pnad.',
        'Quem trabalha no setor pode usar o momento para montar uma reserva, evitar novas parcelas longas e conferir seus direitos. A calculadora de seguro-desemprego do portal estima o valor e o número de parcelas para quem for dispensado sem justa causa e cumprir os requisitos.',
      ],
    },
  ],
  faq: [
    {
      question: 'Quanto caiu a produção industrial em outubro de 2026?',
      answer:
        'Caiu 0,2% em relação a setembro e 2,8% em relação a outubro de 2025, segundo o IBGE.',
    },
    {
      question: 'Queda na indústria significa preços mais baixos?',
      answer:
        'Não necessariamente. A pesquisa mede o volume produzido. Os preços são acompanhados por índices de inflação, como o IPCA.',
    },
  ],
  sources: [
    {
      label: 'IBGE: Pesquisa Industrial Mensal, Produção Física Brasil',
      url: 'https://www.ibge.gov.br/estatisticas/economicas/industria/9294-pesquisa-industrial-mensal-producao-fisica-brasil.html',
    },
    {
      label: 'InfoMoney: Produção industrial no Brasil cai 0,2% em outubro',
      url: 'https://www.infomoney.com.br/economia/producao-industrial-no-brasil-cai-02-em-outubro-diz-ibge/',
    },
    {
      label:
        'BM&C News: Produção industrial volta a ficar abaixo do pré-pandemia',
      url: 'https://bmcnews.com.br/economia/producao-industrial-cai-0-2-em-outubro-e-volta-a-ficar-abaixo-do-pre-pandemia/',
    },
    {
      label:
        'Melhor Investimento: Produção industrial e acumulado em 12 meses em outubro',
      url: 'https://melhorinvestimento.net/noticias/producao-industrial-outubro-2026',
    },
  ],
} as const satisfies NewsDocument;
