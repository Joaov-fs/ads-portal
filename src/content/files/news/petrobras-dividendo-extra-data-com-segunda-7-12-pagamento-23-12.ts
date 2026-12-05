import type { NewsDocument } from '../../types';

export const newsPetrobrasDataCom7Dezembro = {
  kind: 'news',
  slug: 'petrobras-dividendo-extra-data-com-segunda-7-12-pagamento-23-12',
  title:
    'Petrobras: segunda, 7/12, é a data de corte do dividendo extra de R$ 1,21 por ação',
  description:
    'Quem tiver PETR3 ou PETR4 na posição de 7/12 recebe R$ 1,21 por ação em 23/12. Veja a conta, o efeito da data ex e quando há imposto de 10%.',
  category: 'mercado',
  coverImage: {
    src: '/images/news/petrobras-dividendo-extra-data-com-segunda-7-12-pagamento-23-12.jpg',
    alt: 'Documento do dividendo extra, calendário de dezembro com os dias 7 e 23 marcados, calculadora e moedas.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'pedro-bueno-salvador',
  publishedAt: '2026-12-05',
  updatedAt: '2026-12-05',
  tags: ['petrobras', 'dividendos', 'acoes', 'mercado', 'imposto-de-renda'],
  featuredCalculators: ['porcentagem', 'cdb-liquido'],
  highlights: [
    {
      value: '7/12',
      label: 'Data de corte na B3',
      note: 'A data ex começa em 8/12.',
    },
    {
      value: 'R$ 1,21',
      label: 'Dividendo extra por ação',
      note: 'Valor exato: R$ 1,21035949.',
    },
    { value: '23/12', label: 'Pagamento previsto', note: 'Parcela única.' },
    {
      value: '2,89%',
      label: 'Retorno sobre ação a R$ 41,81',
      note: 'Valor bruto, só do dividendo extra.',
    },
  ],
  sections: [
    {
      heading: 'O prazo que vence na segunda-feira',
      paragraphs: [
        'A segunda-feira, 7/12, é a data de corte do dividendo extraordinário de R$ 15,6 bilhões aprovado pela Petrobras em 23/11. Tem direito quem estiver na posição de acionista nessa data, na B3, com ações ordinárias (PETR3) ou preferenciais (PETR4). O valor é de R$ 1,21035949 por ação nos dois casos.',
        'A partir de terça-feira, 8/12, os papéis passam a ser negociados sem esse direito, a chamada data ex. Quem comprar a partir de 8/12 não recebe o extra. Quem tinha as ações na data de corte continua com o direito mesmo que venda depois. O pagamento está marcado para 23/12.',
        'Para os recibos negociados em Nova York (ADRs), as datas são outras: corte em 9/12 e pagamento a partir de 31/12.',
      ],
      table: {
        caption: 'Calendário do dividendo extra na B3',
        columns: ['Etapa', 'Data'],
        rows: [
          ['Aprovação pelo conselho', '23/11/2026'],
          ['Data de corte', '7/12/2026'],
          ['Data ex', '8/12/2026'],
          ['Pagamento', '23/12/2026'],
        ],
      },
    },
    {
      heading: 'Quanto cai na conta: exemplos em reais',
      image: {
        src: '/images/news/petrobras-dividendo-extra-data-com-segunda-7-12-pagamento-23-12-detalhe.jpg',
        alt: 'Detalhe do documento com valor por ação e o calendário de dezembro.',
        caption: 'O corte é em 7/12 e o crédito está previsto para 23/12.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'A conta é a quantidade de ações multiplicada por R$ 1,21035949. Com 100 ações, o valor bruto é de R$ 121,04. Com 500, são R$ 605,18. Com 1.000, R$ 1.210,36.',
        'Tomando a cotação de referência de R$ 41,81 para PETR4, 100 ações custam R$ 4.181. O dividendo de R$ 121,04 corresponde a cerca de 2,89% desse valor. O preço muda a cada negócio, e o percentual muda junto.',
        'Esse retorno não é um ganho garantido para quem compra na véspera. Na data ex, o preço da ação costuma ser ajustado para baixo pelo valor do provento, e a cotação também oscila com o petróleo, o câmbio e o noticiário. Além disso, a empresa informou que o extra será descontado da remuneração do exercício de 2026 a ser aprovada na assembleia de 2027, ou seja, funciona como antecipação.',
      ],
      table: {
        caption: 'Valor bruto do dividendo extra',
        columns: ['Ações', 'Valor em 23/12'],
        rows: [
          ['100', 'R$ 121,04'],
          ['500', 'R$ 605,18'],
          ['1.000', 'R$ 1.210,36'],
          ['5.000', 'R$ 6.051,80'],
        ],
      },
    },
    {
      heading: 'Quando o imposto de 10% entra na conta',
      paragraphs: [
        'Desde janeiro de 2026, a Lei 15.270/2025 prevê retenção de 10% de Imposto de Renda quando uma pessoa física residente no Brasil recebe da mesma empresa mais de R$ 50 mil em dividendos no mesmo mês. A retenção incide sobre o total pago no mês, e não só sobre o que passa do limite.',
        'Olhando apenas o extra, seriam necessárias cerca de 41,3 mil ações para passar de R$ 50 mil. Mas dezembro tem outro pagamento: em 21/12, a Petrobras paga parcela referente ao 2º trimestre a quem estava na posição de 21/8, com R$ 0,471567 por ação em dividendos e R$ 0,202504 em juros sobre capital próprio.',
        'Para quem tem direito aos dois, os dividendos do mês somam cerca de R$ 1,68 por ação, e o limite de R$ 50 mil é ultrapassado a partir de aproximadamente 29,7 mil ações. Os juros sobre capital próprio seguem regra própria, com retenção na fonte. A grande maioria dos pequenos investidores fica longe desses volumes.',
      ],
    },
    {
      heading: 'O que avaliar antes de decidir',
      paragraphs: [
        'Há ainda outra data no mês: 21/12 é o corte das duas parcelas de cerca de R$ 0,59 por ação referentes ao 3º trimestre, com pagamentos previstos para 22/2 e 22/3 de 2027.',
        'Comprar uma ação só para capturar um provento expõe o dinheiro à variação do preço. Quem precisa do valor em poucas semanas deve considerar esse risco e comparar com aplicações de renda fixa, como mostra a calculadora de CDB líquido. Este texto é informativo e não é recomendação de compra ou venda.',
        'Quem já é acionista não precisa pedir nada: o crédito é feito na conta ligada à corretora. Vale conferir a posição e os dados cadastrais e guardar o informe de rendimentos para a declaração do Imposto de Renda de 2027.',
      ],
    },
  ],
  faq: [
    {
      question: 'Comprando na segunda, 7/12, recebo o dividendo extra?',
      answer:
        'Sim, a posição na data de corte de 7/12 dá direito ao provento. A partir de 8/12 as ações são negociadas sem ele.',
    },
    {
      question: 'Posso vender em 8/12 e ainda receber?',
      answer:
        'Sim. Quem tinha as ações na data de corte mantém o direito ao pagamento de 23/12, mesmo vendendo depois.',
    },
    {
      question: 'Quanto recebo com 100 ações?',
      answer: 'Cerca de R$ 121,04 brutos, ou 100 vezes R$ 1,21035949.',
    },
  ],
  sources: [
    {
      label:
        'Agência Petrobras: aprovação de remuneração extraordinária de R$ 15,6 bilhões',
      url: 'https://agencia.petrobras.com.br/w/institucional/petrobras-aprova-pagamento-de-remunera%C3%A7%C3%A3o-extraordin%C3%A1ria-aos-acionistas-no-valor-de-r-15-6-bilh%C3%B5es',
    },
    {
      label:
        'Rankia: Petrobras paga R$ 1,21 por ação em dividendo extra em 23/12',
      url: 'https://rankia.com.br/petrobras-dividendo-extraordinario-7-dezembro/',
    },
    {
      label: 'AVNews: PETR4, dividendo de R$ 1,21 e ação a R$ 41,81',
      url: 'https://www.ativovirtual.com.br/avnews/artigos/petr4-dividendo-de-r-1-21-a-r-41-81-muda-a-tese-o-que-sustenta-o-caso',
    },
    {
      label: 'Lei 15.270/2025: tributação de lucros e dividendos',
      url: 'https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/lei/l15270.htm',
    },
  ],
} as const satisfies NewsDocument;
