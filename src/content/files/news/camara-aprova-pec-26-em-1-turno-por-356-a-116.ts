import type { NewsDocument } from '../../types';

export const newsCamaraPec26PrimeiroTurno = {
  kind: 'news',
  slug: 'camara-aprova-pec-26-em-1-turno-por-356-a-116',
  title:
    'Câmara aprova PEC do ajuste fiscal em 1º turno por 356 a 116; faltam destaques',
  description:
    'Texto-base da PEC 26 passou em 10/12 com trava de 1,8% nos gastos quando a dívida subir. Veja o que falta para a proposta valer.',
  category: 'politica',
  coverImage: {
    src: '/images/news/camara-aprova-pec-26-em-1-turno-por-356-a-116.jpg',
    alt: 'Folha da PEC 26/2026 com o placar de 356 a 116 na Câmara, gráfico e calendário de dezembro de 2026.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'sara-souza',
  publishedAt: '2026-12-11',
  updatedAt: '2026-12-11',
  tags: ['camara', 'ajuste-fiscal', 'pec', 'orcamento', 'emendas'],
  featuredCalculators: ['porcentagem'],
  highlights: [
    {
      value: '356 a 116',
      label: 'Placar do texto-base',
      note: 'Houve 3 abstenções.',
    },
    {
      value: '1,8%',
      label: 'Teto de alta real da despesa',
      note: 'Quando a dívida cresce em relação ao PIB.',
    },
    {
      value: '30%',
      label: 'Corte no custeio',
      note: 'Saúde e educação ficam de fora.',
    },
  ],
  sections: [
    {
      heading: 'O que os deputados aprovaram',
      paragraphs: [
        'A Câmara dos Deputados aprovou na noite de 10 de dezembro, em primeiro turno, o texto-base da PEC 26/2026, a proposta de emenda à Constituição do ajuste fiscal. Foram 356 votos a favor, 116 contra e 3 abstenções. Eram necessários pelo menos 308.',
        'Desde a notícia anterior, quando a proposta tinha acabado de sair do Senado, o que mudou é que ela passou pela primeira votação na Câmara. O relator é o deputado Mauro Benevides Filho (União-CE). A PEC foi anexada a uma proposta antiga que já estava pronta para o plenário e, por isso, não passou por comissões, o que foi questionado por alguns parlamentares.',
        'A votação ainda não terminou. Os destaques, pedidos para votar trechos em separado e que podem alterar o texto, estavam previstos para 11 de dezembro.',
      ],
      table: {
        caption: 'Pontos centrais do texto-base',
        columns: ['Item', 'Regra'],
        rows: [
          ['Despesa quando a dívida sobe', 'alta real de até 1,8% ao ano'],
          ['Gasto com pessoal', 'corrigido apenas pela inflação'],
          ['Custeio da administração', 'corte de 30% sobre 2026'],
          ['Emendas e Fundo Eleitoral', 'com cortes'],
        ],
      },
    },
    {
      heading: 'Como a trava funciona em números',
      image: {
        src: '/images/news/camara-aprova-pec-26-em-1-turno-por-356-a-116-detalhe.jpg',
        alt: 'Detalhe da folha da PEC 26 com o placar do primeiro turno.',
        caption: 'Placar do texto-base na Câmara, em ilustração do PortalFina.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'A trava vale nos anos em que a dívida pública cresce em relação ao PIB, a soma de tudo o que o país produz. Nesses casos, a despesa só pode subir até 1,8% acima da inflação.',
        'Em um exemplo hipotético, uma despesa de R$ 100 bilhões poderia chegar a R$ 101,8 bilhões em valores corrigidos pela inflação. Já um custeio administrativo de R$ 10 milhões, atingido pelo corte de 30%, ficaria em R$ 7 milhões. Saúde e educação não entram nesse corte.',
        'Segundo os números apresentados pelo relator, o novo limite representa corte de cerca de R$ 170 bilhões em dez anos, e a redução das emendas, perto de R$ 60 bilhões no mesmo período. O texto também permite que empresas doem a campanhas até o valor do corte feito no Fundo Eleitoral.',
      ],
    },
    {
      heading: 'Benefícios, precatórios e repasses',
      paragraphs: [
        'Além da trava, a proposta cria um fundo de investimento e muda regras de precatórios, que são dívidas do poder público reconhecidas pela Justiça, e de ações judiciais sobre benefícios como o BPC, pago a idosos e pessoas com deficiência de baixa renda.',
        'O texto-base não define o valor de nenhum benefício, salário ou aposentadoria. Os limites atingem o total do Orçamento, e o efeito em cada programa depende das leis e das decisões de cada ano.',
        'Sobre os repasses do Fundeb e dos fundos de estados e municípios, o presidente da Câmara, Hugo Motta (Republicanos-PB), informou que a maioria dos partidos concordou em retirar o limite que vinculava as transferências ao Orçamento de cada ano. Vale acompanhar o texto final.',
      ],
    },
    {
      heading: 'O que falta para valer',
      paragraphs: [
        'Uma PEC precisa ser aprovada em dois turnos na Câmara, cada um com pelo menos 308 votos. Depois dos destaques, vem o segundo turno. Se os deputados mudarem o conteúdo aprovado pelo Senado, a proposta volta aos senadores antes da promulgação.',
        'Não há sanção presidencial: depois de aprovada nas duas Casas com o mesmo texto, a emenda é promulgada pelo Congresso. Até lá, nada muda para o cidadão.',
        'A proposta divide os deputados. Há críticas da oposição a aumentos de impostos no pacote e objeções, inclusive de parlamentares da base, a colocar um limite de gastos na Constituição.',
      ],
    },
  ],
  faq: [
    {
      question: 'A PEC do ajuste fiscal já está valendo?',
      answer:
        'Não. Faltam os destaques, o segundo turno e a promulgação, além de nova análise do Senado se houver mudanças.',
    },
    {
      question: 'Saúde e educação entram no corte de 30%?',
      answer: 'Não. O corte do custeio poupa essas duas áreas.',
    },
  ],
  sources: [
    {
      label:
        'Agência Câmara: Câmara aprova em 1º turno o texto-base da PEC do ajuste fiscal',
      url: 'https://www.camara.leg.br/noticias/1328507-camara-aprova-em-1o-turno-o-texto-base-da-pec-do-ajuste-fiscal-acompanhe',
    },
    {
      label: 'Agência Brasil: Câmara começa a analisar PEC do ajuste fiscal',
      url: 'https://agenciabrasil.ebc.com.br/politica/noticia/2026-12/camara-comeca-analisar-pec-do-ajuste-fiscal',
    },
    {
      label: 'Agência Senado: Senado aprova PEC do ajuste fiscal',
      url: 'https://www12.senado.leg.br/noticias/materias/2026/12/10/senado-aprova-pec-do-ajuste-fiscal-texto-vai-a-camara',
    },
  ],
} as const satisfies NewsDocument;
