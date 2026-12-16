import type { NewsDocument } from '../../types';

export const newsIbovespa162MilMenorNivel15Dezembro = {
  kind: 'news',
  slug: 'dolar-ibovespa-15-12-bolsa-menor-nivel-desde-janeiro',
  title:
    'Ibovespa cai a 162.466 pontos em 15/12, menor nível desde janeiro, e dólar fecha a R$ 5,77',
  description:
    'Ibovespa recuou 0,66% e fechou a 162.466 pontos em 15/12, quarta queda seguida. O dólar ficou estável, a R$ 5,7730. Veja o efeito no bolso.',
  category: 'mercado',
  coverImage: {
    src: '/images/news/dolar-ibovespa-15-12-bolsa-menor-nivel-desde-janeiro.jpg',
    alt: 'Ilustração com o fechamento de 15/12: Ibovespa a 162.466 pontos, dólar a R$ 5,7730, gráfico em queda, calculadora e cédulas.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'pedro-bueno-salvador',
  publishedAt: '2026-12-15',
  updatedAt: '2026-12-15',
  tags: ['ibovespa', 'dolar', 'bolsa', 'petrobras', 'selic'],
  featuredCalculators: ['porcentagem', 'juros-compostos'],
  highlights: [
    {
      value: '162.466',
      label: 'Pontos do Ibovespa em 15/12',
      note: 'Queda de 0,66% no dia.',
    },
    {
      value: 'R$ 5,7730',
      label: 'Dólar no fechamento',
      note: 'Variação de -0,01%.',
    },
    {
      value: '4ª queda',
      label: 'Seguida do Ibovespa',
      note: 'Menor fechamento desde janeiro.',
    },
  ],
  sections: [
    {
      heading: 'Como fecharam a Bolsa e o dólar em 15 de dezembro',
      paragraphs: [
        'O Ibovespa, principal índice da Bolsa brasileira, caiu 0,66% na terça-feira, 15 de dezembro, e fechou em 162.465,66 pontos. É a quarta queda seguida e o menor fechamento desde janeiro. No dia, o índice chegou a 164.703 pontos, mas perdeu força ao longo da tarde.',
        'O dólar comercial terminou a R$ 5,7730, variação de -0,01% e praticamente estável em relação ao dia anterior. Durante o pregão, a moeda passou de R$ 5,80 e tocou R$ 5,811, mas devolveu a alta no fim do dia. No ano, o dólar acumula alta de 5,17%.',
      ],
      table: {
        caption: 'Fechamento de 15 de dezembro de 2026',
        columns: ['Indicador', 'Fechamento', 'No dia'],
        rows: [
          ['Ibovespa', '162.465,66 pontos', '-0,66%'],
          ['Dólar comercial', 'R$ 5,7730', '-0,01%'],
          ['Brent (petróleo)', 'US$ 83,17', '-1,90%'],
          ['Dow Jones', '47.713,51 pontos', '-1,62%'],
          ['S&P 500', '6.893,46 pontos', '-1,30%'],
        ],
      },
    },
    {
      heading: 'O que pesou no pregão',
      image: {
        src: '/images/news/dolar-ibovespa-15-12-bolsa-menor-nivel-desde-janeiro-detalhe.jpg',
        alt: 'Detalhe do quadro de fechamento com Ibovespa a 162.466 pontos, dólar a R$ 5,7730 e gráfico em queda.',
        caption:
          'Os números do fechamento de 15/12, em ilustração do PortalFina.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'As bolsas dos Estados Unidos fecharam em queda forte, e o petróleo acompanhou: o Brent recuou 1,90%, a US$ 83,17 o barril, e o WTI caiu 1,86%, a US$ 76,08. A Agência Internacional de Energia projeta excesso de oferta de petróleo em 2027, o que pressiona os preços.',
        'Com o petróleo mais barato, as ações da Petrobras caíram mais de 1%. O Itaú recuou 1,9%, e os bancos também pesaram no índice. Foi um dia de volume fraco, típico de fim de ano.',
        'No cenário interno, o mercado leu a ata do Copom, divulgada em 15/12, que mantém a Selic em 13,75% ao ano. Juros altos por mais tempo encarecem o crédito e deixam a renda fixa mais atrativa frente às ações.',
      ],
    },
    {
      heading: 'Quanto isso pesa no bolso',
      paragraphs: [
        'Quem compra US$ 1.000 pelo dólar comercial de R$ 5,7730 paga R$ 5.773,00. No cartão, em viagens ou em remessas, o valor final é maior porque inclui o spread da instituição e o IOF.',
        'Uma aplicação de R$ 10.000 que acompanhasse exatamente o Ibovespa teria perdido cerca de R$ 66 em 15/12. É uma simulação: cada ação tem comportamento próprio, e a conta não considera dividendos nem taxas.',
        'Para quem tem viagem marcada, comprar a moeda em parcelas, em datas diferentes, reduz o risco de pegar um dia ruim. Para quem investe no longo prazo, a oscilação de poucos dias não basta para mudar o plano: vale comparar o prazo da meta com o risco de cada aplicação. Este texto é informativo e não recomenda compra ou venda.',
      ],
    },
    {
      heading: 'O que observar nos próximos dias',
      paragraphs: [
        'Os investidores acompanham a decisão de juros dos bancos centrais no exterior e o ritmo do fluxo de dinheiro no fim do ano. A Selic em 13,75% segue como referência para o custo do crédito e para o rendimento da renda fixa.',
        'O PortalFina publica o fechamento do dia quando há mudança relevante no câmbio ou na Bolsa.',
      ],
    },
  ],
  faq: [
    {
      question: 'Quanto fechou o Ibovespa em 15/12?',
      answer:
        'O Ibovespa fechou a 162.465,66 pontos, queda de 0,66%, o menor nível desde janeiro.',
    },
    {
      question: 'Quanto fechou o dólar em 15/12?',
      answer:
        'O dólar comercial fechou a R$ 5,7730, variação de -0,01%, segundo a Agência Brasil.',
    },
    {
      question: 'O dólar do cartão é o mesmo do noticiário?',
      answer:
        'Não. A cotação comercial não inclui o spread da instituição nem o IOF.',
    },
  ],
  sources: [
    {
      label:
        'Agência Brasil: Bolsa volta a cair e fecha no menor nível desde janeiro',
      url: 'https://agenciabrasil.ebc.com.br/economia/noticia/2026-12/bolsa-volta-cair-e-fecha-no-menor-nivel-desde-janeiro',
    },
    {
      label:
        'InfoMoney: Ibovespa tem 4ª queda seguida e fecha abaixo dos 163 mil',
      url: 'https://www.infomoney.com.br/mercados/ibovespa-tem-4a-queda-seguida-e-fecha-abaixo-dos-163-mil-com-petrobras-e-bancos/',
    },
    {
      label: 'B3: índice Ibovespa',
      url: 'https://www.b3.com.br/pt_br/market-data-e-indices/indices/indices-amplos/ibovespa.htm',
    },
  ],
} as const satisfies NewsDocument;
