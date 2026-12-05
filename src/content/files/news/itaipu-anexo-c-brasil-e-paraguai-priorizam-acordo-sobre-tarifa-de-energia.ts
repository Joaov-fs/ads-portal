import type { NewsDocument } from '../../types';

export const newsItaipuAnexoCPrioridade = {
  kind: 'news',
  slug: 'itaipu-anexo-c-brasil-e-paraguai-priorizam-acordo-sobre-tarifa-de-energia',
  title:
    'Itaipu: Brasil e Paraguai dão prioridade ao Anexo C, que define a tarifa da usina',
  description:
    'Lula e o presidente paraguaio trataram do tema em 4/12. A tarifa de 2026 é de US$ 17,66 por kW ao mês e o valor após a revisão ainda não saiu.',
  category: 'economia',
  coverImage: {
    src: '/images/news/itaipu-anexo-c-brasil-e-paraguai-priorizam-acordo-sobre-tarifa-de-energia.jpg',
    alt: 'Documento com a tarifa de Itaipu, barragem desenhada, conta de luz, lâmpada e calculadora.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'sara-souza',
  publishedAt: '2026-12-05',
  updatedAt: '2026-12-05',
  tags: ['itaipu', 'energia', 'conta-de-luz', 'paraguai', 'mercosul'],
  featuredCalculators: ['porcentagem'],
  highlights: [
    {
      value: 'US$ 17,66',
      label: 'Tarifa de Itaipu em 2026',
      note: 'Por kW ao mês, paga pelas distribuidoras cotistas.',
    },
    {
      value: '36,6%',
      label: 'Queda frente à média até 2022',
      note: 'Antes eram US$ 27,86 por kW ao mês.',
    },
    {
      value: '8%',
      label: 'Peso no consumo do Brasil',
      note: 'Participação aproximada da usina.',
    },
    {
      value: '50%',
      label: 'Cota de cada país',
      note: 'A energia é dividida em partes iguais.',
    },
  ],
  sections: [
    {
      heading: 'O que Brasil e Paraguai combinaram em Montevidéu',
      paragraphs: [
        'O presidente Luiz Inácio Lula da Silva e o presidente do Paraguai, Pedro Alliana, se reuniram em 4/12, em Montevidéu, durante a 69ª Cúpula do Mercosul. Segundo a Agência Brasil, os dois colocaram como prioridade concluir a negociação do Anexo C do Tratado de Itaipu.',
        'O Anexo C trata das bases financeiras da usina binacional: custos, preço dos serviços de eletricidade, divisão de receitas e cessão da energia que um país não usa. A meta declarada é dar mais previsibilidade sobre a energia disponível. As publicações sobre o encontro não anunciam um novo valor de tarifa nem uma data para o acordo final.',
        'O tratado foi assinado em 1973 e previa a revisão do Anexo C depois de 50 anos, marco alcançado em 2023. Desde então, os dois governos negociam as novas condições.',
      ],
    },
    {
      heading: 'Por que a tarifa divide os dois países',
      image: {
        src: '/images/news/itaipu-anexo-c-brasil-e-paraguai-priorizam-acordo-sobre-tarifa-de-energia-detalhe.jpg',
        alt: 'Detalhe da ilustração: documento com a tarifa de Itaipu em 2026 e a média até 2022.',
        caption: 'A tarifa é definida em dólar por quilowatt ao mês.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'A energia de Itaipu é dividida igualmente entre os dois países. Como o Paraguai não consome toda a sua metade, a parte que sobra vai para o Brasil. Por isso os interesses são opostos: o lado paraguaio quer uma tarifa maior, e o lado brasileiro busca energia mais barata. A usina responde por cerca de 8% da energia consumida no Brasil.',
        'A dívida de construção da usina foi quitada em fevereiro de 2023. Segundo a Itaipu, a tarifa de repasse caiu de uma média de US$ 27,86 por kW ao mês até 2022 para US$ 17,66 no ciclo de 2024 a 2026. A diferença é de US$ 10,20, ou 36,6%. Em maio, a Agência Gov informou que as negociações do Anexo C caminhavam para definir uma redução a partir de 2027, sem divulgar o número.',
      ],
      table: {
        caption: 'Tarifa de repasse de Itaipu, em dólar por kW ao mês',
        columns: ['Período', 'Tarifa'],
        rows: [
          ['Média até 2022', 'US$ 27,86'],
          ['2024 a 2026', 'US$ 17,66'],
          ['A partir de 2027', 'Depende de definição'],
        ],
      },
    },
    {
      heading: 'Quanto isso representa em reais',
      paragraphs: [
        'Para visualizar a ordem de grandeza, considere o dólar a R$ 5,708, cotação de fechamento de 4/12. Nesse câmbio, a tarifa de US$ 17,66 corresponde a cerca de R$ 100,80 por kW ao mês. A diferença de US$ 10,20 em relação à média antiga equivale a cerca de R$ 58,22 por kW ao mês. Em um bloco hipotético de 1.000 kW, seriam R$ 58.220 a menos por mês.',
        'Essa conta não é o desconto na sua fatura. A tarifa é paga pelas distribuidoras cotistas e é apenas uma parte do preço final, que inclui outras fontes de energia, transmissão, distribuição, encargos e tributos. A conversão também muda conforme o dólar.',
        'A própria Itaipu afirma que sua energia beneficia famílias das regiões Sul, Sudeste e Centro-Oeste. Quem mora nessas regiões tem motivo para acompanhar a negociação, mas não há mudança anunciada na conta de luz por causa da reunião de 4/12.',
      ],
    },
    {
      heading: 'O que acompanhar a partir de agora',
      paragraphs: [
        'Os próximos pontos a observar são o anúncio de um entendimento sobre o Anexo C e o valor da tarifa que valerá em 2027. A tarifa de 2026 foi aprovada pela Aneel em dezembro de 2025 e passou a valer em 1º de janeiro deste ano.',
        'Alliana confirmou que virá ao Brasil para a posse presidencial de 5 de janeiro, e os dois governos manifestaram interesse em visitas recíprocas ao longo de 2027. Até que haja um valor oficial, qualquer estimativa de economia na conta de luz é apenas hipótese.',
        'Para controlar o gasto em casa, compare o consumo em kWh das últimas faturas. Uma conta que sai de R$ 200 para R$ 220 subiu 10%, e a calculadora de porcentagem ajuda a separar quanto veio de consumo maior e quanto veio de preço.',
      ],
    },
  ],
  faq: [
    {
      question: 'A conta de luz vai baixar por causa do acordo?',
      answer:
        'Não há redução anunciada. O Anexo C ainda está em negociação e o valor que valerá depois da revisão não foi divulgado nas publicações sobre o encontro de 4/12.',
    },
    {
      question: 'O que é o Anexo C?',
      answer:
        'É a parte do Tratado de Itaipu que define as bases financeiras da usina e as regras de preço dos serviços de eletricidade.',
    },
  ],
  sources: [
    {
      label:
        'Agência Brasil: Lula e presidente do Paraguai dão prioridade a acordo de Itaipu',
      url: 'https://agenciabrasil.ebc.com.br/internacional/noticia/2026-12/lula-e-presidente-do-paraguai-dao-prioridade-acordo-de-itaipu',
    },
    {
      label:
        'Radioagência Nacional: Brasil e Paraguai querem concluir negociação do Tratado de Itaipu',
      url: 'https://agenciabrasil.ebc.com.br/radioagencia-nacional/internacional/audio/2026-12/brasil-e-paraguai-querem-concluir-negociacao-do-tratado-de-itaipu',
    },
    {
      label:
        'Agência Gov: revisão da tarifa de energia gerada pela Itaipu Binacional',
      url: 'https://agenciagov.ebc.com.br/noticias/202605/revisao-da-tarifa-de-energia-gerada-pela-itaipu-binacional-e-destaque-da-voz-do-brasil-desta-segunda',
    },
    {
      label:
        'Itaipu Binacional: usina destaca no Senado o custo da energia para o consumidor',
      url: 'https://www.itaipu.gov.br/noticias/sala-de-imprensa/itaipu-destaca-no-senado-que-e-uma-das-fontes-de-energia-mais-baratas-para-o-consumidor',
    },
    {
      label: 'InfoMoney: dólar supera R$ 5,70 e avança 3,5% na semana',
      url: 'https://infomoney.com.br/mercados/dolar-hoje-abertura-fechamento-comercial-turismo-04122026',
    },
  ],
} as const satisfies NewsDocument;
