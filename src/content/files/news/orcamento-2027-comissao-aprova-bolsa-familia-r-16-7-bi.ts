import type { NewsDocument } from '../../types';

export const newsOrcamento2027Cmo = {
  kind: 'news',
  slug: 'orcamento-2027-comissao-aprova-bolsa-familia-r-16-7-bi',
  title:
    'Orçamento 2027 passa na comissão com R$ 16,7 bi a mais para o Bolsa Família',
  description:
    'Comissão do Congresso aprovou em 17/12 o texto final do Orçamento de 2027. Veja Bolsa Família, salário mínimo, saúde, emendas e o que falta.',
  category: 'beneficios',
  coverImage: {
    src: '/images/news/orcamento-2027-comissao-aprova-bolsa-familia-r-16-7-bi.jpg',
    alt: 'Ilustração com o parecer do Orçamento de 2027, valores do Bolsa Família e do salário mínimo, calculadora e moedas.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'sara-souza',
  publishedAt: '2026-12-17',
  updatedAt: '2026-12-17',
  tags: ['orcamento', 'bolsa-familia', 'salario-minimo', 'inss', 'beneficios'],
  featuredCalculators: ['bolsa-familia', 'bpc', 'inss-autonomo'],
  highlights: [
    {
      value: 'R$ 16,7 bi',
      label: 'Reforço para o Bolsa Família',
      note: 'Para pagar o reajuste feito em 2026.',
    },
    { value: 'R$ 1.743', label: 'Salário mínimo estimado para 2027' },
    { value: 'R$ 7,5 tri', label: 'Despesas totais do Orçamento' },
    { value: 'R$ 282,7 bi', label: 'Previsão para a saúde' },
  ],
  sections: [
    {
      heading: 'O que mudou: a comissão aprovou o texto final',
      paragraphs: [
        'A Comissão Mista de Orçamento, formada por deputados e senadores, aprovou em 17/12 o relatório final do Orçamento de 2027, apresentado pelo senador Eduardo Braga (MDB-AM). Até a manhã desse dia, o que existia era a votação marcada e um parecer preliminar, aprovado em novembro.',
        'A aprovação na comissão não encerra a tramitação. O texto precisa passar pelo plenário do Congresso Nacional, em votação prevista para o mesmo dia, e depois segue para sanção do presidente, que pode vetar trechos. Esta reportagem traz a situação após a comissão e antes do resultado do plenário.',
        'O Orçamento soma R$ 7,5 trilhões em despesas. Desse total, R$ 2,2 trilhões são para o refinanciamento da dívida pública. As receitas superam as despesas primárias em R$ 108,5 bilhões, acima da meta de R$ 73,2 bilhões definida para o ano.',
      ],
    },
    {
      heading: 'Bolsa Família: o que o relatório reserva',
      image: {
        src: '/images/news/orcamento-2027-comissao-aprova-bolsa-familia-r-16-7-bi-detalhe.jpg',
        alt: 'Detalhe do resumo do Orçamento de 2027 com os valores do Bolsa Família e do salário mínimo.',
        caption: 'Principais valores do texto aprovado na comissão em 17/12.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'A pedido do Ministério do Planejamento e Orçamento, o relatório acrescenta R$ 16,7 bilhões ao Bolsa Família para pagar o reajuste feito em 2026. Na prática, o texto abre espaço para manter os valores atualizados ao longo de 2027.',
        'Há uma condição importante. Segundo o relator, R$ 14,6 bilhões alocados no programa dependem da aprovação de um crédito adicional. Esse tipo de autorização é votado pelo Congresso durante o ano.',
        'O relatório também considera uma redução de R$ 16 bilhões em benefícios previdenciários e assistenciais por causa de programas de combate a fraudes. Quem recebe um benefício de forma regular deve manter o cadastro e os dados atualizados, porque revisões podem pedir documentos.',
      ],
    },
    {
      heading: 'Salário mínimo de R$ 1.743: a conta para quem recebe o piso',
      paragraphs: [
        'As contas do Orçamento usaram o salário mínimo de R$ 1.741, o número enviado pelo governo em agosto. Os cálculos atuais indicam R$ 1.743, e o valor definitivo será fixado por decreto presidencial.',
        'Em relação aos R$ 1.621 de 2026, a diferença é de R$ 122 por mês, alta de cerca de 7,5%. Um aposentado que recebe o piso e tem 13º ganharia R$ 1.586 a mais no ano, somando 13 parcelas. No BPC, que não paga 13º, o acréscimo seria de R$ 1.464 em 12 meses.',
        'Numa casa com dois salários mínimos, a renda mensal passaria de R$ 3.242 para R$ 3.486. Parte desse ganho apenas repõe a inflação, por isso vale comparar o aumento com o aluguel e as contas antes de assumir uma nova parcela.',
      ],
    },
    {
      heading: 'Saúde, educação, emendas e servidores',
      paragraphs: [
        'O relatório prevê R$ 282,7 bilhões para a saúde, acima do piso calculado em R$ 275,8 bilhões. Na educação, são R$ 213,6 bilhões, enquanto o piso constitucional é de R$ 138,4 bilhões.',
        'As emendas de parlamentares ficaram com R$ 57,4 bilhões. Outros R$ 11,3 bilhões em emendas aparecem em ações controladas pelo Executivo, o que leva a soma a R$ 68,7 bilhões.',
        'Para o funcionalismo, há R$ 12,8 bilhões para ajustes de remuneração e R$ 3,8 bilhões para o preenchimento de 50.912 cargos e funções. A previsão no Orçamento não garante concurso nem nomeação: cada órgão depende de autorização própria.',
        'Se a inflação de janeiro a dezembro de 2026 ficar acima da acumulada entre julho de 2025 e junho de 2026, o limite de despesas do Executivo poderá ser ampliado por crédito adicional.',
        'Os próximos passos para acompanhar são o resultado do plenário, o decreto do salário mínimo e a sanção das leis no Diário Oficial da União.',
      ],
    },
  ],
  faq: [
    {
      question: 'O Orçamento de 2027 já está aprovado em definitivo?',
      answer:
        'Não. Depois da comissão, o texto precisa do plenário do Congresso e da sanção presidencial.',
    },
    {
      question: 'O reforço muda o valor do Bolsa Família em 2027?',
      answer:
        'O dinheiro foi pedido para pagar o reajuste já feito em 2026. O relatório não anuncia um novo aumento.',
    },
  ],
  sources: [
    {
      label:
        'Agência Senado: comissão conclui Orçamento de 2027, que será votado pelo Congresso',
      url: 'https://www12.senado.leg.br/noticias/materias/2026/12/17/comissao-conclui-orcamento-de-2027-que-sera-votado-hoje-pelo-congresso',
    },
    {
      label: 'Agência Câmara: Comissão Mista aprova Lei Orçamentária de 2027',
      url: 'https://www.camara.leg.br/noticias/1331116-comissao-mista-de-orcamento-aprova-lei-orcamentaria-de-2027-texto-sera-votado-agora-pelo-plenario-do-congresso-nacional',
    },
  ],
} as const satisfies NewsDocument;
