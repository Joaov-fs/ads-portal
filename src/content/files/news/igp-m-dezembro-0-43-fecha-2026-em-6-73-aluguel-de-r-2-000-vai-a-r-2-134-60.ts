import type { NewsDocument } from '../../types';

export const newsIgpmDezembro2026 = {
  kind: 'news',
  slug: 'igp-m-dezembro-0-43-fecha-2026-em-6-73-aluguel-de-r-2-000-vai-a-r-2-134-60',
  title:
    'IGP-M de dezembro sobe 0,43% e fecha 2026 em 6,73%: aluguel de R$ 2.000 pode ir a R$ 2.134,60',
  description:
    'A FGV divulgou em 29/12 o IGP-M de dezembro: alta de 0,43% e 6,73% em 12 meses. Veja a conta do reajuste do aluguel e o que pesou no índice.',
  category: 'economia',
  coverImage: {
    src: '/images/news/igp-m-dezembro-0-43-fecha-2026-em-6-73-aluguel-de-r-2-000-vai-a-r-2-134-60-foto.jpg',
    alt: 'Prateleiras de supermercado com pacotes de farinha e etiqueta de preço de R$ 7,49.',
    credit: 'Foto: Geraldo Magela/Agência Senado',
    license: 'CC BY 2.0',
    sourceUrl: 'https://www.flickr.com/photos/agenciasenado/42584472370/',
  },
  authorId: 'thales-xavier',
  publishedAt: '2026-12-29',
  updatedAt: '2026-12-29',
  tags: ['igp-m', 'aluguel', 'inflacao', 'fgv', 'reajuste'],
  featuredCalculators: ['reajuste-aluguel', 'porcentagem'],
  inOneMinute: {
    whatHappened:
      'A FGV Ibre divulgou em 29/12 que o IGP-M subiu 0,43% em dezembro, bem menos que em novembro, e acumulou 6,73% em 12 meses.',
    whatChangesForYou:
      'Quem tem contrato de aluguel reajustado pelo IGP-M com aniversário em janeiro pode ter aumento de até 6,73%, se o contrato citar o acumulado de dezembro.',
    whatComesNext:
      'A próxima divulgação da FGV é a primeira prévia do IGP-M de janeiro de 2027. Até lá, confira no contrato o índice e o mês de referência.',
  },
  highlights: [
    {
      value: '1,31%',
      label: 'Habitação no IPC de dezembro',
      note: 'Em novembro, o grupo tinha recuado 0,09%.',
    },
    {
      value: '1,63%',
      label: 'Alimentação no IPC de dezembro',
      note: 'Em novembro, a alta tinha sido de 1,39%.',
    },
    {
      value: 'R$ 9,40',
      label: 'Diferença sobre a conta de novembro',
      note: 'Aluguel de R$ 2.000: de R$ 2.125,20 para R$ 2.134,60.',
    },
    {
      value: '-1,05%',
      label: 'IGP-M de 2025',
      note: 'O ano passado fechou com deflação.',
    },
  ],
  sections: [
    {
      heading: 'O que a FGV divulgou sobre o IGP-M de dezembro',
      paragraphs: [
        'O Índice Geral de Preços do Mercado (IGP-M) subiu 0,43% em dezembro de 2026, segundo a Fundação Getulio Vargas (FGV), divulgado em 29/12. O resultado mostra desaceleração em relação aos 1,24% de novembro. No acumulado de 12 meses, que coincide com o ano de 2026, o índice fechou em 6,73%. Em 2025, o IGP-M teve deflação de 1,05%.',
        'O IGP-M reúne três pesquisas. O índice de preços ao produtor (IPA) subiu 0,37% em dezembro. O índice de preços ao consumidor (IPC) avançou 0,74%, e o índice nacional de custo da construção (INCC) teve alta de 0,22%.',
        'A desaceleração veio principalmente dos preços das matérias-primas brutas, que caíram 0,94% em dezembro, depois de subir 2,82% em novembro. Suínos, leite in natura e laranja foram os destaques apontados pela FGV. O alívio, porém, não foi geral: os bens intermediários aceleraram de 0,85% para 1,77%.',
      ],
    },
    {
      heading: 'Quanto o aluguel pode subir com 6,73%?',
      image: {
        src: '/images/news/igp-m-dezembro-0-43-fecha-2026-em-6-73-aluguel-de-r-2-000-vai-a-r-2-134-60-detalhe.jpg',
        alt: 'Prateleira de supermercado com pacotes de milho, feijão e farinha, com etiquetas de preço, e a mão de uma pessoa pegando um produto.',
        caption:
          'Alimentos pesaram no IPC de dezembro. Prateleira de supermercado em Brasília, em foto de 31/08/2018.',
        credit: 'Foto: Geraldo Magela/Agência Senado',
        license: 'CC BY 2.0',
        sourceUrl: 'https://www.flickr.com/photos/agenciasenado/42584470710/',
      },
      paragraphs: [
        'A conta é simples: multiplique o aluguel atual por 1,0673. Num aluguel de R$ 2.000,00, o cálculo é R$ 2.000 x 6,73% = R$ 134,60 de aumento, e o aluguel passa a R$ 2.134,60. Em 12 meses, a diferença soma R$ 1.615,20.',
        'Com o acumulado de novembro (6,26%), o mesmo aluguel iria a R$ 2.125,20. O reajuste de quem faz aniversário de contrato em janeiro, portanto, fica R$ 9,40 por mês mais alto. O que decide qual índice vale é o mês de referência escrito na cláusula de reajuste.',
        'O percentual é um teto previsto no contrato, não um aumento automático. O proprietário pode aplicar menos, e as duas partes podem combinar outro valor.',
      ],
      table: {
        caption: 'Aluguel reajustado pelo IGP-M de 12 meses (6,73%)',
        columns: ['Aluguel atual', 'Aumento máximo', 'Aluguel novo'],
        rows: [
          ['R$ 1.000,00', 'R$ 67,30', 'R$ 1.067,30'],
          ['R$ 1.500,00', 'R$ 100,95', 'R$ 1.600,95'],
          ['R$ 2.000,00', 'R$ 134,60', 'R$ 2.134,60'],
          ['R$ 2.500,00', 'R$ 168,25', 'R$ 2.668,25'],
          ['R$ 3.000,00', 'R$ 201,90', 'R$ 3.201,90'],
        ],
      },
    },
    {
      heading: 'O que pesou no consumidor em dezembro',
      paragraphs: [
        'No IPC, que mede o que o consumidor paga, o grupo habitação passou de queda de 0,09% em novembro para alta de 1,31% em dezembro. A alimentação subiu de 1,39% para 1,63%, e educação, leitura e recreação foram de 0,58% para 0,83%.',
        'Em sentido contrário, saúde e cuidados pessoais desaceleraram de 0,28% para 0,10%, e vestuário, de 0,43% para 0,22%. Transportes ficaram praticamente estáveis, com 0,01%.',
        'Na construção, o INCC mostrou materiais e equipamentos em 0,28% e mão de obra e serviços em 0,35%, depois de queda de 0,03% em novembro nos serviços.',
      ],
    },
    {
      heading: 'E se o contrato usa o IPCA em vez do IGP-M?',
      paragraphs: [
        'Parte dos contratos, sobretudo os mais novos, usa o IPCA, a inflação oficial medida pelo IBGE. O IPCA-15 de dezembro fechou 12 meses em 5,08%. Num aluguel de R$ 2.000, esse percentual daria R$ 101,60 de aumento, e o aluguel iria a R$ 2.101,60.',
        'É R$ 33,00 por mês a menos que no IGP-M, ou R$ 396,00 em 12 meses. O IPCA cheio de dezembro ainda será divulgado pelo IBGE, e o acumulado pode mudar um pouco.',
        'Se o contrato não tem cláusula de reajuste, não há aumento automático: o novo valor depende de acordo. A lei também não permite reajuste em período menor que 12 meses.',
      ],
    },
  ],
  faq: [
    {
      question: 'Quanto vai o aluguel de R$ 2.000 com o IGP-M de 6,73%?',
      answer:
        'Vai a R$ 2.134,60, um aumento máximo de R$ 134,60 por mês, se o contrato prevê o IGP-M acumulado em 12 meses até dezembro.',
    },
    {
      question: 'O proprietário é obrigado a aplicar os 6,73%?',
      answer:
        'Não. O índice é o limite previsto no contrato. O proprietário pode aplicar menos, e inquilino e proprietário podem negociar outro valor.',
    },
    {
      question: 'Qual índice vale para o meu contrato?',
      answer:
        'O que estiver escrito no contrato, com o mês de referência indicado na cláusula de reajuste. Se o contrato é de outro mês, vale o acumulado daquele mês.',
    },
  ],
  sources: [
    {
      label: 'FGV Ibre: IGP-M sobe 0,43% em dezembro',
      url: 'https://portalibre.fgv.br/noticias/igp-m-sobe-043-em-dezembro',
    },
    {
      label:
        'Agência Brasil: IGP-M desacelera para 0,43% em dezembro e fecha o ano em 6,73%',
      url: 'https://agenciabrasil.ebc.com.br/economia/noticia/2026-12/igp-m-desacelera-para-043-em-dezembro-e-fecha-o-ano-em-673',
    },
    {
      label: 'Lei do Inquilinato (Lei 8.245/1991), Planalto',
      url: 'https://www.planalto.gov.br/ccivil_03/leis/l8245.htm',
    },
  ],
} as const satisfies NewsDocument;
