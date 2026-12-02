import type { NewsDocument } from '../../types';

export const newsFirjanElNinoPib2026 = {
  kind: 'news',
  slug: 'firjan-el-nino-pode-reduzir-pib-em-1-1-r-143-bi-e-694-mil-empregos-com-carteira-em-risco',
  title:
    'Firjan estima que El Niño pode cortar até 1,1% do PIB, R$ 143 bi, e pôr 694 mil empregos com carteira em risco',
  description:
    'Estudo da Firjan calcula perda de até R$ 143 bilhões com o El Niño, com Mato Grosso a -6,4% do PIB e 694 mil vagas com carteira em risco. Veja os números.',
  category: 'economia',
  coverImage: {
    src: '/images/news/firjan-el-nino-pode-reduzir-pib-em-1-1-r-143-bi-e-694-mil-empregos-com-carteira-em-risco.jpg',
    alt: 'Documento com os números do estudo da Firjan sobre o El Niño, cédula de real e celular mostrando a perda de 1,1% do PIB.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'pedro-bueno-salvador',
  publishedAt: '2026-12-01',
  updatedAt: '2026-12-01',
  tags: ['el-nino', 'pib', 'emprego', 'agronegocio', 'firjan'],
  featuredCalculators: ['porcentagem'],
  highlights: [
    {
      value: 'até 1,1%',
      label: 'Perda do PIB com o El Niño',
      note: 'Equivale a R$ 143 bilhões, segundo a Firjan.',
    },
    {
      value: '694 mil',
      label: 'Empregos com carteira em risco',
      note: 'Construção soma 276 mil vagas.',
    },
    {
      value: '-6,4%',
      label: 'PIB de Mato Grosso',
      note: 'Maior queda entre os estados.',
    },
  ],
  sections: [
    {
      heading: 'Quanto o El Niño pode custar ao PIB, segundo a Firjan',
      paragraphs: [
        'Um estudo da Federação das Indústrias do Estado do Rio de Janeiro (Firjan) estima que o fenômeno El Niño pode reduzir o Produto Interno Bruto (PIB) brasileiro em até 1,1%, uma perda de R$ 143 bilhões. Os principais riscos citados são chuvas intensas e concentradas, temperaturas elevadas e períodos de estiagem.',
        'O próprio estudo avisa que o cálculo não inclui enchentes, incêndios florestais nem efeitos sobre a saúde, que podem ampliar os prejuízos. Trata-se de uma estimativa de cenário, e não de uma previsão oficial do governo.',
        'Dos 1,1 ponto percentual de perda, a maior parte vem do campo: as lavouras respondem por 0,82 ponto, a energia por 0,15, a pecuária e a pesca por 0,12 e a Zona Franca de Manaus e os rios da Amazônia por 0,04.',
      ],
      table: {
        caption: 'De onde vem a perda de 1,1% do PIB',
        columns: ['Setor', 'Pontos percentuais do PIB'],
        rows: [
          ['Lavouras', '0,82'],
          ['Energia', '0,15'],
          ['Pecuária e pesca', '0,12'],
          ['Zona Franca de Manaus e rios da Amazônia', '0,04'],
        ],
      },
    },
    {
      heading: 'Quais regiões e estados perdem mais',
      image: {
        src: '/images/news/firjan-el-nino-pode-reduzir-pib-em-1-1-r-143-bi-e-694-mil-empregos-com-carteira-em-risco-detalhe.jpg',
        alt: 'Detalhe da ilustração: documento com os números do estudo da Firjan sobre o El Niño.',
        caption:
          'Números do estudo da Firjan divulgado em 1º/12/2026, em ilustração do PortalFina.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'O estudo cobre as 27 unidades da federação. Por região, a queda do PIB seria de 2,5% no Centro-Oeste, 2% no Nordeste, 1,7% no Norte, 0,7% no Sudeste e 0,5% no Sul.',
        'Entre os estados mais vulneráveis, Mato Grosso teria queda de 6,4% do PIB, pelo peso da soja e do milho. Em seguida vêm Piauí, com -5,2%, Maranhão, com -3,4%, e Amazonas e Tocantins, ambos com -3%.',
        'Para ler o número na prática: uma queda de 6,4% significa R$ 6,40 a menos para cada R$ 100 produzidos no estado. Na média nacional, a perda de 1,1% equivale a R$ 1,10 a cada R$ 100.',
      ],
      table: {
        caption: 'Queda estimada do PIB por região',
        columns: ['Região', 'Queda do PIB'],
        rows: [
          ['Centro-Oeste', '2,5%'],
          ['Nordeste', '2%'],
          ['Norte', '1,7%'],
          ['Sudeste', '0,7%'],
          ['Sul', '0,5%'],
        ],
      },
    },
    {
      heading: 'Empregos e salários: o que o estudo projeta',
      paragraphs: [
        'No mercado de trabalho, a Firjan estima 694 mil empregos com carteira assinada em risco. A construção concentra 276 mil vagas e o comércio atacadista e varejista, 111 mil.',
        'Por estado, o maior número absoluto está em São Paulo, com 103 mil empregos em risco, seguido do Rio de Janeiro, com 36 mil, Minas Gerais, com 34 mil, Bahia, com 32 mil, e Goiás, com 26 mil. Em proporção às ocupações do estado, o impacto é maior no Piauí (-1,2%), em Mato Grosso (-0,9%) e no Maranhão (-0,8%).',
        'O trabalho informal cresceria em 306 mil ocupações, mas com salário real 1,9% menor. Para quem ganha R$ 2.000 por mês, isso significa cerca de R$ 38 a menos, ou R$ 1.962.',
      ],
    },
  ],
  faq: [
    {
      question: 'O El Niño já derrubou o PIB em 1,1%?',
      answer:
        'Não. O número é uma estimativa de cenário da Firjan, de perda de até 1,1% do PIB, ou R$ 143 bilhões, caso os efeitos do fenômeno se confirmem.',
    },
    {
      question: 'Quais setores sofrem mais?',
      answer:
        'As lavouras, com 0,82 ponto percentual da perda, seguidas de energia (0,15), pecuária e pesca (0,12) e Zona Franca de Manaus e rios da Amazônia (0,04).',
    },
    {
      question: 'Quantos empregos formais estão em risco?',
      answer:
        'A Firjan estima 694 mil empregos com carteira assinada em risco, com 276 mil na construção e 111 mil no comércio.',
    },
  ],
  sources: [
    {
      label:
        'Agência Brasil: Estudo da Firjan estima que El Niño pode reduzir PIB em 1,1%',
      url: 'https://agenciabrasil.ebc.com.br/economia/noticia/2026-12/estudo-da-firjan-estima-que-el-nino-pode-reduzir-pib-em-11',
    },
    {
      label: 'Firjan: federação das indústrias do Estado do Rio de Janeiro',
      url: 'https://www.firjan.com.br/',
    },
  ],
} as const satisfies NewsDocument;
