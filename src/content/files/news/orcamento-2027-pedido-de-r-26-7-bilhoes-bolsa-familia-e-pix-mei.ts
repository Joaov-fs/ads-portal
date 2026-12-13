import type { NewsDocument } from '../../types';

export const newsOrcamento2027Pedido267Bilhoes = {
  kind: 'news',
  slug: 'orcamento-2027-pedido-de-r-26-7-bilhoes-bolsa-familia-e-pix-mei',
  title:
    'Orçamento 2027: governo pede R$ 26,7 bi a mais para Bolsa Família, Desenrola, Pé-de-Meia e Pix MEI',
  description:
    'Pedido enviado ao Congresso soma R$ 26,7 bi ao Orçamento de 2027, sendo R$ 16,7 bi ao Bolsa Família. Comissão vota o texto em 16/12.',
  category: 'politica',
  coverImage: {
    src: '/images/news/orcamento-2027-pedido-de-r-26-7-bilhoes-bolsa-familia-e-pix-mei.jpg',
    alt: 'Ilustração com documento do pedido ao Orçamento de 2027, calendário de dezembro com os dias 16 e 17 marcados, calculadora e moedas.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'sara-souza',
  publishedAt: '2026-12-12',
  updatedAt: '2026-12-12',
  tags: ['orcamento', 'congresso', 'bolsa-familia', 'mei', 'desenrola'],
  featuredCalculators: ['bolsa-familia', 'porcentagem'],
  highlights: [
    {
      value: 'R$ 26,7 bi',
      label: 'Valor pedido a mais para 2027',
      note: 'Ainda depende da aprovação do Congresso.',
    },
    {
      value: 'R$ 16,7 bi',
      label: 'Parte destinada ao Bolsa Família',
      note: 'É o maior item do pedido.',
    },
    {
      value: 'R$ 777',
      label: 'Benefício médio por família',
      note: 'Antes da correção, a média era de R$ 675.',
    },
    {
      value: '16/12',
      label: 'Votação prevista na comissão',
      note: 'No plenário do Congresso, até 17/12.',
    },
  ],
  sections: [
    {
      heading: 'O que o governo pediu ao Congresso',
      paragraphs: [
        'O governo enviou à Comissão Mista de Orçamento (CMO) um pedido para mudar o projeto do Orçamento de 2027 e acrescentar R$ 26,7 bilhões a quatro programas. A proposta foi noticiada em 11/12 e é assinada pelo ministro do Planejamento e Orçamento, Bruno Moretti.',
        'O maior valor, de R$ 16,7 bilhões, vai para o Bolsa Família. O Desenrola Brasil 3.0, programa de renegociação de dívidas, fica com R$ 5 bilhões. O Pé-de-Meia Universitário recebe R$ 3,75 bilhões e o Pix MEI, R$ 1,25 bilhão.',
        'Nada disso está aprovado. O pedido precisa ser analisado pelo relator-geral do Orçamento, senador Eduardo Braga, votado na comissão e depois no plenário do Congresso.',
      ],
      table: {
        caption: 'Pedido do governo para o Orçamento de 2027',
        columns: ['Programa', 'Valor', 'Do que depende'],
        rows: [
          [
            'Bolsa Família',
            'R$ 16,7 bilhões',
            'Orçamento; R$ 4,24 bi têm condição extra',
          ],
          ['Desenrola Brasil 3.0', 'R$ 5 bilhões', 'Aprovação do Orçamento'],
          [
            'Pé-de-Meia Universitário',
            'R$ 3,75 bilhões',
            'Lei específica e crédito especial',
          ],
          ['Pix MEI', 'R$ 1,25 bilhão', 'Lei específica e crédito especial'],
          ['Total', 'R$ 26,7 bilhões', 'Votação no Congresso'],
        ],
      },
    },
    {
      heading: 'Bolsa Família: quanto muda por família',
      image: {
        src: '/images/news/orcamento-2027-pedido-de-r-26-7-bilhoes-bolsa-familia-e-pix-mei-detalhe.jpg',
        alt: 'Detalhe do documento com os quatro programas e o total de R$ 26,7 bilhões pedido para o Orçamento de 2027.',
        caption:
          'Valores do pedido do governo para 2027, em ilustração do PortalFina.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'O reforço serve para pagar em 2027 a correção de 15,04% nos valores do programa, calculada pela inflação medida pelo INPC entre março de 2023 e agosto de 2026. O reajuste já vale desde outubro. O que se discute agora é o dinheiro para mantê-lo no ano que vem, porque o projeto original do Orçamento foi enviado antes da correção.',
        'Com a correção, o benefício médio por família passa de R$ 675 para R$ 777. Na prática, são R$ 102 a mais por mês. Em 12 meses, a diferença chega a R$ 1.224 para uma família que receba exatamente a média (conta do portal: R$ 102 vezes 12). O valor de cada casa varia conforme a composição familiar, e o número não é uma promessa de pagamento.',
        'Do total de R$ 16,7 bilhões, R$ 4,24 bilhões dependem de uma ampliação do limite de gastos de 2027, ligada à confirmação do IPCA de 2026 e à abertura de um crédito adicional. Em 1/12, a Agência Câmara informou que ainda faltava alocar cerca de R$ 22,7 bilhões para o custo do reajuste. O pedido traz um valor menor, e as informações divulgadas não detalham como a diferença será coberta.',
      ],
    },
    {
      heading:
        'Pix MEI e Pé-de-Meia Universitário ainda não existem na prática',
      paragraphs: [
        'O Pix MEI prevê transferências de até R$ 5 mil para microempreendedores individuais, sem juros e sem devolução. O dinheiro só poderá ser usado depois que uma lei específica for publicada e um crédito especial for aberto. Por enquanto, não há inscrição, lista de selecionados nem data de pagamento.',
        'Só como referência de tamanho, R$ 1,25 bilhão dividido por R$ 5 mil dá 250 mil repasses no valor máximo. É uma conta do portal, não uma meta oficial: as regras de quem pode receber dependem da lei.',
        'O Pé-de-Meia Universitário é planejado para março de 2027 e mira estudantes de baixa renda de universidades públicas inscritos no CadÚnico. Ele também depende de lei própria. Desconfie de mensagens que cobrem taxa ou peçam senha para garantir vaga em qualquer um dos dois programas.',
      ],
    },
    {
      heading: 'De onde vem o espaço e quando será votado',
      paragraphs: [
        'O mesmo pedido reduz em R$ 17,78 bilhões a previsão de despesa com benefícios: R$ 14,99 bilhões no Regime Geral de Previdência Social e R$ 2,79 bilhões no BPC e na Renda Mensal Vitalícia. Segundo a CNN Brasil, a estimativa considera a execução de 2026 e novas revisões de benefícios planejadas para 2027. Também há corte de R$ 2,19 bilhões em despesas de pessoal e acréscimo de R$ 1,79 bilhão para o INSS, em sistemas, agências e bônus de produtividade.',
        'Quem recebe aposentadoria, pensão ou BPC em situação regular deve manter o CadÚnico e os dados no INSS atualizados. A redução citada é uma previsão orçamentária, e não um corte automático no valor de quem já recebe.',
        'A votação do relatório-geral na CMO está prevista para 16/12. O calendário do Congresso prevê a análise em plenário até 17/12, antes do recesso. As datas podem mudar, e o texto final pode ter valores diferentes dos pedidos.',
      ],
    },
  ],
  faq: [
    {
      question: 'O Bolsa Família vai aumentar de novo em 2027?',
      answer:
        'O pedido não cria um novo reajuste. Ele reserva dinheiro para manter em 2027 a correção de 15,04% que já vale desde outubro de 2026.',
    },
    {
      question: 'Já posso me inscrever no Pix MEI?',
      answer:
        'Não. O programa depende de lei específica e de crédito especial. Ainda não há inscrição aberta.',
    },
    {
      question: 'Os R$ 26,7 bilhões já estão garantidos?',
      answer:
        'Não. O Congresso precisa aprovar o Orçamento de 2027, e parte dos valores tem condições extras.',
    },
  ],
  sources: [
    {
      label:
        'CNN Brasil: governo propõe incluir novos programas no Orçamento de 2027',
      url: 'https://www.cnnbrasil.com.br/economia/money/macroeconomia/governo-propoe-incluir-desenrola-pe-de-meia-e-pix-mei-no-orcamento-de-2027/',
    },
    {
      label: 'Metrópoles: governo pede reforço no Orçamento de 2027',
      url: 'https://www.metropoles.com/brasil/orcamento-2027-governo-quer-r-26-bilhoes-de-reforco-para-bancar-programas',
    },
    {
      label: 'Agência Câmara: ajustes no Orçamento para o Bolsa Família',
      url: 'https://www.camara.leg.br/noticias/1324590-area-de-assistencia-social-e-familia-do-orcamento-de-2027-precisa-de-ajustes-para-o-programa-bolsa-familia',
    },
    {
      label: 'Agência Câmara: calendário de votação do Orçamento de 2027',
      url: 'https://www.camara.leg.br/noticias/1315797-orcamento-de-2027-deve-ser-votado-ate-o-dia-17-de-dezembro',
    },
  ],
} as const satisfies NewsDocument;
