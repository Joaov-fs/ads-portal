import type { NewsDocument } from '../../types';

export const newsGasolinaDesoneracaoJaneiro2027 = {
  kind: 'news',
  slug: 'gasolina-desoneracao-ate-31-1-desconto-cai-de-r-0-89-para-r-0-79-por-litro',
  title:
    'Gasolina segue com desoneração até 31/1, mas o desconto cai de R$ 0,89 para R$ 0,79 por litro',
  description:
    'Decreto publicado em 31/12 prorroga a desoneração até 31/1, reduz o benefício da gasolina em R$ 0,10 por litro e mantém o etanol sem PIS/Pasep e Cofins.',
  category: 'economia',
  coverImage: {
    src: '/images/news/gasolina-desoneracao-ate-31-1-desconto-cai-de-r-0-89-para-r-0-79-por-litro-foto.jpg',
    alt: 'Frentista segura o bico da bomba de combustível no tanque de um carro branco em um posto de Brasília.',
    credit: 'Foto: Edilson Rodrigues/Agência Senado',
    license: 'CC BY 2.0',
    sourceUrl: 'https://www.flickr.com/photos/agenciasenado/52295579365/',
  },
  authorId: 'sara-souza',
  publishedAt: '2026-12-31',
  updatedAt: '2026-12-31',
  tags: ['gasolina', 'etanol', 'combustiveis', 'pis-cofins', 'decreto'],
  featuredCalculators: ['porcentagem'],
  inOneMinute: {
    whatHappened:
      'O governo federal publicou no Diário Oficial de 31/12 um decreto que estende a desoneração dos combustíveis até o fim de janeiro, com benefício menor na gasolina.',
    whatChangesForYou:
      'No posto, a diferença estimada é de poucos centavos por litro e não é repasse obrigatório: o preço final segue o ICMS, o etanol anidro, o frete e a margem de cada revenda.',
    whatComesNext:
      'Sem novo ato, a regra termina em 31/1. A ANP divulga toda semana o preço médio, e é ali que o leitor confere se o desconto menor chegou à bomba.',
  },
  highlights: [
    {
      value: 'R$ 1,78 bi',
      label: 'Custo fiscal do decreto',
      note: 'Antes, o custo estimado era de R$ 2 bilhões.',
    },
    {
      value: '68%',
      label: 'Gasolina A na mistura',
      note: 'Base da conta do portal para o efeito por litro vendido.',
    },
    {
      value: '31 dias',
      label: 'Duração da regra em janeiro',
      note: 'De 1º a 31 de janeiro de 2027.',
    },
  ],
  sections: [
    {
      heading: 'O que muda na gasolina e no etanol em janeiro',
      paragraphs: [
        'O decreto foi publicado no Diário Oficial da União desta quinta-feira, 31/12, e vale a partir de 1º de janeiro de 2027. Ele mantém a desoneração sobre a gasolina até 31/1, mas reduz o benefício de R$ 0,89 para R$ 0,79 por litro de gasolina A, a parte derivada de petróleo vendida antes da mistura com etanol anidro. A redução é de R$ 0,10 por litro.',
        'Segundo a cobertura da imprensa, o PIS/Pasep e a Cofins voltam a ser cobrados parcialmente na gasolina, com alíquotas que somam cerca de R$ 0,10 por litro. A Agência Brasil informa que o desconto passa a ser de 79 centavos, contra os 89 centavos anteriores.',
        'O etanol hidratado segue com os tributos zerados, sem mudança, até 31/1. O impacto fiscal estimado caiu de R$ 2 bilhões para R$ 1,78 bilhão no período.',
        'Esta é a continuação das prorrogações anteriores do pacote anunciado em outubro. A última, pelo Decreto 13.200, terminava hoje, 31/12. O que mudou desde a notícia anterior do portal é que o governo renovou o prazo, mas com desconto menor na gasolina.',
      ],
      table: {
        caption: 'Gasolina e etanol de 1º a 31/1',
        columns: ['Item', 'Situação em janeiro'],
        rows: [
          ['Benefício na gasolina A', 'R$ 0,79 por litro (antes, R$ 0,89)'],
          ['Etanol hidratado', 'tributos federais zerados, sem mudança'],
          ['Validade', 'até 31/1/2027'],
          ['Custo estimado', 'R$ 1,78 bilhão (antes, R$ 2 bilhões)'],
        ],
      },
    },
    {
      heading: 'Quanto pesa no tanque: a conta do motorista',
      image: {
        src: '/images/news/gasolina-desoneracao-ate-31-1-desconto-cai-de-r-0-89-para-r-0-79-por-litro-detalhe.jpg',
        alt: 'Frentista em silhueta abastece um carro em um posto de combustível de Brasília.',
        caption:
          'Posto de combustível em Brasília: o preço na bomba depende de vários fatores além dos tributos federais.',
        credit: 'Foto: Edilson Rodrigues/Agência Senado',
        license: 'CC BY 2.0',
        sourceUrl: 'https://www.flickr.com/photos/agenciasenado/52294108232/',
      },
      paragraphs: [
        'A gasolina vendida no posto leva uma mistura de etanol anidro. Pela proporção usada pelo portal em notícias anteriores, de 68% de gasolina A, a redução de R$ 0,10 por litro equivale a cerca de R$ 0,068 por litro vendido (R$ 0,10 x 68%).',
        'Em um tanque de 50 litros, a diferença estimada é de R$ 3,40. Quem abastece 200 litros por mês teria R$ 13,60 a mais, se todo o corte chegasse ao preço. A conta é uma estimativa do portal, não um valor fixado pelo governo.',
        'As fontes consultadas são claras: o decreto não define o preço na bomba, e a queda do benefício não significa que a gasolina ficará exatamente R$ 0,10 mais cara. Refinaria, distribuidora, ICMS estadual, frete e margem do posto também entram na conta.',
      ],
      table: {
        caption:
          'Efeito estimado da redução de R$ 0,10 por litro de gasolina A',
        columns: ['Consumo', 'Efeito estimado'],
        rows: [
          ['30 litros', 'R$ 2,04'],
          ['50 litros', 'R$ 3,40'],
          ['200 litros', 'R$ 13,60'],
        ],
      },
    },
    {
      heading: 'Como conferir o preço no posto em janeiro',
      paragraphs: [
        'A ANP divulga toda semana a pesquisa de preços nos postos. Compare a média nacional de janeiro com a da última semana de dezembro para ver se houve repasse. Se a gasolina estava em R$ 6,45 por litro e passar a R$ 6,52, a variação é de cerca de 1,1%; a calculadora de porcentagem do portal faz essa conta.',
        'Em carro flex, a regra prática é dividir o preço do etanol pelo da gasolina: resultado abaixo de 0,70 costuma favorecer o etanol. Como o etanol hidratado segue sem PIS/Pasep e Cofins, a relação entre os dois combustíveis pode mudar um pouco em janeiro.',
        'O decreto não garante o benefício depois de 31/1. Cada extensão depende de novo ato do governo.',
      ],
    },
  ],
  faq: [
    {
      question: 'A gasolina vai subir R$ 0,10 por litro em janeiro?',
      answer:
        'Não necessariamente. O benefício caiu R$ 0,10 por litro de gasolina A, mas o preço na bomba depende de ICMS, etanol anidro, frete e margens. Na gasolina vendida no posto, o efeito estimado é menor, de cerca de R$ 0,07 por litro.',
    },
    {
      question: 'E o etanol?',
      answer:
        'O etanol hidratado segue com os tributos federais zerados até 31/1, sem mudança, segundo a cobertura do decreto.',
    },
    {
      question: 'Até quando vale a regra?',
      answer:
        'Até 31 de janeiro de 2027. Depois dessa data, a continuidade depende de um novo ato do governo.',
    },
  ],
  sources: [
    {
      label:
        'Agência Brasil: Gasolina segue desonerada em janeiro, mas com desconto menor',
      url: 'https://agenciabrasil.ebc.com.br/radioagencia-nacional/economia/audio/2026-12/gasolina-segue-desonerada-em-janeiro-mas-com-desconto-menor',
    },
    {
      label:
        'Tribuna do Sertão: Decreto mantém desoneração do etanol e reduz benefício tributário da gasolina em janeiro',
      url: 'https://www.tribunadosertao.com.br/economia/2026/12/31/1056951-decreto-mantem-desoneracao-do-etanol-e-reduz-beneficio-tributario-da-gasolina-em-janeiro',
    },
    {
      label:
        'GCMais: Governo prorroga desoneração da gasolina até janeiro, mas reduz benefício por litro',
      url: 'https://gcmais.com.br/noticias/2026/12/31/governo-prorroga-desoneracao-da-gasolina-ate-janeiro-mas-reduz-beneficio-por-litro',
    },
    {
      label: 'ANP: preços de combustíveis',
      url: 'https://www.gov.br/anp/pt-br/assuntos/precos-e-defesa-da-concorrencia/precos',
    },
  ],
} as const satisfies NewsDocument;
