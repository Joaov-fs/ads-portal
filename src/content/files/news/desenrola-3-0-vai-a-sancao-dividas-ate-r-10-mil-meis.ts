import type { NewsDocument } from '../../types';

export const newsDesenrola30VaiASancao = {
  kind: 'news',
  slug: 'desenrola-3-0-vai-a-sancao-dividas-ate-r-10-mil-meis',
  title:
    'Desenrola 3.0 vai à sanção: dívidas de até R$ 10 mil, MEIs incluídos e multa a postos mantida',
  description:
    'Congresso concluiu a MP 1.393 em 17/12. Veja quais dívidas podem entrar, o que muda para MEIs e por que ainda não há adesão aberta.',
  category: 'financas',
  coverImage: {
    src: '/images/news/desenrola-3-0-vai-a-sancao-dividas-ate-r-10-mil-meis-foto.jpg',
    alt: 'Posto de combustível anuncia pagamento em até seis vezes sem juros no cartão.',
    caption: 'Posto em Brasília com parcelamento no cartão de crédito.',
    credit: 'Foto: Pillar Pedreira/Senado Federal',
    license: 'CC BY 2.0',
    sourceUrl: 'https://www.flickr.com/photos/agenciasenado/41277478695/',
  },
  authorId: 'thales-xavier',
  publishedAt: '2026-12-17',
  updatedAt: '2026-12-17',
  tags: ['desenrola', 'dividas', 'mei', 'mp-1393', 'congresso'],
  featuredCalculators: ['porcentagem', 'contador-de-dias'],
  inOneMinute: {
    whatHappened:
      'O Congresso concluiu a votação do Desenrola 3.0, que renegocia dívidas antigas de pessoas e MEIs, e manteve as punições a postos por preço abusivo.',
    whatChangesForYou:
      'Se você tem dívida pequena atrasada há cerca de dois a quatro anos e meio, pode entrar. Mas ainda não há adesão: desconfie de quem cobra para garantir vaga.',
    whatComesNext:
      'Falta a sanção presidencial. Depois, o Conselho Monetário Nacional define juros, número de parcelas e como aderir.',
  },
  highlights: [
    {
      value: 'R$ 15 bi',
      label: 'Limite para a União comprar dívidas',
      note: 'Depende de haver recursos disponíveis.',
    },
    {
      value: '30/06/2028',
      label: 'Vigência do programa',
      note: 'Prazo previsto no texto aprovado.',
    },
    {
      value: 'R$ 200',
      label: 'Teto das contas com protesto cancelado',
      note: 'Água, esgoto, luz e gás, protestos até 05/10/2024.',
    },
  ],
  sections: [
    {
      heading: 'O que o Congresso decidiu',
      paragraphs: [
        'A Medida Provisória 1.393/2026, que cria o Desenrola 3.0, concluiu a votação no Congresso e segue para sanção do presidente da República. O Senado aprovou o texto em 16/12, depois de um acordo entre governo e oposição, mas retirou trechos sobre punições ao setor de combustíveis. Na madrugada de 17/12, a Câmara rejeitou essa mudança em votação simbólica.',
        'Com a decisão da Câmara, o texto não precisa voltar ao Senado. O que muda em relação à notícia anterior do PortalFina, publicada quando a matéria ainda aguardava os senadores, é que as duas Casas já terminaram a análise. Falta a sanção, e depois as regras práticas de funcionamento.',
        'Ainda não há adesão aberta para essa renegociação. Juros, número de parcelas e demais condições financeiras serão definidos pelo Conselho Monetário Nacional.',
      ],
    },
    {
      heading: 'Quais dívidas podem entrar',
      image: {
        src: '/images/news/desenrola-3-0-vai-a-sancao-dividas-ate-r-10-mil-meis-detalhe.jpg',
        alt: 'Placa de posto anuncia abastecimento em seis vezes no cartão.',
        caption: 'Parcelamento no cartão em posto de Brasília.',
        credit: 'Foto: Pillar Pedreira/Senado Federal',
        license: 'CC BY 2.0',
        sourceUrl: 'https://www.flickr.com/photos/agenciasenado/41457101954/',
      },
      paragraphs: [
        'O programa funciona por meio da compra de carteiras de dívidas pela União, que pode destinar até R$ 15 bilhões para isso, conforme a disponibilidade de recursos. Entram pessoas físicas e microempreendedores individuais, os MEIs.',
        'Pela regra geral, a dívida precisa ter valor original abaixo de R$ 10 mil e, em 25/09/2026, estar atrasada há mais de 720 dias e menos de 1.645 dias. Na prática, são atrasos de cerca de dois a quatro anos e meio. Uma conta vencida há um ano nessa data fica fora.',
        'O Ministério da Fazenda pode autorizar dívidas de valor maior ou com menos atraso. Os credores que participarem devem oferecer todas as dívidas do devedor que atendam aos critérios. Ficam de fora operações cobertas por fundos garantidores dos quais a União participa.',
      ],
      table: {
        caption: 'Critérios gerais do texto que vai à sanção',
        columns: ['Ponto', 'Como fica'],
        rows: [
          ['Quem', 'Pessoas físicas e MEIs'],
          ['Valor original', 'Abaixo de R$ 10 mil'],
          ['Atraso em 25/09/2026', 'Mais de 720 e menos de 1.645 dias'],
          ['Pagamento', 'À vista ou parcelado com juros'],
          ['Vigência', 'Até 30/06/2028'],
        ],
      },
    },
    {
      heading: 'Desconto: o que dá para esperar',
      paragraphs: [
        'Na seleção das propostas, têm prioridade os credores que derem os maiores descontos, respeitado um percentual mínimo de 90% sobre o valor das carteiras. O texto permite que os descontos obtidos pela União sejam repassados aos consumidores, mas o valor final de cada dívida depende da regulamentação.',
        'Veja um exemplo hipotético: se uma dívida de R$ 3.000 chegasse ao devedor com 90% de abatimento, restariam R$ 300 para quitar. Com 80%, seriam R$ 600. Nenhum dos dois cenários está garantido, e o parcelamento terá juros que ainda não foram definidos.',
        'Enquanto a regulamentação não sai, não existe inscrição, taxa de adesão nem fila de espera. Desconfie de mensagens que peçam um depósito para garantir a vaga. Vale anotar o nome do credor, o valor original e a data de vencimento de cada débito.',
      ],
    },
    {
      heading: 'Protestos pequenos, combustíveis e Gás do Povo',
      paragraphs: [
        'O texto prevê o cancelamento de protestos registrados em cartório até 05/10/2024 em alguns casos: contas de água, esgoto, energia e gás canalizado de até R$ 200, e dívidas tributárias ou não com a Fazenda Pública de até um salário mínimo. O cancelamento do protesto não apaga a dívida. Os custos de cartório ficam, em regra, limitados a 30% do valor original.',
        'Com a votação da Câmara, ficaram mantidas a possibilidade de interdição de empresas, a responsabilização de administradores e sócios e o aumento da multa conforme o ganho obtido com preço abusivo de combustível. Para postos, a faixa de multa vai de R$ 5 mil a R$ 1 milhão. Para distribuidoras e outras empresas da cadeia, de R$ 20 mil a R$ 500 milhões.',
        'A MP também prorroga o Gás do Povo até 19/11/2031, com execução dependente do Orçamento, e tira os benefícios do INSS da portabilidade automática de salários.',
      ],
    },
  ],
  faq: [
    {
      question: 'Já posso renegociar minha dívida pelo Desenrola 3.0?',
      answer:
        'Ainda não. O texto aguarda sanção e as condições de pagamento dependem de regulamentação.',
    },
    {
      question: 'MEI pode participar?',
      answer:
        'Sim. Os microempreendedores individuais foram incluídos no texto aprovado pelo Congresso.',
    },
  ],
  sources: [
    {
      label: 'Agência Senado: Desenrola 3.0 é aprovado com inclusão de MEIs',
      url: 'https://www12.senado.leg.br/noticias/materias/2026/12/16/desenrola-3-0-e-aprovado-com-inclusao-de-meis-na-renegociacao-de-dividas',
    },
    {
      label: 'CNN Brasil: Câmara rejeita mudanças do Senado e MP vai à sanção',
      url: 'https://www.cnnbrasil.com.br/politica/camara-rejeita-mudancas-do-senado-e-mp-do-desenrola-3-0-vai-a-sancao/',
    },
    {
      label:
        'O Tempo: Câmara retoma interdição por preço abusivo de combustível',
      url: 'https://www.otempo.com.br/politica/congresso/2026/12/17/camara-derruba-mudanca-do-senado-e-retoma-interdicao-por-preco-abusivo-de-combustivel-no-desenrola',
    },
  ],
} as const satisfies NewsDocument;
