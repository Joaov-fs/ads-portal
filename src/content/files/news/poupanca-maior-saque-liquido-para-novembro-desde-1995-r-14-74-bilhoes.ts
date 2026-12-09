import type { NewsDocument } from '../../types';

export const newsPoupancaSaquesNovembro2026 = {
  kind: 'news',
  slug: 'poupanca-maior-saque-liquido-para-novembro-desde-1995-r-14-74-bilhoes',
  title:
    'Poupança tem a maior retirada para um novembro desde 1995: R$ 14,74 bilhões',
  description:
    'Banco Central: a poupança perdeu R$ 14,74 bi em novembro, pior novembro da série iniciada em 1995, e já soma R$ 90,05 bi de saída em 2026. Veja o que fazer.',
  category: 'financas',
  coverImage: {
    src: '/images/news/poupanca-maior-saque-liquido-para-novembro-desde-1995-r-14-74-bilhoes.jpg',
    alt: 'Documento com depósitos de R$ 344,43 bi, saques de R$ 359,17 bi e saída líquida de R$ 14,74 bi na poupança, ao lado de um cofrinho, moedas e etiqueta com a saída.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'sara-souza',
  publishedAt: '2026-12-09',
  updatedAt: '2026-12-09',
  tags: ['poupanca', 'selic', 'banco-central', 'investimentos', 'renda-fixa'],
  featuredCalculators: ['cdb-x-poupanca', 'cdb-liquido', 'tesouro-selic'],
  highlights: [
    {
      value: 'R$ 14,74 bi',
      label: 'Saída líquida em novembro',
      note: 'Pior novembro desde o início da série, em 1995.',
    },
    {
      value: 'R$ 90,05 bi',
      label: 'Saída líquida em 2026',
      note: 'De janeiro a novembro, já acima dos R$ 85,57 bi de 2025.',
    },
    {
      value: 'R$ 1 tri',
      label: 'Saldo total da poupança',
      note: 'Inclui R$ 6,14 bi de rendimentos de novembro.',
    },
  ],
  sections: [
    {
      heading: 'Quanto saiu da poupança em novembro de 2026',
      paragraphs: [
        'Os brasileiros retiraram da poupança R$ 14,74 bilhões a mais do que depositaram em novembro de 2026. Segundo o relatório do Banco Central divulgado em 9 de dezembro, os saques somaram R$ 359,17 bilhões e os depósitos, R$ 344,43 bilhões. É o pior resultado para um mês de novembro desde o início da série histórica, em 1995.',
        'A saída superou a de outubro, de R$ 8,88 bilhões, e é cerca de cinco vezes maior que a de novembro de 2025, de R$ 2,86 bilhões. Mesmo assim, o saldo total das cadernetas ficou em torno de R$ 1 trilhão, já contando R$ 6,14 bilhões de rendimentos creditados no mês.',
      ],
      table: {
        caption: 'Poupança em novembro de 2026 (Banco Central)',
        columns: ['Indicador', 'Valor'],
        rows: [
          ['Depósitos', 'R$ 344,43 bilhões'],
          ['Saques', 'R$ 359,17 bilhões'],
          ['Saída líquida', 'R$ 14,74 bilhões'],
          ['Rendimentos creditados', 'R$ 6,14 bilhões'],
        ],
      },
    },
    {
      heading: 'No ano, a saída já passa de R$ 90 bilhões',
      image: {
        src: '/images/news/poupanca-maior-saque-liquido-para-novembro-desde-1995-r-14-74-bilhoes-detalhe.jpg',
        alt: 'Detalhe da ilustração: depósitos de R$ 344,43 bi, saques de R$ 359,17 bi, saída líquida de R$ 14,74 bi e acumulado de R$ 90,05 bi em 2026.',
        caption: 'Os números da poupança em novembro, segundo o Banco Central.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'De janeiro a novembro de 2026, a poupança acumula retirada líquida de R$ 90,05 bilhões. O valor é ligeiramente menor que os R$ 90,98 bilhões do mesmo período de 2025, mas já supera a saída de todo o ano passado, de R$ 85,57 bilhões.',
        'A reportagem da Agência Brasil liga o movimento aos juros altos: com a Selic em 13,75% ao ano, mantida pelo Copom em novembro, títulos públicos e aplicações atreladas ao CDI pagam mais do que a caderneta. Dezembro costuma ser um mês mais favorável à poupança, por causa do 13º salário.',
      ],
    },
    {
      heading: 'Quanto a poupança rende e como comparar',
      paragraphs: [
        'Com a Selic acima de 8,5% ao ano, a poupança rende 0,5% ao mês mais a TR. Em uma conta ilustrativa, R$ 10.000,00 viram cerca de R$ 10.616,78 em 12 meses, sem saques e sem contar a TR: ganho de R$ 616,78.',
        'Como referência, uma aplicação que rendesse os 13,75% ao ano da Selic, em valor bruto, daria R$ 1.375,00 sobre os mesmos R$ 10.000,00 em 12 meses. Com Imposto de Renda de 17,5% (alíquota de aplicações entre 361 e 720 dias), sobrariam R$ 1.134,38. É uma conta de referência, não promessa: CDB, Tesouro Selic e LCI têm taxas, prazos, liquidez e tributação próprios.',
        'A poupança segue isenta de Imposto de Renda para pessoa física e tem saque imediato. Para reserva de emergência, a liquidez pesa. Para um objetivo de prazo mais longo, vale simular nas calculadoras do portal antes de mudar de aplicação.',
      ],
    },
  ],
  faq: [
    {
      question: 'Quanto saiu da poupança em novembro de 2026?',
      answer:
        'A saída líquida foi de R$ 14,74 bilhões: R$ 359,17 bilhões em saques contra R$ 344,43 bilhões em depósitos, segundo o Banco Central.',
    },
    {
      question: 'Meu dinheiro na poupança está em risco?',
      answer:
        'Os dados mostram que mais gente retirou do que depositou, não perda de saldo. A poupança segue com saldo de cerca de R$ 1 trilhão e rendimento de 0,5% ao mês mais a TR.',
    },
    {
      question: 'Vale mudar da poupança para outra aplicação?',
      answer:
        'Depende do objetivo e do prazo. Outras aplicações podem render mais com a Selic em 13,75%, mas têm regras próprias. Compare na calculadora de CDB e poupança.',
    },
  ],
  sources: [
    {
      label:
        'Agência Brasil: Poupança tem maior retirada em novembro desde 1995',
      url: 'https://agenciabrasil.ebc.com.br/economia/noticia/2026-12/poupanca-tem-maior-retirada-em-novembro-desde-1995',
    },
    {
      label: 'Banco Central: relatório de captação líquida da poupança',
      url: 'https://www4.bcb.gov.br/pec/poupanca/poupanca.asp',
    },
  ],
} as const satisfies NewsDocument;
