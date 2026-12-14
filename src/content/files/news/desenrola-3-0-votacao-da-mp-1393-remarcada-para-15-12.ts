import type { NewsDocument } from '../../types';

export const newsDesenrolaVotacao15Dezembro = {
  kind: 'news',
  slug: 'desenrola-3-0-votacao-da-mp-1393-remarcada-para-15-12',
  title:
    'Desenrola 3.0: comissão pode votar em 15/12 a compra de dívidas de até R$ 10 mil',
  description:
    'Votação da MP 1.393 aparece agora para 15/12, às 14h30. Texto prevê compra de dívidas atrasadas, muda portabilidade no INSS e estende o Gás do Povo.',
  category: 'financas',
  coverImage: {
    src: '/images/news/desenrola-3-0-votacao-da-mp-1393-remarcada-para-15-12.jpg',
    alt: 'Ilustração com ficha do Desenrola 3.0, calendário com o dia 15/12 marcado, boletos e calculadora.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'pedro-bueno-salvador',
  publishedAt: '2026-12-14',
  updatedAt: '2026-12-14',
  tags: ['desenrola', 'dividas', 'congresso', 'mp-1393', 'credito'],
  featuredCalculators: ['porcentagem', 'simulador-de-emprestimo'],
  highlights: [
    {
      value: '15/12',
      label: 'Votação prevista na comissão mista',
      note: 'Reunião marcada para as 14h30.',
    },
    {
      value: 'R$ 150 bi',
      label: 'Dívidas que podem ser renegociadas',
      note: 'Estimativa do governo.',
    },
    {
      value: 'R$ 10 mil',
      label: 'Teto do valor original da dívida',
      note: 'Regra geral do texto.',
    },
  ],
  sections: [
    {
      heading: 'Qual é a nova data e o que ainda falta',
      paragraphs: [
        'A comissão mista de deputados e senadores que analisa a Medida Provisória 1.393/2026, do Desenrola Brasil 3.0, pode votar o parecer em 15/12, às 14h30, segundo a Agência Câmara em texto publicado em 14/12. Na notícia anterior do portal, a previsão era de votação em 14/12.',
        'O relator é o senador Cid Gomes (PSB-CE), que apresentou o parecer em 2/12 como um projeto de lei de conversão, com mudanças no texto original do governo. A votação já tinha sido adiada em meio à discussão de um trecho sobre multas no mercado de combustíveis.',
        'Se passar na comissão, o texto ainda precisa ser aprovado no plenário da Câmara e no do Senado. A medida provisória vale desde a publicação, em 25/09, mas precisa da aprovação do Congresso até 4/3/2027 para virar lei.',
      ],
    },
    {
      heading: 'Como funciona a compra de dívidas',
      image: {
        src: '/images/news/desenrola-3-0-votacao-da-mp-1393-remarcada-para-15-12-detalhe.jpg',
        alt: 'Detalhe da ilustração com a ficha do programa e o calendário de dezembro.',
        caption: 'Pontos do parecer em análise na comissão mista.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'O texto autoriza a União a comprar carteiras de dívidas atrasadas de pessoas físicas, em bancos e em outras empresas, com limite de R$ 15 bilhões. Pela regra geral, entram débitos de valor original abaixo de R$ 10 mil, atrasados há 720 a 1.645 dias. O Ministério da Fazenda pode permitir a inclusão de valores maiores.',
        'Em dias corridos, 720 dias são quase dois anos e 1.645 dias são cerca de quatro anos e meio. Uma conta vencida há um ano, por exemplo, ficaria fora dessa faixa. A calculadora de dias do portal ajuda a contar o atraso a partir do vencimento.',
        'A Agência Câmara informa que o governo estima a renegociação de até R$ 150 bilhões em dívidas. O valor se refere ao total das dívidas, e não ao dinheiro que a União vai gastar na compra.',
        'Um exemplo com desconto hipotético de 90%: uma dívida de R$ 5.000 cairia para R$ 500. Dividido em 10 parcelas com juros hipotéticos de 2% ao mês, o pagamento seria de cerca de R$ 55,66 por mês, ou R$ 556,63 no total. A taxa real e o desconto que chegará ao devedor ainda dependem da regulamentação.',
      ],
      table: {
        caption: 'Simulação com desconto hipotético de 90%',
        columns: ['Dívida original', 'Abatimento', 'Valor restante'],
        rows: [
          ['R$ 1.200', 'R$ 1.080', 'R$ 120'],
          ['R$ 5.000', 'R$ 4.500', 'R$ 500'],
          ['R$ 9.000', 'R$ 8.100', 'R$ 900'],
        ],
      },
    },
    {
      heading: 'Outras mudanças que entraram no texto',
      paragraphs: [
        'O parecer vai além das dívidas. Para quem recebe do INSS, o texto tira os benefícios da portabilidade salarial automática e permite ao beneficiário escolher, sem custo, entre os bancos contratados pelo instituto.',
        'O Auxílio Gás do Povo seria prorrogado por cinco anos, até novembro de 2031. O texto também prevê mais R$ 750 milhões para o fundo que garante financiamentos de habitação popular e dá mais prazo para pedidos ligados ao FCVS, fundo de antigos contratos habitacionais, na Caixa.',
        'No mercado de combustíveis, o relatório prevê multas de R$ 20 mil a R$ 500 milhões para práticas abusivas, como aumento de preço sem justificativa e recusa de atender o consumidor.',
        'Qualquer um desses pontos pode mudar na votação da comissão ou nos plenários. Nenhuma das novidades do parecer deve ser tratada como regra definitiva antes da aprovação final.',
      ],
    },
    {
      heading: 'O que o devedor pode fazer agora',
      paragraphs: [
        'A votação na comissão não abre inscrição. Não há taxa de adesão nem cadastro por link enviado em mensagem. Pedido de depósito para garantir vaga é sinal de golpe.',
        'Enquanto o Congresso não conclui a análise, vale anotar o nome do credor, o valor original e a data de vencimento de cada dívida. O Registrato, do Banco Central, mostra as operações registradas em instituições financeiras.',
        'Se o credor oferecer acordo direto, compare o total a pagar com o orçamento da casa. Não há garantia de que uma dívida específica será comprada pela União, então a escolha entre fechar agora ou esperar depende de cada situação.',
      ],
    },
  ],
  faq: [
    {
      question: 'Já posso aderir ao Desenrola 3.0?',
      answer:
        'A votação de 15/12 é uma etapa da análise do texto na comissão e não abre adesão para a compra de dívidas.',
    },
    {
      question: 'A MP já está valendo?',
      answer:
        'Sim, desde 25/09. Para virar lei, precisa ser aprovada pela Câmara e pelo Senado até 4/3/2027.',
    },
  ],
  sources: [
    {
      label:
        'Agência Câmara: comissão pode votar a medida provisória do Desenrola Brasil 3.0',
      url: 'https://www.camara.leg.br/noticias/1328994-comissao-pode-votar-nesta-terca-feira-a-medida-provisoria-do-desenrola-brasil-3-0',
    },
    {
      label: 'Congresso Nacional: tramitação da Medida Provisória 1.393/2026',
      url: 'https://www.congressonacional.leg.br/materias/medidas-provisorias/-/mpv/175870',
    },
  ],
} as const satisfies NewsDocument;
