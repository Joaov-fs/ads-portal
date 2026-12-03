import type { NewsDocument } from '../../types';

export const newsIpcFipeNovembro2026 = {
  kind: 'news',
  slug: 'ipc-fipe-novembro-2026-sobe-0-50-em-sao-paulo-e-12-meses-vao-a-3-90',
  title:
    'IPC-Fipe sobe 0,50% em novembro em São Paulo e inflação em 12 meses vai a 3,90%',
  description:
    'O IPC-Fipe passou de 0,44% em outubro para 0,50% em novembro. Alimentação ainda pesa, com 1,16%, e Despesas Pessoais aceleram para 0,97%.',
  category: 'economia',
  coverImage: {
    src: '/images/news/ipc-fipe-novembro-2026-sobe-0-50-em-sao-paulo-e-12-meses-vao-a-3-90.jpg',
    alt: 'Quadro do IPC-Fipe de novembro com 0,50% no mês e 3,90% em 12 meses, ao lado de gráfico, calculadora e celular.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'sara-souza',
  publishedAt: '2026-12-03',
  updatedAt: '2026-12-03',
  tags: ['inflacao', 'ipc-fipe', 'sao-paulo', 'precos', 'alimentos'],
  featuredCalculators: ['porcentagem', 'reajuste-aluguel'],
  highlights: [
    {
      value: '0,50%',
      label: 'IPC-Fipe de novembro',
      note: 'Em outubro foi 0,44%.',
    },
    {
      value: '3,90%',
      label: 'Acumulado em 12 meses',
      note: 'Até outubro eram 3,59%.',
    },
    {
      value: '1,16%',
      label: 'Alimentação no mês',
      note: 'Desacelerou ante 1,35% em outubro.',
    },
  ],
  sections: [
    {
      heading: 'Quanto foi a inflação medida pela Fipe em novembro',
      paragraphs: [
        'O Índice de Preços ao Consumidor (IPC) da Fundação Instituto de Pesquisas Econômicas (Fipe), que mede a inflação na cidade de São Paulo, subiu 0,50% em novembro. O resultado foi divulgado em 2/12 e ficou acima do registrado em outubro, de 0,44%. Segundo a cobertura da agência Estadão Broadcast, o número veio em linha com a mediana das projeções de mercado, também de 0,50%, em um intervalo que ia de 0,45% a 0,54%.',
        'Com o dado, o índice acumula alta de 3,57% de janeiro a novembro de 2026 e de 3,90% nos 12 meses encerrados em novembro. Na leitura até outubro, o acumulado em 12 meses era de 3,59%. A aceleração em 12 meses acontece porque o mês que saiu da conta, novembro de 2025, tinha registrado variação menor do que a de novembro de 2026.',
        'É um índice local. Ele não substitui o IPCA, calculado pelo IBGE para várias regiões do país e usado como referência da meta de inflação. Quem mora fora de São Paulo pode sentir uma variação diferente.',
      ],
    },
    {
      heading: 'O que subiu e o que perdeu força',
      image: {
        src: '/images/news/ipc-fipe-novembro-2026-sobe-0-50-em-sao-paulo-e-12-meses-vao-a-3-90-detalhe.jpg',
        alt: 'Detalhe do quadro com IPC-Fipe de 0,50% em novembro e Alimentação de 1,16%.',
        caption: 'Os principais números do IPC-Fipe de novembro de 2026.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'Alimentação continuou sendo o grupo com a maior alta entre os que aparecem no levantamento, embora tenha desacelerado de 1,35% em outubro para 1,16% em novembro. Já Despesas Pessoais deu um salto: de 0,22% para 0,97%.',
        'Transportes saiu de uma queda de 0,05% para alta de 0,07%. Saúde passou de 0,09% para 0,16% e Vestuário, de 0,05% para 0,13%. Na outra ponta, Habitação foi de 0,05% para uma queda de 0,02% e Educação passou de 0,01% para queda de 0,04%.',
      ],
      table: {
        caption: 'IPC-Fipe por grupo',
        columns: ['Grupo', 'Outubro', 'Novembro'],
        rows: [
          ['Alimentação', '1,35%', '1,16%'],
          ['Despesas Pessoais', '0,22%', '0,97%'],
          ['Saúde', '0,09%', '0,16%'],
          ['Vestuário', '0,05%', '0,13%'],
          ['Transportes', '-0,05%', '0,07%'],
          ['Habitação', '0,05%', '-0,02%'],
          ['Educação', '0,01%', '-0,04%'],
          ['Índice geral', '0,44%', '0,50%'],
        ],
      },
    },
    {
      heading: 'Quanto isso representa no orçamento',
      paragraphs: [
        'Um exemplo ajuda a traduzir o percentual. Uma família que gaste R$ 4.000 por mês com uma cesta de consumo parecida com a do índice precisaria de cerca de R$ 20 a mais para comprar o mesmo conjunto de bens e serviços depois da alta de 0,50% de novembro.',
        'No horizonte de um ano, a alta de 3,90% significa que o que custava R$ 4.000 há 12 meses passaria a custar cerca de R$ 4.156, ou R$ 156 a mais por mês. Um salário ou uma reserva que não tenha crescido pelo menos nessa proporção perdeu poder de compra na média do índice.',
        'Só na alimentação, quem gasta R$ 1.000 por mês teria um acréscimo de aproximadamente R$ 11,60 com a variação de 1,16% de novembro. O efeito real depende do que cada família compra, porque os preços não sobem todos no mesmo ritmo.',
      ],
    },
    {
      heading: 'O que fazer com a informação',
      paragraphs: [
        'Antes de aceitar um reajuste, vale conferir no contrato qual é o índice previsto. Aluguéis, mensalidades e prestações de serviços podem usar indicadores diferentes, como IPCA, IGP-M ou outro combinado entre as partes. Aplicar o índice errado muda o valor final.',
        'Para quem controla o orçamento, a leitura mais útil é separar os gastos com comida dos demais: em novembro, a alimentação subiu mais que o dobro do índice geral. Comparar preços entre mercados, trocar marcas e comprar itens da safra são formas de reduzir esse peso sem cortar a quantidade.',
        'Quem guarda dinheiro também pode usar o número como régua. Uma aplicação que rendeu menos que a inflação no período, já descontados impostos e taxas, não aumentou o poder de compra, mesmo que o saldo em reais tenha crescido. A informação é de caráter geral e não é recomendação de investimento.',
      ],
    },
  ],
  faq: [
    {
      question: 'Quanto foi o IPC-Fipe de novembro de 2026?',
      answer:
        'O índice subiu 0,50% na cidade de São Paulo, depois de 0,44% em outubro. Em 12 meses, a alta é de 3,90%.',
    },
    {
      question: 'O IPC-Fipe é a inflação oficial do Brasil?',
      answer:
        'Não. Ele mede os preços na cidade de São Paulo. A referência da meta de inflação é o IPCA, do IBGE.',
    },
  ],
  sources: [
    {
      label:
        'O Povo (Estadão Conteúdo): IPC-Fipe sobe 0,50% em novembro; alta em 12 meses é de 3,90%',
      url: 'https://www.opovo.com.br/noticias/economia/2026/12/02/ipc-fipe-sobe-050-em-novembro-em-linha-com-a-mediana-alta-em-12-meses-e-de-390.html',
    },
    {
      label: 'Diário do Grande ABC: IPC-Fipe sobe 0,50% em novembro',
      url: 'https://www.dgabc.com.br/Noticia/4371895/ipc-fipe-sobe-0-50-em-novembro-em-linha-com-a-mediana-alta-em-12-meses-e-de-3-90-',
    },
    {
      label: 'Fipe: Fundação Instituto de Pesquisas Econômicas',
      url: 'https://www.fipe.org.br/',
    },
  ],
} as const satisfies NewsDocument;
