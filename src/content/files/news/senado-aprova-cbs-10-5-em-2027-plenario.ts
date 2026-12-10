import type { NewsDocument } from '../../types';

export const newsSenadoCbsPlenario105 = {
  kind: 'news',
  slug: 'senado-aprova-cbs-10-5-em-2027-plenario',
  title:
    'Plenário do Senado fixa em 10,5% o teto da CBS para 2027; texto segue para promulgação',
  description:
    'O Senado aprovou em 9/12 a alíquota de referência de 10,5% da CBS. Em 2027, a alíquota-padrão será de 10,4%. Veja a conta em reais e o que vem agora.',
  category: 'politica',
  coverImage: {
    src: '/images/news/senado-aprova-cbs-10-5-em-2027-plenario.jpg',
    alt: 'Ilustração do projeto de resolução sobre a CBS, nota fiscal de 2027, calculadora com 10,5% e cédulas.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'thales-xavier',
  publishedAt: '2026-12-09',
  updatedAt: '2026-12-09',
  tags: ['reforma-tributaria', 'cbs', 'senado', 'impostos', 'ibs'],
  featuredCalculators: ['porcentagem', 'simples-nacional'],
  highlights: [
    {
      value: '10,5%',
      label: 'Alíquota de referência da CBS',
      note: 'Aprovada pelo Plenário em 9/12.',
    },
    {
      value: '10,4%',
      label: 'Alíquota-padrão em 2027',
      note: 'Desconta o 0,1 ponto do IBS.',
    },
    {
      value: '7,1%',
      label: 'Alíquota média efetiva estimada',
      note: 'Para a cesta padrão, com reduções e isenções.',
    },
    {
      value: 'R$ 636,8 bi',
      label: 'Arrecadação estimada da CBS',
      note: 'Valor do projeto de Orçamento de 2027.',
    },
  ],
  sections: [
    {
      heading: 'O que o Plenário aprovou em 9/12',
      paragraphs: [
        'O Plenário do Senado aprovou na quarta-feira, 9 de dezembro, a alíquota de referência de 10,5% para a CBS, a Contribuição sobre Bens e Serviços, em 2027. A votação foi simbólica, ou seja, sem registro nominal de cada voto. O texto é o Projeto de Resolução do Senado (PRS) 76/2026, relatado pelo senador Eduardo Braga (MDB-AM).',
        'O que mudou desde a notícia anterior do PortalFina: pela manhã, o percentual tinha passado apenas pela Comissão de Assuntos Econômicos (CAE). Com a votação do Plenário em regime de urgência, a etapa de análise no Senado terminou e o texto segue para promulgação.',
        'O percentual fica 0,8 ponto abaixo dos 11,3% calculados pelo Tribunal de Contas da União (TCU) e enviados ao Senado para essa definição.',
      ],
    },
    {
      heading: 'Teto de 10,5% e alíquota de 10,4%: qual é a diferença',
      image: {
        src: '/images/news/senado-aprova-cbs-10-5-em-2027-plenario-detalhe.jpg',
        alt: 'Detalhe da ilustração: o projeto PRS 76/2026 com os percentuais de 10,5%, 10,4% e 0,1%.',
        caption:
          'A alíquota-padrão de 2027 desconta a parcela de 0,1% reservada ao IBS.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'O número aprovado é uma referência. Em 2027 e 2028, o IBS, imposto de estados e municípios criado pela reforma, terá alíquota de 0,1%. Para compensar essa cobrança, a CBS é reduzida em 0,1 ponto. Por isso a alíquota-padrão da CBS em 2027 será de 10,4%.',
        'Nem todo produto paga o percentual cheio. A reforma prevê reduções e isenções para parte dos bens e serviços. Considerando esses tratamentos, a estimativa para a alíquota média efetiva da cesta padrão é de 7,1%.',
      ],
      table: {
        caption: 'Os percentuais da CBS e do IBS para 2027',
        columns: ['Item', 'Percentual'],
        rows: [
          ['Alíquota de referência da CBS', '10,5%'],
          ['Alíquota-padrão da CBS em 2027', '10,4%'],
          ['IBS em 2027', '0,1%'],
          ['Alíquota média efetiva estimada', '7,1%'],
          ['Cálculo do TCU', '11,3%'],
        ],
      },
    },
    {
      heading: 'Exemplo em reais',
      paragraphs: [
        'Pense em um produto sem nenhuma redução, que custa R$ 100,00 antes dos impostos. A CBS de 10,4% soma R$ 10,40 e o IBS de 0,1% soma R$ 0,10. Juntos, são R$ 10,50.',
        'Em uma compra de R$ 2.000,00 nas mesmas condições, a CBS fica em R$ 208,00 e o IBS em R$ 2,00, total de R$ 210,00. Com os 11,3% calculados pelo TCU, a soma seria de R$ 226,00, uma diferença de R$ 16,00.',
        'A conta é ilustrativa. Ela não mostra um aumento de R$ 210,00 sobre o preço pago antes, porque a CBS substitui PIS, Cofins e parte do IPI, tributos que já estão embutidos nos preços. Também não considera os créditos que as empresas aproveitam nem outros tributos que continuam em vigor durante a transição.',
      ],
    },
    {
      heading: 'Por que o percentual ficou menor que o do TCU',
      paragraphs: [
        'O relator reduziu a estimativa do chamado hiato de conformidade, a parcela do imposto que deixa de entrar por sonegação, inadimplência ou erro. O TCU trabalhou com 15,9%, e o parecer aprovado usa 12,5%. Quanto menor a perda esperada, menor a alíquota necessária para arrecadar o mesmo valor.',
        'O cálculo também passou a usar apenas 2024 como ano-base. Segundo o Ministério da Fazenda, as mudanças preservam a neutralidade da arrecadação e não exigem alterar o projeto de Orçamento de 2027, que estima R$ 636,8 bilhões com a CBS.',
      ],
    },
    {
      heading: 'O que muda para famílias e empresas',
      paragraphs: [
        'A CBS começa a ser cobrada em 2027. Para famílias inscritas no Cadastro Único com renda de até meio salário mínimo por pessoa, a reforma prevê a devolução de parte do imposto, o chamado cashback, estimado em R$ 10 bilhões no ano.',
        'Para as empresas, o split payment, sistema que separa o imposto no momento do pagamento, será opcional e gradual em 2027, com obrigatoriedade prevista a partir de 2028.',
        'Os 10,5% valem apenas para 2027. Para 2028, o percentual será recalculado com base no que for arrecadado no primeiro ano. A transição da reforma vai até 2033. Quem tem negócio pode usar a calculadora de porcentagem do portal para simular preços antes de rever tabelas e contratos.',
      ],
    },
  ],
  faq: [
    {
      question: 'A CBS será de 10,5% ou de 10,4% em 2027?',
      answer:
        'A alíquota de referência aprovada é de 10,5%. A alíquota-padrão cobrada da CBS será de 10,4%, porque 0,1 ponto compensa o IBS.',
    },
    {
      question: 'O texto ainda precisa passar pela Câmara?',
      answer:
        'Não. É uma resolução do Senado. Depois da aprovação no Plenário, ela segue para promulgação.',
    },
  ],
  sources: [
    {
      label:
        'Agência Senado: Senado fixa em 10,5% a alíquota de referência da CBS',
      url: 'https://www12.senado.leg.br/noticias/materias/2026/12/09/senado-fixa-em-10-5-a-aliquota-de-referencia-da-cbs-novo-tributo-para-2027',
    },
    {
      label: 'Agência Brasil: Senado aprova CBS de 10,5% para 2027',
      url: 'https://agenciabrasil.ebc.com.br/economia/noticia/2026-12/reforma-tributaria-senado-aprova-cbs-de-105-para-2027',
    },
  ],
} as const satisfies NewsDocument;
