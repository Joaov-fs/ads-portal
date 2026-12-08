import type { NewsDocument } from '../../types';

export const newsCbsCaeAdiaPara9Dezembro = {
  kind: 'news',
  slug: 'cbs-cae-adia-relatorio-da-aliquota-para-9-12',
  title:
    'Senado adia para 9/12 o relatório da alíquota da CBS; relator discute os 11,3% com a Fazenda',
  description:
    'A CAE adiou para 9/12, às 12h, o parecer de Eduardo Braga sobre a CBS. O TCU calculou 11,3%. Veja o prazo, o que está em disputa e a conta em reais.',
  category: 'politica',
  coverImage: {
    src: '/images/news/cbs-cae-adia-relatorio-da-aliquota-para-9-12.jpg',
    alt: 'Ilustração de relatório sobre a CBS, calendário de dezembro com os dias 9 e 22 marcados, nota fiscal e moedas.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'sara-souza',
  publishedAt: '2026-12-08',
  updatedAt: '2026-12-08',
  tags: ['reforma-tributaria', 'cbs', 'senado', 'cae', 'impostos', 'tcu'],
  featuredCalculators: ['porcentagem', 'simples-nacional'],
  highlights: [
    {
      value: '9/12',
      label: 'Nova data do relatório, às 12h',
      note: 'A reunião de 8/12 foi adiada na parte da CBS.',
    },
    {
      value: '11,3%',
      label: 'Alíquota calculada pelo TCU',
      note: 'É o percentual em debate no Senado.',
    },
    {
      value: '22/12',
      label: 'Data-limite citada pelo Senado',
      note: 'Sem votação, o cálculo do TCU vale provisoriamente.',
    },
  ],
  sections: [
    {
      heading: 'O que aconteceu na CAE em 8/12',
      paragraphs: [
        'A Comissão de Assuntos Econômicos (CAE) do Senado adiou para quarta-feira, 9 de dezembro, às 12h, a apresentação do relatório sobre a alíquota da CBS, a Contribuição sobre Bens e Serviços. A informação é da Agência Senado. O anúncio foi feito pelo presidente da comissão, senador Renan Calheiros (MDB-AL).',
        'O relator, senador Eduardo Braga (MDB-AM), disse que precisava de mais tempo de diálogo com o Ministério da Fazenda para fechar os fundamentos que levaram o Tribunal de Contas da União (TCU) a sugerir 11,3%. Segundo ele, as conversas com a Fazenda e a Receita Federal vinham desde a noite anterior.',
        'O que mudou desde a notícia anterior do PortalFina, que mostrava o tema como primeiro item da pauta de 8/12: não houve votação, e o parecer passou para o dia seguinte.',
      ],
    },
    {
      heading: 'O que está em disputa',
      image: {
        src: '/images/news/cbs-cae-adia-relatorio-da-aliquota-para-9-12-detalhe.jpg',
        alt: 'Detalhe da ilustração: relatório da CBS com a alíquota de 11,3% e a nova data de 9/12.',
        caption: 'O parecer sobre a alíquota ficou para 9/12.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'O ponto central é quanto a CBS precisa cobrar para arrecadar o mesmo que os tributos que ela substitui. Pela regra da reforma, a carga deve ficar parecida com a média de 2012 a 2021, em proporção ao PIB. Isso limita a margem dos senadores para mexer no percentual.',
        'Braga já havia dito que considera os 11,3% altos. Segundo a Agência O Globo, uma das divergências é o chamado hiato de conformidade, a parcela perdida com sonegação e inadimplência. O TCU usou 15,9%. O relator citou estudos da Fazenda com hiato entre 10% e 15%, o que levaria a alíquota a algo entre 8% e 9,3%, e avalia propor revisões trimestrais ao longo de 2027.',
        'As posições de fora do Congresso também variam. O governo defende os 11,3% e estima carga média de 8,5% depois das isenções e reduções. A Confederação Nacional da Indústria (CNI) defende 10%, e a Confederação Nacional do Transporte (CNT) propõe algo entre 9,3% e 9,5%.',
      ],
      table: {
        caption: 'Percentuais em debate sobre a CBS',
        columns: ['Origem', 'Percentual'],
        rows: [
          ['Cálculo do TCU, defendido pelo governo', '11,3%'],
          ['Proposta da CNI', '10%'],
          ['Proposta da CNT', 'entre 9,3% e 9,5%'],
          ['Média estimada pela Fazenda com benefícios', '8,5%'],
        ],
      },
    },
    {
      heading: 'Quanto a diferença representa em reais',
      paragraphs: [
        'Para visualizar, considere um item de R$ 100,00 antes dos impostos, sem alíquota reduzida. Só a CBS de 11,3% somaria R$ 11,30. Com 10%, seriam R$ 10,00. Com 9,3%, R$ 9,30. Entre o maior e o menor desses três percentuais, a diferença é de R$ 2,00 a cada R$ 100,00.',
        'Em uma compra de R$ 2.000,00, a mesma diferença chegaria a R$ 40,00. É uma conta ilustrativa: ela não inclui o IBS, o imposto de estados e municípios, nem considera os créditos que as empresas aproveitam ao longo da cadeia. Além disso, a CBS substitui tributos que já estão nos preços, então o valor não é um acréscimo sobre o que se paga atualmente.',
      ],
    },
    {
      heading: 'Qual é o prazo e o que vem depois',
      paragraphs: [
        'A Agência Senado informou em 8/12 que, se o Senado não votar a proposta do TCU até 22 de dezembro, a alíquota sugerida passa a valer provisoriamente, com a cobrança a partir de 2027. A mesma agência havia informado em 4/12 que a resolução deveria sair até 15/12, data também citada pela Agência O Globo. Por causa dessa diferença, vale acompanhar a votação já na próxima semana.',
        'Depois do relatório, a CAE precisa discutir e votar o texto. Não se deve tratar nenhum percentual como definitivo antes da resolução do Senado. Quem tem empresa pode usar o período para revisar preços, contratos e sistema de notas, já que em 2026 a CBS aparece nos documentos fiscais em fase de teste, sem cobrança.',
      ],
    },
  ],
  faq: [
    {
      question: 'A alíquota da CBS já foi aprovada?',
      answer:
        'Não. Em 8/12 a CAE adiou a apresentação do relatório para 9/12, às 12h.',
    },
    {
      question: 'O que acontece se o Senado não votar?',
      answer:
        'Segundo a Agência Senado, o percentual sugerido pelo TCU passa a valer provisoriamente, com cobrança a partir de 2027.',
    },
  ],
  sources: [
    {
      label: 'Agência Senado: CAE adia análise da alíquota da CBS para quarta',
      url: 'https://www12.senado.leg.br/noticias/materias/2026/12/08/reforma-tributaria-cae-adia-analise-da-aliquota-da-cbs-para-quarta',
    },
    {
      label: 'Agência Senado: cálculo da alíquota da CBS está na pauta da CAE',
      url: 'https://www12.senado.leg.br/noticias/materias/2026/12/04/calculo-da-aliquota-da-cbs-e-emprestimos-externos-estao-na-pauta-da-cae',
    },
    {
      label:
        'O Globo: comissão do Senado adia votação da alíquota da CBS; relator contesta os 11,3%',
      url: 'https://oglobo.globo.com/economia/noticia/2026/12/08/reforma-tributaria-comissao-do-senado-adia-para-quarta-feira-votacao-de-aliquota-da-cbs-relator-contesta-os-113percent-do-tcu.ghtml',
    },
  ],
} as const satisfies NewsDocument;
