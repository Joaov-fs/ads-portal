import type { NewsDocument } from '../../types';

export const newsFluxoCambialAte11Dezembro2026 = {
  kind: 'news',
  slug: 'fluxo-cambial-2026-superavit-us-25-bi-ate-11-12',
  title:
    'Fluxo cambial: Brasil acumula entrada de US$ 25,3 bilhões em 2026, mas semana tem saída',
  description:
    'Dados do Banco Central mostram saída de US$ 1,515 bilhão entre 7 e 11/12. No ano, saldo segue positivo em US$ 25,279 bilhões.',
  category: 'mercado',
  coverImage: {
    src: '/images/news/fluxo-cambial-2026-superavit-us-25-bi-ate-11-12.jpg',
    alt: 'Ilustração com ficha do fluxo cambial, globo de moedas, cédulas e calculadora.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'pedro-bueno-salvador',
  publishedAt: '2026-12-16',
  updatedAt: '2026-12-16',
  tags: ['dolar', 'cambio', 'banco-central', 'mercado', 'investimentos'],
  featuredCalculators: ['porcentagem', 'cdi'],
  highlights: [
    {
      value: 'US$ 25,3 bi',
      label: 'Saldo do câmbio em 2026',
      note: 'Até 11/12, segundo o BC.',
    },
    {
      value: 'US$ 1,5 bi',
      label: 'Saída na semana de 7 a 11/12',
      note: 'Mais dólares saíram do que entraram.',
    },
    {
      value: 'US$ 208 mi',
      label: 'Saldo de dezembro',
      note: 'Positivo até o dia 11.',
    },
  ],
  sections: [
    {
      heading: 'O que o Banco Central divulgou em 16/12',
      paragraphs: [
        'O Banco Central informou em 16/12 que o fluxo cambial do Brasil está positivo em US$ 25,279 bilhões em 2026, na soma de 1º de janeiro a 11 de dezembro. Os números são preliminares.',
        'Na semana de 7 a 11 de dezembro, porém, o movimento foi no sentido contrário: saíram US$ 1,515 bilhão a mais do que entraram. No mês, até o dia 11, o saldo ainda é positivo, em US$ 208 milhões.',
        'O fluxo cambial mede o dinheiro em moeda estrangeira negociado com o Brasil nos contratos de câmbio. Quando o saldo é positivo, entraram mais dólares do que saíram no período.',
        'Os dados não mostram o preço do dólar. Eles ajudam a entender a oferta e a procura pela moeda, que são apenas uma parte do que mexe com a cotação.',
      ],
    },
    {
      heading: 'Comércio traz dólares, investimentos levam',
      image: {
        src: '/images/news/fluxo-cambial-2026-superavit-us-25-bi-ate-11-12-detalhe.jpg',
        alt: 'Detalhe da ficha com os saldos comercial e financeiro.',
        caption:
          'No ano, o comércio trouxe mais dólares do que o canal financeiro levou.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'O saldo do ano vem do canal comercial, que reúne exportações e importações. Ele ficou positivo em US$ 61,743 bilhões, com US$ 303,817 bilhões em exportações e US$ 242,074 bilhões em importações.',
        'Já o canal financeiro, que inclui investimentos, remessas de lucro e pagamento de juros, teve saída líquida de US$ 36,464 bilhões no ano. A diferença entre os dois canais resulta nos US$ 25,279 bilhões.',
        'Em dezembro, até o dia 11, o desenho se repete: entraram US$ 2,342 bilhões pelo comércio e saíram US$ 2,134 bilhões pelo canal financeiro.',
      ],
      table: {
        caption: 'Fluxo cambial de 1º/01 a 11/12/2026',
        columns: ['Canal', 'Saldo'],
        rows: [
          ['Comercial', 'Entrada de US$ 61,743 bilhões'],
          ['Financeiro', 'Saída de US$ 36,464 bilhões'],
          ['Total', 'Entrada de US$ 25,279 bilhões'],
        ],
      },
    },
    {
      heading: 'O que isso significa para quem vai comprar dólar',
      paragraphs: [
        'O dólar comercial fechou a R$ 5,7730 em 15/12. Por essa cotação, US$ 1.000 correspondem a R$ 5.773. Cada variação de R$ 0,10 na moeda muda essa conta em R$ 100.',
        'Quem compra dólar para viajar paga mais que a cotação comercial, porque o valor inclui a margem da instituição e impostos. Por isso, compare o custo total de cada opção antes de fechar.',
        'Para quem tem despesa em moeda estrangeira com data marcada, comprar em parcelas ao longo das semanas reduz o risco de pegar todo o valor em um dia de alta. Isso não garante preço menor.',
      ],
    },
    {
      heading: 'O que acompanhar até o fim do ano',
      paragraphs: [
        'Dezembro costuma ter envio de lucros e dividendos para fora, o que pesa no canal financeiro. O resultado do mês fechado será conhecido nas próximas divulgações semanais do Banco Central, publicadas às quartas-feiras.',
        'Vale separar três leituras. O número da semana, de saída de US$ 1,515 bilhão, mostra o movimento mais recente. O do mês, de US$ 208 milhões, indica que dezembro ainda não virou para o negativo. O do ano, de US$ 25,279 bilhões, resume quase doze meses e muda mais devagar.',
        'Para o investidor com aplicações ligadas ao dólar, uma semana de saída isolada não é motivo para mudar de estratégia. Um exemplo: quem tem R$ 10.000 em um fundo cambial ganha ou perde cerca de R$ 100 a cada 1% de variação da moeda, antes de taxas e impostos.',
        'Um saldo positivo no ano não impede altas do dólar em alguns dias. A cotação também reage a juros no Brasil e nos Estados Unidos, às contas públicas e ao cenário internacional.',
      ],
    },
  ],
  faq: [
    {
      question: 'O que é fluxo cambial?',
      answer:
        'É o saldo entre a moeda estrangeira que entra e a que sai do país pelos contratos de câmbio.',
    },
    {
      question: 'Saldo positivo faz o dólar cair?',
      answer:
        'Não necessariamente. A cotação depende também de juros, contas públicas e do mercado externo.',
    },
  ],
  sources: [
    {
      label:
        'Banco Central do Brasil: estatísticas do setor externo e de câmbio',
      url: 'https://www.bcb.gov.br/estatisticas',
    },
    {
      label:
        'Antena 1 (Reuters): fluxo cambial de dezembro até o dia 11, segundo o BC',
      url: 'https://www.antena1.com.br/noticias/brasil-tem-fluxo-cambial-positivo-de-us208-milhoes-em-dezembro-ate-dia-11-diz-bc',
    },
    {
      label: 'Times Brasil: fluxo cambial registra superávit em 2026, diz BC',
      url: 'https://timesbrasil.com.br/brasil/fluxo-cambial-brasileiro-registra-superavit-de-us-252-bilhoes-em-2026-diz-bc/',
    },
  ],
} as const satisfies NewsDocument;
