import type { NewsDocument } from '../../types';

export const newsVarejoOutubro2026 = {
  kind: 'news',
  slug: 'varejo-outubro-2026-vendas-sobem-0-1-so-supermercados-crescem',
  title:
    'Varejo sobe 0,1% em outubro e só supermercados crescem entre as 8 atividades',
  description:
    'Vendas do comércio variaram 0,1% em outubro e 1,7% em um ano, segundo o IBGE. Móveis e eletrodomésticos caíram 13,6%. Veja o que pesa no seu bolso.',
  category: 'economia',
  coverImage: {
    src: '/images/news/varejo-outubro-2026-vendas-sobem-0-1-so-supermercados-crescem.jpg',
    alt: 'Gráfico de barras do comércio, relatório com os números do varejo em outubro, cartão de pagamento, cédulas e etiqueta com a palavra varejo.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'sara-souza',
  publishedAt: '2026-12-08',
  updatedAt: '2026-12-08',
  tags: ['varejo', 'comercio', 'ibge', 'consumo', 'economia'],
  featuredCalculators: ['porcentagem', 'simulador-de-emprestimo'],
  highlights: [
    {
      value: '0,1%',
      label: 'Vendas do varejo em outubro',
      note: 'Na comparação com setembro.',
    },
    {
      value: '1,7%',
      label: 'Alta sobre outubro de 2025',
      note: 'Em volume de vendas.',
    },
    {
      value: '-0,8%',
      label: 'Varejo ampliado no mês',
      note: 'Inclui veículos e material de construção.',
    },
    {
      value: '-13,6%',
      label: 'Móveis e eletros em um ano',
      note: 'Sobre outubro de 2025.',
    },
  ],
  sections: [
    {
      heading: 'O que o IBGE mostrou sobre outubro',
      paragraphs: [
        'O volume de vendas do comércio varejista brasileiro variou 0,1% em outubro na comparação com setembro. O dado é da Pesquisa Mensal de Comércio, divulgada pelo IBGE em 8 de dezembro. Em relação a outubro de 2025, a alta foi de 1,7%, e o ganho acumulado de janeiro a outubro também está em 1,7%.',
        'O resultado do mês veio em linha com o que o mercado esperava, de 0,1%. Na comparação anual, a projeção era de 1,5%. Mesmo com o número positivo, o comércio segue cerca de 1% abaixo do recorde da série, registrado em março de 2026.',
        'Quando entram veículos, motos, material de construção e atacado de alimentos, o chamado varejo ampliado, o retrato piora: queda de 0,8% no mês e de 1,9% em um ano. Veículos, motos e peças recuaram 3,2% sobre setembro, e material de construção caiu 4,2%.',
      ],
    },
    {
      heading: 'Só um setor cresceu no mês',
      image: {
        src: '/images/news/varejo-outubro-2026-vendas-sobem-0-1-so-supermercados-crescem-detalhe.jpg',
        alt: 'Detalhe do relatório com o desempenho dos setores do comércio em outubro.',
        caption: 'Supermercados seguraram o resultado geral no campo positivo.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'Das oito atividades do varejo, sete venderam menos em outubro do que em setembro. A exceção foi o grupo de hipermercados, supermercados, alimentos, bebidas e fumo, com alta de 1,1%. Como ele responde por mais da metade do indicador, foi suficiente para o total fechar no positivo.',
        'A maior queda veio de equipamentos para escritório, informática e comunicação. Já na comparação com um ano antes, cinco das oito atividades cresceram, o que mostra que o ano ainda é de avanço em boa parte do comércio, apesar do mês fraco.',
        'Móveis e eletrodomésticos chamam atenção: queda de 1,4% no mês e de 13,6% sobre outubro de 2025, a mais forte da série para essa comparação. O IBGE associa o movimento também à redução de lojas físicas em parte dos estados.',
      ],
      table: {
        caption: 'Volume de vendas em outubro sobre setembro',
        columns: ['Atividade', 'Variação'],
        rows: [
          ['Supermercados e alimentos', '+1,1%'],
          ['Farmácia e perfumaria', '-0,7%'],
          ['Outros artigos pessoais e domésticos', '-0,8%'],
          ['Combustíveis e lubrificantes', '-1,1%'],
          ['Móveis e eletrodomésticos', '-1,4%'],
          ['Tecidos, roupas e calçados', '-1,5%'],
          ['Livros, jornais e papelaria', '-2,2%'],
          ['Escritório, informática e comunicação', '-6,1%'],
        ],
      },
    },
    {
      heading: 'O que os percentuais significam em reais',
      paragraphs: [
        'A pesquisa mede o volume, ou seja, a quantidade vendida já descontado o efeito da inflação. Para visualizar, imagine uma loja que vendeu o equivalente a R$ 100.000 em outubro de 2025. Mantidos os preços, uma alta de 1,7% significa R$ 101.700 em outubro de 2026.',
        'Se essa loja fosse de móveis e acompanhasse a média do setor, o mesmo cálculo daria R$ 86.400, ou R$ 13.600 a menos em mercadorias. São exemplos de leitura do índice: cada empresa tem seu próprio resultado.',
        'Para o consumidor, o número não diz se os preços caíram ou subiram. Ele indica que as famílias estão comprando mais no supermercado e menos em itens que costumam ser parcelados, num período de Selic em 13,75% ao ano.',
      ],
    },
    {
      heading: 'Como usar isso nas compras de fim de ano',
      paragraphs: [
        'Quem pretende trocar um eletrodoméstico pode pesquisar com calma: setores com vendas fracas tendem a oferecer condições para girar estoque, mas isso não é garantia de desconto. Compare o preço à vista em pelo menos três lojas e confira o histórico antes de acreditar na promoção.',
        'No parcelamento com juros, olhe o total. Um produto de R$ 2.000 em 12 parcelas de R$ 210 custa R$ 2.520 no fim, R$ 520 a mais que o valor à vista. Se a loja oferecer desconto no pagamento imediato, compare também com ele.',
        'O resultado de novembro, que inclui a Black Friday, só sai em janeiro de 2027. Antes disso, o IBGE divulga em 11/12 o IPCA de novembro, o índice oficial de inflação.',
      ],
    },
  ],
  faq: [
    {
      question: 'Varejo em alta de 0,1% significa que os preços subiram 0,1%?',
      answer:
        'Não. O índice mede o volume vendido, descontada a inflação. A variação de preços é medida pelo IPCA.',
    },
    {
      question: 'Qual a diferença entre varejo e varejo ampliado?',
      answer:
        'O ampliado soma veículos, motos e peças, material de construção e atacado de alimentos, itens que muitas vezes dependem de crédito.',
    },
  ],
  sources: [
    {
      label: 'IBGE: Pesquisa Mensal de Comércio',
      url: 'https://www.ibge.gov.br/estatisticas/economicas/comercio/9227-pesquisa-mensal-de-comercio.html',
    },
    {
      label: 'InfoMoney: vendas no varejo avançam 0,1% em outubro',
      url: 'https://www.infomoney.com.br/economia/vendas-no-varejo-do-brasil-outubro-2026-ibge/',
    },
    {
      label: 'Brasil em Folhas: vendas no varejo em outubro',
      url: 'https://brasilemfolhas.com.br/2026/12/vendas-no-varejo-avancam-0-1-em-outubro/',
    },
  ],
} as const satisfies NewsDocument;
