import type { NewsDocument } from '../../types';

export const newsPayrollEuaNovembro2026 = {
  kind: 'news',
  slug: 'payroll-eua-novembro-2026-menos-6-mil-vagas-dolar-r-5-68',
  title:
    'EUA perdem 6 mil vagas em novembro e dólar fica perto de R$ 5,68 no começo da tarde',
  description:
    'Relatório de emprego dos EUA mostra 6 mil vagas a menos em novembro e desemprego de 4,0%. Veja o que isso muda para o dólar e para o seu bolso.',
  category: 'mercado',
  coverImage: {
    src: '/images/news/payroll-eua-novembro-2026-menos-6-mil-vagas-dolar-r-5-68.jpg',
    alt: 'Documento com os números do emprego nos EUA em novembro, gráfico de vagas e notas de dólar e real.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'sara-souza',
  publishedAt: '2026-12-04',
  updatedAt: '2026-12-04',
  tags: ['dolar', 'payroll', 'estados-unidos', 'juros', 'mercado'],
  featuredCalculators: ['porcentagem', 'cdi'],
  highlights: [
    {
      value: '-6 mil',
      label: 'Vagas nos EUA em novembro',
      note: 'Dado com ajuste sazonal, fora do setor agrícola.',
    },
    {
      value: '4,0%',
      label: 'Desemprego nos EUA',
      note: 'Em outubro a taxa era de 4,1%.',
    },
    {
      value: 'R$ 5,682',
      label: 'Dólar à vista às 13h46 de 4/12',
      note: 'Cotação parcial, não é o fechamento.',
    },
  ],
  sections: [
    {
      heading: 'O que o relatório de emprego mostrou',
      paragraphs: [
        'O mercado de trabalho dos Estados Unidos fechou 6 mil vagas em novembro de 2026, fora do setor agrícola e já descontados os efeitos típicos da época. O número foi divulgado em 4/12 pelo Bureau of Labor Statistics (BLS), órgão de estatísticas do governo americano, que classificou o resultado como praticamente estável. A expectativa apurada pela agência Reuters, segundo o InfoMoney, era de criação de 90 mil vagas.',
        'A taxa de desemprego, calculada em outra pesquisa, passou de 4,1% em outubro para 4,0% em novembro. Há um ano, em novembro de 2025, estava em 4,5%. A taxa de participação, que mede a parcela da população trabalhando ou procurando emprego, foi de 61,9% para 61,8%.',
        'O relatório também reduziu os números de meses anteriores. O saldo de setembro caiu de 60 mil para 3 mil vagas, e o de outubro, de 165 mil para 144 mil. Somados, os dois meses ficaram 78 mil vagas abaixo do que havia sido publicado. Nos últimos 12 meses, a média foi de 67 mil vagas por mês.',
      ],
    },
    {
      heading: 'Salários e setores',
      image: {
        src: '/images/news/payroll-eua-novembro-2026-menos-6-mil-vagas-dolar-r-5-68-detalhe.jpg',
        alt: 'Detalhe do documento com vagas, desemprego, revisões, salário e cotação do dólar.',
        caption: 'Números do emprego nos EUA divulgados em 4/12/2026.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'O salário médio por hora no setor privado americano subiu de US$ 38,02 para US$ 38,10, alta de 0,2% no mês e de 3,0% em 12 meses. Esse dado é acompanhado de perto porque salários em alta forte costumam pressionar a inflação.',
        'Entre os setores, a saúde abriu 17 mil vagas, abaixo da média de 30 mil dos 12 meses anteriores, e a indústria de transformação criou 13 mil. Na outra ponta, transporte e armazenagem perderam 13 mil postos, o varejo cortou 6 mil e as atividades financeiras, 5 mil.',
      ],
      table: {
        caption: 'Emprego nos Estados Unidos',
        columns: ['Indicador', 'Antes', 'Novembro de 2026'],
        rows: [
          ['Saldo de vagas', '144 mil em outubro', '-6 mil'],
          ['Taxa de desemprego', '4,1% em outubro', '4,0%'],
          ['Salário médio por hora', 'US$ 38,02 em outubro', 'US$ 38,10'],
          ['Participação', '61,9% em outubro', '61,8%'],
        ],
      },
    },
    {
      heading: 'Como ficou o dólar no Brasil',
      paragraphs: [
        'Às 13h46 de 4/12, o dólar à vista era negociado a R$ 5,682 na venda, queda de 0,07%, segundo o InfoMoney. Nas máximas do dia, a moeda passou de R$ 5,70. O número é uma fotografia do começo da tarde e pode mudar até o fim do pregão.',
        'Na véspera, 3/12, o dólar havia fechado a R$ 5,679, com alta de 1,64%. Além do dado americano, o noticiário fiscal brasileiro também pesa na cotação, já que o mercado aguarda os detalhes de novas medidas de controle de gastos.',
        'O Federal Reserve, banco central dos EUA, tem reunião de juros marcada para 8 e 9/12. O emprego é um dos principais dados observados nessa decisão. Juros americanos mais baixos tendem a reduzir a atratividade do dólar, mas o efeito sobre o real não é automático e depende também das condições no Brasil.',
      ],
    },
    {
      heading: 'O que muda para o seu bolso',
      paragraphs: [
        'Quem vai viajar ou comprar em moeda estrangeira sente a diferença de cotação. Em 27/11, o dólar fechou perto de R$ 5,51. Uma despesa de US$ 1.000 saía, só no câmbio comercial, por R$ 5.510. Com o dólar a R$ 5,682, o mesmo valor equivale a R$ 5.682, ou R$ 172 a mais, alta de cerca de 3,1%.',
        'Essa conta não inclui impostos, tarifas nem a margem cobrada por bancos, cartões e casas de câmbio, que usam o dólar turismo ou cotações próprias. Antes de fechar a compra, vale comparar o custo total em reais de cada opção.',
        'Para quem precisa de dólar em uma data certa, dividir a compra em partes reduz o risco de pagar tudo em um dia de pico. Para quem tem reserva de emergência em reais, uma oscilação de poucos dias não é motivo para mudar o planejamento. A calculadora de porcentagem do portal ajuda a medir a variação entre duas cotações.',
      ],
    },
  ],
  faq: [
    {
      question: 'O que é o payroll?',
      answer:
        'É o nome pelo qual o mercado chama o relatório mensal de emprego dos EUA, publicado pelo BLS, com o saldo de vagas, a taxa de desemprego e os salários.',
    },
    {
      question: 'O dólar fechou a R$ 5,682?',
      answer:
        'Não. Esse era o valor às 13h46 de 4/12/2026, com o pregão ainda aberto. O fechamento anterior, de 3/12, foi de R$ 5,679.',
    },
    {
      question: 'Quando o Fed decide os juros?',
      answer: 'A próxima reunião está marcada para 8 e 9/12/2026.',
    },
  ],
  sources: [
    {
      label: 'BLS: The Employment Situation, novembro de 2026',
      url: 'https://www.bls.gov/news.release/archives/empsit_12042026.htm',
    },
    {
      label: 'InfoMoney: cotação do dólar em 4/12/2026',
      url: 'https://www.infomoney.com.br/mercados/dolar-hoje-abertura-fechamento-comercial-turismo-04122026/',
    },
    {
      label: 'InfoMoney: agenda do mercado em 4/12/2026',
      url: 'https://www.infomoney.com.br/mercados/payroll-balanca-comercial-pacote-fiscal-agenda-04122026/',
    },
  ],
} as const satisfies NewsDocument;
