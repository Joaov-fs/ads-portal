import type { NewsDocument } from '../../types';

export const newsAtaCopom1512Inflacao2027 = {
  kind: 'news',
  slug: 'ata-copom-15-12-inflacao-5-1-em-2027-e-juros-altos-por-mais-tempo',
  title:
    'Ata do Copom projeta inflação de 5,1% em 2027 e diz que juros altos devem durar mais',
  description:
    'A ata de 15/12 mostra Selic em 13,75%, inflação acima do teto de 4,5% em 2026 e 2027 e nenhum sinal de corte. Veja o que isso muda no seu bolso.',
  category: 'mercado',
  coverImage: {
    src: '/images/news/ata-copom-15-12-inflacao-5-1-em-2027-e-juros-altos-por-mais-tempo.jpg',
    alt: 'Documento com as projeções da ata do Copom, calendário de dezembro com o dia 15 marcado, gráfico de inflação, café e moedas.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'thales-xavier',
  publishedAt: '2026-12-15',
  updatedAt: '2026-12-15',
  tags: ['copom', 'selic', 'inflacao', 'juros', 'banco-central'],
  featuredCalculators: ['tesouro-selic', 'cdb-liquido', 'lci-lca'],
  highlights: [
    {
      value: '5,1%',
      label: 'Inflação projetada para 2027',
      note: 'Acima do teto da meta, que é de 4,5%.',
    },
    {
      value: '13,75%',
      label: 'Selic mantida por unanimidade',
    },
    {
      value: '5,5%',
      label: 'Inflação projetada para 2026',
    },
    {
      value: '3,6%',
      label: 'Projeção para o 2º tri de 2028',
    },
  ],
  sections: [
    {
      heading: 'O que a ata do Copom revelou em 15/12',
      paragraphs: [
        'O Banco Central divulgou em 15/12 a ata da reunião do Comitê de Política Monetária realizada em 8 e 9/12. Na decisão, o Copom manteve a Selic em 13,75% ao ano, por unanimidade, pela segunda vez seguida. A ata é o documento que explica o raciocínio por trás da decisão e dá pistas sobre os próximos passos.',
        'O recado central é que o comitê não vê espaço para voltar a cortar juros por enquanto. O texto indica que a política monetária precisa continuar restritiva por mais tempo do que o comitê consideraria apropriado em outras circunstâncias, e que os riscos para a inflação seguem acima do usual, com viés de alta.',
        'Esta notícia traz o que a ata acrescenta à decisão de 9/12, já noticiada pelo portal. A decisão em si tratou do número da Selic. A ata mostra por que o Banco Central acha que ainda não é hora de baixá-la.',
      ],
    },
    {
      heading: 'Inflação projetada fica acima do teto da meta',
      image: {
        src: '/images/news/ata-copom-15-12-inflacao-5-1-em-2027-e-juros-altos-por-mais-tempo-detalhe.jpg',
        alt: 'Detalhe da ilustração: quadro com as projeções de inflação da ata do Copom e o calendário de dezembro de 2026.',
        caption: 'Valores citados na ata divulgada em 15/12/2026.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'As projeções do Copom para a inflação acumulada em quatro trimestres são de 5,5% para 2026 e de 5,1% para 2027. A meta é de 3%, com tolerância até 4,5%. Ou seja, as duas projeções ficam acima do teto. Para o segundo trimestre de 2028, considerado o horizonte relevante da política monetária, a projeção é de 3,6%, ainda acima do centro da meta.',
        'O boletim Focus de 14/12 mostrava expectativa de mercado de 5,2% para 2026. Para 2027, a leitura citada junto com a ata é de 5,3%. Segundo a ata, as expectativas para 2027 se afastaram ainda mais da meta desde a reunião anterior.',
      ],
      table: {
        caption: 'Projeções de inflação do Copom e meta',
        columns: ['Período', 'Projeção', 'Comparação com a meta'],
        rows: [
          ['2026', '5,5%', 'Acima do teto de 4,5%'],
          ['2027', '5,1%', 'Acima do teto de 4,5%'],
          ['2º trimestre de 2028', '3,6%', 'Acima do centro de 3%'],
        ],
      },
    },
    {
      heading: 'Os choques que o Banco Central aponta',
      paragraphs: [
        'A ata lista quatro fontes de pressão sobre os preços: o petróleo mais caro, por causa dos conflitos no Oriente Médio; os efeitos do El Niño sobre o clima; o impacto do fim da escala 6x1 sobre os custos do trabalho; e a desvalorização do real, ligada a incertezas internas.',
        'O comitê afirma que, em regra, não reage aos efeitos iniciais de choques de oferta, porque eles tendem a ser passageiros. Mas avisa que vai reagir com firmeza se esses choques contaminarem as expectativas e os preços em geral. É por isso que as expectativas de inflação para 2027 pesam tanto na decisão.',
        'O texto também descreve uma atividade econômica em desaceleração. Mesmo assim, o Banco Central diz que o esfriamento da economia, sozinho, não garante a volta da inflação para a meta.',
      ],
    },
    {
      heading: 'O que muda para quem investe e para quem deve',
      paragraphs: [
        'Para quem tem dívida, a mensagem é de juros altos por mais tempo: cartão de crédito, cheque especial e financiamentos não devem ficar mais baratos no curto prazo. Quem pretende financiar um carro ou um imóvel em 2027 deve planejar contando com taxas ainda elevadas.',
        'Para quem investe em renda fixa, o cenário é favorável ao rendimento, mas exige atenção à inflação. Na manhã de 15/12, às 10h17, o Tesouro Prefixado 2029 pagava 13,74% ao ano, contra 13,70% na véspera. O IPCA+ 2040 passou de IPCA + 7,14% para IPCA + 7,18%. A maior parte dos títulos subiu de 2 a 4 pontos-base depois da ata.',
        'Os valores são de um momento do dia e mudam. O que vale é a taxa exibida na tela do Tesouro Direto na hora da compra.',
      ],
    },
    {
      heading: 'Exemplo: R$ 10.000 a 13,75% contra inflação de 5,1%',
      paragraphs: [
        'Para entender o efeito dos juros altos, use uma conta simplificada. Suponha R$ 10.000 aplicados por um ano a 13,75%, sem considerar Imposto de Renda, taxas nem a variação diária da Selic. O saldo bruto seria de R$ 11.375.',
        'Com a inflação de 5,1% projetada para 2027, os mesmos R$ 10.000 precisariam virar R$ 10.510 para manter o poder de compra. A diferença, de R$ 865, é o ganho acima da inflação, antes de impostos e taxas.',
        'É uma conta para dar a dimensão do que está em jogo, não uma promessa de resultado. A Selic pode mudar ao longo do ano e o rendimento real de cada produto depende do prazo, do imposto e do emissor. As calculadoras do portal ajudam a simular o resultado líquido de cada opção.',
      ],
    },
    {
      heading: 'O que observar nas próximas semanas',
      paragraphs: [
        'Analistas ouvidos pela imprensa avaliam que a ata reduz a chance de afrouxamento no início de 2027. Uma das projeções citadas é de dois cortes de 0,25 ponto percentual no fim de 2027, o que levaria a Selic a 13,25%. É uma estimativa de mercado, não uma sinalização do Banco Central.',
        'Os próximos sinais virão do boletim Focus, das divulgações de inflação do IBGE e da primeira reunião do Copom de 2027. A ata mostra que o comitê quer ver as expectativas de inflação caírem antes de mexer nos juros.',
      ],
    },
  ],
  faq: [
    {
      question: 'A Selic vai cair em breve?',
      answer:
        'A ata não indica corte. O comitê diz que a política monetária precisa seguir restritiva por mais tempo, e a decisão dependerá da inflação e das expectativas.',
    },
    {
      question: 'O que é a ata do Copom?',
      answer:
        'É o documento que o Banco Central publica depois de cada reunião, com a avaliação do comitê sobre a economia e os motivos da decisão sobre a Selic.',
    },
    {
      question: 'O que a Selic alta significa para quem tem dívida?',
      answer:
        'Crédito caro por mais tempo. Cartão, cheque especial e financiamentos seguem com juros elevados, então vale renegociar e comparar taxas antes de contratar.',
    },
  ],
  sources: [
    {
      label: 'Banco Central: atas do Copom',
      url: 'https://www.bcb.gov.br/controleinflacao/atascopom',
    },
    {
      label:
        'Atlas Público: ata do Copom aponta inflação acima do teto da meta',
      url: 'https://atlaspublico.com.br/bcb/noticias/ata-do-copom-aponta-inflacao-acima-do-limite-e-juros-110795',
    },
    {
      label: 'Seu Dinheiro: os recados da ata do Copom para o seu bolso',
      url: 'https://www.seudinheiro.com/2026/financas-pessoais/juros-altos-e-inflacao-fora-da-meta-os-recados-da-ata-copom-do-bc-para-o-seu-bolso-e-onde-deixar-o-dinheiro-em-2027-rmjk/',
    },
    {
      label: 'SpaceMoney: Tesouro Direto sobe após a ata do Copom',
      url: 'https://www.spacemoney.com.br/investimentos/renda-fixa/tesouro-direto/tesouro-direto-taxas-sobem-apos-ata-do-copom-prefixado-2029',
    },
    {
      label: 'Agência Brasil: Copom mantém juros em 13,75% pela segunda vez',
      url: 'https://agenciabrasil.ebc.com.br/economia/noticia/2026-12/copom-mantem-juros-basicos-em-1375-ao-ano-por-segunda-vez-seguida',
    },
  ],
} as const satisfies NewsDocument;
