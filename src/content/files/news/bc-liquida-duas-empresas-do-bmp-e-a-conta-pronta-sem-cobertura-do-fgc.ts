import type { NewsDocument } from '../../types';

export const newsBcLiquidaBmpContaPronta = {
  kind: 'news',
  slug: 'bc-liquida-duas-empresas-do-bmp-e-a-conta-pronta-sem-cobertura-do-fgc',
  title:
    'BC liquida duas empresas do grupo BMP e a Conta Pronta: o que o cliente deve fazer',
  description:
    'Banco Central liquidou três instituições em 4/12. Nenhuma tinha captações cobertas pelo FGC. Veja os motivos e os passos para quem é cliente.',
  category: 'financas',
  coverImage: {
    src: '/images/news/bc-liquida-duas-empresas-do-bmp-e-a-conta-pronta-sem-cobertura-do-fgc.jpg',
    alt: 'Documento de liquidação com as três instituições, calendário com o dia 4 de dezembro marcado e celular com conta digital.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'sara-souza',
  publishedAt: '2026-12-04',
  updatedAt: '2026-12-04',
  tags: ['banco-central', 'fgc', 'conta-digital', 'credito', 'financas'],
  featuredCalculators: ['cdb-liquido', 'porcentagem'],
  highlights: [
    {
      value: '3',
      label: 'Instituições liquidadas em 4/12',
      note: 'Duas do grupo BMP e a Conta Pronta.',
    },
    {
      value: '0,012%',
      label: 'Peso do grupo BMP nos ativos do sistema',
      note: 'Participação considerada pequena.',
    },
    {
      value: '24',
      label: 'Liquidações extrajudiciais em 2026',
      note: 'Contagem publicada pelo Metrópoles.',
    },
  ],
  sections: [
    {
      heading: 'Quais instituições foram atingidas',
      paragraphs: [
        'O Banco Central decretou em 4 de dezembro de 2026 a liquidação extrajudicial de duas empresas do conglomerado BMP, ambas com sede em São Paulo: a BMP Sociedade de Crédito ao Microempreendedor e à Empresa de Pequeno Porte e a BMP Sociedade de Crédito Direto. Em decisão separada, também liquidou a Conta Pronta Instituição de Pagamento.',
        'Segundo o Banco Central, as duas empresas do BMP cometeram violações graves, reiteradas e persistentes das normas que regem o sistema financeiro. No caso da Conta Pronta, os motivos são o grave comprometimento da situação econômica e financeira e graves violações às normas da atividade.',
        'As três são pequenas. O grupo BMP responde por 0,012% do ativo total do Sistema Financeiro Nacional, e a Conta Pronta, por menos de 0,00015%. A Conta Pronta oferecia conta digital, gestão de comissões para o mercado imobiliário e gestão de reembolsos na área de saúde.',
      ],
      table: {
        caption: 'Liquidações decretadas em 4/12/2026',
        columns: ['Instituição', 'Motivo informado', 'Peso no sistema'],
        rows: [
          [
            'BMP SCMEPP',
            'Violações graves e persistentes',
            '0,012% (grupo BMP)',
          ],
          ['BMP SCD', 'Violações graves e persistentes', '0,012% (grupo BMP)'],
          [
            'Conta Pronta',
            'Crise financeira e violação de normas',
            'Menos de 0,00015%',
          ],
        ],
      },
    },
    {
      heading: 'Por que o FGC não entra nesse caso',
      image: {
        src: '/images/news/bc-liquida-duas-empresas-do-bmp-e-a-conta-pronta-sem-cobertura-do-fgc-detalhe.jpg',
        alt: 'Detalhe da ilustração: documento com as três instituições liquidadas e a indicação de que não havia cobertura do FGC.',
        caption:
          'As três empresas não tinham captações garantidas pelo Fundo Garantidor de Créditos.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'O Fundo Garantidor de Créditos, o FGC, protege aplicações como CDB, LCI, LCA e poupança emitidos por instituições associadas, até R$ 250 mil por CPF em cada conglomerado, dentro dos limites do regulamento. De acordo com as informações do Banco Central, as três liquidadas não captavam dinheiro por instrumentos cobertos pelo fundo.',
        'Na prática, a diferença é grande. Quem tem um CDB de R$ 5.000 em um banco coberto e vê esse banco ser liquidado pode pedir a garantia do FGC sobre o valor, dentro das regras. Já nas três empresas de 4 de dezembro não existe aplicação desse tipo protegida pelo fundo.',
        'Para dinheiro parado em conta de pagamento, vale outra proteção. A Lei 12.865/2013 determina que os recursos mantidos em contas de pagamento formam patrimônio separado do da instituição e não entram nos bens dela em caso de liquidação. Isso não significa devolução imediata: o acesso depende dos procedimentos conduzidos pelo liquidante.',
      ],
    },
    {
      heading: 'O que muda a partir da liquidação',
      paragraphs: [
        'A liquidação extrajudicial retira a instituição do sistema financeiro de forma organizada, sob comando de um liquidante nomeado pelo Banco Central. Os bens dos controladores e dos ex-administradores ficam indisponíveis. O BC informou que seguirá apurando responsabilidades, o que pode levar a sanções administrativas e a comunicações a outras autoridades.',
        'Quem tomou empréstimo não fica livre da dívida. O contrato continua existindo e as parcelas seguem devidas. Uma parcela de R$ 400 paga com atraso e multa de 2% passa a R$ 408, antes dos juros previstos no contrato. Antes de pagar, confirme com o liquidante ou no canal oficial para onde o dinheiro deve ir.',
      ],
    },
    {
      heading: 'Passo a passo para o cliente',
      paragraphs: [
        'Primeiro, guarde extratos, contratos, comprovantes de pagamento e a posição do saldo. Eles servem para comprovar valores a receber ou parcelas já quitadas. Segundo, acompanhe os avisos do liquidante e as informações publicadas pelo Banco Central sobre cada empresa.',
        'Terceiro, se você recebe comissões, reembolsos ou outros pagamentos por uma das instituições, avise quem paga e informe outra conta para os próximos depósitos. Quarto, consulte o Registrato, sistema do Banco Central que mostra relacionamentos com instituições financeiras e empréstimos no seu nome.',
        'Por fim, atenção a golpes. Desconfie de mensagem ou ligação que prometa liberar saldo mediante taxa, peça senha ou envie boleto novo sem origem comprovada. Não clique em links recebidos de desconhecidos.',
      ],
    },
  ],
  faq: [
    {
      question: 'Meu dinheiro na Conta Pronta tem garantia do FGC?',
      answer:
        'Não. A instituição de pagamento não tinha captações cobertas pelo FGC. Os recursos em conta de pagamento são, por lei, separados do patrimônio da empresa.',
    },
    {
      question: 'Preciso continuar pagando um empréstimo?',
      answer:
        'Sim. A liquidação não cancela dívidas. Confirme o canal correto de pagamento antes de quitar as parcelas.',
    },
    {
      question: 'O que é liquidação extrajudicial?',
      answer:
        'É o regime em que o Banco Central retira uma instituição do mercado sem processo judicial prévio e nomeia um liquidante para apurar bens e dívidas.',
    },
  ],
  sources: [
    {
      label:
        'CNN Brasil: Banco Central decreta liquidação extrajudicial de duas entidades do BMP (4/12/2026)',
      url: 'https://www.cnnbrasil.com.br/economia/money/macroeconomia/banco-central-decreta-liquidacao-extrajudicial-de-duas-entidades-do-bmp/',
    },
    {
      label:
        'Metrópoles: Banco Central liquida extrajudicialmente a fintech Conta Pronta (4/12/2026)',
      url: 'https://www.metropoles.com/brasil/banco-central-liquida-extrajudicialmente-instituicao-conta-pronta',
    },
    {
      label:
        'Agenda do Poder: BC decreta liquidação de duas empresas do grupo BMP e da Conta Pronta (4/12/2026)',
      url: 'https://agendadopoder.com.br/banco-central-decreta-liquidacao-extrajudicial-de-duas-empresas-do-grupo-bmp-e-da-fintech-conta-pronta/',
    },
    {
      label: 'Planalto: Lei 12.865/2013, sobre contas de pagamento',
      url: 'https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2013/lei/l12865.htm',
    },
  ],
} as const satisfies NewsDocument;
