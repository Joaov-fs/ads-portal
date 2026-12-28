import type { NewsDocument } from '../../types';

export const newsComercio130MilVagasTemporarias = {
  kind: 'news',
  slug: 'comercio-130-mil-vagas-temporarias-natal-2026-cndl-spc',
  title:
    'Comércio deve abrir 130 mil vagas temporárias no fim do ano: veja o que o contrato garante',
  description:
    'Pesquisa da CNDL e do SPC Brasil prevê 130 mil vagas temporárias no comércio e nos serviços. Veja direitos, conta de 13º, férias e FGTS e como ser efetivado.',
  category: 'trabalho',
  coverImage: {
    src: '/images/news/comercio-130-mil-vagas-temporarias-natal-2026-cndl-spc-foto.jpg',
    alt: 'Mão segura uma carteira de trabalho azul.',
    caption:
      'O contrato temporário também é registrado na carteira de trabalho.',
    credit: 'Foto: Ana Volpe/Agência Senado',
    license: 'CC BY 2.0',
    sourceUrl: 'https://www.flickr.com/photos/agenciasenado/46639069952/',
  },
  authorId: 'thales-xavier',
  publishedAt: '2026-12-20',
  updatedAt: '2026-12-20',
  tags: ['vagas-temporarias', 'comercio', 'clt', 'natal', 'emprego'],
  featuredCalculators: [
    'decimo-proporcional',
    'ferias-proporcionais',
    'rescisao-clt',
  ],
  inOneMinute: {
    whatHappened:
      'Pesquisa da CNDL e do SPC Brasil estima contratação de temporários no comércio e nos serviços no fim do ano, mas a maioria das empresas vai manter o quadro.',
    whatChangesForYou:
      'Quem for contratado tem carteira assinada, 13º e férias proporcionais e FGTS, mas não recebe multa de 40% nem aviso prévio se o contrato acabar na data combinada.',
    whatComesNext:
      'Em geral, só um temporário é efetivado em cada empresa. Ao fim do contrato, dá para sacar o FGTS; o seguro-desemprego costuma exigir mais tempo de trabalho.',
  },
  highlights: [
    {
      value: '8%',
      label: 'FGTS sobre o salário',
      note: 'Depositado todo mês pela empresa.',
    },
    {
      value: '10 dias',
      label: 'Prazo para pagar as verbas',
      note: 'Contado do fim do contrato.',
    },
  ],
  sections: [
    {
      heading: 'O que a pesquisa da CNDL e do SPC Brasil aponta',
      paragraphs: [
        'A Confederação Nacional de Dirigentes Lojistas (CNDL) e o SPC Brasil estimam que o comércio e os serviços devem abrir 130 mil vagas temporárias no fim do ano. A informação foi divulgada pela Radioagência Nacional em 20/12.',
        'Entre os empresários ouvidos, 57% pretendem manter o quadro de funcionários, 26% planejam aumentar a equipe e 3% cogitam reduzi-la. A matéria da Agência Brasil não detalha o restante das respostas, nem o tamanho da amostra ou as datas da consulta, e por isso os números valem como uma estimativa do setor, não como uma contagem de vagas já abertas.',
        'O gerente executivo da CNDL, Daniel Sakamoto, chamou atenção para a efetivação: segundo ele, geralmente apenas um trabalhador é efetivado por empresa. Na prática, a vaga temporária é uma porta de entrada, mas a maior parte dos contratados termina o contrato na data combinada.',
      ],
      table: {
        caption: 'Intenção de contratação das empresas, segundo a pesquisa',
        columns: ['Intenção', 'Parcela das empresas'],
        rows: [
          ['Manter o quadro', '57%'],
          ['Aumentar a equipe', '26%'],
          ['Reduzir a equipe', '3%'],
        ],
      },
    },
    {
      heading: 'O que o contrato temporário garante ao trabalhador',
      image: {
        src: '/images/news/comercio-130-mil-vagas-temporarias-natal-2026-cndl-spc-detalhe.jpg',
        alt: 'Seção de hortifrúti e petiscos de um supermercado.',
        caption:
          'Supermercados estão entre os que mais contratam no fim do ano.',
        credit: 'Foto: Geraldo Magela/Agência Senado',
        license: 'CC BY 2.0',
        sourceUrl: 'https://www.flickr.com/photos/agenciasenado/42584462390/',
      },
      paragraphs: [
        'A empresa pode contratar por prazo determinado, pela CLT, ou usar uma empresa de trabalho temporário, regida pela Lei 6.019/1974. Em ambos os casos o trabalho precisa ter registro na carteira, e o contratado tem direito a salário, jornada e descanso semanal conforme a lei e a convenção da categoria.',
        'No contrato por prazo determinado, ao fim do período o trabalhador recebe 13º salário proporcional, férias proporcionais com o acréscimo de um terço e tem o FGTS depositado pela empresa, à razão de 8% do salário por mês. Não há aviso prévio nem multa de 40% do FGTS, porque o contrato termina na data combinada, e não por demissão.',
        'Vale conferir no contrato a data de início, a data de término e a função, além do piso da categoria. Valores abaixo do piso previsto na convenção coletiva podem ser questionados no sindicato ou no Ministério do Trabalho.',
      ],
    },
    {
      heading: 'Conta de exemplo: três meses a R$ 2.000',
      paragraphs: [
        'Considere um contrato de 01/12/2026 a 28/02/2027, com salário de R$ 2.000 por mês. Os valores abaixo são brutos, antes de descontos como o INSS, e servem de referência. Confira o seu caso nas calculadoras do portal.',
      ],
      table: {
        caption:
          'Verbas proporcionais de um contrato de 3 meses com salário de R$ 2.000',
        columns: ['Verba', 'Cálculo', 'Valor'],
        rows: [
          ['13º proporcional', '3/12 de R$ 2.000', 'R$ 500,00'],
          ['Férias proporcionais', '3/12 de R$ 2.000', 'R$ 500,00'],
          ['Um terço das férias', 'R$ 500,00 ÷ 3', 'R$ 166,67'],
          ['FGTS depositado', '8% de R$ 2.000 por mês, 3 meses', 'R$ 480,00'],
        ],
      },
    },
    {
      heading:
        'Como aumentar a chance de ser efetivado e o que fazer ao fim do contrato',
      paragraphs: [
        'Como a efetivação costuma ser de um trabalhador por empresa, vale combinar metas e prazos com o gestor desde o início, registrar o que foi entregue e perguntar quando a empresa decide sobre a renovação. A prorrogação depende de nova avaliação e dos limites legais de prazo.',
        'No fim do contrato, o trabalhador deve receber as verbas em até dez dias e pode sacar o FGTS, já que a extinção normal de contrato a termo é uma das hipóteses de saque. O seguro-desemprego exige tempo mínimo de trabalho nos meses anteriores à demissão, e a maioria dos contratos de fim de ano não alcança esse prazo na primeira solicitação.',
      ],
    },
  ],
  faq: [
    {
      question: 'O trabalhador temporário recebe 13º e férias?',
      answer:
        'Sim, de forma proporcional ao tempo trabalhado. No exemplo de três meses, cada mês trabalhado rende 1/12 do 13º e 1/12 das férias, mais um terço sobre as férias.',
    },
    {
      question: 'O contrato temporário dá direito à multa de 40% do FGTS?',
      answer:
        'Não. Quando o contrato termina na data combinada, não há multa de 40% nem aviso prévio. O FGTS depositado pode ser sacado.',
    },
    {
      question: 'As 130 mil vagas já estão abertas?',
      answer:
        'Não necessariamente. O número é uma estimativa de CNDL e SPC Brasil sobre a contratação prevista no fim do ano, e não uma lista de vagas disponíveis.',
    },
  ],
  sources: [
    {
      label:
        'Agência Brasil: Comércio deve abrir 130 mil vagas temporárias no fim do ano',
      url: 'https://agenciabrasil.ebc.com.br/radioagencia-nacional/economia/audio/2026-12/comercio-deve-abrir-130-mil-vagas-temporarias-no-fim-do-ano',
    },
    {
      label: 'Planalto: Lei 6.019/1974, trabalho temporário',
      url: 'https://www.planalto.gov.br/ccivil_03/leis/l6019.htm',
    },
    {
      label: 'Planalto: Consolidação das Leis do Trabalho (CLT)',
      url: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del5452.htm',
    },
  ],
} as const satisfies NewsDocument;
