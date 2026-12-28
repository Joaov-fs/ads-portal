import type { NewsDocument } from '../../types';

export const newsCbsCartilhaReceitaCashback = {
  kind: 'news',
  slug: 'cbs-cartilha-receita-cashback-100-gas-luz-sem-cadastro',
  title:
    'Cartilha da Receita sobre a CBS: cashback de 100% no gás e na luz é automático e sem cadastro',
  description:
    'Receita publica cartilha: CBS padrão de 10,4% em 2027, devolução de 100% no gás e na luz para o CadÚnico e aviso de golpe com links de cadastro.',
  category: 'beneficios',
  coverImage: {
    src: '/images/news/cbs-cartilha-receita-cashback-100-gas-luz-sem-cadastro-foto.jpg',
    alt: 'Mãos seguram contas de luz impressas.',
    caption:
      'Contas de luz: a CBS terá devolução automática para famílias de baixa renda.',
    credit: 'Foto: Andressa Anholete/Agência Senado',
    license: 'CC BY 2.0',
    sourceUrl: 'https://www.flickr.com/photos/agenciasenado/54439645664/',
  },
  authorId: 'thales-xavier',
  publishedAt: '2026-12-19',
  updatedAt: '2026-12-19',
  tags: ['cbs', 'cashback', 'reforma-tributaria', 'cadunico', 'golpes'],
  featuredCalculators: ['porcentagem'],
  inOneMinute: {
    whatHappened:
      'A Receita publicou perguntas e respostas sobre a CBS, o tributo que substitui PIS e Cofins em janeiro de 2027, para tirar dúvidas e desmentir boatos.',
    whatChangesForYou:
      'Se sua família está no CadÚnico dentro da regra de renda, a devolução vem sozinha: basta pedir nota com CPF. Link que cobra cadastro ou taxa é golpe.',
    whatComesNext:
      'A primeira devolução sai em abril de 2027, sobre as compras de janeiro a março, em geral como desconto na conta de luz, água ou telefone.',
  },
  highlights: [
    {
      value: '10,4%',
      label: 'CBS padrão em 2027',
      note: 'A referência é 10,5%, com 0,1 ponto a menos em 2027 e 2028.',
    },
    {
      value: '26,5%',
      label: 'Teto de CBS e IBS juntos',
      note: 'Vale em 2033, com o sistema completo. Não é a alíquota de 2027.',
    },
  ],
  sections: [
    {
      heading: 'O que a Receita Federal explicou na cartilha',
      paragraphs: [
        'A Receita Federal publicou em 18/12 uma cartilha de perguntas e respostas sobre a CBS, a Contribuição sobre Bens e Serviços que entra em vigor em 1º/1/2027 e substitui o PIS e a Cofins. O material, divulgado pelo Ministério da Fazenda, tenta responder às dúvidas mais comuns e desmentir boatos que circulam sobre a reforma tributária.',
        'Segundo a cartilha, a alíquota de referência da CBS, fixada pelo Senado, é de 10,5%. Em 2027 e 2028 a CBS fica 0,1 ponto percentual menor, para dar espaço ao IBS, cobrado a 0,1% nesses dois anos. Por isso, a alíquota padrão da CBS em 2027 é de 10,4%. O IPI passa a ter alíquota zero para quase todos os produtos.',
        'Os alimentos da Cesta Básica Nacional, como arroz e feijão, têm alíquota zero de CBS e de IBS. A lista está na lei, produto por produto. Saúde e educação têm as alíquotas reduzidas em 60%, assim como os medicamentos que não estão na lista de alíquota zero.',
      ],
    },
    {
      heading: 'Como funciona o cashback para famílias de baixa renda',
      image: {
        src: '/images/news/cbs-cartilha-receita-cashback-100-gas-luz-sem-cadastro-detalhe.jpg',
        alt: 'Mãos seguram uma conta de luz.',
        caption: 'Conta de energia elétrica.',
        credit: 'Foto: Andressa Anholete/Agência Senado',
        license: 'CC BY 2.0',
        sourceUrl: 'https://www.flickr.com/photos/agenciasenado/54439703923/',
      },
      paragraphs: [
        'O cashback devolve parte da CBS paga por famílias inscritas no Cadastro Único (CadÚnico) com renda mensal de até meio salário mínimo por pessoa. A devolução é de 100% da CBS paga no botijão de gás de até 13 kg e nas contas de luz, água, esgoto, gás canalizado e telecomunicações. Nas demais compras, a devolução é de 20%.',
        'A cartilha afirma que a inclusão é automática, sem cadastro. Para que o cálculo seja feito, é preciso pedir a nota fiscal com o CPF de alguém da família. A primeira devolução ocorrerá em abril de 2027, em relação ao trimestre de janeiro a março.',
        'No caso de luz, água, celular e gás, a devolução é trimestral e, em regra, vem como desconto na conta. Se o sistema da concessionária não estiver pronto, a devolução será feita por depósito. Tem direito quem cumpre os requisitos, e a cartilha não traz outro teto de renda além de meio salário mínimo por pessoa.',
      ],
      table: {
        caption: 'Cashback da CBS segundo a cartilha',
        columns: ['Compra', 'Devolução da CBS paga'],
        rows: [
          ['Botijão de gás de até 13 kg', '100%'],
          ['Luz, água, esgoto, gás canalizado e telecomunicações', '100%'],
          ['Demais compras', '20%'],
        ],
      },
    },
    {
      heading: 'Quanto representa na prática',
      paragraphs: [
        'Os números abaixo são exemplos para entender a conta, e não valores oficiais de uma compra específica. Em uma venda com valor-base de R$ 100,00, a CBS padrão de 10,4% soma R$ 10,40 e o IBS de 0,1% soma R$ 0,10, um total de R$ 10,50 em 2027, sem considerar reduções de alíquota que alguns produtos têm.',
        'Se uma família do CadÚnico dentro da regra pagasse R$ 30,00 de CBS em compras que não são gás nem serviços essenciais num trimestre, a devolução de 20% seria de R$ 6,00. Já se houvesse R$ 8,00 de CBS embutida em contas de luz no mesmo período, a devolução de 100% seria de R$ 8,00. O valor real depende do que cada nota fiscal ou conta registrar.',
        'Como a devolução só ocorre se a nota fiscal sair com o CPF de alguém da família, vale pedir o documento fiscal com o CPF nas compras. O desconto na conta de luz, água e telefone depende de cada concessionária.',
      ],
    },
    {
      heading: 'Os boatos e golpes que a cartilha desmente',
      paragraphs: [
        'A cartilha diz que a cobrança de cashback por link é golpe. Segundo o texto, não existe cadastro nem taxa: quem tem direito entra automaticamente. Também alerta para cuidado com mensagens que pedem senha, dados bancários ou pagamento em nome da Receita Federal.',
        'Outro boato desmentido é o de que a CBS incidiria sobre Pix ou salário. De acordo com o documento, o tributo incide sobre a venda de bens e serviços, e não sobre transferências de dinheiro. E o número de 26,5% não é a alíquota de 2027: é o teto da soma de CBS e IBS quando o sistema estiver completo, em 2033.',
        'Para quem empreende, a cartilha informa que o MEI segue pagando o valor fixo mensal no DAS e que o nanoempreendedor não paga CBS nem IBS. As empresas do Simples Nacional continuam no regime, com a opção de pagar a CBS e o IBS fora do DAS.',
      ],
    },
  ],
  faq: [
    {
      question: 'Preciso me cadastrar para receber o cashback da CBS?',
      answer:
        'Não. A cartilha diz que a inclusão é automática para famílias do CadÚnico dentro da regra. Qualquer link que peça cadastro ou taxa é golpe.',
    },
    {
      question: 'Quando sai a primeira devolução?',
      answer:
        'Em abril de 2027, referente ao trimestre de janeiro a março, segundo a cartilha da Receita Federal.',
    },
    {
      question: 'A CBS vai incidir sobre Pix e salário?',
      answer:
        'Não. A cartilha afirma que a CBS incide sobre a venda de bens e serviços, e não sobre transferências de dinheiro nem sobre salário.',
    },
  ],
  sources: [
    {
      label:
        'Ministério da Fazenda: Cartilha da Receita Federal tira dúvidas sobre a CBS e desmonta boatos',
      url: 'https://www.gov.br/fazenda/pt-br/assuntos/noticias/2026/dezembro/cartilha-da-receita-federal-tira-duvidas-sobre-a-cbs-e-desmonta-boatos-sobre-a-reforma-tributaria',
    },
    {
      label: 'Receita Federal: Reforma Tributária',
      url: 'https://www.gov.br/receitafederal/reforma-tributaria',
    },
    {
      label: 'Lei Complementar 214/2025',
      url: 'https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp214.htm',
    },
  ],
} as const satisfies NewsDocument;
