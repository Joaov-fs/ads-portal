import type { NewsDocument } from '../../types';

export const newsIbovespaDolar17Dezembro = {
  kind: 'news',
  slug: 'ibovespa-dolar-17-12-bolsa-165-mil-dolar-r-5-67',
  title:
    'Dólar cai 1,59% e fecha a R$ 5,67; Ibovespa sobe 0,87% a 165.026 pontos',
  description:
    'Em 17/12, a bolsa teve a segunda alta seguida, com Petrobras e construtoras, e o dólar recuou. Veja quanto isso muda em reais.',
  category: 'mercado',
  coverImage: {
    src: '/images/news/ibovespa-dolar-17-12-bolsa-165-mil-dolar-r-5-67.jpg',
    alt: 'Ilustração com o fechamento do Ibovespa e do dólar em 17/12, gráfico em alta e notas.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'sara-souza',
  publishedAt: '2026-12-17',
  updatedAt: '2026-12-17',
  tags: ['ibovespa', 'dolar', 'bolsa', 'petrobras', 'cambio'],
  featuredCalculators: ['porcentagem', 'cdi', 'juros-compostos'],
  highlights: [
    {
      value: 'R$ 5,67',
      label: 'Dólar à vista no fechamento',
      note: 'Queda de 1,59% em 17/12.',
    },
    {
      value: '165.026',
      label: 'Ibovespa em pontos',
      note: 'Alta de 0,87% no dia.',
    },
    {
      value: '3,03%',
      label: 'Alta da Petrobras PN',
      note: 'Ação fechou a R$ 40,09.',
    },
  ],
  sections: [
    {
      heading: 'Como fechou o pregão de 17/12',
      paragraphs: [
        'O dólar à vista terminou 17/12 cotado a R$ 5,67, queda de 1,59%. Na bolsa, o Ibovespa subiu 0,87% e fechou aos 165.026 pontos, na segunda alta seguida. O índice tinha encerrado a véspera em 163.610 pontos.',
        'Durante o pregão, o Ibovespa variou entre 163.644 e 165.829 pontos. Das ações que compõem o índice, 45 subiram e 28 caíram.',
        'O dia foi de mais apetite por risco também no exterior. Em Nova York, o índice Nasdaq avançou 4,14% e as ações da Nvidia subiram 11,9%.',
      ],
    },
    {
      heading: 'Quem puxou e quem pesou',
      image: {
        src: '/images/news/ibovespa-dolar-17-12-bolsa-165-mil-dolar-r-5-67-detalhe.jpg',
        alt: 'Detalhe do resumo do fechamento de 17/12.',
        caption:
          'Construtoras e petroleiras ficaram entre os destaques de alta.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'As construtoras ligadas ao Minha Casa, Minha Vida ficaram no topo da lista, depois que o Conselho Curador do FGTS aprovou juros menores e tetos maiores para o programa. Direcional subiu 6,44% e Tenda, 3,90%.',
        'Entre as empresas de maior peso, a Petrobras PN ganhou 3,03%, para R$ 40,09. PRIO avançou 3,03% e Ultrapar, 2,95%.',
        'Do lado das baixas, Vivara caiu 3,60%, Copasa recuou 3,26%, Azzas 2154 perdeu 2,80%, Suzano cedeu 2,61% e Minerva, 2,50%.',
      ],
      table: {
        caption: 'Destaques do Ibovespa em 17/12',
        columns: ['Ação', 'Variação', 'Preço'],
        rows: [
          ['Direcional (DIRR3)', '+6,44%', 'R$ 9,58'],
          ['Tenda (TEND3)', '+3,90%', 'R$ 17,06'],
          ['Petrobras PN (PETR4)', '+3,03%', 'R$ 40,09'],
          ['Vivara (VIVA3)', '-3,60%', 'R$ 14,45'],
          ['Copasa (CSMG3)', '-3,26%', 'R$ 62,11'],
          ['Suzano (SUZB3)', '-2,61%', 'R$ 46,67'],
        ],
      },
    },
    {
      heading: 'O que isso muda no seu bolso',
      paragraphs: [
        'A R$ 5,67, comprar US$ 1.000 no câmbio à vista custa R$ 5.670. Antes da queda de 1,59%, a mesma quantia custava perto de R$ 5.762, uma diferença de cerca de R$ 92.',
        'No dólar turismo e no cartão o preço é maior, porque entram a margem da instituição e o IOF. A queda de um dia também não garante que a moeda continue recuando. Quem tem viagem marcada pode comprar em partes para não depender de uma única cotação.',
        'Na bolsa, quem tem R$ 10.000 em um fundo que replica exatamente o Ibovespa teria ganhado cerca de R$ 87 no dia, antes de taxas e impostos. O resultado de cada fundo pode ser diferente do índice.',
        'Dinheiro que será usado em poucos meses não deveria depender do humor da bolsa. Para esse prazo, compare aplicações atreladas ao CDI ou à Selic, olhando o rendimento líquido de imposto.',
      ],
    },
  ],
  faq: [
    {
      question: 'Quanto o dólar fechou em 17/12?',
      answer: 'O dólar à vista fechou a R$ 5,67, em queda de 1,59%.',
    },
    {
      question: 'Por que as construtoras subiram tanto?',
      answer:
        'As empresas ligadas ao Minha Casa, Minha Vida reagiram à decisão do Conselho do FGTS que reduziu juros e elevou o teto dos imóveis.',
    },
  ],
  sources: [
    {
      label: 'SpaceMoney: Ibovespa sobe 0,87% e dólar cai a R$ 5,67',
      url: 'https://www.spacemoney.com.br/investimentos/acoes/ibovespa-hoje-fechamento-17-12-2026',
    },
    {
      label: 'SpaceMoney: Bolsa fecha a 165.026 pontos em segunda alta',
      url: 'https://www.spacemoney.com.br/investimentos/acoes/ibovespa-hoje/ibovespa-sobe-petrobras-wall-street-juros-futuros',
    },
    {
      label:
        'Agência Brasil: Conselho do FGTS eleva limite e reduz juros do Minha Casa, Minha Vida',
      url: 'https://agenciabrasil.ebc.com.br/economia/noticia/2026-12/conselho-do-fgts-eleva-limite-e-reduz-juros-do-minha-casa-minha-vida',
    },
  ],
} as const satisfies NewsDocument;
