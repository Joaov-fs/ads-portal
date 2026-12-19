import type { NewsDocument } from '../../types';

export const newsReceitaTransacaoAmericanasRaizen = {
  kind: 'news',
  slug: 'receita-transacao-r-30-bilhoes-americanas-raizen-creditos-fiscais',
  title:
    'Receita fecha transações de R$ 30 bilhões em créditos fiscais com Americanas e Raízen',
  description:
    'Os acordos somam cerca de R$ 30 bi em créditos fiscais e encerram mais de 3 mil processos. Veja o que é transação tributária e o que muda para o contribuinte.',
  category: 'economia',
  coverImage: {
    src: '/images/news/receita-transacao-r-30-bilhoes-americanas-raizen-creditos-fiscais.jpg',
    alt: 'Documento com os números da transação tributária, termo de acordo, cédula e moedas sobre a mesa.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'sara-souza',
  publishedAt: '2026-12-19',
  updatedAt: '2026-12-19',
  tags: ['receita-federal', 'transacao-tributaria', 'pgfn', 'impostos'],
  featuredCalculators: ['porcentagem'],
  highlights: [
    {
      value: 'R$ 30 bi',
      label: 'Créditos fiscais em acordo',
      note: 'Americanas e Raízen, somadas.',
    },
    {
      value: 'R$ 22,4 bi',
      label: 'Passivo da Raízen',
      note: 'Com a PGFN e a Receita.',
    },
    {
      value: 'R$ 7,48 bi',
      label: 'Créditos da Americanas',
      note: 'Em 1.254 processos fiscais.',
    },
    {
      value: 'R$ 2,5 bi',
      label: 'Recolhidos de imediato',
      note: 'Pela Raízen, aos cofres públicos.',
    },
  ],
  sections: [
    {
      heading: 'O que a Receita fechou com as duas empresas',
      paragraphs: [
        'A Receita Federal informou em 19/12/2026 que concluiu negociações de transação tributária que envolvem cerca de R$ 30 bilhões em créditos fiscais dos grupos Americanas e Raízen. O órgão classificou o resultado como um marco na recuperação de recursos públicos e na redução do contencioso tributário, que é o estoque de disputas entre o Fisco e os contribuintes.',
        'No caso da Americanas, a negociação foi conduzida pela Equipe Nacional de Transação Tributária (ENAT), da Receita, e alcançou 1.254 processos administrativos fiscais, com cerca de R$ 7,48 bilhões em créditos tributários. No da Raízen, que contou também com a Procuradoria-Geral da Fazenda Nacional (PGFN), o passivo era de aproximadamente R$ 22,4 bilhões.',
        'Somados, os dois valores ficam em R$ 29,88 bilhões (R$ 7,48 bi mais R$ 22,4 bi), o que explica o número arredondado de R$ 30 bilhões divulgado pelo governo.',
      ],
    },
    {
      heading: 'Os números do acordo da Raízen',
      image: {
        src: '/images/news/receita-transacao-r-30-bilhoes-americanas-raizen-creditos-fiscais-detalhe.jpg',
        alt: 'Close do documento com os valores da transação: R$ 30 bi, R$ 22,4 bi, R$ 7,48 bi e R$ 2,5 bi.',
        caption: 'Os valores divulgados pela Receita em 19/12/2026.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'Segundo a Receita, do passivo de R$ 22,4 bilhões da Raízen, cerca de R$ 18 bilhões eram créditos fiscais que ainda estavam em disputa administrativa e passaram a ter constituição definitiva. O acordo encerra mais de 2 mil processos administrativos e centenas de ações judiciais.',
        'Houve ainda a conversão de aproximadamente R$ 2 bilhões em depósitos judiciais em pagamento definitivo e o recolhimento imediato de cerca de R$ 2,5 bilhões aos cofres públicos. Para ter a noção da proporção, R$ 2,5 bilhões equivalem a cerca de 11% de R$ 22,4 bilhões (2,5 dividido por 22,4).',
        'Para comparar a escala, R$ 30 bilhões correspondem a cerca de 12% dos R$ 253,9 bilhões que a Receita arrecadou em novembro, o maior valor para o mês em 2026. A comparação é só de tamanho: os acordos são créditos que passam a ser tratados em condições negociadas, não uma arrecadação de um mês.',
      ],
      table: {
        caption: 'Números divulgados pela Receita Federal',
        columns: ['Item', 'Valor'],
        rows: [
          ['Total em créditos fiscais envolvidos', 'cerca de R$ 30 bilhões'],
          ['Americanas: créditos tributários', 'cerca de R$ 7,48 bilhões'],
          ['Americanas: processos administrativos', '1.254'],
          ['Raízen: passivo', 'cerca de R$ 22,4 bilhões'],
          [
            'Raízen: créditos com constituição definitiva',
            'cerca de R$ 18 bilhões',
          ],
          ['Raízen: recolhimento imediato', 'cerca de R$ 2,5 bilhões'],
        ],
      },
    },
    {
      heading: 'O que é transação tributária e o que ela não faz',
      paragraphs: [
        'A transação tributária é um acordo em que o contribuinte e a Fazenda encerram uma disputa: o devedor paga em condições negociadas e deixa de discutir a cobrança, e o Fisco recebe e reduz processos. A Receita informou que os benefícios sobre multas, juros e encargos legais observaram os limites da legislação e que não houve redução do valor principal dos tributos devidos.',
        'Isso significa que o desconto, quando existe, incide sobre os acréscimos, e não sobre o imposto em si. Uma conta simples ajuda: numa dívida de R$ 10.000 de imposto com R$ 4.000 de multa e juros, um acordo que não mexe no principal mantém os R$ 10.000 e só negocia os R$ 4.000. Os números são um exemplo, sem relação com os casos da Americanas ou da Raízen.',
        'Segundo a Receita, os acordos reduzem litígios, diminuem a judicialização, dão maior previsibilidade a Fisco e contribuintes e diminuem o estoque de processos nas Delegacias de Julgamento e no Conselho Administrativo de Recursos Fiscais (Carf).',
      ],
    },
    {
      heading: 'O que muda para o contribuinte comum',
      paragraphs: [
        'Os acordos divulgados são de grandes grupos e não criam regra nova para pessoas físicas ou pequenas empresas. Quem tem débito em discussão na Receita pode usar as modalidades abertas ao público, como os editais de transação, que seguem regras e prazos próprios. Um deles, o de pequeno valor, tem adesão até 30/12.',
        'Quem pensa em negociar deve guardar documentos do débito, conferir a origem da cobrança e ler o edital antes de aderir, porque as condições de desconto e de parcelamento variam conforme o tipo de dívida e o valor.',
      ],
    },
  ],
  faq: [
    {
      question: 'A Receita perdoou a dívida das empresas?',
      answer:
        'Segundo a Receita, não houve redução do valor principal dos tributos. Os benefícios incidiram sobre multas, juros e encargos legais, dentro dos limites da lei.',
    },
    {
      question: 'Quanto foi pago de imediato?',
      answer:
        'No caso da Raízen, cerca de R$ 2,5 bilhões foram recolhidos de imediato, e cerca de R$ 2 bilhões em depósitos judiciais viraram pagamento definitivo.',
    },
    {
      question: 'Isso vale para qualquer contribuinte?',
      answer:
        'Os acordos são de dois grupos específicos. Pessoas e empresas com débitos em discussão podem verificar os editais de transação abertos pela Receita e pela PGFN.',
    },
  ],
  sources: [
    {
      label:
        'Agência Brasil: Receita recupera R$ 30 bilhões em negociações tributárias (19/12/2026)',
      url: 'https://agenciabrasil.ebc.com.br/justica/noticia/2026-12/receita-recupera-r-30-bilhoes-em-negociacoes-tributarias',
    },
    {
      label: 'Receita Federal: transação tributária',
      url: 'https://www.gov.br/receitafederal/pt-br/assuntos/transacao-tributaria',
    },
    {
      label: 'PGFN: Procuradoria-Geral da Fazenda Nacional',
      url: 'https://www.gov.br/pgfn/pt-br',
    },
  ],
} as const satisfies NewsDocument;
