import type { NewsDocument } from '../../types';

export const newsCbsCaeAprova105 = {
  kind: 'news',
  slug: 'cbs-cae-aprova-aliquota-de-10-5-para-2027',
  title:
    'CBS em 2027: comissão do Senado aprova alíquota de 10,5%, abaixo dos 11,3% calculados pelo TCU',
  description:
    'A CAE aprovou em 9/12 a alíquota de referência de 10,5% para a CBS em 2027. Falta o Plenário do Senado. Veja a conta em reais e o prazo de 22/12.',
  category: 'economia',
  coverImage: {
    src: '/images/news/cbs-cae-aprova-aliquota-de-10-5-para-2027.jpg',
    alt: 'Ilustração de parecer sobre a CBS com a alíquota de 10,5%, nota fiscal, calculadora e moedas.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'pedro-bueno-salvador',
  publishedAt: '2026-12-09',
  updatedAt: '2026-12-09',
  tags: ['reforma-tributaria', 'cbs', 'senado', 'cae', 'impostos', 'tcu'],
  featuredCalculators: ['porcentagem', 'simples-nacional'],
  highlights: [
    {
      value: '10,5%',
      label: 'Alíquota de referência aprovada',
      note: 'Vale para 2027 e ainda depende do Plenário.',
    },
    {
      value: '11,3%',
      label: 'Percentual calculado pelo TCU',
      note: 'É o que vale se o Senado não aprovar a resolução.',
    },
    {
      value: '7,1%',
      label: 'Alíquota média efetiva estimada',
      note: 'Para a cesta padrão, com reduções e isenções.',
    },
    {
      value: '22/12',
      label: 'Prazo para a resolução',
      note: 'Data-limite informada pela Agência Senado.',
    },
  ],
  sections: [
    {
      heading: 'O que a comissão aprovou em 9/12',
      paragraphs: [
        'A Comissão de Assuntos Econômicos (CAE) do Senado aprovou na quarta-feira, 9 de dezembro, a alíquota de referência de 10,5% para a CBS, a Contribuição sobre Bens e Serviços, em 2027. O percentual fica abaixo dos 11,3% calculados pelo Tribunal de Contas da União (TCU). O relator é o senador Eduardo Braga (MDB-AM).',
        'A decisão ainda não é final. O texto precisa ser confirmado pelo Plenário do Senado, e a comissão pediria urgência para essa votação. Até a apuração desta notícia, na tarde de 9/12, não havia registro de votação no Plenário.',
        'O que mudou desde a notícia anterior do PortalFina, de 8/12: o relatório que tinha sido adiado foi apresentado e aprovado na comissão, com um percentual menor do que o que estava em debate. Segundo a Agência Brasil, o Ministério da Fazenda confirmou o entendimento com o relator e informou que a mudança preserva a arrecadação prevista, sem exigir alteração no projeto de Orçamento de 2027.',
      ],
    },
    {
      heading: 'Por que caiu de 11,3% para 10,5%',
      image: {
        src: '/images/news/cbs-cae-aprova-aliquota-de-10-5-para-2027-detalhe.jpg',
        alt: 'Detalhe da ilustração: parecer da CAE com a alíquota de 10,5% e o cálculo de 11,3% do TCU.',
        caption: 'A comissão revisou premissas do cálculo feito pelo TCU.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'A principal mudança está no chamado hiato de conformidade, que é a parcela do imposto que deixa de entrar por sonegação, inadimplência e erros. O TCU trabalhou com 15,9%. O parecer aprovado usa 12,5%. Quanto menor a perda esperada, menor a alíquota necessária para arrecadar o mesmo valor.',
        'O período usado como base também mudou. Segundo a Agência Brasil, o cálculo passou a considerar só o ano de 2024. A Agência Senado informa que a comissão ainda reduziu o desconto aplicado nas compras feitas pelo governo.',
        'A alíquota de referência é uma base. O que cada produto paga depende das regras próprias: há itens com redução e itens isentos. Por isso a estimativa de alíquota média efetiva é de 7,1% para a cesta padrão.',
      ],
      table: {
        caption: 'O cálculo do TCU e o texto aprovado na CAE',
        columns: ['Item', 'TCU', 'Aprovado na CAE'],
        rows: [
          ['Alíquota de referência da CBS', '11,3%', '10,5%'],
          ['Hiato de conformidade', '15,9%', '12,5%'],
        ],
      },
    },
    {
      heading: 'Quanto a diferença representa em reais',
      paragraphs: [
        'Considere um item sem redução, com preço de R$ 100,00 antes dos impostos. Com 10,5%, a CBS soma R$ 10,50. Com 11,3%, seriam R$ 11,30. A diferença é de R$ 0,80 a cada R$ 100,00.',
        'Em uma compra de R$ 2.000,00 nas mesmas condições, a CBS seria de R$ 210,00 com 10,5% e de R$ 226,00 com 11,3%, uma diferença de R$ 16,00.',
        'A conta é só ilustrativa. Ela não inclui o IBS, o imposto de estados e municípios, nem os créditos que as empresas aproveitam. A CBS também substitui tributos federais que já estão embutidos nos preços, então os R$ 210,00 não são um acréscimo sobre o que se paga atualmente.',
      ],
    },
    {
      heading: 'O que vem agora',
      paragraphs: [
        'Se o Plenário aprovar, o texto vira uma resolução do Senado, que serve de referência para a alíquota de 2027. A Agência Senado informa que, sem a aprovação até 22 de dezembro, vale o percentual calculado pelo TCU.',
        'Os 10,5% valem apenas para 2027. Para 2028, o número será recalculado com base na arrecadação do primeiro ano, e o procedimento se repete até 2033, durante a transição da reforma.',
        'Quem tem empresa pode usar o período para revisar preços, contratos e o sistema de emissão de notas, sem tratar nenhum percentual como definitivo antes da resolução publicada. A calculadora de porcentagem do portal ajuda a comparar os cenários.',
      ],
    },
  ],
  faq: [
    {
      question: 'A alíquota de 10,5% da CBS já é definitiva?',
      answer:
        'Não. Em 9/12 ela foi aprovada na Comissão de Assuntos Econômicos e ainda depende do Plenário do Senado.',
    },
    {
      question: 'Os 10,5% incluem o IBS?',
      answer:
        'Não. A CBS é o tributo federal sobre o consumo. O IBS, de estados e municípios, é calculado à parte.',
    },
  ],
  sources: [
    {
      label:
        'Agência Senado: comissão aprova Contribuição sobre Bens e Serviços de 10,5% para 2027',
      url: 'https://www12.senado.leg.br/noticias/materias/2026/12/09/comissao-do-senado-aprova-contribuicao-sobre-bens-e-servicos-de-10-5-para-2027',
    },
    {
      label: 'Agência Brasil: Comissão do Senado aprova CBS de 10,5% para 2027',
      url: 'https://agenciabrasil.ebc.com.br/politica/noticia/2026-12/comissao-do-senado-aprova-cbs-de-105-para-2027',
    },
    {
      label: 'InfoMoney: CAE aprova alíquota de 10,5% para CBS em 2027',
      url: 'https://www.infomoney.com.br/brasil/cae-do-senado-aprova-aliquota-de-referencia-de-105-para-cbs-em-2027/',
    },
  ],
} as const satisfies NewsDocument;
