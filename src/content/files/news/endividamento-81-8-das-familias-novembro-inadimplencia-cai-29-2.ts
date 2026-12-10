import type { NewsDocument } from '../../types';

export const newsEndividamentoPeicNovembro2026 = {
  kind: 'news',
  slug: 'endividamento-81-8-das-familias-novembro-inadimplencia-cai-29-2',
  title:
    'Endividamento sobe a 81,8% das famílias em novembro, mas contas em atraso caem',
  description:
    'Pesquisa da CNC mostra mais famílias com dívidas e menos contas atrasadas. Cartão de crédito aparece para 85,7% de quem deve.',
  category: 'financas',
  coverImage: {
    src: '/images/news/endividamento-81-8-das-familias-novembro-inadimplencia-cai-29-2.jpg',
    alt: 'Ilustração com os números das famílias em novembro, boleto, cartão de crédito, calculadora e dinheiro.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'sara-souza',
  publishedAt: '2026-12-10',
  updatedAt: '2026-12-10',
  tags: ['dividas', 'cartao-de-credito', 'inadimplencia', 'orcamento'],
  featuredCalculators: ['simulador-de-emprestimo', 'amortizacao-antecipada'],
  highlights: [
    {
      value: '81,8%',
      label: 'Famílias com dívidas em novembro',
      note: 'Eram 81,6% em outubro.',
    },
    {
      value: '29,2%',
      label: 'Famílias com contas em atraso',
      note: 'Eram 29,3% em outubro.',
    },
    {
      value: '85,7%',
      label: 'Endividados que usam cartão',
      note: 'Principal tipo de dívida.',
    },
    {
      value: '29,4%',
      label: 'Renda média comprometida',
      note: 'Parcela destinada a dívidas.',
    },
  ],
  sections: [
    {
      heading: 'O que a pesquisa mostrou sobre novembro',
      paragraphs: [
        'A parcela de famílias brasileiras com alguma dívida subiu de 81,6% em outubro para 81,8% em novembro, segundo a Pesquisa de Endividamento e Inadimplência do Consumidor (Peic), da Confederação Nacional do Comércio (CNC), divulgada em 9 de dezembro. O índice interrompeu duas quedas seguidas e ficou perto do recorde de 82%, registrado em agosto.',
        'Ter dívida não é o mesmo que estar atrasado. Entram na conta compras parceladas no cartão, carnês, financiamentos e empréstimos que estão sendo pagos em dia.',
        'No atraso, o movimento foi de melhora: 29,2% das famílias tinham contas vencidas, ante 29,3% em outubro, o menor nível desde abril de 2025. As que dizem não ter condições de pagar passaram de 12,2% para 12%.',
      ],
    },
    {
      heading: 'Onde está a dívida e quem sente mais',
      image: {
        src: '/images/news/endividamento-81-8-das-familias-novembro-inadimplencia-cai-29-2-detalhe.jpg',
        alt: 'Detalhe do resumo: 81,8% endividadas, 29,2% com atraso, 12% sem como pagar e 85,7% no cartão.',
        caption:
          'Dados da CNC referentes a novembro de 2026, em ilustração do PortalFina.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'O cartão de crédito continua na liderança, citado por 85,7% das famílias endividadas. Depois vêm os carnês, com 16,1%, o crédito pessoal, com 13,1%, o financiamento da casa, com 9,8%, o do carro, com 9,3%, e o consignado, com 7,5%. O cheque especial ficou em 2,9%, o menor patamar da série. A mesma família pode ter mais de um tipo de dívida.',
        'A pressão é maior para quem ganha até três salários mínimos: nesse grupo, 85% têm dívidas, 38,3% estão com contas atrasadas e 17,6% dizem que não conseguirão pagar. Acima de dez salários mínimos, os índices são de 71,6%, 14,7% e 4,8%.',
        'Entre quem está atrasado, o tempo médio de atraso é de 64,9 dias, e 47,9% devem há mais de 90 dias. A CNC projeta que o endividamento chegue a 82% em dezembro, com a inadimplência em 29,1%.',
      ],
      table: {
        caption: 'Endividamento e atraso por faixa de renda em novembro',
        columns: ['Renda da família', 'Com dívidas', 'Em atraso'],
        rows: [
          ['Até 3 salários mínimos', '85%', '38,3%'],
          ['De 3 a 5', '83,8%', '27,8%'],
          ['De 5 a 10', '79,1%', '18,7%'],
          ['Acima de 10', '71,6%', '14,7%'],
        ],
      },
    },
    {
      heading: 'Quanto da sua renda vai para dívidas',
      paragraphs: [
        'Na média da pesquisa, 29,4% da renda das famílias endividadas está comprometida com dívidas. Em uma família com renda de R$ 3.000 por mês, isso equivale a R$ 882. Sobram R$ 2.118 para aluguel, comida, transporte, contas de casa e imprevistos.',
        'Para fazer a sua conta, some as parcelas do mês, incluindo a fatura do cartão que vem de compras parceladas, e divida pelo que entra de dinheiro. Se o resultado subir mês após mês, é sinal de que novas compras estão se acumulando sobre as antigas.',
        'A pesquisa também mostra que 18,9% das famílias endividadas comprometem mais da metade da renda. Nessa situação, qualquer gasto fora do previsto tende a virar atraso.',
      ],
    },
    {
      heading: 'O que fazer antes que o 13º acabe',
      paragraphs: [
        'Com a segunda parcela do 13º salário paga até 18 de dezembro, quem tem dívida pode usar parte do dinheiro para quitar o que cobra juros mais altos. Rotativo do cartão e cheque especial costumam vir primeiro na fila.',
        'Antes de aceitar um acordo, peça o valor total a pagar, o Custo Efetivo Total (CET) e a data de cada parcela. Parcela pequena com prazo longo pode sair bem mais cara. Se for antecipar um empréstimo, a lei garante a redução proporcional dos juros.',
        'Reserve também o dinheiro das despesas de janeiro, como IPVA, matrícula e material escolar, para não voltar ao cartão logo no começo de 2027.',
      ],
    },
  ],
  faq: [
    {
      question: 'Qual a diferença entre endividado e inadimplente?',
      answer:
        'Endividado tem alguma dívida a vencer ou vencida. Inadimplente é quem já está com pagamento atrasado.',
    },
    {
      question: 'Qual é a dívida mais comum das famílias?',
      answer:
        'O cartão de crédito, citado por 85,7% das famílias endividadas em novembro, segundo a CNC.',
    },
  ],
  sources: [
    {
      label:
        'CNC: endividamento volta a subir e atinge 81,8% dos brasileiros em novembro',
      url: 'https://portaldocomercio.org.br/acoes-institucionais/cnc-endividamento-volta-a-subir-e-atinge-818-dos-brasileiros-em-novembro/',
    },
    {
      label:
        'InfoMoney: endividamento das famílias volta a subir e atinge 81,8% em novembro',
      url: 'https://www.infomoney.com.br/economia/endividamento-das-familias-volta-a-subir-apos-2-meses-e-atinge-818-em-novembro/',
    },
  ],
} as const satisfies NewsDocument;
