import type { NewsDocument } from '../../types';

export const newsIbgeNovaCestaIpca2027 = {
  kind: 'news',
  slug: 'ibge-muda-cesta-do-ipca-em-2027-plano-de-saude-pesa-5-95-e-cuiaba-entra-na-pesquisa',
  title:
    'IBGE muda a cesta do IPCA em 2027: plano de saúde pesa 5,95% e Cuiabá entra na pesquisa',
  description:
    'A partir de janeiro de 2027, o IPCA passa a ter 353 subitens e 17 cidades, com mais peso para alimentação e plano de saúde. Veja o que muda na inflação.',
  category: 'economia',
  coverImage: {
    src: '/images/news/ibge-muda-cesta-do-ipca-em-2027-plano-de-saude-pesa-5-95-e-cuiaba-entra-na-pesquisa.jpg',
    alt: 'Documento com a cesta do IPCA, com 377 e 353 subitens, plano de saúde a 5,95% e gasolina a 4,97%, gráfico de pesos, celular e calculadora.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'thales-xavier',
  publishedAt: '2026-12-01',
  updatedAt: '2026-12-01',
  tags: ['ipca', 'inpc', 'ibge', 'inflacao', 'pof', 'plano-de-saude'],
  featuredCalculators: ['porcentagem', 'reajuste-aluguel'],
  highlights: [
    {
      value: '353',
      label: 'Subitens do IPCA em 2027',
      note: 'Eram 377: entram 25 e saem 49.',
    },
    {
      value: '5,95%',
      label: 'Peso do plano de saúde',
      note: 'Antes era 3,63%. Passa a ser o maior subitem.',
    },
    {
      value: '21,55%',
      label: 'Peso de alimentação e bebidas',
      note: 'Antes era 18,96%.',
    },
    {
      value: '17',
      label: 'Locais pesquisados',
      note: 'Cuiabá (MT) entra e a lista sobe de 16 para 17.',
    },
  ],
  sections: [
    {
      heading: 'O que o IBGE mudou na inflação oficial',
      image: {
        src: '/images/news/ibge-muda-cesta-do-ipca-em-2027-plano-de-saude-pesa-5-95-e-cuiaba-entra-na-pesquisa-detalhe.jpg',
        alt: 'Detalhe da ilustração: documento com a cesta do IPCA, com 377 e 353 subitens, plano de saúde a 5,95%, gasolina a 4,97% e cidades de 16 para 17.',
        caption:
          'Mudança anunciada pelo IBGE em 30/11/2026 e válida para a apuração de janeiro de 2027.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'O IBGE anunciou em 30 de novembro de 2026 a atualização da estrutura de pesos do IPCA, a inflação oficial usada pelo Banco Central como referência para a meta, e do INPC, usado no reajuste do salário mínimo e de várias categorias. A base é a Pesquisa de Orçamentos Familiares (POF), que ouviu mais de 77 mil domicílios em 2024 e 2025 e foi divulgada em 27 de novembro. A POF anterior era de 2017 e 2018, e a última troca da cesta tinha sido em janeiro de 2020.',
        'No IPCA, que cobre famílias com renda de 1 a 40 salários mínimos, o número de subitens pesquisados cai de 377 para 353: entram 25 e saem 49. No INPC, para famílias com renda de 1 a 5 salários mínimos, a lista passa de 367 para 360 subitens, com 39 entradas e 46 saídas. Os dois índices também passam de 16 para 17 localidades, com a entrada de Cuiabá (MT), que representa 1,81% do IPCA nacional. A Grande São Paulo, que pesava 32,28%, passa a pesar 29,9%.',
      ],
    },
    {
      heading: 'O que entra e o que sai da cesta',
      paragraphs: [
        'Passam a ser pesquisados acessórios para telefone celular, tablets, vacinas, energéticos e isotônicos, motocicletas usadas, açaí e conserto de ar-condicionado. Saem itens que, segundo o IBGE, perderam relevância nos gastos das famílias: Correios, plano de telefonia fixa, artigos de armarinho, instrumento musical, material de caça e pesca, revistas e autoescola.',
        'O IBGE explica que a nova estrutura reflete mudanças nos gastos das famílias, desde os hábitos alimentares até a popularização de novas tecnologias. Na POF, alimentação e assistência à saúde ganharam espaço no orçamento, e é isso que aparece nos pesos da tabela abaixo.',
      ],
      table: {
        caption: 'Pesos no IPCA, segundo o IBGE',
        columns: ['Item', 'Peso antes', 'Peso na nova cesta'],
        rows: [
          ['Alimentação e bebidas', '18,96%', '21,55%'],
          ['Transportes', '20,88%', '22,20%'],
          ['Plano de saúde (subitem)', '3,63%', '5,95%'],
          ['Gasolina (subitem)', '5,08%', '4,97%'],
          ['Aluguel residencial (subitem)', 'Não informado', '4,64%'],
          ['Energia elétrica residencial (subitem)', 'Não informado', '3,99%'],
        ],
      },
    },
    {
      heading: 'O que muda no seu bolso: uma conta de exemplo',
      paragraphs: [
        'O peso mostra quanto cada item pesa no cálculo da inflação, não quanto cada família gasta. Quanto maior o peso, maior o efeito de um reajuste do item sobre o índice. Em uma simulação simples, que mantém os pesos fixos e ignora o efeito de outros preços, um aumento de 10% no plano de saúde contribuiria com cerca de 0,60 ponto percentual para o IPCA na nova cesta (10% de 5,95%). Com o peso antigo, de 3,63%, a contribuição seria de cerca de 0,36 ponto.',
        'O mesmo vale para os alimentos: uma alta de 10% em todo o grupo Alimentação e bebidas soma cerca de 2,16 pontos percentuais no índice com o peso de 21,55%, contra cerca de 1,90 ponto com os 18,96% anteriores. Já a gasolina, que continua sendo o maior peso de combustível, passa de 5,08% para 4,97%. Para refazer a conta com outros percentuais, use a calculadora de porcentagem do portal.',
        'Quem tem contrato de aluguel reajustado pelo IPCA deve acompanhar a mudança, porque o índice passa a refletir mais o custo de alimentação e saúde. Para ver o efeito de um reajuste sobre o seu aluguel, use a calculadora de reajuste de aluguel.',
      ],
    },
    {
      heading: 'Quando a nova metodologia começa a valer',
      paragraphs: [
        'A mudança vale a partir de 2027. O IPCA e o INPC de dezembro de 2026, que saem em 12 de janeiro de 2027, ainda usam a cesta antiga. A apuração de janeiro de 2027 é a primeira com a nova estrutura, e o IPCA-15 de fevereiro de 2027 é a primeira prévia a usar a cesta atualizada. O IBGE ainda não informou a data exata de divulgação do IPCA e do INPC de janeiro.',
        'Como o INPC, também calculado com a nova estrutura, é o índice usado no reajuste do salário mínimo, a troca de pesos tende a aparecer nas contas dos próximos anos. O INPC de alimentação e bebidas, por exemplo, passa de 21,45% para 24,27%. Este texto não faz projeção de inflação: os números acima são apenas os pesos divulgados pelo IBGE.',
      ],
    },
  ],
  faq: [
    {
      question: 'A inflação de dezembro de 2026 já usa a nova cesta?',
      answer:
        'Não. O IPCA e o INPC de dezembro de 2026, que saem em 12 de janeiro de 2027, ainda usam a estrutura antiga. A nova cesta começa com a apuração de janeiro de 2027.',
    },
    {
      question: 'Qual é a diferença entre o IPCA e o INPC?',
      answer:
        'O IPCA cobre famílias com renda de 1 a 40 salários mínimos e é a inflação oficial usada pelo Banco Central na meta. O INPC cobre famílias com renda de 1 a 5 salários mínimos e é usado em reajustes como o do salário mínimo.',
    },
    {
      question: 'Por que o plano de saúde passou a pesar mais?',
      answer:
        'Porque a Pesquisa de Orçamentos Familiares mostrou que as despesas com assistência à saúde ganharam peso no orçamento das famílias. O subitem plano de saúde passou de 3,63% para 5,95% no IPCA.',
    },
  ],
  sources: [
    {
      label:
        'Agência Brasil: Inflação vai apurar preço de vacina, acessório de celular e energético',
      url: 'https://agenciabrasil.ebc.com.br/economia/noticia/2026-11/inflacao-vai-apurar-preco-de-vacina-acessorio-de-celular-e-energetico',
    },
    {
      label: 'IBGE: IPCA e INPC, índices de preços ao consumidor',
      url: 'https://www.ibge.gov.br/',
    },
  ],
} as const satisfies NewsDocument;
