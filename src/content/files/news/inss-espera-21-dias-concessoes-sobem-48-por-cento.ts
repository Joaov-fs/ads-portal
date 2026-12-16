import type { NewsDocument } from '../../types';

export const newsInssEspera21DiasConcessoes48 = {
  kind: 'news',
  slug: 'inss-espera-21-dias-concessoes-sobem-48-por-cento',
  title:
    'INSS decide pedidos em 21 dias em média e concessões mensais sobem 48% desde 2023',
  description:
    'Balanço apresentado em 15/12 mostra espera média de 21 dias e 741 mil benefícios concedidos por mês em 2026. Veja o que muda para quem pede.',
  category: 'beneficios',
  coverImage: {
    src: '/images/news/inss-espera-21-dias-concessoes-sobem-48-por-cento.jpg',
    alt: 'Ilustração com o balanço do INSS: espera média de 21 dias, concessões de 741 mil por mês, calendário de dezembro e celular com o Meu INSS.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'sara-souza',
  publishedAt: '2026-12-15',
  updatedAt: '2026-12-15',
  tags: ['inss', 'previdencia', 'fila-do-inss', 'meu-inss', 'beneficios'],
  featuredCalculators: ['inss', 'contador-de-dias'],
  highlights: [
    {
      value: '21 dias',
      label: 'Espera média por decisão',
      note: 'Dado de 13/12, segundo o Ministério da Previdência.',
    },
    {
      value: '741 mil',
      label: 'Concessões por mês em 2026',
      note: 'Média de janeiro a novembro.',
    },
    {
      value: '+48%',
      label: 'Concessões desde 2023',
      note: 'Em 2023 a média era de 501 mil.',
    },
  ],
  sections: [
    {
      heading: 'O que o balanço do INSS mostra',
      paragraphs: [
        'O ministro da Previdência Social, Wolney Queiroz, apresentou em 15 de dezembro ao Conselho Nacional de Previdência Social um balanço da fila do INSS. O tempo médio para decidir um pedido de benefício está em 21 dias, segundo dados de 13/12.',
        'O número de benefícios concedidos por mês subiu de forma contínua: a média foi de 501 mil em 2023, 582 mil em 2024, 641 mil em 2025 e 741 mil entre janeiro e novembro de 2026. É uma alta de 48% em relação a 2023.',
        'A demanda também cresceu. Os novos pedidos passaram de 897 mil por mês em 2023 para cerca de 1,3 milhão em 2026, alta de 40%. Em julho houve o recorde de 1,435 milhão de requerimentos, e o INSS concluiu 1,658 milhão de pedidos no mês.',
      ],
      table: {
        caption: 'Concessões mensais de benefícios do INSS',
        columns: ['Ano', 'Média por mês'],
        rows: [
          ['2023', '501 mil'],
          ['2024', '582 mil'],
          ['2025', '641 mil'],
          ['2026 (jan a nov)', '741 mil'],
        ],
      },
    },
    {
      heading: 'O que isso muda para quem pede um benefício',
      image: {
        src: '/images/news/inss-espera-21-dias-concessoes-sobem-48-por-cento-detalhe.jpg',
        alt: 'Detalhe do quadro do balanço do INSS com espera média de 21 dias e concessões de 741 mil por mês.',
        caption:
          'Números do balanço apresentado em 15/12, em ilustração do PortalFina.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'O tempo de 21 dias é uma média: cada pedido depende do tipo de benefício, da documentação e de eventuais exigências. Quem pediu em 16/12 e tiver o caso na média teria resposta por volta de 06/01, mas o prazo individual pode ser menor ou maior.',
        'Quem acompanha o pedido pelo Meu INSS, no aplicativo ou no site, ou pela Central 135, vê o andamento e as exigências. Cumprir a exigência dentro do prazo evita que o processo fique parado.',
        'Se o benefício for concedido com atraso, o segurado tem direito aos valores desde a data do pedido. Um exemplo simples: um benefício de R$ 1.621,00 com 21 dias de espera gera cerca de R$ 1.135,00 de retroativo se o pagamento começar 21 dias depois da data de entrada, em conta proporcional de 30 dias. O valor real depende da data de início e das regras de cada benefício.',
      ],
    },
    {
      heading: 'Outras informações do balanço',
      paragraphs: [
        'O governo diz ter economizado R$ 14,6 bilhões ao evitar pagamentos retroativos indevidos. O balanço lista quatro benefícios novos: o Benefício de Afastamento Protetivo, para vítimas de violência doméstica, a licença-paternidade, a pensão para órfãos do feminicídio e a reparação às vítimas da síndrome congênita do Zika.',
        'Sobre os descontos associativos indevidos, o ministério informa ressarcimento a 5,15 milhões de pessoas, num total de R$ 3,65 bilhões. Foram nomeados 2,5 mil servidores e os tetos do consignado seguem em 1,85% ao mês no empréstimo pessoal e 2,46% ao mês no cartão, valores mantidos desde março de 2025.',
      ],
    },
  ],
  faq: [
    {
      question: 'Quanto tempo o INSS leva para decidir um pedido?',
      answer:
        'A média é de 21 dias, segundo dados de 13/12 do Ministério da Previdência. O prazo de cada pedido varia conforme o benefício e a documentação.',
    },
    {
      question: 'Como acompanhar o pedido?',
      answer:
        'Pelo Meu INSS, no aplicativo ou no site, ou pela Central 135. Lá aparecem a situação e as exigências.',
    },
    {
      question: 'Quantos benefícios o INSS concede por mês?',
      answer:
        'Em média, 741 mil entre janeiro e novembro de 2026, ante 501 mil em 2023.',
    },
  ],
  sources: [
    {
      label:
        'Agência Gov: Previdência reduz tempo de espera e concessão mensal de benefícios sobe 48%',
      url: 'https://agenciagov.ebc.com.br/noticias/202612/previdencia-social-amplia-concessao-de-beneficios-em-48-e-reduz-tempo-medio-de-espera-para-21-dias',
    },
    {
      label: 'Meu INSS',
      url: 'https://meu.inss.gov.br/',
    },
  ],
} as const satisfies NewsDocument;
