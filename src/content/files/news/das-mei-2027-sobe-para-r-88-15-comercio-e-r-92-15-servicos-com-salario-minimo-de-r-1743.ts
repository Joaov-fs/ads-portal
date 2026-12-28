import type { NewsDocument } from '../../types';

export const newsDasMei2027Valores = {
  kind: 'news',
  slug: 'das-mei-2027-sobe-para-r-88-15-comercio-e-r-92-15-servicos-com-salario-minimo-de-r-1743',
  title:
    'DAS do MEI em 2027 sobe para R$ 88,15 no comércio e R$ 92,15 em serviços com o novo salário mínimo',
  description:
    'Com o salário mínimo de R$ 1.743, a guia mensal do MEI aumenta R$ 6,10 a partir da competência de janeiro de 2027. Veja os valores por atividade e quando muda.',
  category: 'financas',
  coverImage: {
    src: '/images/news/das-mei-2027-sobe-para-r-88-15-comercio-e-r-92-15-servicos-com-salario-minimo-de-r-1743-foto.jpg',
    alt: 'Corredor de uma feira coberta, com bancas de verduras, melancias e frutas e clientes circulando.',
    caption:
      'Feira do Produtor de Vicente Pires, no Distrito Federal, em foto de arquivo de 09/09/2018.',
    credit: 'Foto: Marcos Oliveira/Agência Senado',
    license: 'CC BY 2.0',
    sourceUrl: 'https://www.flickr.com/photos/agenciasenado/43883603684/',
  },
  authorId: 'pedro-bueno-salvador',
  publishedAt: '2026-12-28',
  updatedAt: '2026-12-28',
  tags: ['mei', 'das-mei', 'salario-minimo', 'inss', 'microempreendedor'],
  featuredCalculators: ['das-limite-mei', 'das-mei-atraso'],
  inOneMinute: {
    whatHappened:
      'O Decreto 13.219, de 23/12/2026, fixou o salário mínimo de 2027 em R$ 1.743, e o Sebrae calculou o novo valor da guia mensal do microempreendedor individual.',
    whatChangesForYou:
      'Quem é MEI paga uma guia mais cara a partir da competência de janeiro de 2027, que vence em fevereiro. A guia que vence em 20/01 ainda usa o valor antigo.',
    whatComesNext:
      'O primeiro boleto com o novo valor vence em 20/02/2027. Confira a atividade registrada no CNPJ para saber se o seu total é de comércio, de serviços ou dos dois.',
  },
  highlights: [
    {
      value: 'R$ 6,10',
      label: 'Aumento mensal da guia',
      note: 'Vem da parcela do INSS, que é 5% do salário mínimo.',
    },
    {
      value: 'R$ 73,20',
      label: 'Aumento ao longo de 12 meses',
      note: 'R$ 6,10 multiplicados por 12 guias.',
    },
    {
      value: 'R$ 209,16',
      label: 'INSS do MEI Caminhoneiro',
      note: 'Corresponde a 12% do salário mínimo.',
    },
  ],
  sections: [
    {
      heading: 'Quanto o MEI paga de DAS em 2027',
      paragraphs: [
        'O Documento de Arrecadação do Simples Nacional (DAS) do microempreendedor individual (MEI) tem uma parte fixa ligada ao salário mínimo: 5% vão para o INSS. Com o salário mínimo passando de R$ 1.621 para R$ 1.743, conforme o Decreto 13.219/2026, essa parcela sobe de R$ 81,05 para R$ 87,15 por mês, informou a Agência Sebrae de Notícias.',
        'A esse valor se soma R$ 1,00 de ICMS para quem trabalha com comércio ou indústria e R$ 5,00 de ISS para quem presta serviços. Quem exerce as duas atividades paga os dois.',
        'Assim, o total mensal fica em R$ 88,15 para comércio e indústria, R$ 92,15 para prestação de serviços e R$ 93,15 para quem soma comércio e serviços. Em todos os casos, a guia sobe R$ 6,10 em relação a 2026.',
      ],
      table: {
        caption:
          'Valor mensal do DAS do MEI a partir da competência de 01/2027',
        columns: ['Atividade', 'INSS (5%)', 'ICMS / ISS', 'Total da guia'],
        rows: [
          ['Comércio e indústria', 'R$ 87,15', 'R$ 1,00', 'R$ 88,15'],
          ['Prestação de serviços', 'R$ 87,15', 'R$ 5,00', 'R$ 92,15'],
          ['Comércio e serviços', 'R$ 87,15', 'R$ 6,00', 'R$ 93,15'],
        ],
      },
    },
    {
      heading: 'Quando o novo valor passa a valer',
      image: {
        src: '/images/news/das-mei-2027-sobe-para-r-88-15-comercio-e-r-92-15-servicos-com-salario-minimo-de-r-1743-detalhe.jpg',
        alt: 'Bancas de uma feira coberta com melancias, legumes e cartazes de preço, e pessoas circulando entre os corredores.',
        caption:
          'Para o microempreendedor, a guia mensal é um custo fixo, como mostra a rotina de uma feira, em foto de arquivo.',
        credit: 'Foto: Marcos Oliveira/Agência Senado',
        license: 'CC BY 2.0',
        sourceUrl: 'https://www.flickr.com/photos/agenciasenado/43883603684/',
      },
      paragraphs: [
        'O reajuste vale para o DAS da competência de janeiro de 2027, que vence em fevereiro. O pagamento deve ser feito até o dia 20 do mês seguinte ao período de apuração. Se não houver expediente bancário nesse dia, o prazo passa para o primeiro dia útil seguinte.',
        'Por isso, a guia da competência de dezembro de 2026, que vence em 20/01/2027, ainda usa o salário mínimo de R$ 1.621 e o valor antigo. Quem pagar essa guia em janeiro não deve estranhar o valor menor.',
        'O MEI Caminhoneiro tem regra própria: a contribuição ao INSS é de 12% do salário mínimo. Ela passa de R$ 194,52 para R$ 209,16. O total mensal fica entre R$ 209,16 e R$ 215,16, dependendo da atividade exercida e da incidência de ICMS e ISS.',
      ],
    },
    {
      heading: 'Conta feita: quanto pesa no ano',
      paragraphs: [
        'Para um MEI de comércio, 12 guias de R$ 88,15 somam R$ 1.057,80 em 2027. Em 2026, com a parcela do INSS em R$ 81,05, o total anual do mesmo MEI foi de R$ 984,60, com 12 guias de R$ 82,05. A diferença é de R$ 73,20 no ano.',
        'Quem atrasa a guia paga multa e juros, o que encarece ainda mais o custo. O portal tem uma calculadora para estimar o DAS em atraso e outra para conferir o limite de faturamento do MEI ao longo do ano.',
        'Segundo o Sebrae, a cobrança da CBS e do IBS, da reforma tributária, foi adiada para 1º de março de 2027, conforme comunicado conjunto da Receita Federal e do Comitê Gestor do IBS.',
      ],
    },
  ],
  faq: [
    {
      question: 'A guia que vence em janeiro de 2027 já sobe?',
      answer:
        'Não. A guia que vence em 20/01/2027 é da competência de dezembro de 2026 e usa o salário mínimo de R$ 1.621. O novo valor vale para a competência de janeiro, que vence em fevereiro.',
    },
    {
      question: 'Por que o valor do DAS muda todo ano?',
      answer:
        'Porque 5% do salário mínimo vão para o INSS. Quando o salário mínimo sobe, essa parcela sobe junto. O ICMS (R$ 1,00) e o ISS (R$ 5,00) são valores fixos.',
    },
    {
      question: 'Como saber qual valor é o meu?',
      answer:
        'Depende da atividade registrada no CNPJ: comércio e indústria, prestação de serviços ou as duas. O valor aparece na guia gerada no Portal do Simples Nacional ou no aplicativo MEI.',
    },
  ],
  sources: [
    {
      label:
        'Agência Sebrae de Notícias: Contribuição previdenciária do MEI será de R$ 87,15 em 2027',
      url: 'https://agenciasebrae.com.br/economia-e-politica/contribuicao-previdenciaria-do-mei-sera-de-r-8715-em-2027/',
    },
    {
      label: 'Brasil 247: MEI pagará DAS a partir de R$ 88,15 em 2027',
      url: 'https://www.brasil247.com/sebrae/mei-pagara-das-a-partir-de-r-8815-em-2027-informa-sebrae/',
    },
    {
      label: 'Receita Federal: Portal do Simples Nacional',
      url: 'https://www8.receita.fazenda.gov.br/simplesnacional/',
    },
  ],
} as const satisfies NewsDocument;
