import type { NewsDocument } from '../../types';

export const newsCaeCbs8Dezembro = {
  kind: 'news',
  slug: 'cae-do-senado-analisa-em-8-12-a-aliquota-da-cbs-de-11-3-e-prazo-vai-ate-15-12',
  title:
    'CAE do Senado analisa em 8/12 a alíquota da CBS de 11,3%; prazo vai até 15/12',
  description:
    'A CAE do Senado tem na pauta de 8/12 o cálculo do TCU para a CBS: 11,3% e redutor de 44,16% nas compras públicas. A resolução deve sair até 15/12.',
  category: 'economia',
  coverImage: {
    src: '/images/news/cae-do-senado-analisa-em-8-12-a-aliquota-da-cbs-de-11-3-e-prazo-vai-ate-15-12.jpg',
    alt: 'Documento com a alíquota de referência de 11,3% da CBS, calendário de dezembro com os dias 8 e 15 marcados e calculadora.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'sara-souza',
  publishedAt: '2026-12-06',
  updatedAt: '2026-12-06',
  tags: ['reforma-tributaria', 'cbs', 'senado', 'cae', 'pis', 'cofins', 'tcu'],
  featuredCalculators: ['porcentagem', 'simples-nacional'],
  highlights: [
    {
      value: '8/12',
      label: 'Reunião da CAE, às 10h',
      note: 'A alíquota da CBS é o primeiro item da pauta.',
    },
    {
      value: '11,3%',
      label: 'Alíquota calculada pelo TCU',
      note: 'O valor exato é 11,3468%, arredondado.',
    },
    {
      value: '44,16%',
      label: 'Redutor nas compras públicas',
      note: 'Vale para a administração direta, autarquias e fundações.',
    },
    {
      value: '15/12',
      label: 'Prazo para a resolução',
      note: 'Data em que o Senado deve fixar a alíquota de referência.',
    },
  ],
  sections: [
    {
      heading: 'O que a CAE vai analisar na terça, 8/12',
      paragraphs: [
        'A Comissão de Assuntos Econômicos (CAE) do Senado se reúne na terça-feira, 8 de dezembro de 2026, a partir das 10h. Segundo a Agência Senado, o primeiro item da pauta é o cálculo da alíquota de referência da CBS (Contribuição sobre Bens e Serviços), feito pelo Tribunal de Contas da União (TCU).',
        'O documento que chega à comissão é o Aviso 1/2026, que encaminha ao Senado a cópia do Acórdão 2.933/2026 do TCU. Ele traz dois números: a alíquota de referência da CBS e o redutor aplicado nas compras da administração pública direta, de autarquias e de fundações, inclusive nas importações. O relator é o senador Eduardo Braga (MDB-AM).',
        'O que mudou desde a notícia anterior do PortalFina, sobre a aprovação do cálculo pelo TCU em 28/10: o tema saiu do tribunal e entrou na pauta formal da comissão, depois de duas audiências públicas da CAE, realizadas em 17 e 18/11. O Senado deve fixar a alíquota de referência por resolução até 15 de dezembro.',
      ],
    },
    {
      heading: 'Os números do TCU: 11,3% e 44,16%',
      image: {
        src: '/images/news/cae-do-senado-analisa-em-8-12-a-aliquota-da-cbs-de-11-3-e-prazo-vai-ate-15-12-detalhe.jpg',
        alt: 'Detalhe da ilustração: reunião da CAE em 8/12, alíquota de 11,3%, valor exato de 11,3468%, redutor de 44,16% e prazo de 15/12.',
        caption: 'Os números do cálculo do TCU e as datas da CAE e do Senado.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'O valor exato calculado pelo TCU é de 11,3468%, arredondado para 11,3%. Esse é o percentual que o tribunal chama de alíquota de referência: o ponto de partida para o Senado definir a CBS, que vai substituir o PIS/Pasep e a Cofins a partir de 2027.',
        'Para as compras do poder público, o TCU calculou um redutor de 44,16%. Na prática, isso significa que a CBS cobrada de órgãos públicos, autarquias e fundações é menor do que a alíquota cheia. Pela conta do redutor, sobra 55,84% da alíquota: 11,3% multiplicado por 0,5584 dá cerca de 6,31%.',
        'Um exemplo para visualizar: numa compra pública de R$ 100.000,00, 11,3% corresponderia a R$ 11.300,00 de CBS. Com o redutor de 44,16%, a conta cai para cerca de R$ 6.310,00. É uma conta ilustrativa, só para mostrar o efeito do redutor.',
      ],
      table: {
        caption: 'Calendário e números da CBS no Senado',
        columns: ['Item', 'Informação'],
        rows: [
          ['Reunião da CAE', 'Terça, 8/12, a partir das 10h'],
          ['Documento', 'Aviso 1/2026 (Acórdão 2.933/2026 do TCU)'],
          ['Alíquota de referência', '11,3% (valor exato: 11,3468%)'],
          ['Redutor para compras públicas', '44,16%'],
          ['Relator', 'Eduardo Braga (MDB-AM)'],
          ['Prazo para a resolução do Senado', '15/12'],
        ],
      },
    },
    {
      heading: 'O que isso muda para o consumidor',
      paragraphs: [
        'A Agência Senado não descreve um efeito direto da reunião sobre o preço de produtos e serviços, e o percentual de 11,3% ainda está em debate. O que o consumidor pode acompanhar é a decisão do Senado: ela define a alíquota de referência sobre a qual a CBS será calculada em 2027.',
        'É importante não confundir os números. A alíquota de referência é um valor de partida. A Fazenda chegou a falar em alíquota efetiva de 8,5% na audiência de 17/11, e há produtos com alíquota reduzida ou zero, como prevê a reforma. Por isso, o peso da CBS no preço final varia conforme o item.',
        'Como a CBS substitui o PIS e a Cofins, que já estão embutidos nos preços, a mudança não é um imposto novo somado aos antigos. Para quem tem empresa, vale conferir como a transição afeta o caso do seu negócio, inclusive no Simples Nacional.',
      ],
    },
    {
      heading: 'O que mais está na pauta da CAE',
      paragraphs: [
        'A mesma reunião tem outros itens, segundo a Agência Senado. Um deles é o PL 3.040/2025, que cria incentivo fiscal para empresas que ofereçam capacitação profissional a jovens em tecnologia da informação e comunicação. Ele é analisado em decisão terminativa: se aprovado sem recurso ao Plenário, segue para a Câmara. O relator é o senador Fernando Dueire (PSD-PE).',
        'A pauta também reúne 12 mensagens presidenciais, de MSF 60/2026 a MSF 71/2026, que pedem autorização do Senado para operações de crédito externo e reestruturação de dívida. A MSF 60/2026, por exemplo, trata de empréstimo de até 200 milhões de euros entre a União e o banco alemão KfW, para um programa do Ministério das Cidades.',
      ],
    },
  ],
  faq: [
    {
      question: 'A CAE vai decidir sozinha a alíquota da CBS?',
      answer:
        'Não. A reunião de 8/12 analisa o cálculo enviado pelo TCU. Segundo a Agência Senado, a alíquota de referência deve ser fixada pelo Senado por resolução até 15/12.',
    },
    {
      question: 'A CBS será de 11,3% em tudo que eu comprar?',
      answer:
        'Não. A alíquota de referência é um ponto de partida. Há itens com alíquota reduzida ou zero, e o peso efetivo para o consumidor depende do produto ou serviço.',
    },
    {
      question: 'Quando a CBS passa a valer?',
      answer:
        'A substituição do PIS e da Cofins pela CBS está prevista para começar em 2027, dentro da transição da reforma tributária do consumo.',
    },
  ],
  sources: [
    {
      label:
        'Agência Senado: cálculo da alíquota da CBS e empréstimos externos estão na pauta da CAE',
      url: 'https://www12.senado.leg.br/noticias/materias/2026/12/04/calculo-da-aliquota-da-cbs-e-emprestimos-externos-estao-na-pauta-da-cae',
    },
    {
      label:
        'Agência Brasil: TCU aprova cálculo da alíquota de referência da CBS em 11,3%',
      url: 'https://agenciabrasil.ebc.com.br/economia/noticia/2026-10/tcu-aprova-calculo-da-aliquota-de-referencia-da-cbs-em-113',
    },
    {
      label: 'Tribunal de Contas da União',
      url: 'https://portal.tcu.gov.br/',
    },
  ],
} as const satisfies NewsDocument;
