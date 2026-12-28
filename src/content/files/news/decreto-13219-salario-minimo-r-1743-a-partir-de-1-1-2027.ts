import type { NewsDocument } from '../../types';

export const newsDecreto13219SalarioMinimo2027 = {
  kind: 'news',
  slug: 'decreto-13219-salario-minimo-r-1743-a-partir-de-1-1-2027',
  title:
    'Decreto 13.219 fixa salário mínimo em R$ 1.743 a partir de 1º/01/2027, alta de R$ 122',
  description:
    'O Decreto 13.219 fixa o mínimo em R$ 1.743, com diária de R$ 58,10 e hora de R$ 8,30. Veja o reajuste de R$ 122 e as contas na folha e nas férias.',
  category: 'trabalho',
  coverImage: {
    src: '/images/news/decreto-13219-salario-minimo-r-1743-a-partir-de-1-1-2027-foto.jpg',
    alt: 'Carteira de trabalho azul sobre a mesa, ao lado de uma mão que escreve com caneta.',
    caption:
      'Carteira de Trabalho e Previdência Social, em foto de novembro de 2018.',
    credit: 'Foto: Ana Volpe/Agência Senado',
    license: 'CC BY 2.0',
    sourceUrl: 'https://www.flickr.com/photos/agenciasenado/45776664155/',
  },
  authorId: 'thales-xavier',
  publishedAt: '2026-12-27',
  updatedAt: '2026-12-27',
  tags: ['salario-minimo', 'trabalho', 'decreto', 'inss', '2027'],
  featuredCalculators: ['salario-liquido', 'inss', 'ferias'],
  highlights: [
    {
      value: 'R$ 1.743',
      label: 'Salário mínimo a partir de 1º/01/2027',
      note: 'Decreto 13.219, de 23/12/2026.',
    },
    {
      value: '+ R$ 122',
      label: 'Aumento sobre os R$ 1.621 de 2026',
      note: 'Alta de 7,53%.',
    },
    {
      value: 'R$ 58,10',
      label: 'Valor diário do mínimo',
      note: 'Hora: R$ 8,30 a partir de 1º/01/2027.',
    },
  ],
  sections: [
    {
      heading: 'O que o decreto estabelece',
      image: {
        src: '/images/news/decreto-13219-salario-minimo-r-1743-a-partir-de-1-1-2027-detalhe.jpg',
        alt: 'Mão pega um pacote de farinha de milho na prateleira de um supermercado.',
        caption: 'Compras em supermercado de Brasília, em agosto de 2018.',
        credit: 'Foto: Geraldo Magela/Agência Senado',
        license: 'CC BY 2.0',
        sourceUrl: 'https://www.flickr.com/photos/agenciasenado/44393221181/',
      },
      paragraphs: [
        'O Decreto nº 13.219, de 23 de dezembro de 2026, fixa o salário mínimo em R$ 1.743,00 por mês a partir de 1º de janeiro de 2027. O texto saiu em edição extra do Diário Oficial da União e define também o valor diário, de R$ 58,10.',
        'Para o valor por hora, o decreto traz duas faixas: R$ 8,30 a partir de 1º/01/2027, com divisor 210, e R$ 8,72 a partir de 16/12/2027, com divisor 200. O texto se apoia nas Leis 14.663/2023 e 15.077/2024 e na Emenda Constitucional 141/2026.',
        'Em relação aos R$ 1.621 de 2026, o aumento é de R$ 122, ou 7,53%. Isso dá R$ 1.464 a mais por ano em salário bruto (R$ 122 vezes 12 meses), sem contar o 13º e as férias, que também partem do novo piso.',
      ],
      table: {
        caption: 'Salário mínimo em 2027, segundo o Decreto 13.219',
        columns: ['Item', 'Valor'],
        rows: [
          ['Mensal, a partir de 01/01/2027', 'R$ 1.743,00'],
          ['Diário', 'R$ 58,10'],
          ['Por hora, a partir de 01/01/2027', 'R$ 8,30'],
          ['Por hora, a partir de 16/12/2027', 'R$ 8,72'],
        ],
      },
    },
    {
      heading: 'Quanto fica na conta de quem ganha o mínimo',
      paragraphs: [
        'Quem recebe um salário mínimo paga INSS com alíquota de 7,5% na primeira faixa. Sobre R$ 1.743, o desconto é de R$ 130,73 (7,5% de R$ 1.743), e o salário fica em R$ 1.612,27 antes de outros descontos, como vale-transporte.',
        'Nas férias, o trabalhador recebe o salário mais um terço constitucional. Com o mínimo, são R$ 1.743 mais R$ 581, total de R$ 2.324 bruto. No 13º salário, quem trabalhou o ano inteiro recebe R$ 1.743 bruto, pago em duas parcelas.',
        'Pelo valor diário, 30 dias de R$ 58,10 somam os mesmos R$ 1.743. Para simular desconto, férias e líquido com o seu salário, use as calculadoras do portal.',
      ],
    },
    {
      heading: 'Quem é afetado pelo novo valor',
      paragraphs: [
        'O salário mínimo é piso para o trabalhador com carteira assinada e referência para o piso dos benefícios do INSS, como aposentadorias e pensões que valem um salário mínimo. Por isso, o novo valor vale a partir de 1º de janeiro de 2027 para quem recebe o piso.',
        'Quem ganha mais que o mínimo não recebe aumento automático por causa do decreto: o reajuste do seu salário depende de acordo, convenção coletiva ou data-base da categoria. Confira o contracheque de janeiro, que costuma ser pago em fevereiro, para ver se o piso novo foi aplicado.',
        'Empresas devem ajustar a folha de pagamento já na competência de janeiro. Quem tem dúvida sobre o valor do piso da categoria deve consultar o sindicato ou a convenção coletiva.',
      ],
    },
  ],
  faq: [
    {
      question: 'Qual é o valor do salário mínimo em 2027?',
      answer:
        'R$ 1.743,00 por mês, R$ 58,10 por dia e R$ 8,30 por hora a partir de 1º/01/2027, conforme o Decreto 13.219.',
    },
    {
      question: 'De quanto foi o aumento?',
      answer: 'R$ 122 sobre os R$ 1.621 de 2026, o que dá 7,53%.',
    },
    {
      question: 'Quem ganha mais que o mínimo tem aumento?',
      answer:
        'Não automaticamente. O reajuste de quem ganha acima do mínimo depende da empresa, da convenção coletiva ou da data-base da categoria.',
    },
  ],
  sources: [
    {
      label:
        'Presidência da República: Decreto nº 13.219, de 23 de dezembro de 2026',
      url: 'https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/decreto/d13219.htm',
    },
    {
      label:
        'Agência Brasil: Decreto que fixa salário mínimo em R$ 1.743 é publicado',
      url: 'https://agenciabrasil.ebc.com.br/economia/noticia/2026-12/decreto-que-fixa-salario-minimo-em-r-1743-e-publicado',
    },
  ],
} as const satisfies NewsDocument;
