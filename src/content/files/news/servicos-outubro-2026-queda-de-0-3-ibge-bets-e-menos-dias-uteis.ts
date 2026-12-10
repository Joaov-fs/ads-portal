import type { NewsDocument } from '../../types';

export const newsServicosOutubro2026 = {
  kind: 'news',
  slug: 'servicos-outubro-2026-queda-de-0-3-ibge-bets-e-menos-dias-uteis',
  title:
    'Serviços caem 0,3% em outubro e têm a maior queda anual desde 2021, mostra o IBGE',
  description:
    'Volume de serviços recuou 0,3% ante setembro e 1,3% em um ano. IBGE cita a proibição das bets e menos dias úteis. Veja o efeito.',
  category: 'economia',
  coverImage: {
    src: '/images/news/servicos-outubro-2026-queda-de-0-3-ibge-bets-e-menos-dias-uteis.jpg',
    alt: 'Quadro com os resultados dos serviços em outubro, gráfico em queda, calendário de outubro e notas de dinheiro.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'thales-xavier',
  publishedAt: '2026-12-10',
  updatedAt: '2026-12-10',
  tags: ['servicos', 'ibge', 'economia', 'pib', 'emprego'],
  featuredCalculators: ['porcentagem'],
  highlights: [
    {
      value: '-0,3%',
      label: 'Serviços em outubro',
      note: 'Contra setembro, com ajuste sazonal.',
    },
    {
      value: '-1,3%',
      label: 'Contra outubro de 2025',
      note: 'Maior queda desde junho de 2021.',
    },
    {
      value: '1,2%',
      label: 'Alta acumulada em 2026',
      note: 'De janeiro a outubro.',
    },
    {
      value: '19,2%',
      label: 'Acima do pré-pandemia',
      note: 'Comparação com fevereiro de 2020.',
    },
  ],
  sections: [
    {
      heading: 'O que o IBGE mediu em outubro',
      paragraphs: [
        'O volume de serviços prestados no país caiu 0,3% em outubro na comparação com setembro, segundo a Pesquisa Mensal de Serviços, divulgada pelo IBGE em 10/12. A mediana das projeções do mercado apontava alta de 0,1%.',
        'Contra outubro de 2025, a queda foi de 1,3%, a mais forte desde junho de 2021. No acumulado de janeiro a outubro, o setor ainda cresce 1,2%.',
        'Desde maio, a perda é de 0,8%. Com isso, os serviços estão 1% abaixo do ponto mais alto da série, de outubro de 2025, mas continuam 19,2% acima do nível de antes da pandemia.',
        'O volume desconta a inflação. A receita em reais subiu 4,9% em um ano, o que mostra que o setor faturou mais dinheiro, mas entregou menos serviço. Essa diferença vem dos preços.',
      ],
    },
    {
      heading: 'Quais atividades puxaram a queda',
      image: {
        src: '/images/news/servicos-outubro-2026-queda-de-0-3-ibge-bets-e-menos-dias-uteis-detalhe.jpg',
        alt: 'Detalhe da ilustração: quadro com serviços às famílias em queda de 1,7%, informação em 1,2% e profissionais em 1,1%.',
        caption: 'Três grupos de serviços que recuaram em outubro.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'Os serviços prestados às famílias, que incluem hospedagem e alimentação fora de casa, recuaram 1,7% no mês. Os serviços de informação e comunicação caíram 1,2%, e os profissionais, administrativos e complementares, 1,1%.',
        'Segundo o IBGE, a proibição das bets, em vigor desde o fim de setembro, reduziu verbas de publicidade que iam para TVs abertas, portais e agências de mídia digital. Isso atingiu os grupos de informação e de serviços profissionais.',
        'O calendário também pesou na comparação anual: outubro de 2026 teve 21 dias úteis, contra 23 um ano antes. No caso das famílias, o instituto aponta ainda o clima mais chuvoso e a base alta de setembro, que teve um grande show no Rio de Janeiro.',
      ],
      table: {
        caption: 'Serviços em outubro, na comparação com setembro',
        columns: ['Atividade', 'Variação'],
        rows: [
          ['Total do setor', '-0,3%'],
          ['Prestados às famílias', '-1,7%'],
          ['Informação e comunicação', '-1,2%'],
          ['Profissionais e administrativos', '-1,1%'],
        ],
      },
    },
    {
      heading: 'A situação em cada região',
      paragraphs: [
        'Na comparação com setembro, 16 das 27 unidades da federação recuaram. Houve queda de 2,9% na Bahia, 2,4% no Ceará, 1,2% em Minas Gerais e 0,6% em São Paulo. Mato Grosso teve a maior alta, de 6,8%, seguido por Paraná, com 1,5%, e Rio de Janeiro, com 0,8%.',
        'Contra outubro de 2025, 20 unidades caíram. Sergipe cresceu 6,1% e a Bahia, 5,9%. Já o Ceará recuou 7,3% e o Pará, 6,8%.',
      ],
    },
    {
      heading: 'O que isso muda para você',
      paragraphs: [
        'Os serviços são a maior parte da economia e empregam muita gente, de restaurante a escritório. Um mês fraco não significa demissões, mas indica menos fôlego na atividade no fim de 2026.',
        'Para ter uma ideia do tamanho da queda anual: um negócio que fizesse 1.000 atendimentos em outubro de 2025 e acompanhasse a média teria feito 987 em outubro de 2026. A um preço de R$ 100 cada, os 13 atendimentos a menos seriam R$ 1.300 fora do caixa.',
        'Quem presta serviço como MEI ou autônomo pode comparar o próprio faturamento com o de um ano atrás, separando quanto veio de preço e quanto veio de volume. Se o dinheiro cresceu só porque o preço subiu, convém rever custos antes de assumir parcelas novas para 2027.',
      ],
    },
  ],
  faq: [
    {
      question: 'Queda de serviços quer dizer que os preços caíram?',
      answer:
        'Não. A pesquisa mede o volume, já descontada a inflação. A receita em reais subiu 4,9% em um ano, enquanto o volume caiu 1,3%.',
    },
    {
      question: 'O setor está pior que antes da pandemia?',
      answer:
        'Não. Em outubro o volume estava 19,2% acima do nível de fevereiro de 2020, segundo o IBGE.',
    },
  ],
  sources: [
    {
      label: 'IBGE: Pesquisa Mensal de Serviços',
      url: 'https://www.ibge.gov.br/estatisticas/economicas/servicos/9229-pesquisa-mensal-de-servicos.html',
    },
    {
      label: 'BPMoney: setor de serviços recua 0,3% em outubro',
      url: 'https://bpmoney.com.br/economia/setor-de-servicos-recua-03-outubro-2026-ibge/',
    },
    {
      label: 'O Povo: volume de serviços recua 0,3% em outubro, afirma IBGE',
      url: 'https://www.opovo.com.br/noticias/economia/2026/12/10/volume-de-servicos-prestados-recua-03-em-outubro-ante-setembro-afirma-ibge.html',
    },
  ],
} as const satisfies NewsDocument;
