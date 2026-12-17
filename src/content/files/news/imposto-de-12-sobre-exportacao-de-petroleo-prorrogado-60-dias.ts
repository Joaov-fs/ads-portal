import type { NewsDocument } from '../../types';

export const newsImpostoExportacaoPetroleo12Por60Dias = {
  kind: 'news',
  slug: 'imposto-de-12-sobre-exportacao-de-petroleo-prorrogado-60-dias',
  title: 'Petróleo: imposto de 12% na exportação é mantido por até 60 dias',
  description:
    'Gecex prorroga a alíquota de 12% sobre o petróleo bruto exportado, que acabaria em 31/12. Veja o motivo e o que isso significa para o diesel.',
  category: 'economia',
  coverImage: {
    src: '/images/news/imposto-de-12-sobre-exportacao-de-petroleo-prorrogado-60-dias.jpg',
    alt: 'Ilustração com barris de petróleo, gráfico de preço e calculadora.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'pedro-bueno-salvador',
  publishedAt: '2026-12-16',
  updatedAt: '2026-12-16',
  tags: ['petroleo', 'combustiveis', 'diesel', 'impostos', 'economia'],
  featuredCalculators: ['porcentagem', 'contador-de-dias'],
  highlights: [
    {
      value: '12%',
      label: 'Alíquota de exportação',
      note: 'Sobre petróleo bruto.',
    },
    {
      value: '60 dias',
      label: 'Validade da prorrogação',
      note: 'Prazo máximo informado.',
    },
    {
      value: 'US$ 86,18',
      label: 'Barril Brent em 16/12',
      note: 'Alta de 3,62% no dia.',
    },
  ],
  sections: [
    {
      heading: 'O que o governo decidiu',
      paragraphs: [
        'O Comitê-Executivo de Gestão da Câmara de Comércio Exterior (Gecex-Camex) decidiu em 16/12 manter em 12% o Imposto de Exportação sobre o petróleo bruto e os minerais betuminosos. A prorrogação, anunciada pelo Ministério do Desenvolvimento, Indústria, Comércio e Serviços, tem validade de até 60 dias.',
        'A cobrança terminaria em 31 de dezembro, data fixada na prorrogação aprovada em novembro. Como o imposto de exportação é um tributo regulatório, o comitê pode ajustar a alíquota por decisão administrativa, sem votação no Congresso.',
        'Segundo a justificativa divulgada, o cenário internacional piorou com a retomada das tensões entre Estados Unidos e Irã e a instabilidade no Estreito de Ormuz, rota importante do petróleo. No dia da decisão, o barril do tipo Brent estava em US$ 86,18, alta de 3,62%.',
      ],
    },
    {
      heading: 'Quanto pesa o imposto de 12%',
      image: {
        src: '/images/news/imposto-de-12-sobre-exportacao-de-petroleo-prorrogado-60-dias-detalhe.jpg',
        alt: 'Detalhe da ilustração com barris e gráfico.',
        caption: 'A alíquota segue em 12% por até 60 dias.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'O imposto é cobrado de quem exporta o petróleo bruto, e não do motorista na bomba. Para ter uma ideia da conta: se um barril fosse exportado exatamente por US$ 86,18, os 12% corresponderiam a cerca de US$ 10,34. É um exemplo simplificado, porque o valor efetivo depende do preço de cada operação.',
        'Num lote hipotético de 1 milhão de barris nesse preço, o total exportado seria de US$ 86,18 milhões e o imposto ficaria perto de US$ 10,34 milhões.',
      ],
      table: {
        caption: 'Exemplo com o barril a US$ 86,18',
        columns: ['Volume', 'Valor exportado', 'Imposto de 12%'],
        rows: [
          ['1 barril', 'US$ 86,18', 'US$ 10,34'],
          ['1 mil barris', 'US$ 86.180', 'US$ 10.341,60'],
          ['1 milhão de barris', 'US$ 86,18 milhões', 'US$ 10,34 milhões'],
        ],
      },
    },
    {
      heading: 'O que isso tem a ver com o diesel',
      paragraphs: [
        'A cobrança foi criada em março de 2026 por medida provisória, para compensar a redução de tributos federais sobre o diesel durante a alta internacional do petróleo. A medida provisória perdeu a validade em julho, e a alíquota passou a ser mantida por decisões do Gecex.',
        'Na prorrogação anterior, em novembro, o comitê citou a necessidade de manter normal o abastecimento interno de derivados, especialmente o diesel. A lógica é que taxar a venda ao exterior reduz o incentivo para enviar todo o produto para fora.',
        'A decisão, sozinha, não define o preço do diesel ou da gasolina nos postos. O valor final depende das refinarias, das distribuidoras, dos impostos federais e estaduais, da mistura de biocombustíveis e da margem de cada posto. Por isso, o consumidor não deve esperar mudança imediata por causa desta prorrogação.',
      ],
    },
    {
      heading: 'O que observar nas próximas semanas',
      paragraphs: [
        'Como o prazo é de até 60 dias, o governo pode voltar a discutir o assunto no começo de 2027, para prorrogar, reduzir ou encerrar a cobrança. Ao longo de 2026, a equipe econômica chegou a avaliar uma redução gradual até zerar, mas a alíquota acabou renovada.',
        'Para quem abastece com frequência, como caminhoneiros, motoristas de aplicativo e pequenos negócios que dependem de frete, o que vale é acompanhar o preço do barril e as decisões sobre os tributos dos combustíveis. Numa conta simples, um tanque de 50 litros com alta de R$ 0,10 por litro custaria R$ 5 a mais, e a mesma variação em 400 litros por mês somaria R$ 40.',
      ],
    },
  ],
  faq: [
    {
      question: 'O imposto de 12% aumenta o preço na bomba?',
      answer:
        'Ele é cobrado na exportação do petróleo bruto, não na venda ao consumidor. O preço nos postos depende de vários outros fatores.',
    },
    {
      question: 'Até quando vale a cobrança?',
      answer: 'A prorrogação divulgada em 16/12 tem validade de até 60 dias.',
    },
  ],
  sources: [
    {
      label:
        'Agência Brasil: Imposto de 12% sobre exportação de petróleo é estendido por 60 dias',
      url: 'https://agenciabrasil.ebc.com.br/economia/noticia/2026-12/imposto-de-12-sobre-exportacao-de-petroleo-e-estendido-por-60-dias',
    },
    {
      label:
        'MDIC: Gecex aprova prorrogação do imposto de exportação de petróleo',
      url: 'https://www.gov.br/mdic/pt-br/assuntos/noticias/2026/novembro/gecex-aprova-prorrogacao-do-imposto-de-exportacao-de-petroleo-para-manter-abastecimento-domestico',
    },
  ],
} as const satisfies NewsDocument;
