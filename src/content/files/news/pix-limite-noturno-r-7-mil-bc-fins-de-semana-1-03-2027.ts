import type { NewsDocument } from '../../types';

export const newsPixLimiteNoturnoBc = {
  kind: 'news',
  slug: 'pix-limite-noturno-r-7-mil-bc-fins-de-semana-1-03-2027',
  title:
    'BC limita a R$ 7 mil o dinheiro recebido à noite e em fins de semana, a partir de 1º/03/2027',
  description:
    'Nova regra do Banco Central trava valores recebidos entre 20h e 6h, em fins de semana e feriados: R$ 7 mil para pessoa física, com início em 1º/03/2027.',
  category: 'financas',
  coverImage: {
    src: '/images/news/pix-limite-noturno-r-7-mil-bc-fins-de-semana-1-03-2027-foto.jpg',
    alt: 'Prédio do Banco Central visto de baixo, com céu azul.',
    caption: 'O Banco Central, que define as regras do Pix.',
    credit: 'Foto: Leonardo Sá/Agência Senado',
    license: 'CC BY 2.0',
    sourceUrl: 'https://www.flickr.com/photos/agenciasenado/52781202542/',
  },
  authorId: 'sara-souza',
  publishedAt: '2026-12-18',
  updatedAt: '2026-12-18',
  tags: ['pix', 'golpes', 'banco-central', 'financas', 'seguranca'],
  featuredCalculators: ['contador-de-dias'],
  inOneMinute: {
    whatHappened:
      'O Banco Central criou um limite para movimentar dinheiro recebido à noite, nos fins de semana e nos feriados, para dificultar a fuga rápida de valores de golpes.',
    whatChangesForYou:
      'Se você receber um valor alto fora do horário comercial, como a venda de um carro no domingo, parte dele só fica livre no dia útil seguinte. No dia a dia, quase nada muda.',
    whatComesNext:
      'Em janeiro e fevereiro de 2027, os bancos avisam os clientes e podem adotar a regra antes. Quem precisar de mais folga pode pedir aumento do limite ao banco.',
  },
  highlights: [
    {
      value: '20h às 6h',
      label: 'Janela da restrição',
      note: 'Também em fins de semana e feriados.',
    },
    {
      value: 'R$ 30 mil',
      label: 'Limite para empresas',
      note: 'Pessoas jurídicas não autorizadas pelo BC.',
    },
    {
      value: '80 dias',
      label: 'Prazo para pedir devolução no MED',
      note: 'Contados da data do Pix.',
    },
  ],
  sections: [
    {
      heading: 'O que o Banco Central decidiu',
      paragraphs: [
        'O Banco Central aprovou uma resolução que limita a movimentação de dinheiro recebido à noite, nos fins de semana e nos feriados. O objetivo é dificultar a transferência rápida de valores obtidos com golpes, quando o criminoso tenta esvaziar a conta de destino antes que a vítima perceba a fraude e peça a devolução.',
        'A restrição vale exclusivamente para o dinheiro recebido entre 20h e 6h e também durante fins de semana e feriados. Não é um teto geral para todas as transferências do cliente: ela atinge só os valores que entram nesses períodos.',
        'Os limites são acumulados: R$ 7 mil para pessoas físicas, incluindo empresários individuais, e R$ 30 mil para pessoas jurídicas que não são autorizadas a funcionar pelo Banco Central. O que passar disso só pode ser movimentado a partir das 6h do primeiro dia útil seguinte.',
      ],
    },
    {
      heading: 'Quando começa e o que os bancos precisam fazer',
      image: {
        src: '/images/news/pix-limite-noturno-r-7-mil-bc-fins-de-semana-1-03-2027-detalhe.jpg',
        alt: 'Prédio do Banco Central emoldurado por uma marquise.',
        caption: 'Sede do Banco Central, em Brasília.',
        credit: 'Foto: Leonardo Sá/Agência Senado',
        license: 'CC BY 2.0',
        sourceUrl: 'https://www.flickr.com/photos/agenciasenado/52781989814/',
      },
      paragraphs: [
        'A aplicação obrigatória começa em 1º/03/2027. Entre 1º/01/2027 e 28/02/2027, as instituições devem comunicar os clientes e permitir a adoção antecipada dos novos limites, de modo que algumas podem começar a aplicar a regra antes da data final.',
        'O cálculo considera o valor total das transações de pagamento, inclusive as agendadas. Cheque especial e conta garantida não entram como saldo que já estava na conta antes do período restrito.',
        'As instituições também precisam intensificar o monitoramento nas duas horas antes e nas duas horas depois dos períodos definidos. O Banco Central pode determinar medidas corretivas, exigir verificações adicionais ou suspender a possibilidade de conceder limites acima dos previstos.',
      ],
      table: {
        caption: 'Resumo da regra do Banco Central',
        columns: ['Ponto', 'O que vale'],
        rows: [
          ['Pessoa física e empresário individual', 'Até R$ 7 mil acumulados'],
          [
            'Pessoa jurídica não autorizada pelo BC',
            'Até R$ 30 mil acumulados',
          ],
          [
            'Quando o dinheiro entra',
            'Das 20h às 6h, em fins de semana e feriados',
          ],
          [
            'Valor acima do limite',
            'Só a partir das 6h do primeiro dia útil seguinte',
          ],
          ['Obrigatória desde', '1º/03/2027'],
        ],
      },
    },
    {
      heading: 'Exemplo: Pix de R$ 10.000 recebido no sábado à noite',
      paragraphs: [
        'Imagine uma pessoa física que recebe R$ 10.000 por Pix num sábado, às 22h, depois da data em que a regra for obrigatória. Pelo limite de R$ 7 mil, ela pode movimentar R$ 7.000 desse dinheiro naquele período. Os outros R$ 3.000 (R$ 10.000 menos R$ 7.000) só ficam liberados a partir das 6h de segunda-feira, que é o primeiro dia útil seguinte.',
        'Se o dinheiro tivesse entrado numa terça-feira às 14h, em dia útil e fora da faixa de 20h às 6h, a restrição não se aplicaria. Para quem usa o Pix no dia a dia, o efeito prático é mais sentido em valores altos recebidos fora do horário comercial, como a venda de um veículo fechada no domingo.',
        'Quem precisar de mais folga pode pedir à instituição a ampliação do limite. A liberação não é automática: depende de avaliação de risco, que considera perfil, histórico, atividade econômica, padrão de movimentação e indícios de fraude. As instituições devem registrar as justificativas e revisar essas decisões ao menos uma vez por ano.',
      ],
    },
    {
      heading: 'O que continua valendo contra golpes',
      paragraphs: [
        'A nova regra não substitui os mecanismos que já existem. Quem cair num golpe com Pix continua podendo pedir a devolução pelo Mecanismo Especial de Devolução (MED) dentro do prazo de 80 dias da transação, e a devolução depende de haver dinheiro disponível na conta de quem recebeu. Ao travar parte do dinheiro à noite e nos fins de semana, o limite tenta aumentar a chance de o valor ainda estar lá quando o pedido chegar.',
        'A calculadora de contador de dias do portal ajuda a conferir o prazo de 80 dias a partir da data do seu Pix. Em caso de golpe, o primeiro passo é contestar pelo aplicativo do banco o quanto antes.',
      ],
    },
  ],
  faq: [
    {
      question: 'O limite de R$ 7 mil vale para qualquer Pix que eu fizer?',
      answer:
        'Não. Ele vale só para o dinheiro recebido entre 20h e 6h e em fins de semana e feriados, segundo a matéria da Agência Brasil sobre a resolução. Transferências feitas com dinheiro recebido em outros horários não entram nessa restrição.',
    },
    {
      question: 'A partir de quando a regra é obrigatória?',
      answer:
        'A partir de 1º/03/2027. Entre 1º/01/2027 e 28/02/2027, os bancos devem avisar os clientes e podem adotar os limites antes.',
    },
    {
      question: 'Posso pedir um limite maior?',
      answer:
        'Pode pedir à instituição, mas a liberação depende de avaliação de risco e não é garantida.',
    },
  ],
  sources: [
    {
      label:
        'Agência Brasil: BC limita repasses de dinheiro à noite e nos fins de semana',
      url: 'https://agenciabrasil.ebc.com.br/economia/noticia/2026-12/bc-limita-repasses-de-dinheiro-noite-e-nos-fins-de-semana',
    },
    {
      label: 'Banco Central: Pix e regras de segurança',
      url: 'https://www.bcb.gov.br/estabilidadefinanceira/pix',
    },
    {
      label:
        'Agência Brasil: nova regra do Pix amplia prazo para contestar golpe',
      url: 'https://agenciabrasil.ebc.com.br/economia/noticia/2026-09/nova-regra-do-pix-amplia-prazo-para-contestar-golpe',
    },
  ],
} as const satisfies NewsDocument;
