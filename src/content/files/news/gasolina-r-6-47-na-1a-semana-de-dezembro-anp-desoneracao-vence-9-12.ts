import type { NewsDocument } from '../../types';

export const newsGasolinaAnpPrimeiraSemanaDezembro2026 = {
  kind: 'news',
  slug: 'gasolina-r-6-47-na-1a-semana-de-dezembro-anp-desoneracao-vence-9-12',
  title:
    'Gasolina fica em R$ 6,47 na 1ª semana de dezembro, e corte de tributos vale até 9/12',
  description:
    'ANP mostra gasolina estável em R$ 6,47, diesel S-10 a R$ 7,19 e gás de cozinha a R$ 115,11. Veja a conta no tanque e o prazo de 9/12.',
  category: 'economia',
  coverImage: {
    src: '/images/news/gasolina-r-6-47-na-1a-semana-de-dezembro-anp-desoneracao-vence-9-12.jpg',
    alt: 'Documento com os preços médios da gasolina, do diesel S-10 e do gás de 13 kg, bomba de combustível marcando 6,47 e botijão.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'thales-xavier',
  publishedAt: '2026-12-04',
  updatedAt: '2026-12-04',
  tags: ['gasolina', 'diesel', 'gas-de-cozinha', 'combustiveis', 'anp'],
  featuredCalculators: ['porcentagem'],
  highlights: [
    {
      value: 'R$ 6,47',
      label: 'Gasolina, média por litro',
      note: 'Semana de 29/11 a 5/12, segundo a ANP.',
    },
    {
      value: 'R$ 7,19',
      label: 'Diesel S-10, média por litro',
      note: 'Queda de 0,4% na semana.',
    },
    {
      value: 'R$ 115,11',
      label: 'Botijão de gás de 13 kg',
      note: 'Queda de 0,8% na semana.',
    },
    {
      value: '9/12',
      label: 'Fim do prazo dos tributos zerados',
      note: 'Data fixada pelo Decreto 13.159.',
    },
  ],
  sections: [
    {
      heading: 'O que mostrou a pesquisa da ANP',
      paragraphs: [
        'O levantamento semanal da Agência Nacional do Petróleo, Gás Natural e Biocombustíveis (ANP) para o período de 29 de novembro a 5 de dezembro, divulgado em 4/12, aponta a gasolina em R$ 6,47 por litro na média do país, o mesmo valor da semana anterior.',
        'O diesel S-10 caiu 0,4%, para R$ 7,19 por litro, e o botijão de gás de cozinha de 13 kg recuou 0,8%, para R$ 115,11. No botijão, a variação equivale a pouco menos de R$ 1 a menos, em conta aproximada.',
        'A média nacional esconde diferenças grandes. O maior preço encontrado para a gasolina foi de R$ 8,99, na Região Norte, e o do diesel S-10 chegou a R$ 9,99, no Sudeste. No gás de cozinha, a maior média regional foi a do Sul, de R$ 161.',
      ],
      table: {
        caption: 'Preços médios nacionais na semana de 29/11 a 5/12',
        columns: ['Produto', 'Preço médio', 'Variação na semana'],
        rows: [
          ['Gasolina (litro)', 'R$ 6,47', 'estável'],
          ['Diesel S-10 (litro)', 'R$ 7,19', 'queda de 0,4%'],
          ['Gás de cozinha (13 kg)', 'R$ 115,11', 'queda de 0,8%'],
        ],
      },
    },
    {
      heading: 'A conta no tanque e no orçamento',
      image: {
        src: '/images/news/gasolina-r-6-47-na-1a-semana-de-dezembro-anp-desoneracao-vence-9-12-detalhe.jpg',
        alt: 'Detalhe da ilustração: tabela com os preços médios e bomba de combustível marcando 6,47.',
        caption:
          'A média da gasolina não mudou em relação à semana anterior da pesquisa.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'Com a gasolina a R$ 6,47, encher um tanque de 50 litros custa R$ 323,50 (50 x R$ 6,47). Quem consome 200 litros por mês gasta R$ 1.294,00 (200 x R$ 6,47).',
        'Na semana de 4 a 10 de outubro, quando o corte de tributos foi ampliado, em 9/10, a média da ANP era de R$ 6,54. A diferença para o valor atual é de R$ 0,07 por litro, ou R$ 3,50 no tanque de 50 litros e R$ 14,00 em 200 litros.',
        'No diesel S-10, um abastecimento de 300 litros sai por R$ 2.157,00 pela média (300 x R$ 7,19). O preço que importa, porém, é o do posto onde se abastece. Antes de decidir, compare estabelecimentos da mesma região. Em carro flex, divida o preço do etanol pelo da gasolina: resultado abaixo de 0,70 costuma favorecer o etanol. Com a gasolina a R$ 6,47, o ponto de equilíbrio fica perto de R$ 4,53 por litro de etanol.',
      ],
      table: {
        caption: 'Gasto com gasolina pela média de R$ 6,47 por litro',
        columns: ['Consumo', 'Gasto'],
        rows: [
          ['30 litros', 'R$ 194,10'],
          ['50 litros', 'R$ 323,50'],
          ['200 litros', 'R$ 1.294,00'],
        ],
      },
    },
    {
      heading: 'O que acontece em 9/12',
      paragraphs: [
        'O Decreto 13.159, publicado em 9 de novembro, prorrogou até 9 de dezembro a alíquota zero de PIS/Pasep, Cofins e Cide sobre a gasolina e de PIS/Pasep e Cofins sobre o etanol hidratado. Na gasolina A, sem a mistura de etanol, o corte informado pela Fazenda é de R$ 0,89 por litro.',
        'Até a apuração desta notícia, em 4/12, o PortalFina não localizou novo ato que estenda o prazo. O governo já renovou a medida antes, mas uma nova prorrogação só vale depois de publicada.',
        'Isso não significa que o preço na bomba subirá R$ 0,89 caso o benefício acabe. O valor se refere à gasolina A, e o preço no posto depende também da mistura com etanol, do ICMS, de estoques e das margens. Use o teto apenas como referência: em 50 litros, ele corresponderia a R$ 44,50.',
      ],
    },
    {
      heading: 'Como acompanhar o preço',
      paragraphs: [
        'A ANP publica a pesquisa toda semana, o que permite comparar a sua cidade com a média. Guarde o cupom ou anote o preço do litro antes e depois de 9/12 para saber quanto mudou no seu caso. A calculadora de porcentagem do portal mostra a variação: informe o preço antigo e o novo.',
      ],
    },
  ],
  faq: [
    {
      question: 'Quanto está a gasolina, em média, no Brasil?',
      answer:
        'R$ 6,47 por litro na semana de 29/11 a 5/12, segundo o levantamento da ANP. O preço varia conforme o posto e a região.',
    },
    {
      question: 'Até quando a gasolina fica sem PIS/Cofins e Cide?',
      answer:
        'Até 9 de dezembro, pelo Decreto 13.159. Uma extensão depende de novo ato do governo.',
    },
  ],
  sources: [
    {
      label:
        'Times Brasil: Gasolina mantém preço médio de R$ 6,47 na primeira semana de dezembro, aponta ANP',
      url: 'https://timesbrasil.com.br/brasil/gasolina-mantem-preco-medio-de-r-647-na-primeira-semana-de-dezembro-aponta-anp/',
    },
    {
      label: 'ANP: preços de combustíveis',
      url: 'https://www.gov.br/anp/pt-br/assuntos/precos-e-defesa-da-concorrencia/precos',
    },
    {
      label:
        'Agência Gov: Governo prorroga por mais 30 dias a desoneração de gasolina e etanol',
      url: 'https://agenciagov.ebc.com.br/noticias/202611/governo-federal-prorroga-por-mais-30-dias-medidas-de-desoneracao-de-tributos-sobre-gasolina-e-etanol',
    },
  ],
} as const satisfies NewsDocument;
