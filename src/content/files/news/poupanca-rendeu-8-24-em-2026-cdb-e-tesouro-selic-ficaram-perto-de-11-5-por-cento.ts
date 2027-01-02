import type { NewsDocument } from '../../types';

export const newsPoupanca2026RendaFixa = {
  kind: 'news',
  slug: 'poupanca-rendeu-8-24-em-2026-cdb-e-tesouro-selic-ficaram-perto-de-11-5-por-cento',
  title:
    'Poupança rendeu 8,24% em 2026; CDB e Tesouro Selic ficaram perto de 11,5%',
  description:
    'Simulação com R$ 10 mil mostra R$ 10.824,20 na poupança e até R$ 11.154,39 no CDB de 100% do CDI. Veja a conta, a inflação e o que muda em 2027.',
  category: 'mercado',
  coverImage: {
    src: '/images/news/poupanca-rendeu-8-24-em-2026-cdb-e-tesouro-selic-ficaram-perto-de-11-5-por-cento-foto.jpg',
    alt: 'Topo dos três blocos do edifício-sede do Banco Central, em Brasília, contra o céu azul.',
    caption: 'Edifício-sede do Banco Central, em Brasília.',
    credit: 'Foto: Jonas Pereira/Agência Senado',
    license: 'CC BY 2.0',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Edif%C3%ADcio_sede_do_Banco_Central_do_Brasil_(16011635094).jpg',
  },
  authorId: 'pedro-bueno-salvador',
  publishedAt: '2027-01-02',
  updatedAt: '2027-01-02',
  tags: ['poupanca', 'cdb', 'tesouro-selic', 'selic', 'renda-fixa', 'cdi'],
  featuredCalculators: ['cdb-x-poupanca', 'cdb-liquido', 'tesouro-selic'],
  inOneMinute: {
    whatHappened:
      'Simulação do InfoMoney com taxas do Banco Central mostra que R$ 10 mil aplicados em 30/12/2025 viraram R$ 10.824,20 na poupança e até R$ 11.154,39 no CDB de 100% do CDI.',
    whatChangesForYou:
      'Quem deixou a reserva na poupança ganhou bem menos que no CDB ou no Tesouro Selic. A diferença só encolhe se a Selic cair abaixo de 8,5% ao ano, quando a poupança passa a render 70% da Selic mais a TR.',
    whatComesNext:
      'O Copom decide a Selic em 27/1, o IPCA fechado de 2026 sai em janeiro e as novas LCI e LCA já pagam 5% de IR desde 1º/1. Compare o rendimento líquido antes de escolher.',
  },
  highlights: [
    {
      value: 'R$ 1.399',
      label: 'Rendimento bruto do CDB',
      note: 'Antes do IR de 17,5% sobre o ganho.',
    },
    {
      value: '86,8%',
      label: 'CDI para a LCI empatar',
      note: 'Com o IR de 5% das letras novas.',
    },
    {
      value: 'R$ 10.508',
      label: 'Valor para acompanhar a inflação',
      note: 'IPCA-15 de 5,08% em 12 meses.',
    },
  ],
  sections: [
    {
      heading: 'Quanto R$ 10 mil renderam em 2026',
      paragraphs: [
        'O InfoMoney simulou uma aplicação de R$ 10 mil em 30/12/2025, resgatada em 29/12/2026, com as taxas diárias do Banco Central e os preços do Tesouro Nacional. Os valores abaixo já descontam imposto e custódia. É um retrato do que aconteceu em 2026, e rentabilidade passada não garante ganho futuro.',
        'O CDI acumulou 13,99% no período, contra 8,24% da poupança. Nessa conta, um CDB que paga 100% do CDI rendeu R$ 1.399 brutos. A Receita Federal ficou com R$ 245, pela alíquota de 17,5% que vale para aplicações entre 361 e 720 dias.',
      ],
      table: {
        caption: 'R$ 10 mil aplicados em 30/12/2025 e resgatados em 29/12/2026',
        columns: ['Aplicação', 'Saldo líquido', 'Ganho líquido'],
        rows: [
          ['CDB de 100% do CDI', 'R$ 11.154,39', 'R$ 1.154,39'],
          ['Tesouro Selic 2031', 'R$ 11.145,54', 'R$ 1.145,54'],
          ['LCI ou LCA de 82,5% do CDI', 'R$ 11.141,03', 'R$ 1.141,03'],
          ['Poupança', 'R$ 10.824,20', 'R$ 824,20'],
        ],
      },
    },
    {
      heading: 'Por que a poupança ficou para trás',
      image: {
        src: '/images/news/poupanca-rendeu-8-24-em-2026-cdb-e-tesouro-selic-ficaram-perto-de-11-5-por-cento-detalhe.jpg',
        alt: 'Fachada do edifício-sede do Banco Central, em Brasília, com palmeiras e árvores em primeiro plano.',
        caption:
          'Sede do Banco Central, em Brasília, onde o Copom define a Selic.',
        credit: 'Foto: Jonas Pereira/Agência Senado',
        license: 'CC BY 2.0',
        sourceUrl:
          'https://commons.wikimedia.org/wiki/File:Edif%C3%ADcio_sede_do_Banco_Central_do_Brasil_(16011635094).jpg',
      },
      paragraphs: [
        'Enquanto a Selic está acima de 8,5% ao ano, a poupança rende 0,5% ao mês mais a Taxa Referencial (TR). Em 2026 a Selic caiu cinco vezes, de 15% para 13,75% ao ano, mas continuou bem acima desse piso. Como a regra da poupança não acompanha a Selic nessa faixa, o retorno fica travado enquanto os títulos pós-fixados seguem o juro básico.',
        'A diferença aparece em reais: em relação à poupança, o CDB de 100% do CDI rendeu R$ 330,19 a mais sobre os R$ 10 mil, e o Tesouro Selic, R$ 321,34 a mais. Em uma reserva de R$ 30 mil, a diferença proporcional passa de R$ 990, já descontado o imposto.',
        'A simulação também mostra um detalhe da poupança: quem saca antes do último crédito de rendimento, em 1º de janeiro, fica com R$ 10.752,01 em vez de R$ 10.824,20.',
      ],
    },
    {
      heading: 'Os investimentos ganharam da inflação?',
      paragraphs: [
        'O IPCA-15 de dezembro acumulou 5,08% em 12 meses. Para manter o poder de compra, R$ 10 mil de dezembro de 2025 teriam de virar R$ 10.508. O CDB ficou R$ 646,39 acima desse valor, e a poupança, R$ 316,20 acima.',
        'Ou seja, todas as aplicações da tabela superaram a inflação medida pela prévia, mas com ganhos reais muito diferentes. O IPCA fechado de 2026 será divulgado em janeiro pelo IBGE e pode ficar um pouco diferente do IPCA-15.',
      ],
    },
    {
      heading: 'O que muda para quem investe em 2027',
      paragraphs: [
        'Desde 1º/1/2027, LCI e LCA novas pagam 5% de imposto de renda sobre o ganho. Títulos emitidos e integralizados até 31/12/2026 continuam isentos. Para empatar com um CDB de 100% do CDI, uma LCI nova precisaria pagar cerca de 86,8% do CDI, e não mais 82,5%.',
        'A Selic também pesa. O Comitê de Política Monetária (Copom) faz sua primeira reunião de 2027 em 27/1. Se a taxa cair, o rendimento dos títulos pós-fixados cai junto, mas a poupança só muda de regra se a Selic chegar a 8,5% ao ano ou menos.',
        'Quanto à segurança, o Fundo Garantidor de Créditos (FGC) cobre até R$ 250 mil por CPF e por instituição em CDB, LCI, LCA e poupança. O Tesouro Selic tem a garantia do governo federal. Antes de aplicar, confira prazo, liquidez e o percentual do CDI oferecido pela instituição.',
      ],
    },
  ],
  faq: [
    {
      question: 'Quanto a poupança rende quando a Selic está acima de 8,5%?',
      answer:
        'Rende 0,5% ao mês mais a TR. Quando a Selic é igual ou menor que 8,5% ao ano, passa a render 70% da Selic mais a TR.',
    },
    {
      question: 'CDB e Tesouro Selic têm risco?',
      answer:
        'O CDB tem a cobertura do FGC até R$ 250 mil por CPF e por instituição, e o Tesouro Selic tem garantia do governo federal. O rendimento de 2026 não garante o de 2027.',
    },
  ],
  sources: [
    {
      label:
        'InfoMoney: poupança ficou para trás em 2026, veja quanto renderam R$ 10 mil na renda fixa',
      url: 'https://infomoney.com.br/onde-investir/poupanca-ficou-para-tras-em-2026-veja-quanto-renderam-r-10-mil-na-renda-fixa',
    },
    {
      label: 'InfoMoney: IPCA-15 sobe 0,67% em dezembro e avança 5,08% em 2026',
      url: 'https://infomoney.com.br/economia/ipca-15-previa-inflacao-ibge-dezembro-ano-2026',
    },
    {
      label: 'O Povo: LCI e LCA passam a pagar IR de 5% em 2027',
      url: 'https://www.opovo.com.br/noticias/economia/2026/12/30/lci-e-lca-passam-a-pagar-ir-de-5-em-2027-veja-o-que-muda.html',
    },
    { label: 'Banco Central do Brasil', url: 'https://www.bcb.gov.br/' },
  ],
} as const satisfies NewsDocument;
