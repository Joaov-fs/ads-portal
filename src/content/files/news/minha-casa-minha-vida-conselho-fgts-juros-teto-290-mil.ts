import type { NewsDocument } from '../../types';

export const newsMcmvConselhoFgtsJurosTeto = {
  kind: 'news',
  slug: 'minha-casa-minha-vida-conselho-fgts-juros-teto-290-mil',
  title:
    'Minha Casa, Minha Vida: conselho do FGTS reduz juros e leva teto a R$ 290 mil',
  description:
    'Decisão de 17/12 eleva o valor máximo dos imóveis nas faixas 1 e 2 e corta juros da faixa 3 e da classe média. Veja quanto muda a parcela.',
  category: 'financas',
  coverImage: {
    src: '/images/news/minha-casa-minha-vida-conselho-fgts-juros-teto-290-mil.jpg',
    alt: 'Ilustração com casa, chaves e documento com os novos juros e o teto de R$ 290 mil do Minha Casa, Minha Vida.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'pedro-bueno-salvador',
  publishedAt: '2026-12-17',
  updatedAt: '2026-12-17',
  tags: ['minha-casa-minha-vida', 'fgts', 'financiamento', 'imovel', 'juros'],
  featuredCalculators: ['financiamento-sac-price', 'amortizacao-antecipada'],
  highlights: [
    {
      value: 'R$ 290 mil',
      label: 'Novo teto nas faixas 1 e 2',
      note: 'Nas maiores cidades do país.',
    },
    {
      value: '7,5%',
      label: 'Juro ao ano na faixa 3',
      note: 'Antes era 8,16%, para renda até R$ 7,6 mil.',
    },
    {
      value: '9%',
      label: 'Juro ao ano na classe média',
      note: 'Antes era 10%, para renda até R$ 11,6 mil.',
    },
  ],
  sections: [
    {
      heading: 'O que o Conselho Curador do FGTS aprovou',
      paragraphs: [
        'O Conselho Curador do FGTS aprovou em 17/12, em reunião extraordinária, novas condições para o Minha Casa, Minha Vida. São duas mudanças principais: o valor máximo dos imóveis subiu para as faixas 1 e 2, e os juros caíram para parte da faixa 3 e da classe média.',
        'As faixas 1 e 2 atendem famílias com renda mensal de até R$ 5 mil. Para elas, o teto do imóvel teve reajuste médio de 7% e chega a R$ 290 mil nas maiores cidades. O limite varia conforme a população e a classificação de cada município.',
        'Nos juros, as famílias com renda mensal de R$ 5 mil a R$ 7,6 mil passam de 8,16% para 7,5% ao ano. Na linha da classe média, para renda de até R$ 11,6 mil, a taxa cai de 10% para 9% ao ano.',
        'A decisão foi tomada pelo conselho que administra o dinheiro do FGTS, formado por representantes de trabalhadores, empregadores e governo, e presidido pelo ministro do Trabalho e Emprego.',
      ],
    },
    {
      heading: 'Qual é o novo teto na sua cidade',
      image: {
        src: '/images/news/minha-casa-minha-vida-conselho-fgts-juros-teto-290-mil-detalhe.jpg',
        alt: 'Detalhe do documento com os novos juros e o teto do programa.',
        caption:
          'O valor máximo do imóvel depende do porte e da classificação do município.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'O teto é o preço máximo do imóvel que pode entrar no programa. Se a casa ou o apartamento custar mais que o limite da sua cidade, ele fica fora das condições das faixas 1 e 2.',
        'A tabela mostra os valores das capitais regionais, das metrópoles e das grandes metrópoles por tamanho de município. Centros sub-regionais de 300 mil a 750 mil habitantes passam de R$ 235 mil para R$ 245 mil.',
        'Para saber em qual classificação está o seu município, consulte a Caixa ou o banco antes de fechar negócio. A fonte consultada não informou a data a partir da qual os novos valores valem nos contratos, por isso vale confirmar também esse ponto na hora de simular.',
      ],
      table: {
        caption: 'Teto do imóvel nas faixas 1 e 2 (antes e depois)',
        columns: [
          'População do município',
          'Grandes metrópoles',
          'Metrópoles',
          'Capitais regionais',
        ],
        rows: [
          [
            'Mais de 750 mil',
            'R$ 275 mil para R$ 290 mil',
            'R$ 270 mil para R$ 280 mil',
            'R$ 260 mil para R$ 275 mil',
          ],
          [
            '300 mil a 750 mil',
            'R$ 270 mil para R$ 280 mil',
            'R$ 255 mil para R$ 270 mil',
            'R$ 255 mil para R$ 265 mil',
          ],
          [
            '100 mil a 300 mil',
            'R$ 245 mil para R$ 260 mil',
            'R$ 240 mil para R$ 255 mil',
            'R$ 235 mil para R$ 250 mil',
          ],
          [
            'Menos de 100 mil',
            'R$ 230 mil para R$ 245 mil',
            'R$ 225 mil para R$ 240 mil',
            'R$ 220 mil para R$ 235 mil',
          ],
        ],
      },
    },
    {
      heading: 'Quanto a parcela pode cair, com exemplo',
      paragraphs: [
        'Veja uma simulação para um financiamento de R$ 200 mil em 360 meses, pela tabela Price, que tem parcelas fixas. Com juros de 8,16% ao ano, a parcela fica em cerca de R$ 1.449. Com 7,5% ao ano, cai para cerca de R$ 1.365. A diferença é de R$ 84 por mês, ou perto de R$ 30 mil ao longo de todo o prazo.',
        'Na linha da classe média, um financiamento de R$ 400 mil nas mesmas condições passa de cerca de R$ 3.384, com juros de 10% ao ano, para cerca de R$ 3.118, com 9%. São R$ 266 a menos por mês.',
        'Os valores são aproximados e não incluem seguros obrigatórios, taxa de administração, correção pela TR nem subsídio. A conta real depende da análise de crédito, do valor de entrada, da idade dos compradores e do sistema de amortização escolhido. No SAC, a primeira parcela é maior que na Price e as seguintes diminuem.',
        'Para refazer o cálculo com o seu valor, use a calculadora de financiamento. Se ela pedir taxa mensal, 7,5% ao ano equivale a cerca de 0,6045% ao mês, e 9% ao ano equivale a cerca de 0,7207% ao mês.',
      ],
      table: {
        caption: 'Simulação Price em 360 meses, sem seguros e taxas',
        columns: ['Financiamento', 'Antes', 'Depois', 'Diferença mensal'],
        rows: [
          ['R$ 200 mil', 'R$ 1.449 (8,16%)', 'R$ 1.365 (7,5%)', 'R$ 84'],
          ['R$ 400 mil', 'R$ 3.384 (10%)', 'R$ 3.118 (9%)', 'R$ 266'],
        ],
      },
    },
    {
      heading: 'O que fazer antes de assinar',
      paragraphs: [
        'Quem está negociando um imóvel agora deve pedir uma nova simulação e perguntar se a proposta já considera a taxa e o teto aprovados em 17/12. Quem ainda não assinou o contrato tem mais espaço para comparar.',
        'Compare o custo efetivo total, chamado de CET, e não só o juro. Ele soma seguros e tarifas e mostra quanto o financiamento custa de fato.',
        'Calcule também se a parcela cabe no orçamento com folga. Para uma renda de R$ 6 mil, uma prestação de R$ 1.365 representa cerca de 23% do que entra na casa. Aprovação do crédito e acesso às condições dependem de cumprir os requisitos do programa e do banco.',
        'Quem já tem contrato assinado não deve contar com mudança automática: as fontes consultadas tratam das condições aprovadas para o programa e não mencionam revisão de financiamentos antigos.',
      ],
    },
  ],
  faq: [
    {
      question: 'Qual é o teto do Minha Casa, Minha Vida nas faixas 1 e 2?',
      answer:
        'Com a decisão de 17/12, vai até R$ 290 mil nas maiores cidades. Em municípios menores o limite é mais baixo.',
    },
    {
      question: 'Quem teve os juros reduzidos?',
      answer:
        'Famílias com renda de R$ 5 mil a R$ 7,6 mil, que passam para 7,5% ao ano, e a linha da classe média, para renda de até R$ 11,6 mil, que passa para 9%.',
    },
  ],
  sources: [
    {
      label:
        'Agência Brasil: Conselho do FGTS eleva limite e reduz juros do Minha Casa, Minha Vida',
      url: 'https://agenciabrasil.ebc.com.br/economia/noticia/2026-12/conselho-do-fgts-eleva-limite-e-reduz-juros-do-minha-casa-minha-vida',
    },
    {
      label: 'Ministério das Cidades: Minha Casa, Minha Vida, linha financiada',
      url: 'https://www.gov.br/cidades/pt-br/acesso-a-informacao/acoes-e-programas/habitacao/programa-minha-casa-minha-vida/mcmv-fgts',
    },
  ],
} as const satisfies NewsDocument;
