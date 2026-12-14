import type { NewsDocument } from '../../types';

export const newsPrismaFiscalDezembro2026 = {
  kind: 'news',
  slug: 'prisma-fiscal-dezembro-2026-deficit-2027-cai-a-34-7-bi',
  title:
    'Prisma Fiscal: mercado corta previsão de déficit de 2027 para R$ 34,7 bi, mas vê dívida maior',
  description:
    'Prisma Fiscal de 14/12 reduz o déficit esperado para 2027 de R$ 45,3 bi para R$ 34,7 bi e eleva a dívida bruta a 87,8% do PIB. Entenda os números.',
  category: 'economia',
  coverImage: {
    src: '/images/news/prisma-fiscal-dezembro-2026-deficit-2027-cai-a-34-7-bi.jpg',
    alt: 'Ilustração de relatório do Prisma Fiscal de dezembro com as projeções de déficit e de dívida, gráfico e calculadora.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'thales-xavier',
  publishedAt: '2026-12-14',
  updatedAt: '2026-12-14',
  tags: [
    'prisma-fiscal',
    'contas-publicas',
    'deficit-primario',
    'divida-publica',
    'fazenda',
  ],
  featuredCalculators: ['porcentagem', 'juros-compostos'],
  highlights: [
    {
      value: 'R$ 34,7 bi',
      label: 'Déficit esperado em 2027',
      note: 'Em novembro, a mediana era de R$ 45,3 bilhões.',
    },
    {
      value: 'R$ 52,8 bi',
      label: 'Déficit esperado em 2026',
      note: 'Era de R$ 53,4 bilhões.',
    },
    {
      value: '87,80%',
      label: 'Dívida bruta em 2027',
      note: 'Percentual do PIB esperado pelo mercado.',
    },
  ],
  sections: [
    {
      heading: 'O que mudou de novembro para dezembro',
      paragraphs: [
        'O Ministério da Fazenda divulgou em 14/12 o Prisma Fiscal de dezembro, pesquisa mensal da Secretaria de Política Econômica que reúne as projeções de instituições do mercado para as contas públicas. Os números são medianas, ou seja, o valor que fica no meio das estimativas enviadas. Não são metas nem previsões oficiais do governo.',
        'A principal mudança está em 2027. A mediana para o resultado primário do Governo Central passou de um déficit de R$ 45,288 bilhões em novembro para um déficit de R$ 34,720 bilhões em dezembro. A diferença é de R$ 10,568 bilhões, uma redução de cerca de 23%.',
        'Para 2026, o ajuste foi pequeno: de R$ 53,369 bilhões para R$ 52,791 bilhões de déficit, ou R$ 578 milhões a menos. O resultado primário é a diferença entre o que o governo arrecada e o que gasta sem contar os juros da dívida. Déficit significa que a despesa ficou maior que a receita.',
      ],
      table: {
        caption: 'Prisma Fiscal: medianas de novembro e de dezembro',
        columns: ['Indicador', 'Novembro', 'Dezembro'],
        rows: [
          ['Déficit primário em 2026', 'R$ 53,369 bi', 'R$ 52,791 bi'],
          ['Déficit primário em 2027', 'R$ 45,288 bi', 'R$ 34,720 bi'],
          ['Dívida bruta em 2026', '83,41% do PIB', '83,55% do PIB'],
          ['Dívida bruta em 2027', '87,31% do PIB', '87,80% do PIB'],
          ['Receitas federais em 2027', 'R$ 3,420 tri', 'R$ 3,450 tri'],
          ['Despesa total em 2027', 'R$ 2,804 tri', 'R$ 2,813 tri'],
        ],
      },
    },
    {
      heading: 'Por que o déficit melhora e a dívida piora',
      image: {
        src: '/images/news/prisma-fiscal-dezembro-2026-deficit-2027-cai-a-34-7-bi-detalhe.jpg',
        alt: 'Detalhe da ilustração com o relatório de projeções e o gráfico da dívida.',
        caption:
          'Medianas do Prisma Fiscal de dezembro, divulgado em 14/12/2026.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'As duas informações parecem se contradizer, mas medem coisas diferentes. O resultado primário deixa de fora os juros. Já a dívida bruta cresce também com os juros que o governo paga sobre o que já deve. Por isso o mercado pode esperar um déficit primário menor e, ao mesmo tempo, uma dívida maior.',
        'O próprio Prisma mostra o peso dessa conta. A mediana do déficit nominal de 2026, que inclui os juros, passou de R$ 1,139 trilhão para R$ 1,173 trilhão, uma alta de R$ 34 bilhões em um mês. É um valor muito maior que o déficit primário do mesmo ano, de R$ 52,8 bilhões.',
        'Em linguagem simples, uma dívida de 87,80% do PIB equivale a R$ 87,80 devidos para cada R$ 100 produzidos no país em um ano. Em 2026, a projeção é de R$ 83,55 para cada R$ 100. A alta esperada de um ano para o outro é de R$ 4,25 a cada R$ 100 de PIB.',
        'Do lado da receita, o mercado passou a esperar R$ 3,450 trilhões em arrecadação federal em 2027, R$ 30 bilhões a mais que em novembro. A despesa total projetada subiu menos, R$ 9 bilhões, para R$ 2,813 trilhões.',
      ],
    },
    {
      heading: 'Como isso se compara com as metas',
      paragraphs: [
        'Para 2026, a meta é de superávit primário de 0,25% do PIB, cerca de R$ 34,3 bilhões, com margem de tolerância de 0,25 ponto percentual. Para 2027, o projeto da Lei de Diretrizes Orçamentárias prevê superávit de R$ 73,22 bilhões, equivalente a 0,5% do PIB.',
        'O número do Prisma não pode ser comparado diretamente com a meta, porque a lei permite retirar algumas despesas do cálculo. No texto da LDO de 2027 aprovado na Comissão Mista de Orçamento, ficam de fora, por exemplo, parte dos precatórios e gastos temporários em saúde e educação pagos pelo Fundo Social.',
        'A LDO ainda precisa ser votada pelo Congresso, em sessão marcada para 15/12. Até lá, os números do texto podem mudar.',
      ],
    },
    {
      heading: 'O que muda para o leitor',
      paragraphs: [
        'O Prisma Fiscal não altera imposto, salário nem benefício. Ele funciona como um termômetro do que o mercado espera. Quando a dívida projetada sobe, aumenta a cobrança por juros maiores nos títulos de longo prazo, o que pode chegar ao crédito e ao financiamento.',
        'Para quem investe, vale lembrar que taxa maior também muda o rendimento. Numa conta hipotética, R$ 10.000 aplicados a 13% ao ano viram R$ 11.300 em um ano, antes de impostos. A 14% ao ano, viram R$ 11.400. A calculadora de juros compostos do portal permite testar outros valores e prazos. A conta é um exemplo e não é recomendação de investimento.',
        'Quem tem dívida deve olhar a taxa do próprio contrato antes de qualquer projeção. Comparar o custo total das propostas continua sendo o passo mais útil, seja qual for o resultado das contas públicas.',
      ],
    },
  ],
  faq: [
    {
      question: 'O Prisma Fiscal é uma previsão do governo?',
      answer:
        'Não. A Fazenda organiza a pesquisa, mas os números são as medianas das projeções enviadas por instituições do mercado.',
    },
    {
      question: 'Déficit primário menor significa que a dívida vai cair?',
      answer:
        'Não necessariamente. A dívida também cresce com os juros, que ficam fora do resultado primário.',
    },
  ],
  sources: [
    {
      label:
        'CNN Brasil: previsão de déficit primário em 2026 cai no Prisma Fiscal',
      url: 'https://www.cnnbrasil.com.br/economia/money/macroeconomia/previsao-de-deficit-primario-em-2026-cai-de-r-53369-bi-para-r-52791-bi-no-prisma-fiscal/',
    },
    {
      label: 'Ministério da Fazenda: relatórios do Prisma Fiscal',
      url: 'https://www.gov.br/fazenda/pt-br/centrais-de-conteudos/publicacoes/relatorios-do-prisma-fiscal',
    },
    {
      label:
        'Agência Senado: LDO de 2027 e vetos estão na pauta do Congresso em 15/12',
      url: 'https://www12.senado.leg.br/noticias/materias/2026/12/11/ldo-de-2027-e-vetos-presidenciais-estao-na-pauta-do-congresso-na-terca',
    },
  ],
} as const satisfies NewsDocument;
