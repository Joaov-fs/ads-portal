import type { NewsDocument } from '../../types';

export const newsGasolinaAnpSegundaSemanaDezembro2026 = {
  kind: 'news',
  slug: 'gasolina-r-6-46-diesel-r-7-11-gas-r-115-62-anp-2a-semana-dezembro',
  title:
    'Gasolina cai a R$ 6,46 e diesel a R$ 7,11, mas gás de cozinha sobe a R$ 115,62',
  description:
    'Pesquisa da ANP de 6 a 12/12 mostra diesel S-10 1,11% mais barato, gasolina quase estável e botijão de 13 kg em alta. Veja a conta no tanque.',
  category: 'economia',
  coverImage: {
    src: '/images/news/gasolina-r-6-46-diesel-r-7-11-gas-r-115-62-anp-2a-semana-dezembro.jpg',
    alt: 'Documento com os preços médios da ANP, bomba de combustível marcando 6,46 e botijão de gás.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'thales-xavier',
  publishedAt: '2026-12-12',
  updatedAt: '2026-12-12',
  tags: ['gasolina', 'diesel', 'gas-de-cozinha', 'combustiveis', 'anp'],
  featuredCalculators: ['porcentagem'],
  highlights: [
    {
      value: 'R$ 6,46',
      label: 'Gasolina, média por litro',
      note: 'Semana de 6 a 12/12, segundo a ANP.',
    },
    {
      value: 'R$ 7,11',
      label: 'Diesel S-10, média por litro',
      note: 'Queda de 1,11% na semana.',
    },
    {
      value: 'R$ 115,62',
      label: 'Botijão de gás de 13 kg',
      note: 'Alta de 0,44% na semana.',
    },
  ],
  sections: [
    {
      heading: 'O que a ANP mostrou na segunda semana de dezembro',
      paragraphs: [
        'A Agência Nacional do Petróleo, Gás Natural e Biocombustíveis (ANP) divulgou em 11 de dezembro o levantamento de preços da semana de 6 a 12/12. A gasolina comum ficou em R$ 6,46 por litro na média do país, R$ 0,01 abaixo dos R$ 6,47 da semana anterior, uma variação de 0,15%.',
        'O diesel S-10 teve a queda mais forte: passou de R$ 7,19 para R$ 7,11, ou R$ 0,08 a menos por litro (1,11%). Já o gás de cozinha foi na direção contrária e subiu de R$ 115,11 para R$ 115,62 o botijão de 13 kg, R$ 0,51 a mais (0,44%).',
        'As médias regionais variam. A Região Sul teve a gasolina mais barata, a R$ 6,43 por litro, e a Região Norte, o botijão mais caro, perto de R$ 124,00.',
      ],
      table: {
        caption: 'Preços médios nacionais da ANP nas últimas três pesquisas',
        columns: ['Produto', '22 a 28/11', '29/11 a 5/12', '6 a 12/12'],
        rows: [
          ['Gasolina (litro)', 'R$ 6,47', 'R$ 6,47', 'R$ 6,46'],
          ['Diesel S-10 (litro)', 'R$ 7,25', 'R$ 7,19', 'R$ 7,11'],
          ['Gás de cozinha (13 kg)', 'R$ 115,58', 'R$ 115,11', 'R$ 115,62'],
        ],
      },
    },
    {
      heading: 'A conta no tanque e no orçamento',
      image: {
        src: '/images/news/gasolina-r-6-46-diesel-r-7-11-gas-r-115-62-anp-2a-semana-dezembro-detalhe.jpg',
        alt: 'Detalhe da ilustração: tabela com os preços da semana e bomba de combustível marcando 6,46.',
        caption: 'Médias nacionais da ANP na semana de 6 a 12/12.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'Encher um tanque de 50 litros de gasolina pela média custa R$ 323,00 (50 x R$ 6,46), só R$ 0,50 a menos que na semana anterior. Quem consome 120 litros por mês gasta cerca de R$ 775,20.',
        'No diesel S-10 a diferença aparece mais. Um abastecimento de 70 litros, comum em picapes, sai por R$ 497,70, R$ 5,60 a menos. Para um caminhão que coloca 300 litros, são R$ 2.133,00 contra R$ 2.157,00, economia de R$ 24,00.',
        'No gás, a alta de R$ 0,51 por botijão pesa pouco em uma compra isolada, mas a diferença entre revendas costuma ser bem maior que isso. Ligue para mais de um ponto de venda e compare o preço já com a entrega.',
      ],
      table: {
        caption: 'Gasto pela média da semana de 6 a 12/12',
        columns: ['Compra', 'Gasto', 'Diferença na semana'],
        rows: [
          ['50 litros de gasolina', 'R$ 323,00', 'R$ 0,50 a menos'],
          ['70 litros de diesel S-10', 'R$ 497,70', 'R$ 5,60 a menos'],
          ['300 litros de diesel S-10', 'R$ 2.133,00', 'R$ 24,00 a menos'],
          ['1 botijão de 13 kg', 'R$ 115,62', 'R$ 0,51 a mais'],
        ],
      },
    },
    {
      heading: 'Gasolina ou etanol no carro flex',
      paragraphs: [
        'A regra prática é dividir o preço do litro do etanol pelo da gasolina. Se o resultado ficar abaixo de 0,70, o etanol tende a compensar. Com a gasolina a R$ 6,46, o ponto de equilíbrio está em cerca de R$ 4,52 por litro de etanol.',
        'Na pesquisa de 29/11 a 5/12, o etanol hidratado estava em R$ 4,35 na média do país. As reportagens consultadas sobre a semana de 6 a 12/12 não informaram o valor do etanol, por isso use o preço do posto onde você abastece.',
        'Cada carro tem seu consumo, e a média nacional serve só como referência. A calculadora de porcentagem do portal ajuda a comparar o preço do seu posto com o da média.',
      ],
    },
    {
      heading: 'O que pode mexer no preço até o fim do ano',
      paragraphs: [
        'Os tributos federais sobre a gasolina e o etanol hidratado seguem zerados até 31 de dezembro, pelo Decreto 13.200. Sem um novo ato, a cobrança volta em 2027. O diesel tem subvenção paga a produtores e importadores.',
        'Essas medidas não fixam o preço na bomba, que depende também de ICMS, transporte, mistura de biocombustíveis e margens dos postos. Se você quer medir o efeito no seu bolso, anote o preço do litro agora e compare no começo de janeiro. A ANP publica a pesquisa toda semana.',
      ],
    },
  ],
  faq: [
    {
      question: 'Quanto está a gasolina, em média, no Brasil?',
      answer:
        'R$ 6,46 por litro na semana de 6 a 12/12, segundo a ANP. O preço muda conforme o posto e a região.',
    },
    {
      question: 'O gás de cozinha subiu?',
      answer:
        'Sim. A média do botijão de 13 kg passou de R$ 115,11 para R$ 115,62, alta de 0,44%.',
    },
    {
      question: 'Quando o etanol compensa?',
      answer:
        'Em geral, quando custa menos de 70% do preço da gasolina no mesmo posto.',
    },
  ],
  sources: [
    {
      label:
        'Times Brasil: gasolina e diesel ficam mais baratos, mas gás de cozinha sobe, aponta ANP',
      url: 'https://timesbrasil.com.br/brasil/anp-gasolina-e-diesel-ficam-mais-baratos-mas-glp-sobe/',
    },
    {
      label:
        'O Povo: preços de gasolina e diesel S-10 caem na 2ª semana de dezembro, diz ANP',
      url: 'https://www.opovo.com.br/noticias/economia/2026/12/11/precos-de-gasolina-e-diesel-s-10-caem-na-2-semana-de-dezembro-diz-anp-glp-sobe.html',
    },
    {
      label:
        'ANP: síntese semanal de preços, edição 49/2026 (semanas anteriores)',
      url: 'https://www.gov.br/anp/pt-br/assuntos/precos-e-defesa-da-concorrencia/arquivos-precos/arq-sintese-semanal/2026/sintese-precos-49.pdf',
    },
  ],
} as const satisfies NewsDocument;
