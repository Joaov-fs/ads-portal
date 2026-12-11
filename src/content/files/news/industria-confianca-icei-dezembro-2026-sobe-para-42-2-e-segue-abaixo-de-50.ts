import type { NewsDocument } from '../../types';

export const newsIceiDezembro2026 = {
  kind: 'news',
  slug: 'industria-confianca-icei-dezembro-2026-sobe-para-42-2-e-segue-abaixo-de-50',
  title:
    'Confiança da indústria sobe para 42,2 pontos em dezembro, mas segue abaixo de 50 há dois anos, aponta CNI',
  description:
    'O Icei subiu 2 pontos em dezembro, para 42,2, mas está abaixo da linha de 50 desde dezembro de 2024. Veja o que o índice mede e o efeito para emprego e juros.',
  category: 'economia',
  coverImage: {
    src: '/images/news/industria-confianca-icei-dezembro-2026-sobe-para-42-2-e-segue-abaixo-de-50.jpg',
    alt: 'Ficha com o Icei de 42,2 em dezembro, gráfico de linha, medidor de confiança, etiqueta 42,2 e carimbo abaixo de 50.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'sara-souza',
  publishedAt: '2026-12-11',
  updatedAt: '2026-12-11',
  tags: ['cni', 'icei', 'industria', 'confianca', 'selic', 'economia'],
  featuredCalculators: ['porcentagem', 'cdi', 'cdb-liquido'],
  highlights: [
    {
      value: '42,2',
      label: 'Icei de dezembro',
      note: 'Em uma escala de 0 a 100; 50 é a linha de confiança.',
    },
    {
      value: '+2 pontos',
      label: 'Alta sobre novembro',
      note: 'Ainda abaixo de 50.',
    },
    {
      value: '50,1',
      label: 'Último mês de otimismo',
      note: 'Dezembro de 2024.',
    },
    {
      value: '1.121',
      label: 'Empresas ouvidas',
      note: 'Pesquisa de 1º a 8 de dezembro.',
    },
  ],
  sections: [
    {
      heading: 'O que a CNI divulgou em 11/12',
      paragraphs: [
        'A Confederação Nacional da Indústria (CNI) informou que o Índice de Confiança do Empresário Industrial (Icei) ficou em 42,2 pontos em dezembro de 2026, alta de 2 pontos em relação a novembro. O dado foi divulgado em 11/12, segundo a Agência Brasil.',
        'O índice vai de 0 a 100, e o valor de 50 pontos separa a confiança da falta de confiança. Abaixo de 50, a maior parte dos empresários da indústria está pessimista. O último mês acima dessa linha foi dezembro de 2024, quando o Icei marcou 50,1. Desde então, o índice perdeu 7,9 pontos, o que dá dois anos seguidos de pessimismo.',
        'A pesquisa ouviu 1.121 empresas entre 1º e 8 de dezembro de 2026: 475 pequenas, 399 médias e 247 grandes. Marcelo Azevedo, gerente de Análise Econômica da CNI, resumiu o quadro com a frase "A alta de dezembro não muda o quadro geral de falta de confiança forte e disseminada."',
      ],
      table: {
        caption: 'Icei de dezembro de 2026 e seus componentes',
        columns: ['Indicador', 'Antes', 'Dezembro', 'Variação'],
        rows: [
          ['Icei (geral)', '40,2', '42,2', '+2,0'],
          ['Condições atuais', '37,7', '38,7', '+1,0'],
          ['Expectativas', '41,5', '44,0', '+2,5'],
          ['Condições da economia brasileira', '30,6', '31,3', '+0,7'],
          ['Expectativas para a economia', '32,7', '35,8', '+3,1'],
        ],
      },
    },
    {
      heading: 'Por que o índice ainda preocupa, mesmo em alta',
      image: {
        src: '/images/news/industria-confianca-icei-dezembro-2026-sobe-para-42-2-e-segue-abaixo-de-50-detalhe.jpg',
        alt: 'Detalhe da ficha com o Icei: dezembro 42,2, novembro 40,2, linha de confiança 50,0 e último otimismo 50,1.',
        caption:
          'Principais números do Icei divulgados pela CNI em 11/12/2026.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'Os dois componentes do índice subiram. O de condições atuais passou de 37,7 para 38,7 pontos, e o de expectativas foi de 41,5 para 44 pontos. Mesmo assim, nenhum deles chegou perto de 50. A leitura mais otimista aparece nas expectativas para as próprias empresas, que estão em 48,1 pontos, alta de 2,2.',
        'A visão sobre a economia do país é a mais baixa: as condições atuais da economia brasileira estão em 31,3 pontos, e as expectativas para a economia, em 35,8. A situação das empresas, em 42,4 pontos, tem alta de 1,2. Ou seja, o empresário enxerga o próprio negócio melhor do que o cenário geral.',
        'Há também o pano de fundo dos juros. Segundo a Agência Brasil, a Selic ficou em 15% ao ano por quase nove meses e agora está em 13,75%, mesmo com os cortes deste ano. Juros altos encarecem o crédito para investir e estocar, e esse é um dos pontos que costumam pesar na confiança da indústria.',
      ],
    },
    {
      heading: 'O que isso significa para o seu bolso',
      paragraphs: [
        'Confiança baixa na indústria costuma se traduzir em menos investimento e contratações mais cautelosas. É uma tendência, não uma regra: o índice mede a opinião dos empresários, e não o número de vagas fechadas. Para o trabalhador, o sinal é de atenção ao mercado de trabalho do setor, sem alarme.',
        'Um exemplo hipotético ajuda a medir a distância até a linha de 50. Faltam 7,8 pontos para chegar lá (50 menos 42,2). Se o índice subisse 2 pontos por mês, como em dezembro, levaria 4 meses para chegar a 50,2. Não há garantia de que o ritmo se mantenha: a própria CNI diz que a alta não muda o quadro geral.',
        'Para quem investe, o recado é outro: a Selic em 13,75% continua pagando bem em aplicações de renda fixa. R$ 10.000 a 13,75% ao ano rendem cerca de R$ 1.375 em 12 meses antes de impostos e taxas. Para refazer a conta com a sua taxa, use as calculadoras de CDI e de CDB líquido do portal.',
      ],
    },
  ],
  faq: [
    {
      question: 'O que é o Icei?',
      answer:
        'É o Índice de Confiança do Empresário Industrial, calculado pela CNI com base em uma pesquisa com empresas. Vai de 0 a 100, e valores acima de 50 indicam confiança.',
    },
    {
      question: 'Por que a CNI fala em dois anos de pessimismo?',
      answer:
        'Porque o último mês com o índice acima de 50 pontos foi dezembro de 2024, com 50,1. De lá até dezembro de 2026, o Icei ficou sempre abaixo dessa linha.',
    },
    {
      question:
        'A alta de dezembro quer dizer que a indústria vai contratar mais?',
      answer:
        'Não necessariamente. O índice mede a confiança dos empresários e subiu 2 pontos, mas continua em 42,2. A própria CNI afirma que a alta não muda o quadro geral de falta de confiança.',
    },
  ],
  sources: [
    {
      label: 'Agência Brasil: CNI, indústria completa dois anos de pessimismo',
      url: 'https://agenciabrasil.ebc.com.br/economia/noticia/2026-12/cni-industria-completa-dois-anos-de-pessimismo',
    },
    {
      label: 'Confederação Nacional da Indústria (CNI)',
      url: 'https://www.portaldaindustria.com.br/',
    },
  ],
} as const satisfies NewsDocument;
