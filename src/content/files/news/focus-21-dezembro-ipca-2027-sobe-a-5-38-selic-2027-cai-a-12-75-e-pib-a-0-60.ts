import type { NewsDocument } from '../../types';

export const newsFocus21Dezembro2026 = {
  kind: 'news',
  slug: 'focus-21-dezembro-ipca-2027-sobe-a-5-38-selic-2027-cai-a-12-75-e-pib-a-0-60',
  title:
    'Focus de 21/12: IPCA de 2027 sobe a 5,38%, Selic de 2027 cai a 12,75% e PIB vai a 0,60%',
  description:
    'O boletim Focus de 21/12 elevou o IPCA de 2027 a 5,38%, reduziu a Selic de 2027 a 12,75% e cortou o PIB de 2027 a 0,60%, pela 10ª vez seguida.',
  category: 'mercado',
  coverImage: {
    src: '/images/news/focus-21-dezembro-ipca-2027-sobe-a-5-38-selic-2027-cai-a-12-75-e-pib-a-0-60-foto.jpg',
    alt: 'Vista aérea do prédio do Banco Central, em Brasília.',
    caption: 'O Banco Central, que faz a pesquisa Focus toda segunda-feira.',
    credit: 'Foto: Pedro França/Agência Senado',
    license: 'CC BY-SA 4.0',
    sourceUrl: 'https://www.flickr.com/photos/agenciasenado/55037961821/',
  },
  authorId: 'sara-souza',
  publishedAt: '2026-12-21',
  updatedAt: '2026-12-21',
  tags: ['focus', 'selic', 'ipca', 'dolar', 'inflacao', 'juros', 'pib'],
  featuredCalculators: ['porcentagem', 'cdb-liquido', 'cdi'],
  inOneMinute: {
    whatHappened:
      'O mercado elevou a inflação esperada para 2027, mas passou a prever juros menores no fim daquele ano e um crescimento ainda mais fraco.',
    whatChangesForYou:
      'Com inflação acima do teto da meta, seu dinheiro perde valor mais rápido; com juros altos, o crédito segue caro e a renda fixa ainda paga bem acima da inflação.',
    whatComesNext:
      'O próximo Focus sai em 28/12. O IPCA oficial de dezembro, que fecha a inflação de 2026, sai em janeiro de 2027.',
  },
  highlights: [
    {
      value: '7%',
      label: 'Juro real esperado para 2027',
      note: 'Selic menos inflação projetadas, antes do IR.',
    },
    {
      value: '10ª vez',
      label: 'Corte seguido no PIB de 2027',
      note: 'Segundo a Exame.',
    },
    {
      value: '4,5%',
      label: 'Teto da meta de inflação',
      note: 'Meta de 3%, com tolerância de 1,5 ponto.',
    },
  ],
  sections: [
    {
      heading: 'O que mudou no Focus de 21/12',
      paragraphs: [
        'O boletim Focus, pesquisa semanal do Banco Central com instituições financeiras, foi divulgado na segunda-feira, 21/12. A projeção para o IPCA de 2027 subiu de 5,32% para 5,38%, e a de 2028 passou de 4,02% para 4,07%. Para 2026, o mercado manteve 5,20%.',
        'A Selic esperada para o fim de 2027 recuou de 13,00% para 12,75% ao ano. Para o fim de 2026, a taxa já está definida em 13,75%, decisão do Comitê de Política Monetária (Copom) de 9/12, e a de 2028 seguiu em 11%.',
        'O PIB de 2027 caiu de 0,70% para 0,60%, a 10ª revisão seguida para baixo, segundo a Exame. A estimativa para 2026 passou de 1,70% para 1,69%. As respostas desta edição foram enviadas ao Banco Central até sexta-feira, 18/12.',
      ],
      table: {
        caption: 'Projeções do boletim Focus (mediana)',
        columns: ['Indicador', 'Focus de 14/12', 'Focus de 21/12'],
        rows: [
          ['IPCA de 2026', '5,20%', '5,20%'],
          ['IPCA de 2027', '5,32%', '5,38%'],
          ['IPCA de 2028', '4,02%', '4,07%'],
          ['Selic no fim de 2027', '13,00%', '12,75%'],
          ['PIB de 2026', '1,70%', '1,69%'],
          ['PIB de 2027', '0,70%', '0,60%'],
          ['Dólar em dezembro de 2026', 'R$ 5,60', 'R$ 5,68'],
          ['Dólar em dezembro de 2027', 'R$ 5,50', 'R$ 5,55'],
        ],
      },
    },
    {
      heading: 'Inflação alta e juros em queda: como as duas coisas convivem',
      image: {
        src: '/images/news/focus-21-dezembro-ipca-2027-sobe-a-5-38-selic-2027-cai-a-12-75-e-pib-a-0-60-detalhe.jpg',
        alt: 'Prédio do Banco Central visto do alto.',
        caption: 'Sede do Banco Central, em Brasília.',
        credit: 'Foto: Pedro França/Agência Senado',
        license: 'CC BY-SA 4.0',
        sourceUrl: 'https://www.flickr.com/photos/agenciasenado/55038140858/',
      },
      paragraphs: [
        'O mercado espera que a inflação de 2027 fique em 5,38%, acima do teto de 4,5% da meta, ao mesmo tempo em que projeta uma Selic menor no fim do ano. A diferença entre os dois números é o chamado juro real: com Selic de 12,75% e inflação de 5,38%, o ganho acima da inflação seria de cerca de 7% ao ano, antes do Imposto de Renda (1,1275 dividido por 1,0538 dá 1,0699).',
        'O dólar do Focus não é a cotação de fim de ano. Os R$ 5,68 de 2026 e os R$ 5,55 de 2027 são a média esperada da Ptax de venda em dezembro de cada ano. A Ptax é a taxa de câmbio calculada pelo Banco Central.',
        'O Focus não é uma previsão do próprio Banco Central: é a mediana do que os participantes da pesquisa esperam, e os números mudam a cada semana.',
      ],
    },
    {
      heading: 'O efeito no seu bolso, em reais',
      paragraphs: [
        'Imagine uma família que gasta R$ 3.000 por mês em uma cesta de despesas que suba exatamente o que o mercado espera para 2027. Com 5,38%, o mesmo conjunto passaria a custar R$ 3.161,40, ou R$ 161,40 a mais por mês. A inflação de cada casa pode ser diferente da média.',
        'Do lado de quem investe, uma conta simplificada: R$ 10.000 rendendo 12,75% por um ano dariam R$ 1.275 brutos. Com Imposto de Renda de 17,5% (alíquota para aplicações acima de dois anos), sobrariam cerca de R$ 1.051,88. A conta supõe a taxa parada o ano inteiro e 100% da Selic, o que não é garantido.',
        'Do lado de quem deve, juros altos mantêm o crédito caro. Antes de parcelar as compras de fim de ano, compare o Custo Efetivo Total (CET) e o valor final, não só o tamanho da parcela.',
      ],
    },
    {
      heading: 'O que acompanhar nos próximos dias',
      paragraphs: [
        'O IBGE divulga o IPCA-15 de dezembro na quarta-feira, 23/12, às 9h. O IPCA acumulado de janeiro a novembro foi de 4,47%, e o de novembro ficou em 0,36%. O resultado oficial de dezembro, que fecha a inflação de 2026, sai em janeiro de 2027.',
        'O próximo boletim Focus deve sair na segunda-feira, 28/12. Vale observar se o PIB de 2027 continua sendo revisado para baixo e se a Selic de 2027 segue em queda.',
      ],
    },
  ],
  faq: [
    {
      question: 'O que é o boletim Focus?',
      answer:
        'É uma pesquisa semanal do Banco Central com as projeções de instituições financeiras para inflação, juros, câmbio e PIB.',
    },
    {
      question: 'A Selic muda por causa do Focus?',
      answer:
        'Não. Quem decide a taxa é o Copom. O Focus mostra apenas o que o mercado espera.',
    },
    {
      question: 'O dólar de R$ 5,68 é a cotação de hoje?',
      answer:
        'Não. É a média esperada da Ptax de venda em dezembro de 2026. A cotação do dia muda o tempo todo.',
    },
  ],
  sources: [
    {
      label: 'Banco Central: relatório Focus',
      url: 'https://www.bcb.gov.br/publicacoes/focus',
    },
    {
      label:
        'Exame: Focus, mercado eleva previsão para o dólar a R$ 5,68 em dezembro',
      url: 'https://exame.com/economia/focus-dolar-568-dezembro-2026/',
    },
    {
      label:
        'Portal Terra da Luz: Focus eleva previsão de inflação e reduz Selic para 2027',
      url: 'https://portalterradaluz.com.br/principal/economia-focus-eleva-previsao-de-inflacao-e-reduz-selic-para-2027/',
    },
    {
      label: 'Istoé Dinheiro: agenda econômica, Focus e IPCA-15 de dezembro',
      url: 'https://istoedinheiro.com.br/agenda-economica-hoje-focus-zona-euro',
    },
  ],
} as const satisfies NewsDocument;
