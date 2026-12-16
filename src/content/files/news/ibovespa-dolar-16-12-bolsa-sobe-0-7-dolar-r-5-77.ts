import type { NewsDocument } from '../../types';

export const newsIbovespaDolar16Dezembro = {
  kind: 'news',
  slug: 'ibovespa-dolar-16-12-bolsa-sobe-0-7-dolar-r-5-77',
  title:
    'Ibovespa sobe 0,70% a 163.610 pontos após quatro quedas; dólar fecha a R$ 5,77',
  description:
    'Bolsa interrompe sequência de quatro baixas em 16/12, com alta dos bancos, e dólar fica quase estável. Veja o efeito no seu bolso.',
  category: 'mercado',
  coverImage: {
    src: '/images/news/ibovespa-dolar-16-12-bolsa-sobe-0-7-dolar-r-5-77.jpg',
    alt: 'Ilustração com o fechamento do Ibovespa e do dólar em 16/12, gráfico, nota de dólar e calculadora.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'thales-xavier',
  publishedAt: '2026-12-16',
  updatedAt: '2026-12-16',
  tags: ['ibovespa', 'dolar', 'bolsa', 'petroleo', 'fed'],
  featuredCalculators: ['porcentagem', 'cdi', 'juros-compostos'],
  highlights: [
    {
      value: '163.610',
      label: 'Ibovespa no fechamento',
      note: 'Alta de 0,70% em 16/12.',
    },
    {
      value: 'R$ 5,777',
      label: 'Dólar comercial',
      note: 'Alta de 0,09% no dia.',
    },
    {
      value: 'R$ 64,3 bi',
      label: 'Volume negociado',
      note: 'Inflado por vencimento de contratos.',
    },
    { value: '5,25%', label: 'Dólar em 2026', note: 'Alta acumulada no ano.' },
  ],
  sections: [
    {
      heading: 'Como fechou o pregão de 16/12',
      paragraphs: [
        'O Ibovespa, principal índice da bolsa brasileira, subiu 0,70% em 16/12 e terminou aos 163.610 pontos. O resultado interrompeu uma sequência de quatro quedas. Na véspera, o índice tinha fechado no menor nível desde janeiro.',
        'Durante o dia, o índice oscilou entre 162.382 e 164.439 pontos. As ações de bancos foram o principal apoio da alta, e a Petrobras também subiu. A Vale caiu 1,1% e limitou os ganhos.',
        'O volume de R$ 64,3 bilhões ficou bem acima do comum porque venceram contratos de índice futuro e de opções. Por isso, o número não indica sozinho uma volta do apetite por ações.',
        'No exterior, as bolsas dos Estados Unidos subiram: o Dow Jones ganhou 0,43%, o S&P 500 avançou 1,17% e o Nasdaq teve alta de 1,48%.',
      ],
    },
    {
      heading: 'Dólar quase parado, mas com alta no mês',
      image: {
        src: '/images/news/ibovespa-dolar-16-12-bolsa-sobe-0-7-dolar-r-5-77-detalhe.jpg',
        alt: 'Detalhe do resumo do fechamento com o gráfico do Ibovespa.',
        caption: 'Depois de quatro quedas, o índice voltou a subir em 16/12.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'O dólar comercial terminou a R$ 5,777, alta de 0,09%, depois de variar entre R$ 5,749 e R$ 5,803. Na semana, a moeda acumula alta de 0,47%. Em dezembro, sobe 3,76%, e em 2026, 5,25%.',
        'A valorização do dólar no mundo reflete a expectativa de novas altas de juros nos Estados Unidos em 2027. Juros maiores por lá costumam atrair dinheiro para aplicações em dólar e pressionar moedas de países como o Brasil.',
        'O petróleo também teve forte alta, com tensões no Oriente Médio e ameaças à navegação perto do Estreito de Ormuz. O barril do tipo Brent subiu 3,62%, para US$ 86,18, e o WTI, 2,97%, para US$ 78,34.',
      ],
      table: {
        caption: 'Fechamento de 16/12',
        columns: ['Indicador', 'Valor', 'Variação no dia'],
        rows: [
          ['Ibovespa', '163.610 pontos', '+0,70%'],
          ['Dólar comercial', 'R$ 5,777', '+0,09%'],
          ['Petróleo Brent', 'US$ 86,18', '+3,62%'],
          ['Petróleo WTI', 'US$ 78,34', '+2,97%'],
        ],
      },
    },
    {
      heading: 'O que isso muda no seu bolso',
      paragraphs: [
        'No câmbio comercial, US$ 1.000 equivalem a cerca de R$ 5.777. Com a alta de 3,76% em dezembro, o mesmo valor custava perto de R$ 5.568 no fim de novembro, uma diferença de aproximadamente R$ 209. No cartão ou no dólar turismo, o preço final é maior, por causa da margem das instituições e do IOF.',
        'Quem tem R$ 10.000 em um fundo que acompanha exatamente o Ibovespa teria ganhado cerca de R$ 70 no dia, antes de taxas e impostos. Um único pregão de alta não apaga as quedas recentes, e o resultado de um fundo específico pode ser diferente do índice.',
        'Para quem tem viagem marcada, comprar a moeda em partes ajuda a diluir o risco de pegar um dia ruim. Para quem investe, vale olhar o prazo do objetivo antes de reagir a uma variação diária: dinheiro que será usado em poucos meses não deveria depender do humor da bolsa.',
        'O petróleo mais caro merece atenção porque pode pressionar preços de combustíveis, embora o repasse não seja automático e dependa da política de preços das refinarias e dos impostos.',
      ],
    },
  ],
  faq: [
    {
      question: 'Por que o volume da bolsa foi tão alto?',
      answer:
        'Porque venceram contratos de índice futuro e de opções, o que aumenta a negociação no dia.',
    },
    {
      question: 'O dólar de R$ 5,777 é o que pago no cartão?',
      answer:
        'Não. Esse é o câmbio comercial. No cartão entram a cotação da instituição e o IOF.',
    },
  ],
  sources: [
    {
      label:
        'Agência Brasil: Ibovespa sobe 0,7% e interrompe sequência de quatro quedas',
      url: 'https://agenciabrasil.ebc.com.br/economia/noticia/2026-12/ibovespa-sobe-07-e-interrompe-sequencia-de-quatro-quedas',
    },
    {
      label: 'TradeMap: Ibovespa fecha em alta em 16/12',
      url: 'https://trademap.com.br/noticias/news-8721430',
    },
    {
      label:
        'Agência Brasil: Bolsa volta a cair e fecha no menor nível desde janeiro',
      url: 'https://agenciabrasil.ebc.com.br/economia/noticia/2026-12/bolsa-volta-cair-e-fecha-no-menor-nivel-desde-janeiro',
    },
  ],
} as const satisfies NewsDocument;
