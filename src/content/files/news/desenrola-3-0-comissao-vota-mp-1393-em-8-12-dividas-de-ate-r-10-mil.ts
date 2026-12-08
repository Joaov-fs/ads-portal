import type { NewsDocument } from '../../types';

export const newsDesenrolaMp1393Comissao8Dezembro = {
  kind: 'news',
  slug: 'desenrola-3-0-comissao-vota-mp-1393-em-8-12-dividas-de-ate-r-10-mil',
  title:
    'Desenrola 3.0: comissão marca para 8/12 a votação da MP que mira dívidas de até R$ 10 mil',
  description:
    'Reunião às 14h30 analisa a MP 1.393, que autoriza a União a comprar dívidas atrasadas com desconto mínimo de 90%. Veja o que muda para você.',
  category: 'politica',
  coverImage: {
    src: '/images/news/desenrola-3-0-comissao-vota-mp-1393-em-8-12-dividas-de-ate-r-10-mil.jpg',
    alt: 'Ficha da MP 1.393 com as regras do Desenrola 3.0, boleto de R$ 5.000, calculadora e calendário de dezembro.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'pedro-bueno-salvador',
  publishedAt: '2026-12-08',
  updatedAt: '2026-12-08',
  tags: ['desenrola', 'dividas', 'congresso', 'mp-1393', 'inss'],
  featuredCalculators: ['porcentagem', 'simulador-de-emprestimo'],
  highlights: [
    {
      value: '90%',
      label: 'Desconto mínimo na compra da dívida',
      note: 'Percentual que o credor precisa oferecer à União.',
    },
    {
      value: 'R$ 10 mil',
      label: 'Teto do valor original da dívida',
      note: 'Regra geral prevista para o programa.',
    },
    {
      value: 'R$ 15 bi',
      label: 'Limite para a União comprar dívidas',
      note: 'Depende de disponibilidade no orçamento.',
    },
  ],
  sections: [
    {
      heading: 'O que a comissão vai votar em 8/12',
      paragraphs: [
        'A comissão mista de deputados e senadores que analisa a Medida Provisória 1.393/2026 marcou para 8 de dezembro, às 14h30, a reunião para votar o parecer do relator, senador Cid Gomes (PSB-CE). A medida cria o Desenrola Brasil 3.0, programa de renegociação de dívidas de pessoas físicas.',
        'O parecer favorável foi apresentado em 2 de dezembro, com mudanças no texto original, mas a votação não aconteceu naquele dia: houve pedido de vista coletiva e a reunião foi suspensa. O principal impasse não está na parte das dívidas, e sim em um trecho sobre multas no mercado de combustíveis.',
        'Se passar na comissão, o texto ainda precisa ser aprovado nos plenários da Câmara e do Senado. Como é medida provisória, as regras já têm força de lei desde a edição, em 25 de setembro, mas dependem do aval do Congresso até 4 de março de 2027 para continuar valendo.',
      ],
    },
    {
      heading: 'Quais dívidas entram e como funciona o desconto',
      image: {
        src: '/images/news/desenrola-3-0-comissao-vota-mp-1393-em-8-12-dividas-de-ate-r-10-mil-detalhe.jpg',
        alt: 'Detalhe da ficha com valor máximo da dívida, tempo de atraso e desconto mínimo.',
        caption:
          'Valor original e tempo de atraso definem se a dívida pode entrar.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'A União fica autorizada a comprar carteiras de dívidas, com bancos ou com outras empresas. Pela regra geral, entram débitos de valor original inferior a R$ 10 mil e com atraso de mais de 720 e menos de 1.645 dias, contados a partir de 25 de setembro de 2026. Na prática, são dívidas vencidas aproximadamente entre março de 2022 e outubro de 2024. O Ministério da Fazenda pode permitir outros valores e prazos.',
        'A compra é feita em disputa entre os credores, com desconto mínimo de 90% e prioridade para quem oferecer o maior abatimento. O limite de gasto é de R$ 15 bilhões, para carteiras que somem pelo menos R$ 150 bilhões em valor de face.',
        'Depois da compra, o devedor poderá pagar à vista ou parcelado, com juros no parcelamento. Quem define juros e descontos é o Conselho Monetário Nacional (CMN). O desconto ao consumidor pode chegar ao obtido pelo governo, mas o repasse integral não é garantido.',
        'Um exemplo: numa dívida de R$ 5.000, a União pagaria no máximo R$ 500 ao credor. Caso o abatimento de 90% seja repassado por inteiro, a quitação à vista seria de R$ 500, uma economia de R$ 4.500. Numa simulação com juros hipotéticos de 2% ao mês, esses R$ 500 em 10 parcelas dariam cerca de R$ 55,66 por mês, ou R$ 556,63 no total. A taxa é apenas ilustrativa.',
      ],
      table: {
        caption:
          'Quanto representa o desconto de 90%, se repassado integralmente',
        columns: ['Dívida original', 'Abatimento', 'Valor restante'],
        rows: [
          ['R$ 1.000', 'R$ 900', 'R$ 100'],
          ['R$ 5.000', 'R$ 4.500', 'R$ 500'],
          ['R$ 9.000', 'R$ 8.100', 'R$ 900'],
        ],
      },
    },
    {
      heading: 'O parecer também mexe com INSS, gás e moradia',
      paragraphs: [
        'O texto do relator reúne outros assuntos que afetam o dia a dia. Para aposentados, pensionistas e quem recebe benefício assistencial, ele exclui esses pagamentos da portabilidade automática de salários. O beneficiário continuaria podendo escolher, sem custo, entre os bancos contratados pelo INSS.',
        'O parecer também estende o Gás do Povo por cinco anos, até novembro de 2031, e autoriza um aporte adicional de R$ 750 milhões no Fundo Garantidor da Habitação Popular. Há ainda mudanças de prazo no Fundo de Compensação de Variações Salariais, ligado a contratos antigos de financiamento da casa própria.',
        'O ponto que travou a votação é a previsão de multas de R$ 20 mil a R$ 500 milhões para práticas abusivas nos mercados de combustíveis, como aumento injustificado de preços. A deputada Bia Kicis (PL-DF) afirmou que o tema não tem relação com renegociação de dívidas e pediu a retirada. O relator disse que não pretende excluir o dispositivo, mas admite ajustar a redação. O presidente da comissão, deputado Jonas Donizette (PSB-SP), considera o assunto compatível com o texto.',
      ],
    },
    {
      heading: 'O que fazer enquanto o texto não é votado',
      paragraphs: [
        'Parecer não é lei, e vários pontos podem mudar na comissão ou nos plenários. O devedor não precisa pagar taxa, fazer cadastro por link recebido em mensagem nem depositar sinal para garantir vaga no programa. Pedidos desse tipo são sinal de golpe.',
        'Vale levantar agora o que está atrasado: consulte o Registrato, do Banco Central, para ver dívidas com instituições financeiras, e os cadastros de crédito para outras pendências. Anote o credor, o valor original e a data do vencimento.',
        'Quem recebe uma proposta direta do credor pode comparar o desconto oferecido com a própria capacidade de pagamento. Aceitar um acordo ou esperar é uma decisão individual, já que não há garantia de que a sua dívida será comprada pela União nem de qual abatimento chegará ao consumidor. Compare sempre o total a pagar, e não apenas o valor da parcela.',
      ],
    },
  ],
  faq: [
    {
      question: 'Já posso aderir ao Desenrola 3.0 por causa dessa votação?',
      answer:
        'A votação na comissão não abre adesão. Ela é uma etapa da análise da medida provisória, que depois segue para os plenários da Câmara e do Senado.',
    },
    {
      question: 'Toda dívida de até R$ 10 mil terá 90% de desconto?',
      answer:
        'Não há essa garantia. Os 90% são o desconto mínimo exigido na compra da carteira pela União. O abatimento repassado ao devedor segue regras do CMN.',
    },
    {
      question: 'Até quando a medida provisória vale sem aprovação?',
      answer:
        'Até 4 de março de 2027, considerando a prorrogação e o recesso do Congresso.',
    },
  ],
  sources: [
    {
      label:
        'Agência Câmara: comissão pode votar a medida provisória do Desenrola Brasil 3.0',
      url: 'https://www.camara.leg.br/noticias/1326535-comissao-pode-votar-medida-provisoria-do-desenrola-brasil-3-0',
    },
    {
      label:
        'Agência Senado: impasse sobre multa aos postos adia votação do Desenrola 3.0',
      url: 'https://www12.senado.leg.br/noticias/materias/2026/12/02/impasse-sobre-multa-aos-postos-adia-votacao-do-desenrola-3-0-em-comissao',
    },
    {
      label:
        'Agência Senado: relator promete parecer do novo Desenrola para início de dezembro',
      url: 'https://www12.senado.leg.br/noticias/materias/2026/11/17/cid-gomes-promete-relatorio-do-novo-desenrola-para-inicio-de-dezembro',
    },
  ],
} as const satisfies NewsDocument;
