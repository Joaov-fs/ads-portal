import type { NewsDocument } from '../../types';

export const newsAbono239MilPendentes = {
  kind: 'news',
  slug: 'abono-salarial-239-mil-saques-pendentes-prazo-termina-em-30-12-r-263-milhoes',
  title:
    'Abono Salarial 2026: 239 mil saques pendentes somam R$ 263 milhões; prazo termina em 30/12',
  description:
    'O Abono Salarial 2026 pode ser sacado até 30/12. Faltam 239.683 pagamentos na Caixa e no Banco do Brasil, mas perder o prazo não elimina o direito.',
  category: 'beneficios',
  coverImage: {
    src: '/images/news/abono-salarial-239-mil-saques-pendentes-prazo-termina-em-30-12-r-263-milhoes-foto.jpg',
    alt: 'Fachada do edifício-sede da Caixa Econômica Federal, em Brasília, com a placa do banco em primeiro plano.',
    credit: 'Foto: Pedro França/Agência Senado',
    license: 'CC BY-SA 4.0',
    sourceUrl: 'https://www.flickr.com/photos/agenciasenado/55489874840/',
  },
  authorId: 'sara-souza',
  publishedAt: '2026-12-29',
  updatedAt: '2026-12-29',
  tags: ['abono-salarial', 'pis-pasep', 'caixa', 'beneficios', 'trabalho'],
  featuredCalculators: ['pis'],
  inOneMinute: {
    whatHappened:
      'O Ministério do Trabalho e Emprego informou, em levantamento de 21/12, que parte dos trabalhadores ainda não retirou o abono do ano-base 2024.',
    whatChangesForYou:
      'Quem tem direito e não sacou deve retirar o dinheiro até o fim do calendário. Passado o prazo, o valor não some, mas o caminho para receber fica mais lento.',
    whatComesNext:
      'Consulte a situação na Carteira de Trabalho Digital ou no portal gov.br e procure a Caixa (PIS) ou o Banco do Brasil (Pasep) antes de 30/12.',
  },
  highlights: [
    {
      value: '99,11%',
      label: 'Das ordens de pagamento já pagas',
      note: 'Sobram 0,89% do total emitido.',
    },
    {
      value: '26,63 mi',
      label: 'Pagamentos já efetuados',
      note: 'De 26,87 milhões de ordens emitidas.',
    },
    {
      value: 'R$ 2.766',
      label: 'Média mensal máxima no ano-base 2024',
      note: 'Quem recebeu mais que isso fica fora.',
    },
    {
      value: '5 anos',
      label: 'Prazo de prescrição do valor',
      note: 'Contado da primeira disponibilização.',
    },
  ],
  sections: [
    {
      heading: 'Quantos trabalhadores ainda não sacaram o abono',
      image: {
        src: '/images/news/abono-salarial-239-mil-saques-pendentes-prazo-termina-em-30-12-r-263-milhoes-detalhe.jpg',
        alt: 'Placa azul da Caixa Econômica Federal na entrada do edifício-sede, com a fachada de vidro e concreto ao fundo.',
        caption:
          'A Caixa paga o abono de quem tem PIS; o Banco do Brasil paga o de quem tem Pasep. Foto da sede da Caixa, em Brasília, em 2026.',
        credit: 'Foto: Pedro França/Agência Senado',
        license: 'CC BY-SA 4.0',
        sourceUrl: 'https://www.flickr.com/photos/agenciasenado/55489874840/',
      },
      paragraphs: [
        'Segundo o levantamento do Ministério do Trabalho e Emprego (MTE) com dados de 21/12, 239.683 pagamentos do Abono Salarial 2026 ainda estavam pendentes de saque. Juntos, eles somam cerca de R$ 263,3 milhões, que continuam disponíveis na Caixa Econômica Federal e no Banco do Brasil.',
        'O número é pequeno diante do total. Foram emitidas 26.873.350 ordens de pagamento, no valor de R$ 33,42 bilhões, entre o ano-base 2024 e as revisões feitas depois. Já foram pagas 26.633.667 ordens, ou R$ 33,16 bilhões. Isso significa que mais de 99% do abono já chegou a quem tem direito, e o que resta está concentrado em quem ainda não procurou o dinheiro.',
        'Os maiores volumes de pendências estão nos estados mais populosos: São Paulo tem 33.344 pagamentos a sacar, Minas Gerais tem 31.940 e o Rio de Janeiro tem 19.965. Só esses três estados reúnem 85.249 saques parados, mais de um terço do total do país.',
        'O prazo final para retirar o valor do calendário de 2026 é 30/12.',
      ],
    },
    {
      heading: 'Quanto o trabalhador recebe e quem tem direito',
      paragraphs: [
        'O valor do abono é proporcional ao tempo trabalhado no ano-base. Em 2026, ele vai de R$ 136,00 a R$ 1.621,00. O máximo, que corresponde a um salário mínimo vigente em 2026, é pago a quem trabalhou com carteira assinada os 12 meses do ano-base 2024. Cada mês trabalhado vale cerca de um doze avos do total.',
        'Como exemplo de conta: um trabalhador que teve 6 meses de vínculo formal em 2024 recebe cerca de R$ 810,50 (R$ 1.621,00 dividido por 12, vezes 6). Quem trabalhou 3 meses recebe cerca de R$ 405,25. A calculadora de PIS/Pasep do portal faz essa conta com os meses informados.',
        'Têm direito quem cumpre os quatro requisitos: PIS/Pasep cadastrado há pelo menos cinco anos, contados do primeiro vínculo com empregador contribuinte; remuneração média mensal de até R$ 2.766,00 no ano-base 2024; pelo menos 30 dias de atividade remunerada no ano, consecutivos ou não; e dados corretamente informados pelo empregador no eSocial.',
        'Quem já teve o direito reconhecido não precisa fazer novo requerimento. O pagamento depende apenas de o trabalhador retirar o valor pelos canais da Caixa ou do Banco do Brasil.',
      ],
      table: {
        caption: 'Exemplo de valor proporcional do abono em 2026',
        columns: ['Meses trabalhados em 2024', 'Valor aproximado'],
        rows: [
          ['3 meses', 'R$ 405,25'],
          ['6 meses', 'R$ 810,50'],
          ['9 meses', 'R$ 1.215,75'],
          ['12 meses', 'R$ 1.621,00'],
        ],
      },
    },
    {
      heading: 'Como consultar e onde sacar até 30/12',
      paragraphs: [
        'A consulta é feita no aplicativo Carteira de Trabalho Digital, no caminho Benefícios e depois Abono Salarial, ou no portal gov.br. A tela mostra se o trabalhador está habilitado, o valor, a data de pagamento e a instituição financeira responsável. A Central Alô Trabalho, pelo telefone 158, também atende dúvidas.',
        'Quem tem PIS recebe pela Caixa. O valor é depositado de forma prioritária em conta corrente, poupança ou Conta Digital, ou na poupança social digital, movimentada pelo aplicativo Caixa Tem. Quem não tem conta pode sacar em agências, casas lotéricas, autoatendimento e correspondentes Caixa Aqui.',
        'Quem tem Pasep recebe pelo Banco do Brasil, que credita o valor em conta e também permite TED ou Pix. Quem não recebeu por crédito em conta deve procurar o atendimento presencial do banco.',
      ],
    },
    {
      heading: 'O que acontece se o prazo passar',
      paragraphs: [
        'O MTE informa que o encerramento do calendário anual não implica perda automática do direito ao abono. As ordens de pagamento que não forem efetivadas são devolvidas pelas instituições financeiras, e o trabalhador pode buscar a regularização dentro do prazo de prescrição, que é de cinco anos contados da primeira disponibilização do valor, conforme a Resolução Codefat/MTE nº 1.032, de 16/12/2025.',
        'Na prática, deixar para depois traz atraso e burocracia. Por isso, quem sabe que tem o benefício deve sacar até 30/12. Quem não conseguir pode procurar uma Superintendência Regional do Trabalho e Emprego para pedir orientação sobre como receber o valor devolvido.',
      ],
    },
  ],
  faq: [
    {
      question: 'Até quando posso sacar o Abono Salarial 2026?',
      answer:
        'O prazo final do calendário de 2026 é 30/12. Quem não sacar até lá não perde o direito automaticamente, mas precisará buscar a regularização dentro do prazo de prescrição de cinco anos.',
    },
    {
      question: 'Como saber se tenho abono a receber?',
      answer:
        'Abra o aplicativo Carteira de Trabalho Digital, entre em Benefícios e depois em Abono Salarial, ou acesse o portal gov.br. O Alô Trabalho, no 158, também informa a situação.',
    },
    {
      question: 'Quem paga o abono: Caixa ou Banco do Brasil?',
      answer:
        'A Caixa paga o abono de quem é inscrito no PIS, e o Banco do Brasil paga o de quem é do Pasep. O valor, em 2026, varia de R$ 136,00 a R$ 1.621,00, conforme os meses trabalhados.',
    },
  ],
  sources: [
    {
      label:
        'Agência Gov: Abono Salarial, R$ 263,3 milhões ainda estão disponíveis para saque',
      url: 'https://agenciagov.ebc.com.br/noticias/202612/abono-salarial-r-263-3-milhoes-ainda-estao-disponiveis-para-saque',
    },
    {
      label:
        'Ministério do Trabalho e Emprego: Mais de R$ 263 milhões do Abono Salarial 2026 ainda estão disponíveis para saque',
      url: 'https://www.gov.br/trabalho-e-emprego/pt-br/noticias-e-conteudo/2026/dezembro/mais-de-r-263-milhoes-do-abono-salarial-2026-ainda-estao-disponiveis-para-saque',
    },
    {
      label: 'Ministério do Trabalho e Emprego: Abono Salarial',
      url: 'https://www.gov.br/trabalho-e-emprego/pt-br/servicos/trabalhador/abono-salarial',
    },
    {
      label: 'Caixa: Abono Salarial',
      url: 'https://www.caixa.gov.br/beneficios-trabalhador/abono-salarial/Paginas/default.aspx',
    },
  ],
} as const satisfies NewsDocument;
