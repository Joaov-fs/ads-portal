import type { NewsDocument } from '../../types';

export const newsGasolinaAnpTerceiraSemanaDezembro2026 = {
  kind: 'news',
  slug: 'gasolina-r-6-45-diesel-r-7-05-gas-r-116-06-anp-3a-semana-dezembro',
  title:
    'Gasolina cai a R$ 6,45 e diesel a R$ 7,05, mas gás de cozinha sobe a R$ 116,06',
  description:
    'Pesquisa da ANP de 13 a 19/12 mostra diesel S-10 0,84% mais barato, gasolina 0,15% menor e botijão de 13 kg em alta pela segunda semana. Veja a conta.',
  category: 'economia',
  coverImage: {
    src: '/images/news/gasolina-r-6-45-diesel-r-7-05-gas-r-116-06-anp-3a-semana-dezembro-foto.jpg',
    alt: 'Funcionário sobe em escada para trocar os preços no painel de um posto em Brasília.',
    caption: 'Troca de preços em posto de combustível de Brasília.',
    credit: 'Foto: Pedro França/Agência Senado',
    license: 'CC BY-SA 4.0',
    sourceUrl: 'https://www.flickr.com/photos/agenciasenado/55461514374/',
  },
  authorId: 'pedro-bueno-salvador',
  publishedAt: '2026-12-19',
  updatedAt: '2026-12-19',
  tags: ['gasolina', 'diesel', 'gas-de-cozinha', 'combustiveis', 'anp'],
  featuredCalculators: ['porcentagem'],
  inOneMinute: {
    whatHappened:
      'A pesquisa semanal da ANP mostrou combustíveis um pouco mais baratos nos postos, enquanto o gás de cozinha subiu pela segunda semana seguida.',
    whatChangesForYou:
      'Encher o tanque de gasolina ficou alguns centavos mais barato. No gás, a diferença entre regiões e revendas pesa mais que a alta: compare preços já com a entrega.',
    whatComesNext:
      'Os tributos federais sobre a gasolina estão zerados até 31/12; sem novo ato, voltam em 2027. A ANP publica nova pesquisa toda semana.',
  },
  highlights: [
    {
      value: 'R$ 125,17',
      label: 'Botijão na Região Norte',
      note: 'R$ 12,08 acima do Sudeste, o mais barato.',
    },
    {
      value: 'R$ 6,40',
      label: 'Gasolina no Sudeste',
      note: 'Menor média regional do país.',
    },
    {
      value: 'R$ 0,95',
      label: 'Alta do botijão em duas semanas',
      note: 'Desde a pesquisa de 29/11 a 5/12.',
    },
  ],
  sections: [
    {
      heading: 'O que a ANP mostrou na terceira semana de dezembro',
      paragraphs: [
        'A Agência Nacional do Petróleo, Gás Natural e Biocombustíveis (ANP) divulgou em 18 de dezembro o levantamento de preços da semana de 13 a 19/12. A gasolina comum ficou em R$ 6,45 por litro na média do país, R$ 0,01 abaixo dos R$ 6,46 da semana anterior, uma queda de 0,15%.',
        'O diesel S-10 passou de R$ 7,11 para R$ 7,05, ou R$ 0,06 a menos por litro (0,84%). O gás de cozinha seguiu em direção oposta: subiu de R$ 115,62 para R$ 116,06 o botijão de 13 kg, R$ 0,44 a mais (0,38%).',
        'As médias regionais mostram diferenças maiores que a variação da semana. O Sudeste teve a gasolina mais barata, a R$ 6,40 por litro, e também o botijão mais barato, a R$ 113,09. Na Região Norte, o botijão chegou à média de R$ 125,17, ou R$ 12,08 a mais que no Sudeste.',
      ],
      table: {
        caption: 'Preços médios nacionais da ANP nas últimas três pesquisas',
        columns: ['Produto', '29/11 a 5/12', '6 a 12/12', '13 a 19/12'],
        rows: [
          ['Gasolina (litro)', 'R$ 6,47', 'R$ 6,46', 'R$ 6,45'],
          ['Diesel S-10 (litro)', 'R$ 7,19', 'R$ 7,11', 'R$ 7,05'],
          ['Gás de cozinha (13 kg)', 'R$ 115,11', 'R$ 115,62', 'R$ 116,06'],
        ],
      },
    },
    {
      heading: 'A conta no tanque e no orçamento',
      image: {
        src: '/images/news/gasolina-r-6-45-diesel-r-7-05-gas-r-116-06-anp-3a-semana-dezembro-detalhe.jpg',
        alt: 'Funcionário ajusta o painel de preços de gasolina e diesel de um posto à noite.',
        caption: 'Painel de preços em posto de Brasília.',
        credit: 'Foto: Pedro França/Agência Senado',
        license: 'CC BY-SA 4.0',
        sourceUrl: 'https://www.flickr.com/photos/agenciasenado/55461733405/',
      },
      paragraphs: [
        'Encher um tanque de 50 litros de gasolina pela média custa R$ 322,50 (50 x R$ 6,45), R$ 0,50 a menos que na semana anterior, quando a conta dava R$ 323,00. Quem consome 120 litros por mês gasta cerca de R$ 774,00.',
        'No diesel S-10, um abastecimento de 70 litros sai por R$ 493,50, contra R$ 497,70 na semana anterior, uma diferença de R$ 4,20. Para um caminhão que coloca 300 litros, são R$ 2.115,00 contra R$ 2.133,00, economia de R$ 18,00.',
        'No gás, a alta de R$ 0,44 por botijão pesa pouco numa compra isolada, mas a diferença entre regiões e entre revendas costuma ser maior. Ligue para mais de um ponto de venda e compare o preço já com a entrega.',
      ],
      table: {
        caption: 'Gasto pela média da semana de 13 a 19/12',
        columns: ['Compra', 'Gasto', 'Diferença na semana'],
        rows: [
          ['50 litros de gasolina', 'R$ 322,50', 'R$ 0,50 a menos'],
          ['70 litros de diesel S-10', 'R$ 493,50', 'R$ 4,20 a menos'],
          ['300 litros de diesel S-10', 'R$ 2.115,00', 'R$ 18,00 a menos'],
          ['1 botijão de 13 kg', 'R$ 116,06', 'R$ 0,44 a mais'],
        ],
      },
    },
    {
      heading:
        'Gasolina em queda leve, mas o gás sobe pela segunda vez seguida',
      paragraphs: [
        'Na comparação com a pesquisa de 29/11 a 5/12, a gasolina recuou R$ 0,02 por litro (de R$ 6,47 para R$ 6,45) e o diesel S-10 caiu R$ 0,14 (de R$ 7,19 para R$ 7,05). O botijão, ao contrário, acumulou alta de R$ 0,95 no período (de R$ 115,11 para R$ 116,06).',
        'Para saber se a variação compensa trocar de posto, a calculadora de porcentagem do portal ajuda a comparar o preço do litro no seu posto com a média nacional. Uma diferença de R$ 0,10 por litro em 50 litros representa R$ 5,00 por tanque.',
      ],
    },
    {
      heading: 'O que pode mexer no preço até o fim do ano',
      paragraphs: [
        'Os tributos federais sobre a gasolina seguem zerados até 31 de dezembro, segundo o Decreto 13.200, divulgado em edições anteriores do portal. Sem um novo ato, a cobrança volta em 2027. O diesel conta com subvenção paga a produtores e importadores.',
        'Essas medidas não fixam o preço na bomba, que depende também de ICMS, transporte, mistura de biocombustíveis e margens dos postos. Se você quer medir o efeito no seu bolso, anote o preço do litro agora e compare no começo de janeiro. A ANP publica a pesquisa toda semana.',
      ],
    },
  ],
  faq: [
    {
      question: 'Quanto está a gasolina, em média, no Brasil?',
      answer:
        'R$ 6,45 por litro na semana de 13 a 19/12, segundo a ANP. O preço muda conforme o posto e a região.',
    },
    {
      question: 'O gás de cozinha subiu?',
      answer:
        'Sim. A média do botijão de 13 kg passou de R$ 115,62 para R$ 116,06, alta de 0,38%.',
    },
    {
      question: 'Onde o botijão é mais caro?',
      answer:
        'Na Região Norte, com média de R$ 125,17. O Sudeste tem o mais barato, a R$ 113,09.',
    },
  ],
  sources: [
    {
      label:
        'Diário do Grande ABC: gasolina e diesel S-10 recuam na semana, enquanto gás de cozinha sobe 0,38%, diz ANP',
      url: 'https://www.dgabc.com.br/Noticia/4375308/gasolina-e-diesel-s-10-recuam-na-semana-enquanto-gas-de-cozinha-sobe-0-38-diz-anp',
    },
    {
      label:
        'Tribuna do Sertão: gasolina e diesel S-10 recuam na semana, enquanto gás de cozinha sobe 0,38%, diz ANP',
      url: 'https://www.tribunadosertao.com.br/geral/2026/12/18/1048870-gasolina-e-diesel-s-10-recuam-na-semana-enquanto-gas-de-cozinha-sobe-038-diz-anp',
    },
    {
      label: 'ANP: levantamento semanal de preços de combustíveis',
      url: 'https://www.gov.br/anp/pt-br/assuntos/precos-e-defesa-da-concorrencia/precos',
    },
  ],
} as const satisfies NewsDocument;
