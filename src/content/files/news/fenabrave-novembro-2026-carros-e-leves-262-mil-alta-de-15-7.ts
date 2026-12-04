import type { NewsDocument } from '../../types';

export const newsFenabraveNovembro2026 = {
  kind: 'news',
  slug: 'fenabrave-novembro-2026-carros-e-leves-262-mil-alta-de-15-7',
  title:
    'Carros e comerciais leves têm melhor novembro desde 2014: 262,9 mil emplacamentos, alta de 15,7%',
  description:
    'Fenabrave registra 262.876 carros e comerciais leves em novembro e 5,2 milhões de veículos no ano. Veja os números e simule um financiamento.',
  category: 'economia',
  coverImage: {
    src: '/images/news/fenabrave-novembro-2026-carros-e-leves-262-mil-alta-de-15-7.jpg',
    alt: 'Documento com os emplacamentos de novembro, gráfico comparando novembro de 2025 e 2026, chaves, moedas e óculos.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'pedro-bueno-salvador',
  publishedAt: '2026-12-04',
  updatedAt: '2026-12-04',
  tags: ['veiculos', 'carros', 'motos', 'financiamento', 'economia'],
  featuredCalculators: [
    'financiamento-sac-price',
    'simulador-de-emprestimo',
    'ipva',
  ],
  highlights: [
    {
      value: '262.876',
      label: 'Carros e comerciais leves em novembro',
      note: 'Alta de 15,7% sobre novembro de 2025.',
    },
    {
      value: '5,2 milhões',
      label: 'Veículos de todos os tipos no ano',
      note: 'De janeiro a novembro, alta de 12,45%.',
    },
    {
      value: '24,37%',
      label: 'Fatia dos eletrificados leves',
      note: 'Em novembro, com 64.072 unidades.',
    },
  ],
  sections: [
    {
      heading: 'O que mostram os dados divulgados em 3/12',
      paragraphs: [
        'A Fenabrave, federação que reúne as concessionárias, divulgou em 3 de dezembro de 2026 o balanço de emplacamentos de novembro. Foram 262.876 automóveis e comerciais leves, 3,5% acima de outubro e 15,7% acima de novembro de 2025. Foi o melhor novembro desse segmento desde 2014.',
        'Só os automóveis somaram 219.616 unidades, com alta de 20,66% em um ano. Já os comerciais leves, como picapes e furgões, ficaram em 43.260, queda de 4,12% na mesma comparação.',
        'Quando entram todos os tipos de veículo, inclusive motos, novembro teve 485.966 emplacamentos, 10,8% mais que um ano antes e 0,64% menos que em outubro. Novembro teve 19 dias úteis, dois a menos que outubro.',
      ],
    },
    {
      heading: 'No ano, motos batem recorde e eletrificados ganham espaço',
      image: {
        src: '/images/news/fenabrave-novembro-2026-carros-e-leves-262-mil-alta-de-15-7-detalhe.jpg',
        alt: 'Detalhe da ilustração: números de novembro e gráfico de carros e comerciais leves.',
        caption: 'O segmento de carros e leves cresceu em um ano.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'De janeiro a novembro, o país emplacou 5.208.542 veículos, alta de 12,45% sobre o mesmo período de 2025. Automóveis e comerciais leves chegaram a 2.673.310, avanço de 17,1%, e já superam o total de todo o ano passado.',
        'As motos somaram 2.178.608 unidades, recorde para o período. Os caminhões acumularam 96.307 e os ônibus, 24.744, em um segmento que voltou a perder força depois do fim do programa Move Brasil.',
        'Os eletrificados leves, que incluem elétricos e híbridos, chegaram a 24,37% desse mercado em novembro. No acumulado do ano, os modelos puramente elétricos respondem por 7,85%, contra 2,99% em 2025. A Fenabrave atribui o ritmo, entre outros fatores, à competição entre marcas e a programas como o Carro Sustentável.',
      ],
      table: {
        caption: 'Emplacamentos de janeiro a novembro de 2026',
        columns: ['Segmento', 'Unidades'],
        rows: [
          ['Automóveis e comerciais leves', '2.673.310'],
          ['Motos', '2.178.608'],
          ['Caminhões', '96.307'],
          ['Ônibus', '24.744'],
          ['Total geral, com outras categorias', '5.208.542'],
        ],
      },
    },
    {
      heading: 'Vai financiar um carro? Faça a conta antes',
      paragraphs: [
        'Mercado aquecido não significa crédito barato. Veja uma simulação com taxas hipotéticas: um carro de R$ 80.000, entrada de R$ 30.000 e R$ 50.000 financiados em 48 parcelas fixas pela tabela Price.',
        'Com juros de 2% ao mês, a parcela fica em cerca de R$ 1.630,09, o total pago chega a R$ 78.244 e os juros somam R$ 28.244. Com 1,5% ao mês, a parcela cai para R$ 1.468,75, o total fica em R$ 70.500 e os juros, em R$ 20.500. Meio ponto de diferença na taxa economiza cerca de R$ 7.744.',
        'A conta não inclui IOF, tarifas nem seguro. Antes de assinar, compare o Custo Efetivo Total de pelo menos três propostas, avalie aumentar a entrada e separe no orçamento o IPVA, o seguro e a manutenção. As calculadoras de financiamento e de IPVA ajudam nessa etapa.',
      ],
    },
  ],
  faq: [
    {
      question: 'Emplacamento é a mesma coisa que venda de carro novo?',
      answer:
        'É o registro do veículo novo para circular, usado pelo setor como termômetro das vendas. Não inclui a revenda de usados.',
    },
    {
      question: 'A simulação mostra a taxa que o banco vai cobrar?',
      answer:
        'Não. As taxas de 1,5% e 2% ao mês são exemplos. A oferta real depende do banco, da entrada, do prazo e do perfil de crédito.',
    },
  ],
  sources: [
    {
      label:
        'AutoData: vendas de veículos crescem 16% até novembro, segundo Fenabrave (3/12/2026)',
      url: 'https://www.autodata.com.br/noticias/2026/12/03/vendas-de-veiculos-crescem-16-ate-novembro-segundo-fenabrave/142027/',
    },
    {
      label:
        'O Tempo: venda de carros e comerciais leves tem melhor novembro desde 2014 (4/12/2026)',
      url: 'https://www.otempo.com.br/autotempo/2026/12/4/venda-de-carros-e-comerciais-leves-tem-melhor-novembro-desde-2014',
    },
    {
      label:
        'Motor Mais: emplacamentos superam 5,2 milhões de unidades até novembro (3/12/2026)',
      url: 'https://motormais.com/emplacamentos-de-veiculos-superam-52-milhoes-de-unidades-ate-novembro-e-resultado-e-o-segundo-melhor-desde-2011/',
    },
    {
      label: 'Fenabrave: portal oficial, área de imprensa',
      url: 'https://www.fenabrave.org.br/portalv2/home/imprensa',
    },
  ],
} as const satisfies NewsDocument;
