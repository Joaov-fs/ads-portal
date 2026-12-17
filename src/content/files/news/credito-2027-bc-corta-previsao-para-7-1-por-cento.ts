import type { NewsDocument } from '../../types';

export const newsCredito2027Bc = {
  kind: 'news',
  slug: 'credito-2027-bc-corta-previsao-para-7-1-por-cento',
  title:
    'Crédito vai crescer menos: BC corta previsão de 2027 de 8,8% para 7,1%',
  description:
    'Banco Central reduz em 17/12 a previsão de crédito para 2026 e 2027. Dívidas das famílias e inadimplência estão em recorde. Veja o que fazer.',
  category: 'mercado',
  coverImage: {
    src: '/images/news/credito-2027-bc-corta-previsao-para-7-1-por-cento.jpg',
    alt: 'Ilustração com as projeções de crédito do Banco Central, cartões, boleto, calculadora e moedas.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'pedro-bueno-salvador',
  publishedAt: '2026-12-17',
  updatedAt: '2026-12-17',
  tags: ['credito', 'juros', 'selic', 'dividas', 'banco-central'],
  featuredCalculators: [
    'simulador-de-emprestimo',
    'amortizacao-antecipada',
    'juros-compostos',
  ],
  highlights: [
    {
      value: '7,1%',
      label: 'Alta do crédito prevista para 2027',
      note: 'Em setembro, a estimativa era de 8,8%.',
    },
    { value: '50,1%', label: 'Endividamento das famílias em agosto' },
    { value: '29%', label: 'Renda comprometida com dívidas' },
    { value: '5,1%', label: 'Inadimplência em outubro' },
  ],
  sections: [
    {
      heading: 'O que o Banco Central passou a prever',
      paragraphs: [
        'O Banco Central reduziu em 17/12, no Relatório de Política Monetária, a previsão de crescimento do crédito no país. Para 2026, a alta esperada caiu de 9,1% para 7,5%. Para 2027, de 8,8% para 7,1%. Os números anteriores eram os do relatório de setembro.',
        'O crédito continua crescendo, só que em ritmo menor. O indicador mede o saldo de empréstimos e financiamentos, e não a quantidade de pedidos aprovados. Segundo o relatório, a desaceleração da economia também aparece nas projeções de crédito.',
        'O corte atinge famílias e empresas. No caso das famílias, a previsão de 2027 passou de 9,4% para 7,9%. Para as empresas, de 7,7% para 5,7%. No crédito livre, em que os juros são negociados entre banco e cliente, a expectativa para 2027 recuou de 7,8% para 5,8%.',
      ],
      table: {
        caption: 'Crescimento do crédito previsto pelo Banco Central',
        columns: ['Recorte', '2026', '2027'],
        rows: [
          ['Total', '7,5%', '7,1%'],
          ['Famílias', '8,4%', '7,9%'],
          ['Empresas', '5,8%', '5,7%'],
          ['Crédito livre', '5,4%', '5,8%'],
          ['Crédito direcionado', '10,2%', '8,6%'],
        ],
      },
    },
    {
      heading: 'Dívida e inadimplência em nível recorde',
      image: {
        src: '/images/news/credito-2027-bc-corta-previsao-para-7-1-por-cento-detalhe.jpg',
        alt: 'Detalhe do resumo com as previsões de crédito para 2026 e 2027.',
        caption: 'Previsões divulgadas pelo Banco Central em 17/12/2026.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'O endividamento das famílias chegou a 50,1% da renda em agosto, o maior percentual da série. O comprometimento da renda com o pagamento de dívidas ficou em 29% em setembro.',
        'A inadimplência no Sistema Financeiro Nacional alcançou 5,1% em outubro, também um recorde. O Banco Central ressalta que parte da alta vem de mudanças em critérios contábeis, além de fatores econômicos como juros altos e endividamento.',
        'A Selic está em 13,75% ao ano, mantida pelo Copom na reunião de dezembro. Juros altos encarecem o crédito e desestimulam o consumo. Para 2027, o Banco Central prevê que o consumo das famílias cresça 0,7%, metade do 1,4% esperado antes.',
      ],
    },
    {
      heading: 'Exemplo em reais: quanto 29% da renda representa',
      paragraphs: [
        'A conta a seguir é uma ilustração com o percentual médio e não descreve uma família específica. Em uma renda mensal de R$ 5.000, comprometer 29% significa pagar R$ 1.450 por mês em dívidas. Sobram R$ 3.550 para aluguel, comida, transporte, contas e imprevistos.',
        'Se essa casa assumir uma nova parcela de R$ 300, o total sobe para R$ 1.750, ou 35% da renda. Antes de contratar, vale listar todas as parcelas, somar e comparar com o que entra de fato no mês.',
        'O simulador de empréstimo do PortalFina mostra o valor da prestação e o total pago. A diferença entre o total e o valor emprestado é o custo da dívida, número que costuma passar despercebido quando o foco fica só na parcela.',
      ],
    },
    {
      heading: 'O que muda para quem precisa de crédito',
      paragraphs: [
        'Uma previsão menor não significa que os bancos vão parar de emprestar. Significa que o Banco Central espera um mercado mais lento, com famílias mais endividadas e juros ainda elevados. Na prática, vale esperar uma análise de crédito mais cuidadosa.',
        'Quem tem dívida cara, como rotativo do cartão e cheque especial, tende a ganhar ao trocar por uma linha mais barata ou renegociar. Peça sempre o Custo Efetivo Total, que reúne juros, tarifas, impostos e seguros, e compare propostas de mais de uma instituição.',
        'Quem tem dinheiro sobrando pode avaliar antecipar parcelas, o que dá direito à redução proporcional dos juros. A decisão deve preservar uma reserva para emergências, já que o crédito pode ficar mais difícil justamente quando é necessário.',
      ],
    },
  ],
  faq: [
    {
      question: 'O crédito vai diminuir em 2027?',
      answer:
        'Pela projeção, não. O saldo continua subindo, mas em ritmo menor: 7,1% em vez dos 8,8% previstos antes.',
    },
    {
      question: 'A previsão pode mudar?',
      answer:
        'Sim. O Banco Central revisa as projeções a cada trimestre, conforme saem os novos dados.',
    },
  ],
  sources: [
    {
      label: 'Banco Central: Relatório de Política Monetária',
      url: 'https://www.bcb.gov.br/publicacoes/rpm',
    },
    {
      label: 'Agência Brasil: BC reduz previsão de crescimento do PIB em 2027',
      url: 'https://agenciabrasil.ebc.com.br/economia/noticia/2026-12/bc-reduz-de-14-para-07-previsao-de-crescimento-do-pib-em-2027',
    },
    {
      label:
        'InfoMoney: BC reduz estimativa de expansão do crédito em 2026 a 7,5%',
      url: 'https://www.infomoney.com.br/economia/bc-reduz-estimativa-de-expansao-do-credito-em-2026-a-75-ve-desaceleracao-em-2027/',
    },
  ],
} as const satisfies NewsDocument;
