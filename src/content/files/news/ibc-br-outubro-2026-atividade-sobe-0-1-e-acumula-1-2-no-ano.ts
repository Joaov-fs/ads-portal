import type { NewsDocument } from '../../types';

export const newsIbcBrOutubro2026 = {
  kind: 'news',
  slug: 'ibc-br-outubro-2026-atividade-sobe-0-1-e-acumula-1-2-no-ano',
  title:
    'IBC-Br: atividade econômica sobe 0,1% em outubro e acumula alta de 1,2% no ano, informa o Banco Central',
  description:
    'O IBC-Br, prévia do PIB, subiu 0,1% em outubro e tem alta de 1,3% em 12 meses. Veja o que mudou por setor e o que isso significa para juros e emprego.',
  category: 'economia',
  coverImage: {
    src: '/images/news/ibc-br-outubro-2026-atividade-sobe-0-1-e-acumula-1-2-no-ano.jpg',
    alt: 'Ficha com o IBC-Br de +0,1% em outubro, gráfico quase estável, etiqueta de +0,1% e moedas.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'thales-xavier',
  publishedAt: '2026-12-11',
  updatedAt: '2026-12-11',
  tags: ['ibc-br', 'pib', 'banco-central', 'selic', 'economia', 'atividade'],
  featuredCalculators: ['porcentagem', 'cdb-liquido', 'cdi'],
  highlights: [
    {
      value: '+0,1%',
      label: 'IBC-Br em outubro',
      note: 'Contra setembro, com ajuste sazonal.',
    },
    {
      value: '+1,3%',
      label: 'Alta em 12 meses',
      note: 'Até outubro de 2026.',
    },
    {
      value: '+1,2%',
      label: 'Acumulado no ano',
      note: 'De janeiro a outubro.',
    },
    {
      value: '-0,4%',
      label: 'Trimestre até outubro',
      note: 'Agosto a outubro contra maio a julho.',
    },
  ],
  sections: [
    {
      heading: 'O que o Banco Central divulgou em 11/12',
      paragraphs: [
        'O Banco Central (BC) informou que o Índice de Atividade Econômica (IBC-Br) subiu 0,1% em outubro de 2026 na comparação com setembro, já com ajuste sazonal. O dado foi divulgado em 11/12, segundo a Agência Brasil.',
        'Em 12 meses, o índice acumula alta de 1,3%, e no acumulado de janeiro a outubro a alta é de 1,2%. Já o trimestre encerrado em outubro (agosto a outubro) ficou 0,4% abaixo do trimestre anterior (maio a julho). Ou seja, o mês foi de leve alta, mas a trajetória recente ainda é de fraqueza.',
        'No mês anterior, o BC havia informado queda de 0,2% em setembro e de 0,9% no terceiro trimestre. O resultado de outubro, portanto, interrompe a sequência de recuos mensais, mas sem recuperar o terreno perdido.',
      ],
      table: {
        caption:
          'IBC-Br de outubro de 2026, por setor (variação mensal com ajuste sazonal)',
        columns: [
          'Setor',
          'Outubro contra setembro',
          'Acumulado no ano',
          'Em 12 meses',
        ],
        rows: [
          ['Agropecuária', '-0,1%', '+2,4%', '+2,6%'],
          ['Indústria', '-0,2%', '+0,2%', '+0,2%'],
          ['Serviços', '0,0%', '+1,6%', '+1,7%'],
          [
            'Impostos sobre produtos',
            '+0,3%',
            'não divulgado na matéria',
            'não divulgado na matéria',
          ],
        ],
      },
    },
    {
      heading: 'O que explica um resultado quase parado',
      image: {
        src: '/images/news/ibc-br-outubro-2026-atividade-sobe-0-1-e-acumula-1-2-no-ano-detalhe.jpg',
        alt: 'Detalhe da ficha com o IBC-Br de +0,1% em outubro, +1,3% em 12 meses, +1,2% no ano e -0,4% no trimestre.',
        caption: 'Principais números do IBC-Br divulgados em 11/12/2026.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'Por setor, nenhum dos três grandes blocos puxou o índice para cima em outubro: a agropecuária recuou 0,1%, a indústria caiu 0,2% e os serviços ficaram estáveis, com variação de 0,0%. A alta de 0,1% do índice geral vem, em grande parte, dos impostos sobre produtos, que subiram 0,3%.',
        'O IBC-Br é uma prévia do Produto Interno Bruto (PIB), mas não é o PIB: o resultado oficial é calculado pelo IBGE e pode divergir do que o índice do BC sugere. Por isso, o dado serve para medir o ritmo da economia mês a mês, e não como número final.',
        'Os serviços, que respondem pela maior parte da atividade, acumulam alta de 1,6% no ano. A indústria praticamente não saiu do lugar, com 0,2% no acumulado, e a agropecuária lidera, com 2,4%.',
      ],
    },
    {
      heading: 'O que isso muda para o seu bolso',
      paragraphs: [
        'A atividade é um dos fatores que o Banco Central considera ao decidir os juros. A Selic está em 13,75% ao ano, após a manutenção na reunião do Copom de dezembro. Uma economia que cresce pouco pode abrir espaço para cortes no futuro, mas a decisão também depende da inflação, que acumula 4,82% em 12 meses até novembro, e das expectativas. Nada está garantido.',
        'Um exemplo com a Selic atual: R$ 10.000 aplicados por um ano a 13,75% renderiam cerca de R$ 1.375 antes de impostos e taxas. Se a Selic cair, aplicações atreladas a ela rendem menos; o custo de financiamentos e do cartão costuma ceder mais devagar. Para simular com a sua taxa, use as calculadoras de CDB líquido e de CDI.',
        'Para o consumidor, a leitura é de prudência. Um índice quase estável não significa perda imediata de renda, mas empresas costumam contratar menos quando a demanda esfria. O exemplo é hipotético: uma loja que vendia R$ 100.000 por mês e acompanhasse a alta de 0,1% passaria a vender R$ 100.100, ou R$ 100 a mais. Na calculadora de porcentagem dá para refazer a conta com o seu faturamento.',
      ],
    },
  ],
  faq: [
    {
      question: 'O IBC-Br é o mesmo que o PIB?',
      answer:
        'Não. O IBC-Br é um indicador do Banco Central que serve de prévia da atividade. O PIB oficial é calculado pelo IBGE e pode divergir.',
    },
    {
      question: 'A economia voltou a crescer em outubro?',
      answer:
        'O índice subiu 0,1% sobre setembro, uma variação pequena. O trimestre agosto a outubro, porém, ficou 0,4% abaixo do trimestre anterior, e o acumulado em 12 meses é de alta de 1,3%.',
    },
    {
      question: 'Isso muda a Selic?',
      answer:
        'A Selic está em 13,75% ao ano. A atividade é um dos fatores analisados pelo Banco Central, mas a decisão depende também da inflação e das expectativas, e quem define o rumo é o Copom em cada reunião.',
    },
  ],
  sources: [
    {
      label:
        'Agência Brasil: Atividade econômica cresce 0,1% em outubro, informa BC',
      url: 'https://agenciabrasil.ebc.com.br/economia/noticia/2026-12/atividade-economica-cresce-01-em-outubro-informa-bc',
    },
    {
      label:
        'Banco Central: Índice de Atividade Econômica do Banco Central (IBC-Br)',
      url: 'https://dadosabertos.bcb.gov.br/dataset/24364-indice-de-atividade-economica-do-banco-central-ibc-br---com-ajuste-sazonal',
    },
  ],
} as const satisfies NewsDocument;
