import type { NewsDocument } from '../../types';

export const newsMeiRetornoSimei29Janeiro = {
  kind: 'news',
  slug: 'mei-retorno-ao-simei-ate-29-1-limite-sobe-a-r-110-mil-e-das-de-dezembro-vence-20-1',
  title:
    'MEI pode pedir retorno ao Simei até 29/1: limite sobe a R$ 110 mil e o DAS de dezembro vence em 20/1',
  description:
    'Pedido de enquadramento ou retorno ao Simei vai até 29/1/2027. O DAS de dezembro vence em 20/1 e é devido mesmo sem faturamento. Veja quem pode voltar.',
  category: 'financas',
  coverImage: {
    src: '/images/news/mei-retorno-ao-simei-ate-29-1-limite-sobe-a-r-110-mil-e-das-de-dezembro-vence-20-1.jpg',
    alt: 'Ilustração com calendário de janeiro de 2027 com os dias 20 e 29 marcados, uma lista de prazos do MEI e uma etiqueta de R$ 110 mil.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'thales-xavier',
  publishedAt: '2026-12-31',
  updatedAt: '2026-12-31',
  tags: ['mei', 'simei', 'das-mei', 'limite-de-faturamento', 'janeiro-2027'],
  featuredCalculators: [
    'das-limite-mei',
    'excesso-limite-mei',
    'das-mei-atraso',
  ],
  inOneMinute: {
    whatHappened:
      'O Ministério do Empreendedorismo (MEMP) divulgou em 17/12 o calendário de janeiro do MEI: DAS de dezembro em 20/1 e pedido de enquadramento ou retorno ao Simei até 29/1, pelo Portal do Simples Nacional.',
    whatChangesForYou:
      'Quem passou de R$ 81 mil em 2026, mas faturou até R$ 110 mil, pode voltar ao Simei se pedir no prazo. O DAS de dezembro é devido mesmo sem faturamento no mês.',
    whatComesNext:
      'Acompanhe 20/1 para o DAS e 29/1 para o pedido no portal. As próximas datas do ano são 31/3, da Defis das empresas do Simples, e 31/5, da DASN-Simei do MEI.',
  },
  highlights: [
    {
      value: 'R$ 97.200',
      label: 'Faturamento máximo com a margem de 20%',
      note: 'Quem ficou até esse valor em 2026 segue no Simei.',
    },
    {
      value: '20%',
      label: 'Margem acima do antigo limite de R$ 81 mil',
      note: 'Ela decide se o MEI fica ou precisa pedir a volta.',
    },
    {
      value: 'R$ 87,05',
      label: 'Maior DAS de dezembro de 2026',
      note: 'Vale para quem tem comércio e serviços.',
    },
  ],
  sections: [
    {
      heading: 'Os dois prazos de janeiro para o MEI',
      image: {
        src: '/images/news/mei-retorno-ao-simei-ate-29-1-limite-sobe-a-r-110-mil-e-das-de-dezembro-vence-20-1-detalhe.jpg',
        alt: 'Lista de prazos do MEI em janeiro: DAS de dezembro em 20/01, retorno ao Simei até 29/01 e limites de R$ 110 mil e R$ 81 mil.',
        caption: 'Prazos de janeiro de 2027 divulgados pelo MEMP em 17/12.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'O primeiro prazo é o pagamento do DAS, a guia mensal do MEI. A guia com os tributos de dezembro de 2026 vence em 20/1/2027 e deve ser paga mesmo quando o microempreendedor não registrou faturamento no mês. Micro e pequenas empresas do Simples Nacional também têm o DAS mensal no dia 20 do mês seguinte ao período de apuração.',
        'O segundo prazo é o pedido de enquadramento ou de retorno ao Simei, o sistema de pagamento em valores fixos do MEI. Ele deve ser feito até 29/1, pelo Portal do Simples Nacional. A Receita Federal também lista a opção pelo Simei na agenda tributária de 29/1.',
        'Na prática, o DAS de dezembro de 2026 segue os valores do ano: R$ 82,05 para comércio e indústria, R$ 86,05 para serviços e R$ 87,05 para quem tem as duas atividades. Esses valores partem do INSS de R$ 81,05, mais R$ 1,00 de ICMS e R$ 5,00 de ISS, conforme a atividade.',
      ],
    },
    {
      heading: 'Quem pode voltar ao Simei com o limite de R$ 110 mil',
      paragraphs: [
        'O limite anual de faturamento do MEI passa de R$ 81 mil para R$ 110 mil em 2027, conforme a Lei Complementar 238/2026. A mudança abre uma porta para quem foi desenquadrado por ter ultrapassado o limite antigo.',
        'O MEMP descreve dois grupos. O primeiro é o de quem passou de R$ 81 mil em 2026, mas ficou dentro da margem de 20%, ou seja, faturou até R$ 97,2 mil. Esse microempreendedor permanece no Simei em 2027 de forma automática, desde que cumpra os demais requisitos legais. O segundo é o de quem estourou essa margem, mas teve faturamento de 2026 de até R$ 110 mil. Esse grupo pode pedir o reenquadramento em janeiro.',
        'Um exemplo: o MEI que faturou R$ 95.000 em 2026 passou R$ 14.000 do limite de R$ 81.000, o que equivale a 17,28% de excesso. Como está abaixo de 20%, segue no Simei. Já quem faturou R$ 100.000 passou R$ 19.000, ou 23,46%. Está acima da margem, mas abaixo de R$ 110 mil, então pode fazer o pedido de retorno até 29/1.',
      ],
      table: {
        caption: 'Situação conforme o faturamento de 2026',
        columns: ['Faturamento em 2026', 'O que o MEMP indica'],
        rows: [
          ['Até R$ 81.000', 'Segue no Simei'],
          [
            'Acima de R$ 81.000, com até 20% de excesso',
            'Permanece no Simei em 2027, se cumprir os demais requisitos',
          ],
          [
            'Mais de 20% de excesso, até R$ 110.000',
            'Pode pedir o reenquadramento em janeiro',
          ],
        ],
      },
    },
    {
      heading: 'O que fazer antes de 29/1 e o que vem depois',
      paragraphs: [
        'Antes de pedir a volta, vale conferir o total faturado em 2026 e as notas emitidas, além de eventuais dívidas do DAS. O pedido é feito no Portal do Simples Nacional, com acesso por conta gov.br ou código de acesso. Quem tem direito é quem cumpre os requisitos, e o resultado depende da análise do sistema, não do prazo.',
        'Atenção também ao atraso do DAS: a multa é de 0,33% por dia, limitada a 20%, mais juros. Em uma guia de R$ 82,05 paga 30 dias depois do vencimento de 20/1, a multa é de cerca de R$ 8,12, mais os juros do período.',
        'Passado janeiro, o calendário traz a Defis, a declaração das micro e pequenas empresas do Simples Nacional, até 31/3. O MEI entrega a DASN-Simei até 31/5, informando o faturamento de 2026 e se teve empregado.',
      ],
    },
  ],
  faq: [
    {
      question: 'Até quando posso pedir o retorno ao Simei?',
      answer:
        'Até 29/1/2027, pelo Portal do Simples Nacional, segundo o MEMP. A Receita Federal lista a opção pelo Simei na agenda tributária de 29/1.',
    },
    {
      question: 'Preciso pagar o DAS se não faturei em dezembro?',
      answer:
        'Sim. A guia de dezembro vence em 20/1 e deve ser paga mesmo sem faturamento no mês.',
    },
    {
      question: 'Faturei R$ 90 mil em 2026. Perdi o Simei?',
      answer:
        'Em regra, não. Quem passou de R$ 81 mil, mas ficou até R$ 97,2 mil, permanece no Simei em 2027 se cumprir os demais requisitos legais.',
    },
  ],
  sources: [
    {
      label:
        'MEMP: MEIs e pequenos negócios devem ficar atentos aos prazos de janeiro',
      url: 'https://www.gov.br/memp/pt-br/assuntos/noticias/meis-e-pequenos-negocios-devem-ficar-atentos-aos-prazos-de-janeiro',
    },
    {
      label: 'Receita Federal: agenda tributária de 29/01/2027',
      url: 'https://www.gov.br/receitafederal/pt-br/assuntos/agenda-tributaria/2027/Janeiro/dia-29-01-2027',
    },
    {
      label: 'Receita Federal: agenda tributária de 20/01/2027',
      url: 'https://www.gov.br/receitafederal/pt-br/assuntos/agenda-tributaria/2027/Janeiro/dia-20-01-2027',
    },
    {
      label: 'Agência Brasil: recolhimento do MEI sobe para R$ 81,05 em 2026',
      url: 'https://agenciabrasil.ebc.com.br/economia/noticia/2026-01/recolhimento-do-mei-sobe-para-r-8105-em-2026',
    },
  ],
} as const satisfies NewsDocument;
