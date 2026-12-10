import type { NewsDocument } from '../../types';

export const newsTurismo2025Ibge = {
  kind: 'news',
  slug: 'turismo-2025-brasileiros-gastaram-r-25-8-bilhoes-ibge',
  title:
    'IBGE: brasileiros gastaram R$ 25,8 bilhões em viagens em 2025, um recorde',
  description:
    'Foram 21,5 milhões de viagens e média de R$ 1.964 por viagem com pernoite. Falta de dinheiro é o principal motivo para ficar em casa.',
  category: 'economia',
  coverImage: {
    src: '/images/news/turismo-2025-brasileiros-gastaram-r-25-8-bilhoes-ibge.jpg',
    alt: 'Ilustração com folha de dados do IBGE sobre turismo, mala, câmera, chaves, moedas e cédula.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'sara-souza',
  publishedAt: '2026-12-10',
  updatedAt: '2026-12-10',
  tags: ['ibge', 'turismo', 'viagem', 'orcamento', 'ferias'],
  featuredCalculators: ['ferias', 'porcentagem', 'juros-compostos'],
  highlights: [
    {
      value: 'R$ 25,8 bi',
      label: 'Gasto com viagens em 2025',
      note: 'Alta de 7,8% sobre 2024.',
    },
    {
      value: '21,5 mi',
      label: 'Viagens feitas no ano',
      note: 'Eram 20,6 milhões em 2024.',
    },
    {
      value: 'R$ 1.964',
      label: 'Gasto médio por viagem',
      note: 'Considera viagens com pernoite.',
    },
    {
      value: '38,6%',
      label: 'Não viajou por falta de dinheiro',
      note: 'Entre os domicílios sem viagem.',
    },
  ],
  sections: [
    {
      heading: 'O que o IBGE divulgou',
      paragraphs: [
        'O IBGE publicou em 10/12 os dados de turismo da PNAD Contínua referentes a 2025. Os brasileiros fizeram 21,5 milhões de viagens no ano, contra 20,6 milhões em 2024. Do total, 18,4 milhões foram por motivo pessoal, como lazer e visita a parentes, e 3,1 milhões por motivo profissional.',
        'Em 19,9% dos domicílios, ou 15,8 milhões de lares, pelo menos um morador viajou. Em 2024 a parcela era de 19,3%. Ainda assim, 63,7 milhões de domicílios passaram o ano sem nenhuma viagem.',
        'O gasto nas viagens nacionais com pernoite chegou a R$ 25,8 bilhões, o maior valor da série, com alta de 7,8% sobre 2024. As viagens para fora do país também cresceram: foram 761 mil em 2025, 10,6% a mais que no ano anterior.',
      ],
    },
    {
      heading: 'Quanto custa uma viagem e quem consegue ir',
      image: {
        src: '/images/news/turismo-2025-brasileiros-gastaram-r-25-8-bilhoes-ibge-detalhe.jpg',
        alt: 'Detalhe da ilustração: 21,5 milhões de viagens, gasto de R$ 25,8 bilhões e média de R$ 1.964 em 2025.',
        caption: 'Os principais números do turismo dos brasileiros em 2025.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'O gasto médio por viagem com pernoite foi de R$ 1.964, um pouco acima dos R$ 1.936 de 2024. A renda pesa muito nesse número. Nos domicílios com 4 salários mínimos ou mais por pessoa, a média foi de R$ 3.248. Nos que têm menos de meio salário mínimo por pessoa, ficou em R$ 938.',
        'A chance de viajar segue a mesma lógica. Na faixa de menor renda, 10,5% dos domicílios registraram alguma viagem. Na faixa mais alta, 48,6%.',
        'Entre quem não viajou, a falta de dinheiro foi o motivo mais citado, por 38,6%. Depois vêm falta de tempo (19,2%), não ter necessidade (17,8%) e falta de interesse (9%). Na faixa de menor renda, o dinheiro foi a razão para 53,1%.',
      ],
      table: {
        caption: 'Gasto médio por viagem com pernoite, por região de origem',
        columns: ['Região de quem viaja', 'Gasto médio em 2025'],
        rows: [
          ['Centro-Oeste', 'R$ 2.355'],
          ['Sudeste', 'R$ 2.194'],
          ['Sul', 'R$ 2.009'],
          ['Nordeste', 'R$ 1.333'],
          ['Brasil', 'R$ 1.964'],
        ],
      },
    },
    {
      heading: 'Como os brasileiros viajam',
      paragraphs: [
        'O carro foi o transporte de 50,7% das viagens. O avião respondeu por 15,8%, o maior percentual da série, acima dos 14,7% de 2024. O ônibus de linha caiu de 11,9% para 10,7%.',
        'Para dormir, a casa de parentes ou amigos continua em primeiro lugar, com 39,8% das viagens. Hotéis, resorts e flats ficaram com 19,9%, contra 13% em 2020. Imóveis por temporada subiram para 5,8%.',
        'No turismo de lazer, sol e praia ainda lidera, com 41,5%, mas perdeu espaço em relação aos 44,6% de 2024. Cultura e gastronomia chegou a 24,7%, e natureza ou aventura a 22,5%.',
      ],
    },
    {
      heading: 'A conta: como planejar a próxima viagem',
      paragraphs: [
        'Use a média do IBGE como ponto de partida. Para juntar R$ 1.964 em 10 meses, é preciso separar R$ 196,40 por mês. Em 6 meses, o valor sobe para R$ 327,34. A conta não considera o rendimento do dinheiro aplicado.',
        'Parcelar sem juros pode ajudar, mas as prestações continuam depois da volta. Uma viagem de R$ 1.964 dividida em 8 vezes sem juros dá R$ 245,50 por mês. Em dezembro, parte desse valor pode disputar o orçamento com IPVA, matrícula e material escolar do começo do ano.',
        'Antes de fechar, some tudo o que não aparece no preço da passagem ou da diária: alimentação, transporte no destino, bagagem, taxas e passeios. Se o pagamento exigir cheque especial ou rotativo do cartão, o custo final pode ficar bem acima do planejado.',
      ],
      table: {
        caption: 'Quanto guardar por mês para ter R$ 1.964, sem rendimento',
        columns: ['Prazo', 'Valor por mês'],
        rows: [
          ['4 meses', 'R$ 491,00'],
          ['6 meses', 'R$ 327,34'],
          ['10 meses', 'R$ 196,40'],
          ['12 meses', 'R$ 163,67'],
        ],
      },
    },
  ],
  faq: [
    {
      question: 'O gasto de R$ 25,8 bilhões inclui viagens ao exterior?',
      answer:
        'Não. O valor se refere às viagens nacionais com pernoite informadas na pesquisa.',
    },
    {
      question: 'Qual foi o principal motivo para não viajar em 2025?',
      answer:
        'A falta de dinheiro, citada por 38,6% dos domicílios sem viagem no ano.',
    },
  ],
  sources: [
    {
      label:
        'Agência Gov: moradores de um em cada cinco domicílios viajaram em 2025 (IBGE)',
      url: 'https://agenciagov.ebc.com.br/noticias/202612/moradores-de-um-em-cada-cinco-domicilios-do-brasil-viajaram-em-2025',
    },
    {
      label:
        'Agência Brasil: brasileiros viajaram mais em 2025 e gasto bateu recorde',
      url: 'https://agenciabrasil.ebc.com.br/economia/noticia/2026-12/brasileiros-viajaram-mais-em-2025-e-gasto-com-turismo-bateu-recorde',
    },
  ],
} as const satisfies NewsDocument;
