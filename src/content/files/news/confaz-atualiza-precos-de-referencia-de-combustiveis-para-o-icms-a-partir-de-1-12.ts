import type { NewsDocument } from '../../types';

export const newsConfazPmpfCombustiveis1Dezembro2026 = {
  kind: 'news',
  slug: 'confaz-atualiza-precos-de-referencia-de-combustiveis-para-o-icms-a-partir-de-1-12',
  title:
    'Confaz atualiza preços de referência de combustíveis para o ICMS a partir de 1º/12',
  description:
    'Novos preços médios do Confaz servem de base ao ICMS em etanol, GNV e querosene de aviação desde 1º/12. Veja valores, estados e o que muda na conta.',
  category: 'economia',
  coverImage: {
    src: '/images/news/confaz-atualiza-precos-de-referencia-de-combustiveis-para-o-icms-a-partir-de-1-12.jpg',
    alt: 'Documento com os preços de referência de combustíveis, calendário de dezembro de 2026 com o dia 1 marcado, bomba de combustível e etiqueta 1º/12.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'thales-xavier',
  publishedAt: '2026-12-01',
  updatedAt: '2026-12-01',
  tags: ['icms', 'combustiveis', 'etanol', 'gnv', 'confaz'],
  featuredCalculators: ['porcentagem'],
  highlights: [
    {
      value: '1º/12',
      label: 'Início dos novos valores',
      note: 'Estados e Distrito Federal passam a usar a nova tabela do Confaz.',
    },
    {
      value: 'R$ 4,58',
      label: 'Etanol no DF, por litro',
      note: 'Preço médio ponderado ao consumidor final usado como referência.',
    },
    {
      value: 'R$ 11,52',
      label: 'Querosene de aviação em TO',
      note: 'Maior preço médio de QAV citado pela Agência Brasil.',
    },
  ],
  sections: [
    {
      heading: 'O que o Confaz publicou e desde quando vale',
      paragraphs: [
        'O Conselho Nacional de Política Fazendária (Confaz) divulgou no Diário Oficial da União de 25 de novembro de 2026 a lista atualizada do Preço Médio Ponderado ao Consumidor Final (PMPF) de combustíveis. Os valores passam a ser usados pelos estados e pelo Distrito Federal a partir de 1º de dezembro de 2026, ou seja, desde esta terça-feira.',
        'A tabela traz preços de referência para querosene de aviação (QAV), etanol hidratado combustível (AEHC), gás natural veicular (GNV), gás natural industrial (GNI) e óleo combustível. Segundo a Agência Brasil, as alterações incluem tanto reajustes quanto reduções, e cada combustível e cada estado tem a sua marcação no ato publicado.',
      ],
    },
    {
      heading: 'Quanto vale a referência de cada combustível',
      image: {
        src: '/images/news/confaz-atualiza-precos-de-referencia-de-combustiveis-para-o-icms-a-partir-de-1-12-detalhe.jpg',
        alt: 'Detalhe da ilustração: documento com vigência em 1º/12/2026, etanol a R$ 4,58 por litro no DF, GNV a R$ 6,78 por metro cúbico e QAV a R$ 11,52 por litro em Tocantins.',
        caption:
          'Valores de referência citados pela Agência Brasil para vigência a partir de 1º/12.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'No Distrito Federal, o PMPF do etanol hidratado ficou em R$ 4,58 por litro e o do GNV em R$ 6,78 por metro cúbico. Entre os estados, os menores valores de referência para o etanol aparecem em São Paulo, Mato Grosso e Goiás. Os maiores estão no Amapá, em Roraima e em Sergipe.',
        'No querosene de aviação, houve atualização de valores em Tocantins, Minas Gerais, Sergipe e Roraima. O maior preço médio de QAV registrado foi o de Tocantins, de R$ 11,52 por litro.',
      ],
      table: {
        caption: 'Etanol hidratado: preço médio de referência por litro',
        columns: ['Estado', 'Referência (R$ por litro)'],
        rows: [
          ['São Paulo', 'R$ 3,86'],
          ['Mato Grosso', 'R$ 4,05'],
          ['Goiás', 'R$ 4,12'],
          ['Distrito Federal', 'R$ 4,58'],
          ['Sergipe', 'R$ 5,05'],
          ['Roraima', 'R$ 5,34'],
          ['Amapá', 'R$ 5,81'],
        ],
      },
    },
    {
      heading: 'O que é o PMPF e o que ele muda para o consumidor',
      paragraphs: [
        'O PMPF é um preço de referência usado pelos estados para calcular o ICMS de alguns combustíveis. Ele não é o preço que aparece na bomba: o valor cobrado no posto continua dependendo da margem do revendedor, da distribuição, da produção e dos tributos. Quando o governo estadual atualiza a base de cálculo, o imposto por litro pode subir ou cair, e isso pode, ou não, ser repassado ao preço final.',
        'Um exemplo só para ilustrar a conta, com alíquota hipotética de 18% (a alíquota real depende do estado e do combustível): sobre a referência de R$ 4,58 do etanol no DF, o imposto seria de R$ 0,82 por litro (R$ 4,58 x 18%). Em um abastecimento de 40 litros, seriam R$ 32,98 de ICMS embutido. Com a mesma alíquota, a referência de São Paulo (R$ 3,86) resultaria em R$ 0,69 por litro e a do Amapá (R$ 5,81), em R$ 1,05 por litro.',
        'A diferença entre os estados mostra por que o preço do etanol varia tanto pelo país: só na referência, o valor do Amapá é R$ 1,95 por litro maior que o de São Paulo. Para refazer a conta com a alíquota do seu estado, use a calculadora de porcentagem do portal.',
      ],
    },
    {
      heading: 'Como fica a gasolina e o que acompanhar',
      paragraphs: [
        'A tabela do Confaz trata de combustíveis cujo ICMS usa o PMPF como referência e não muda as medidas federais. A desoneração de PIS/Pasep, Cofins e Cide sobre a gasolina, por exemplo, é decidida pelo governo federal e tem prazo próprio, informado até 9 de dezembro na última matéria do PortalFina sobre o assunto.',
        'Quem abastece com etanol ou GNV pode acompanhar o preço médio semanal na síntese da ANP e comparar com a tabela do Confaz. A lista completa, com os valores de todos os estados, está no ato publicado no Diário Oficial da União e na página do Confaz.',
      ],
    },
  ],
  faq: [
    {
      question: 'O PMPF é o preço que vou pagar no posto?',
      answer:
        'Não. É um preço médio de referência usado pelos estados para calcular o ICMS. O preço na bomba depende também de margens, distribuição, produção e outros tributos.',
    },
    {
      question: 'Desde quando valem os novos preços de referência?',
      answer:
        'Desde 1º de dezembro de 2026, segundo a Agência Brasil, para estados e Distrito Federal, conforme a lista publicada no Diário Oficial da União de 25 de novembro.',
    },
    {
      question: 'Onde vejo os valores do meu estado?',
      answer:
        'Na lista completa do ato publicado no Diário Oficial da União e na página do Confaz. A matéria da Agência Brasil traz apenas parte dos valores.',
    },
  ],
  sources: [
    {
      label:
        'Agência Brasil: Confaz divulga preços médios de combustíveis para cálculo do ICMS',
      url: 'https://agenciabrasil.ebc.com.br/economia/noticia/2026-11/confaz-divulga-precos-medios-de-combustiveis-para-calculo-do-icms',
    },
    {
      label: 'Confaz: Atos Cotepe/PMPF',
      url: 'https://www.confaz.fazenda.gov.br/',
    },
    {
      label:
        'ANP: Síntese Semanal do Comportamento dos Preços dos Combustíveis',
      url: 'https://www.gov.br/anp/pt-br/assuntos/precos-e-defesa-da-concorrencia/precos/sintese-semanal-do-comportamento-dos-precos-dos-combustiveis',
    },
  ],
} as const satisfies NewsDocument;
