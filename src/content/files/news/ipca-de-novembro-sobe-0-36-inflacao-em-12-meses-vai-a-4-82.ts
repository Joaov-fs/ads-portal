import type { NewsDocument } from '../../types';

export const newsIpcaNovembro2026Sobe036 = {
  kind: 'news',
  slug: 'ipca-de-novembro-sobe-0-36-inflacao-em-12-meses-vai-a-4-82',
  title:
    'IPCA de novembro sobe 0,36% e inflação em 12 meses vai a 4,82%, acima do teto da meta',
  description:
    'Tomate subiu 43,36% e alimentos puxaram o IPCA de novembro. Veja o que ficou mais caro, o que caiu e quanto os 4,82% pesam no aluguel e no salário.',
  category: 'economia',
  coverImage: {
    src: '/images/news/ipca-de-novembro-sobe-0-36-inflacao-em-12-meses-vai-a-4-82.jpg',
    alt: 'Relatório do IPCA de novembro com 0,36% no mês e 4,82% em 12 meses, tomates, lista de compras e gráfico em alta.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'pedro-bueno-salvador',
  publishedAt: '2026-12-11',
  updatedAt: '2026-12-11',
  tags: ['ipca', 'inflacao', 'ibge', 'alimentos', 'aluguel', 'reajuste'],
  featuredCalculators: ['reajuste-aluguel', 'porcentagem'],
  highlights: [
    {
      value: '0,36%',
      label: 'IPCA de novembro',
      note: 'Em outubro, a alta tinha sido de 0,14%.',
    },
    {
      value: '4,82%',
      label: 'IPCA em 12 meses',
      note: 'O teto da meta é de 4,5%.',
    },
    {
      value: '43,36%',
      label: 'Alta do tomate no mês',
    },
    {
      value: '-9,57%',
      label: 'Passagem aérea no mês',
    },
  ],
  sections: [
    {
      heading: 'O que o IBGE divulgou em 11 de dezembro',
      paragraphs: [
        'A inflação oficial acelerou em novembro. O IBGE informou em 11 de dezembro que o IPCA subiu 0,36% no mês, depois de 0,14% em outubro. Em novembro de 2025, a variação tinha sido de 0,18%.',
        'De janeiro a novembro, o índice acumula 4,47%. Nos 12 meses encerrados em novembro, chega a 4,82%. A meta de inflação é de 3%, com tolerância de 1,5 ponto percentual para cima ou para baixo, ou seja, o teto é de 4,5%.',
        'A alta não foi geral. Dos itens pesquisados, 58% subiram de preço em novembro, contra 61% em outubro. Entre os alimentos, a proporção foi maior: 69%. Os serviços avançaram 0,37% no mês, e os preços monitorados, como tarifas e outros itens regulados, 0,06%.',
      ],
    },
    {
      heading: 'Comida puxou o índice, com tomate, cebola e carnes',
      image: {
        src: '/images/news/ipca-de-novembro-sobe-0-36-inflacao-em-12-meses-vai-a-4-82-detalhe.jpg',
        alt: 'Detalhe da ilustração: quadro do IPCA de novembro com os números do mês, do ano, de 12 meses e da alimentação.',
        caption:
          'Alimentação e bebidas subiu 1,70% em novembro, a maior alta do grupo desde abril de 2022.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'O grupo Alimentação e bebidas subiu 1,70% e respondeu por 0,36 ponto percentual, o equivalente a todo o índice do mês, já que altas e quedas dos outros grupos se compensaram em boa parte. A comida comprada para casa ficou 2,01% mais cara, depois de 1,31% em outubro.',
        'O tomate subiu 43,36% e teve o maior peso individual no índice, de 0,16 ponto percentual. No ano, a alta acumulada é de 172,04%. A cebola avançou 18,40%, e as carnes, 3,54%. Na direção contrária, o leite longa vida caiu 2,81%, e o café moído, 1,82%.',
        'Comer fora também pesou mais: a refeição subiu 0,83%, e o lanche, 1,15%. Nos transportes, a passagem aérea recuou 9,57% e a gasolina, 0,65%, enquanto o etanol subiu 3,34%. A energia elétrica residencial voltou a subir, 0,49%.',
      ],
      table: {
        caption: 'IPCA de novembro de 2026 por grupo (variação no mês)',
        columns: ['Grupo', 'Variação'],
        rows: [
          ['Alimentação e bebidas', '1,70%'],
          ['Despesas pessoais', '0,63%'],
          ['Comunicação', '0,53%'],
          ['Habitação', '0,31%'],
          ['Educação', '0,00%'],
          ['Vestuário', '-0,09%'],
          ['Saúde e cuidados pessoais', '-0,31%'],
          ['Transportes', '-0,37%'],
          ['Artigos de residência', '-0,61%'],
        ],
      },
    },
    {
      heading: 'Exemplos: aluguel, salário e compras do mês',
      paragraphs: [
        'Quem tem aluguel reajustado pelo IPCA com aniversário em dezembro costuma usar o acumulado até novembro. Em um contrato de R$ 2.000, a conta é R$ 2.000 x 4,82% = R$ 96,40, e o novo valor fica em R$ 2.096,40. Com o acumulado até outubro, de 4,63%, seriam R$ 2.092,60, ou R$ 3,80 a menos por mês. Confira no contrato qual índice e qual mês de referência valem.',
        'Para um salário de R$ 3.000, repor a inflação de 4,82% significa R$ 144,60 a mais, chegando a R$ 3.144,60. Nas negociações salariais, o índice mais usado costuma ser o INPC, que mede a inflação das famílias de menor renda e acumulou 4,89% em 12 meses. Por ele, o mesmo salário iria a R$ 3.146,70. O reajuste da categoria depende de convenção ou acordo.',
        'No supermercado, o efeito varia conforme o carrinho. Quem gastava R$ 20 com tomate e encontrou a alta média de 43,36% passou a gastar cerca de R$ 28,67 pela mesma quantidade. Trocar itens que dispararam por outros da época é uma das formas de segurar a conta.',
      ],
    },
    {
      heading: 'Onde a inflação foi maior e o que vem depois',
      paragraphs: [
        'Entre os locais pesquisados, Goiânia teve a maior variação em novembro, de 0,97%, com influência do tomate (31,06%) e da energia elétrica residencial (6,68%). Recife teve a menor, de 0,02%, ajudada pela queda da gasolina (-2,13%) e dos itens de higiene pessoal (-0,96%).',
        'O INPC de novembro, que subiu 0,41%, entra na conta do salário mínimo de 2027 e já acumula 4,67% no ano, referência para quem recebe benefício do INSS acima do piso.',
        'O resultado de dezembro, que fecha o ano, sai em 12 de janeiro de 2027. É ele que vai mostrar se o IPCA de 2026 termina dentro ou fora do intervalo da meta.',
      ],
    },
  ],
  faq: [
    {
      question: 'Qual foi o IPCA de novembro de 2026?',
      answer:
        'O IBGE divulgou alta de 0,36% no mês. O índice acumula 4,47% no ano e 4,82% em 12 meses.',
    },
    {
      question: 'O IPCA e o INPC são a mesma coisa?',
      answer:
        'Não. Os dois são calculados pelo IBGE, mas o INPC mede a cesta de famílias com renda de 1 a 5 salários mínimos. Em 12 meses até novembro, ele ficou em 4,89%.',
    },
  ],
  sources: [
    {
      label:
        'IBGE: com alta em Alimentação e bebidas, inflação acelera para 0,36% em novembro',
      url: 'https://agenciadenoticias.ibge.gov.br/agencia-noticias/2012-agencia-de-noticias/noticias/49020-com-alta-em-alimentacao-e-bebidas-inflacao-acelera-para-0-36-em-novembro',
    },
    {
      label: 'IstoÉ Dinheiro: IPCA de novembro de 2026',
      url: 'https://istoedinheiro.com.br/ipca-novembro-2026-inflacao',
    },
    {
      label: 'Banco Central do Brasil: meta de inflação',
      url: 'https://www.bcb.gov.br/controleinflacao',
    },
  ],
} as const satisfies NewsDocument;
