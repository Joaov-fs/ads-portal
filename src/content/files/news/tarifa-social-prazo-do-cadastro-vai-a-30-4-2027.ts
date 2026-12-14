import type { NewsDocument } from '../../types';

export const newsTarifaSocialPrazoAbril2027 = {
  kind: 'news',
  slug: 'tarifa-social-prazo-do-cadastro-vai-a-30-4-2027',
  title:
    'Tarifa Social: prazo para regularizar cadastro na conta de luz vai até 30/4/2027',
  description:
    'Aneel estendeu o prazo que acabaria em 31/12. Cerca de 2,7 milhões de famílias ainda têm pendências e podem perder o desconto se não regularizarem.',
  category: 'beneficios',
  coverImage: {
    src: '/images/news/tarifa-social-prazo-do-cadastro-vai-a-30-4-2027.jpg',
    alt: 'Ilustração de conta de luz, calendário de abril de 2027 com o dia 30 marcado, lâmpada e casa.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'pedro-bueno-salvador',
  publishedAt: '2026-12-14',
  updatedAt: '2026-12-14',
  tags: ['tarifa-social', 'conta-de-luz', 'cadunico', 'aneel', 'bpc'],
  featuredCalculators: ['porcentagem', 'bpc'],
  highlights: [
    {
      value: '30/4/2027',
      label: 'Novo prazo de regularização',
      note: 'O anterior terminava em 31/12/2026.',
    },
    {
      value: '2,7 milhões',
      label: 'Famílias com pendências',
      note: 'Posição de outubro de 2026.',
    },
    {
      value: '80 kWh',
      label: 'Consumo mensal sem cobrança',
      note: 'Impostos e taxas locais podem aparecer.',
    },
  ],
  sections: [
    {
      heading: 'O que mudou no prazo',
      paragraphs: [
        'As famílias que recebem a Tarifa Social de Energia Elétrica e têm pendências no cadastro ganharam mais quatro meses para resolver a situação. A diretoria da Agência Nacional de Energia Elétrica (Aneel) decidiu em 1º/12 que o prazo, que acabaria em 31/12/2026, passa a ser 30/4/2027.',
        'A exigência trata principalmente de quem aparece como titular da conta e do endereço registrado. Segundo os dados de outubro, cerca de 3,1 milhões de famílias precisavam fazer a atualização e 416 mil haviam concluído, o que deixa cerca de 2,7 milhões com pendências. O total de famílias beneficiadas é de 16,8 milhões.',
        'Entre janeiro e abril de 2027, as distribuidoras podem enviar avisos a quem ainda precisa regularizar. A Aneel também abriu consulta pública, de 3/12 a 29/1/2027, para discutir as regras, inclusive a possibilidade de bloqueio temporário do benefício por até três meses.',
      ],
    },
    {
      heading: 'Quem tem direito e quanto é o desconto',
      image: {
        src: '/images/news/tarifa-social-prazo-do-cadastro-vai-a-30-4-2027-detalhe.jpg',
        alt: 'Detalhe da conta de luz ilustrada com o nome do programa, o limite de 80 kWh e o novo prazo.',
        caption:
          'O desconto de 100% vale para os primeiros 80 kWh de cada mês.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'O benefício vale para famílias inscritas no Cadastro Único com renda mensal por pessoa de até meio salário mínimo, o que corresponde a R$ 810,50 em 2026. Também podem receber idosos com 65 anos ou mais e pessoas com deficiência que recebem o BPC. Há ainda uma regra para famílias com renda de até três salários mínimos que tenham alguém em tratamento de saúde com uso contínuo de aparelho elétrico.',
        'O desconto é de 100% no consumo de até 80 kWh por mês. O que passar desse volume é cobrado sem desconto. O benefício é para residência, uma unidade por família, e o cadastro precisa ter sido atualizado nos últimos dois anos.',
      ],
      table: {
        caption: 'Critérios para a Tarifa Social',
        columns: ['Grupo', 'Condição'],
        rows: [
          ['Família no Cadastro Único', 'Até meio salário mínimo por pessoa'],
          ['Idoso ou pessoa com deficiência', 'Receber o BPC'],
          [
            'Tratamento com aparelho elétrico',
            'Renda familiar de até 3 salários mínimos',
          ],
        ],
      },
    },
    {
      heading: 'Exemplo em reais',
      paragraphs: [
        'Imagine uma família de quatro pessoas com renda total de R$ 3.000 por mês. A renda por pessoa é de R$ 750, abaixo do limite de R$ 810,50, portanto ela atende ao critério de renda, desde que esteja com o Cadastro Único em dia.',
        'Suponha que a casa consuma 130 kWh no mês e que a tarifa, só para a conta ficar fácil, seja de R$ 0,90 por kWh. Sem o benefício, a energia custaria R$ 117. Com a Tarifa Social, os primeiros 80 kWh não são cobrados e a família paga os 50 kWh restantes, ou R$ 45. A diferença é de R$ 72 no mês. ICMS, iluminação pública e a tarifa real da sua distribuidora mudam o valor final.',
      ],
    },
    {
      heading: 'O que fazer para não perder o desconto',
      paragraphs: [
        'Pegue a última conta de luz e veja em nome de quem ela está e se o endereço está certo. Se o titular não for alguém da família inscrita no Cadastro Único, ou se o endereço estiver diferente, procure a distribuidora para saber como acertar. Para atualizar o endereço no Cadastro Único, o atendimento é presencial, no CRAS ou no posto do cadastro da sua cidade.',
        'Quem tem direito, está com a conta no próprio nome e não vê o desconto deve reclamar na distribuidora. A concessão é automática para quem cumpre os requisitos. Atenção: a extensão do prazo não dispensa as atualizações do próprio Cadastro Único, que seguem calendário do Ministério do Desenvolvimento e Assistência Social. Se você recebeu uma convocação, respeite a data informada nela.',
        'Desconfie de mensagens com link ou cobrança para manter o benefício. Procure apenas os canais da distribuidora e o atendimento do cadastro no seu município.',
      ],
    },
  ],
  faq: [
    {
      question: 'Qual é o novo prazo?',
      answer:
        '30/4/2027 para regularizar o cadastro exigido na conta de luz. Antes, o limite era 31/12/2026.',
    },
    {
      question: 'Preciso pedir o desconto na distribuidora?',
      answer:
        'Em regra, não. A concessão é automática para quem cumpre os requisitos. Se o desconto não aparecer, procure a distribuidora.',
    },
    {
      question: 'O desconto vale para todo o consumo?',
      answer:
        'Não. É de 100% até 80 kWh por mês. O consumo acima disso é cobrado normalmente.',
    },
  ],
  sources: [
    {
      label: 'Aneel: Tarifa Social de Energia Elétrica',
      url: 'https://www.gov.br/aneel/pt-br/assuntos/tarifas/tarifa-social',
    },
    {
      label:
        'Agência Brasil: Aneel prorroga até 30 de abril prazo da Tarifa Social',
      url: 'https://agenciabrasil.ebc.com.br/radioagencia-nacional/geral/audio/2026-12/aneel-prorroga-ate-30-de-abril-prazo-da-tarifa-social',
    },
    {
      label:
        'Metrópoles: Aneel prorroga prazo para regularizar cadastro da Tarifa Social',
      url: 'https://www.metropoles.com/brasil/aneel-prorroga-prazo-para-familias-regularizarem-cadastro-da-tarifa-social',
    },
  ],
} as const satisfies NewsDocument;
