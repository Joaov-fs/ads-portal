import type { NewsDocument } from '../../types';

export const newsTrabucoFebrabanPrimeiraFala = {
  kind: 'news',
  slug: 'trabuco-febraban-primeira-fala-metas-fiscais-conter-gastos-e-estabilizar-a-divida',
  title:
    'Trabuco, em 1ª fala como futuro ministro da Fazenda, promete metas fiscais, gasto contido e dívida estável',
  description:
    'Na Febraban, em 01/12, o futuro ministro disse que não começará do zero e citou três compromissos. Galípolo lembrou que a inflação ainda está acima da meta de 3%.',
  category: 'politica',
  coverImage: {
    src: '/images/news/trabuco-febraban-primeira-fala-metas-fiscais-conter-gastos-e-estabilizar-a-divida.jpg',
    alt: 'Documento com os compromissos fiscais citados na Febraban em 01/12, etiqueta Fazenda 2027, moeda de real e celular com a data da fala.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'pedro-bueno-salvador',
  publishedAt: '2026-12-02',
  updatedAt: '2026-12-02',
  tags: ['fazenda', 'trabuco', 'febraban', 'meta-fiscal', 'divida-publica'],
  featuredCalculators: ['tesouro-selic', 'cdi'],
  highlights: [
    {
      value: '01/12',
      label: 'Primeira fala pública',
      note: 'Almoço anual da Febraban, em São Paulo.',
    },
    {
      value: '3 metas',
      label: 'Compromissos citados',
      note: 'Cumprir metas fiscais, conter despesas e estabilizar a dívida.',
    },
    {
      value: '3%',
      label: 'Meta de inflação',
      note: 'Galípolo disse que a inflação ainda não convergiu.',
    },
  ],
  sections: [
    {
      heading: 'O que Trabuco disse na primeira fala como futuro ministro',
      paragraphs: [
        'O futuro ministro da Fazenda, Luiz Carlos Trabuco, fez em 01/12 a primeira fala pública desde que o presidente Lula confirmou o banqueiro no comando da equipe econômica. O discurso foi no almoço anual da Federação Brasileira de Bancos (Febraban), em São Paulo.',
        'Trabuco afirmou que a responsabilidade fiscal "não é escolha de ocasião", mas condição para o país crescer de forma sustentável. Disse também que dará continuidade aos esforços da atual equipe econômica para recuperar a confiança nas contas públicas e resumiu: "O principal é que nós não vamos começar do zero."',
        'Os três compromissos que ele listou foram cumprir as metas fiscais, conter o crescimento das despesas e estabilizar a dívida pública. Segundo ele, a melhora no perfil da dívida, com preservação das políticas sociais, tende a trazer mais confiança.',
      ],
    },
    {
      heading: 'Juros, Congresso e a passagem de bastão',
      image: {
        src: '/images/news/trabuco-febraban-primeira-fala-metas-fiscais-conter-gastos-e-estabilizar-a-divida-detalhe.jpg',
        alt: 'Detalhe da ilustração: documento com evento, data, compromisso com metas fiscais, gasto e dívida.',
        caption: 'Os pontos da fala de 01/12 resumidos na ilustração.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'Trabuco disse que a harmonia entre a política fiscal, do governo, e a monetária, do Banco Central, deve resultar em juros mais adequados. Ele não anunciou nenhuma medida nem número novo, e a Selic só muda por decisão do Copom, que em novembro manteve a taxa em 13,75% ao ano.',
        'O futuro ministro também acenou ao Congresso, que chamou de "fortaleza da democracia", e disse ver Legislativo e Judiciário como parceiros no crescimento, na preservação do emprego e no controle da inflação.',
        'O atual ministro, Dario Durigan, estava ao lado de Trabuco e disse que a passagem de bastão será tranquila e que a escolha transmite confiança. O presidente do Banco Central, Gabriel Galípolo, classificou a indicação como gesto de pragmatismo de Lula e disse que o anúncio aproximou o real de outras moedas emergentes. Ele lembrou que a inflação ainda não convergiu para a meta de 3%, e que por isso os juros seguem elevados.',
      ],
    },
    {
      heading: 'O que isso muda para o seu bolso',
      paragraphs: [
        'Por enquanto, nada muda nas regras: Trabuco só assume em 2027, e a fala não trouxe proposta de imposto, corte ou benefício. Quem decide hoje sobre o Orçamento e a política econômica continua sendo a atual equipe.',
        'O efeito prático está nos juros. Enquanto a Selic fica em 13,75%, o dinheiro parado em renda fixa pós-fixada segue rendendo bem, e o crédito segue caro. Em um Tesouro Selic de R$ 10.000, um ano a 13,75% bruto renderia cerca de R$ 1.375 antes do imposto e das taxas. É uma conta de referência, não uma previsão: a taxa muda a cada reunião do Copom.',
        'Vale acompanhar três pontos nas próximas semanas: a data da posse, a equipe que Trabuco montar e as propostas de contenção de gastos que chegarem ao Congresso. As calculadoras do portal ajudam a comparar Tesouro Selic e CDI em diferentes cenários de juros.',
      ],
    },
  ],
  faq: [
    {
      question: 'O que Trabuco prometeu na Febraban?',
      answer:
        'Cumprir as metas fiscais, conter o crescimento das despesas e estabilizar a dívida pública, com preservação das políticas sociais, segundo a Agência Brasil.',
    },
    {
      question: 'A fala muda a taxa Selic?',
      answer:
        'Não. A Selic é definida pelo Copom, que em novembro manteve a taxa em 13,75% ao ano. Trabuco apenas disse esperar juros mais adequados com a harmonia entre política fiscal e monetária.',
    },
    {
      question: 'Quando Trabuco assume a Fazenda?',
      answer:
        'A escolha vale para o próximo mandato, a partir de 2027. Até lá, Dario Durigan segue como ministro da Fazenda.',
    },
  ],
  sources: [
    {
      label:
        'Agência Brasil (Rádio Nacional): Em primeira fala, Trabuco promete cumprir metas fiscais e conter gasto',
      url: 'https://agenciabrasil.ebc.com.br/radioagencia-nacional/economia/audio/2026-12/em-primeira-fala-trabuco-promete-cumprir-metas-fiscais-e-conter-gasto',
    },
    {
      label:
        'Agência Brasil: BC surpreende e mantém juros básicos em 13,75% ao ano',
      url: 'https://agenciabrasil.ebc.com.br/economia/noticia/2026-11/bc-surpreende-e-mantem-juros-basicos-em-1375-ao-ano',
    },
    {
      label: 'Banco Central: Copom mantém a Selic em 13,75% ao ano',
      url: 'https://www.bcb.gov.br/en/pressdetail/2695/nota',
    },
  ],
} as const satisfies NewsDocument;
