import type { NewsDocument } from '../../types';

export const newsPib3oTrimestreAgendaSemana2026 = {
  kind: 'news',
  slug: 'pib-3o-trimestre-sai-em-2-12-as-9h-bradesco-projeta-queda-de-0-2',
  title:
    'PIB do 3º trimestre sai em 2/12 às 9h e Bradesco projeta queda de 0,2%: veja a agenda da semana',
  description:
    'O IBGE divulga o PIB do 3º trimestre em 2/12, às 9h. Veja a projeção de queda de 0,2%, o Caged, o Focus e a produção industrial da semana.',
  category: 'mercado',
  coverImage: {
    src: '/images/news/pib-3o-trimestre-sai-em-2-12-as-9h-bradesco-projeta-queda-de-0-2.jpg',
    alt: 'Ficha da agenda da semana com PIB do 3º trimestre em 2/12, às 9h, projeção de menos 0,2% e produção industrial em 3/12, ao lado de calendário de dezembro com o dia 2 marcado.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'sara-souza',
  publishedAt: '2026-11-29',
  updatedAt: '2026-11-29',
  tags: ['pib', 'ibge', 'caged', 'focus', 'selic', 'agenda', 'mercado'],
  featuredCalculators: ['porcentagem', 'cdb-liquido', 'tesouro-selic'],
  highlights: [
    {
      value: '2/12, 9h',
      label: 'PIB do 3º trimestre',
      note: 'Divulgação do IBGE, na quarta-feira.',
    },
    {
      value: '-0,2%',
      label: 'Projeção do Bradesco',
      note: 'Queda frente ao 2º trimestre de 2026.',
    },
    {
      value: '100 mil',
      label: 'Vagas esperadas no Caged',
      note: 'Em setembro foram 121.305.',
    },
    {
      value: '+0,5%',
      label: 'Produção industrial esperada',
      note: 'Dado de outubro, em 3/12.',
    },
  ],
  sections: [
    {
      heading: 'O que sai nesta semana e por que o PIB é o centro',
      paragraphs: [
        'O Instituto Brasileiro de Geografia e Estatística (IBGE) divulga o Produto Interno Bruto (PIB) do 3º trimestre de 2026 na quarta-feira, 2 de dezembro, às 9h. O PIB soma tudo o que o país produz em bens e serviços em um período e mostra se a economia está crescendo ou encolhendo.',
        'Segundo o calendário econômico publicado pelo InfoMoney em 29/11, a expectativa é de retração de 0,2% frente ao 2º trimestre. A mesma projeção aparece atribuída ao Bradesco em outra matéria publicada no mesmo dia. É uma estimativa de instituição financeira, não o resultado oficial, e o número do IBGE pode ficar acima ou abaixo dela.',
        'A semana tem outros dados que ajudam a montar o quadro: o Caged e o boletim Focus na segunda-feira, a produção industrial na quinta e a balança comercial na sexta.',
      ],
      table: {
        caption: 'Agenda econômica de 30/11 a 4/12 (horário de Brasília)',
        columns: ['Dia', 'Indicador', 'O que esperar'],
        rows: [
          ['30/11', 'Boletim Focus, às 8h25', 'Projeções semanais do mercado'],
          ['30/11', 'Caged de outubro', 'Expectativa de 100 mil vagas formais'],
          ['1º/12', 'PMI da indústria (S&P Global)', 'Às 10h'],
          ['2/12', 'PIB do 3º trimestre, às 9h', 'Projeção de queda de 0,2%'],
          [
            '3/12',
            'Produção industrial de outubro, às 9h',
            'Expectativa de alta de 0,5% sobre setembro',
          ],
          ['4/12', 'Balança comercial de novembro, às 15h', 'Saldo do mês'],
        ],
      },
    },
    {
      heading: 'Por que o mercado espera queda no trimestre',
      image: {
        src: '/images/news/pib-3o-trimestre-sai-em-2-12-as-9h-bradesco-projeta-queda-de-0-2-detalhe.jpg',
        alt: 'Detalhe da ficha com PIB do 3º trimestre em 2/12, horário de 9h, projeção de menos 0,2% e produção industrial em 3/12.',
        caption: 'Os números da semana, com o PIB em 2 de dezembro de 2026.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'As análises citadas apontam o efeito dos juros altos sobre a atividade e a perda de fôlego na indústria e nos serviços. A Selic está em 13,75% ao ano desde a reunião do Copom de 4/11, e crédito mais caro costuma segurar compras a prazo, investimento e produção com alguma defasagem.',
        'Nas projeções por setor do Itaú, que constam do calendário do InfoMoney, o trimestre teria queda de 0,1% na indústria e de 1,7% na agropecuária, enquanto os serviços cresceriam 0,4%, o consumo das famílias 0,1% e o investimento 1,1%. Ou seja, o resultado final depende do peso de cada setor, e por isso a conta total pode fechar perto de zero.',
        'Vale lembrar que o mercado de trabalho segue com vagas sendo abertas. Em setembro, o Caged registrou 121.305 empregos formais, e a expectativa para outubro é de 100 mil, 21.305 a menos. Emprego em alta e PIB em queda podem aparecer juntos, porque o PIB mede a produção e o Caged mede contratações.',
      ],
    },
    {
      heading: 'O que um PIB negativo muda no seu bolso',
      paragraphs: [
        'Para entender a escala: uma queda de 0,2% equivale a R$ 99,80 produzidos no 3º trimestre para cada R$ 100,00 produzidos no 2º trimestre. A diferença parece pequena, e é por isso que o dado é acompanhado junto com emprego, renda e crédito.',
        'O efeito direto para o cidadão é indireto. Um PIB fraco pode alimentar o debate sobre o ritmo dos juros, mas quem decide a Selic é o Copom, que olha inflação, expectativas e atividade. Enquanto a taxa continua em 13,75%, a renda fixa segue rendendo bem: um CDB a 100% do CDI em R$ 10.000 por 12 meses rende cerca de R$ 1.126 líquidos, em conta simplificada com CDI de 13,65% e IR de 17,5%, e o Tesouro Selic acompanha a taxa básica.',
        'Para o consumidor que tem dívida, o recado é o oposto: enquanto o juro básico fica alto, o crédito pessoal e o cartão seguem caros, e vale comparar o custo total antes de parcelar.',
        'Uma ressalva importante: queda do PIB em um trimestre não significa recessão. O termo técnico costuma exigir quedas em trimestres seguidos, e o dado de 2 de dezembro mostra apenas o 3º trimestre. Confira o número oficial do IBGE na quarta-feira, que pode divergir das projeções citadas aqui.',
      ],
    },
  ],
  faq: [
    {
      question: 'Quando o IBGE divulga o PIB do 3º trimestre de 2026?',
      answer:
        'Na quarta-feira, 2 de dezembro, às 9h, segundo o calendário econômico da semana publicado pelo InfoMoney, com horário de Brasília.',
    },
    {
      question: 'A queda de 0,2% já é um resultado oficial?',
      answer:
        'Não. É uma projeção citada pelo mercado, atribuída ao Bradesco. O número oficial é o que o IBGE divulgar em 2/12.',
    },
    {
      question: 'PIB negativo significa que o país entrou em recessão?',
      answer:
        'Não necessariamente. Um único trimestre de queda não costuma ser chamado de recessão técnica, que pede quedas em trimestres seguidos.',
    },
  ],
  sources: [
    {
      label: 'IBGE: calendário de divulgações dos indicadores conjunturais',
      url: 'https://www.ibge.gov.br/calendario/conjunturais.html',
    },
    {
      label: 'IBGE: Contas Nacionais Trimestrais (PIB)',
      url: 'https://www.ibge.gov.br/estatisticas/economicas/industria/9300-contas-nacionais-trimestrais.html',
    },
    {
      label:
        'InfoMoney: calendário econômico da semana, PIB no Brasil e emprego nos EUA são destaques',
      url: 'https://www.infomoney.com.br/mercados/calendario-economico-da-semana-pib-no-brasil-e-emprego-nos-eua-sao-destaques/',
    },
    {
      label: 'Banco Central do Brasil: boletim Focus',
      url: 'https://www.bcb.gov.br/publicacoes/focus',
    },
  ],
} as const satisfies NewsDocument;
