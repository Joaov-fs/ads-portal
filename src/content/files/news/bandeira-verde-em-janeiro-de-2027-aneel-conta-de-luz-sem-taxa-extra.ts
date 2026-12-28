import type { NewsDocument } from '../../types';

export const newsBandeiraVerdeJaneiro2027 = {
  kind: 'news',
  slug: 'bandeira-verde-em-janeiro-de-2027-aneel-conta-de-luz-sem-taxa-extra',
  title:
    'Aneel mantém bandeira verde em janeiro de 2027: conta de luz segue sem taxa extra pelo 4º mês seguido',
  description:
    'A Aneel anunciou em 23/12 a bandeira verde para janeiro de 2027: sem adicional na conta de luz. Veja o que isso significa na fatura e o que pode mudar no verão.',
  category: 'economia',
  coverImage: {
    src: '/images/news/bandeira-verde-em-janeiro-de-2027-aneel-conta-de-luz-sem-taxa-extra-foto.jpg',
    alt: 'Mãos seguram três faturas de energia elétrica dobradas, em frente a um fundo de plantas verdes.',
    caption:
      'Faturas de energia elétrica em foto de arquivo da Agência Senado, de 08/04/2025.',
    credit: 'Foto: Andressa Anholete/Agência Senado',
    license: 'CC BY 2.0',
    sourceUrl: 'https://www.flickr.com/photos/agenciasenado/54439645664/',
  },
  authorId: 'thales-xavier',
  publishedAt: '2026-12-28',
  updatedAt: '2026-12-28',
  tags: [
    'conta-de-luz',
    'bandeira-tarifaria',
    'aneel',
    'energia',
    'custo-de-vida',
  ],
  featuredCalculators: ['porcentagem'],
  inOneMinute: {
    whatHappened:
      'Na quarta-feira, 23/12/2026, a Aneel definiu a cor de janeiro para a conta de luz: verde, igual à dos três meses anteriores.',
    whatChangesForYou:
      'Quem tem fatura de energia não paga acréscimo por bandeira em janeiro. O valor da conta ainda depende do consumo, da tarifa da distribuidora e dos impostos.',
    whatComesNext:
      'A Aneel decide a cor mês a mês, com base em chuvas e reservatórios. Acompanhe o anúncio da bandeira de fevereiro, que a agência divulga antes de o mês começar.',
  },
  highlights: [
    {
      value: 'R$ 0,00',
      label: 'Adicional por bandeira',
      note: 'Não há cobrança extra por 100 kWh consumidos.',
    },
    {
      value: '2015',
      label: 'Ano em que o sistema foi criado',
      note: 'As bandeiras refletem o custo variável da geração.',
    },
    {
      value: '3 cores',
      label: 'Verde, amarela e vermelha',
      note: 'A vermelha tem dois patamares.',
    },
  ],
  sections: [
    {
      heading: 'O que a Aneel decidiu para janeiro',
      paragraphs: [
        'A Agência Nacional de Energia Elétrica (Aneel) anunciou em 23/12/2026 que a bandeira tarifária de janeiro de 2027 será verde. Isso significa que não haverá custo extra na conta de luz por causa do preço da geração de energia naquele mês.',
        'A bandeira verde está em vigor desde outubro de 2026. Com a decisão de 23/12, ela permanece em outubro, novembro, dezembro e janeiro, quatro meses seguidos sem adicional.',
        'Segundo a Aneel, o volume atual de chuvas e os níveis dos reservatórios das hidrelétricas permitem manter a bandeira verde em janeiro. Com mais água nas usinas, o sistema depende menos das termelétricas, que geram energia mais cara.',
      ],
    },
    {
      heading: 'Como funcionam as bandeiras na fatura',
      image: {
        src: '/images/news/bandeira-verde-em-janeiro-de-2027-aneel-conta-de-luz-sem-taxa-extra-detalhe.jpg',
        alt: 'Detalhe de faturas de energia elétrica seguradas por duas mãos, com quadros de informações importantes.',
        caption:
          'A bandeira aparece como um item separado na fatura de energia, em foto de arquivo da Agência Senado.',
        credit: 'Foto: Andressa Anholete/Agência Senado',
        license: 'CC BY 2.0',
        sourceUrl: 'https://www.flickr.com/photos/agenciasenado/54439645664/',
      },
      paragraphs: [
        'O sistema de bandeiras tarifárias foi criado pela Aneel em 2015 e reflete o custo variável da produção de energia. Na verde, as condições de geração são favoráveis e a tarifa não recebe acréscimo. Na amarela e na vermelha, que tem dois patamares, o custo de gerar energia está maior e a fatura leva um adicional proporcional ao consumo.',
        'Na prática, o consumidor não precisa fazer nada. A bandeira é aplicada automaticamente pela distribuidora a todos os clientes atendidos pelo sistema interligado, que cobre quase todo o país.',
        'Atenção para um ponto: bandeira verde não quer dizer conta zerada. A fatura continua somando a tarifa de energia da distribuidora, os encargos e os impostos. O que muda com a cor é apenas o adicional.',
      ],
      table: {
        caption: 'O que cada bandeira significa para a fatura',
        columns: ['Bandeira', 'Condição de geração', 'Efeito na fatura'],
        rows: [
          ['Verde (janeiro de 2027)', 'Favorável', 'Sem adicional'],
          ['Amarela', 'Menos favorável', 'Adicional por consumo'],
          [
            'Vermelha, patamares 1 e 2',
            'Custo mais alto',
            'Adicional maior por consumo',
          ],
        ],
      },
    },
    {
      heading: 'O que pode mudar nos próximos meses',
      paragraphs: [
        'A decisão vale só para janeiro. A Aneel avalia a situação todos os meses, e a cor de fevereiro dependerá das chuvas de janeiro e do nível dos reservatórios. Uma bandeira verde agora não garante verde adiante.',
        'No verão, o consumo costuma subir com ventilador e ar-condicionado. Mesmo sem adicional, uma conta com mais quilowatts-hora custa mais. Quem quiser medir o efeito de uma variação percentual na fatura pode usar a calculadora de porcentagem do portal: uma conta de R$ 200 com consumo 10% maior passa a R$ 220.',
        'Para economizar, vale conferir na fatura o consumo em kWh dos últimos meses e desligar aparelhos em espera. Essas medidas valem com qualquer bandeira.',
      ],
    },
  ],
  faq: [
    {
      question: 'Bandeira verde significa conta de luz mais barata?',
      answer:
        'Significa que não há cobrança adicional por bandeira. O valor total ainda depende do seu consumo, da tarifa da distribuidora e dos impostos.',
    },
    {
      question: 'Por que a Aneel manteve a bandeira verde em janeiro?',
      answer:
        'Segundo a agência, o volume atual de chuvas e os níveis dos reservatórios das hidrelétricas permitem manter a bandeira verde.',
    },
    {
      question: 'A bandeira de fevereiro já está definida?',
      answer:
        'Não. A Aneel decide mês a mês e divulga a cor de cada mês antes de ele começar.',
    },
  ],
  sources: [
    {
      label: 'Aneel: Ano novo começa com bandeira tarifária verde em janeiro',
      url: 'https://www.gov.br/aneel/pt-br/assuntos/noticias/2026/ano-novo-comeca-com-bandeira-tarifaria-verde-em-janeiro',
    },
    {
      label:
        'Agência Gov: Ano novo começa com bandeira tarifária verde em janeiro',
      url: 'https://agenciagov.ebc.com.br/noticias/202612/ano-novo-comeca-com-bandeira-tarifaria-verde-em-janeiro',
    },
    {
      label: 'Aneel: bandeiras tarifárias',
      url: 'https://www.gov.br/aneel/pt-br/assuntos/tarifas/bandeiras-tarifarias',
    },
  ],
} as const satisfies NewsDocument;
