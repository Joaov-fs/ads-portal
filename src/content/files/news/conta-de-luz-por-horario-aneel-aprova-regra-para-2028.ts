import type { NewsDocument } from '../../types';

export const newsAneelTarifaHoraCerta = {
  kind: 'news',
  slug: 'conta-de-luz-por-horario-aneel-aprova-regra-para-2028',
  title:
    'Conta de luz por horário: Aneel aprova regra para quem consome acima de 500 kWh por mês',
  description:
    'Aneel aprovou a Tarifa Hora Certa: a partir de 2028, grandes consumidores de baixa tensão pagarão mais no pico e menos nos outros horários.',
  category: 'economia',
  coverImage: {
    src: '/images/news/conta-de-luz-por-horario-aneel-aprova-regra-para-2028.jpg',
    alt: 'Ilustração com conta de luz, relógio, lâmpada e calendário de abril de 2028.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'thales-xavier',
  publishedAt: '2026-12-12',
  updatedAt: '2026-12-12',
  tags: ['energia', 'conta-de-luz', 'aneel', 'economia', 'mei'],
  featuredCalculators: ['porcentagem'],
  highlights: [
    {
      value: '500 kWh',
      label: 'Consumo mensal que entra na regra',
      note: 'De forma escalonada entre 2028 e 2031.',
    },
    {
      value: '5,7 milhões',
      label: 'Unidades consumidoras atingidas',
      note: 'Residências, propriedades rurais e negócios.',
    },
    {
      value: '3 horas',
      label: 'Duração do horário de ponta',
      note: 'Em geral no começo da noite.',
    },
    {
      value: 'abr/2028',
      label: 'Início da primeira etapa',
      note: 'Para consumo a partir de 1.800 kWh.',
    },
  ],
  sections: [
    {
      heading: 'O que a Aneel aprovou',
      paragraphs: [
        'A Agência Nacional de Energia Elétrica (Aneel) aprovou em 11/12 a Tarifa Hora Certa, em que o preço do quilowatt-hora varia conforme o horário do dia. A regra alcança consumidores de baixa tensão com consumo a partir de 500 kWh por mês, como comércios, bares, mercados e frigoríficos, além de residências e propriedades rurais nessa faixa.',
        'O consumo residencial médio no país fica em torno de 160 kWh por mês. Por isso, a maior parte das casas não será atingida. Também ficam de fora os beneficiários da Tarifa Social e do Desconto Social, a iluminação pública e quem usa energia no sistema pré-pago.',
        'O dia terá três períodos. A ponta, com preço mais alto, dura três horas seguidas, em geral no início da noite. O intermediário corresponde à hora anterior e à posterior à ponta. O restante é o fora de ponta, mais barato. Sábados, domingos e feriados nacionais têm o preço fora de ponta o dia todo.',
      ],
      table: {
        caption: 'Calendário de entrada na tarifa por horário',
        columns: ['A partir de', 'Consumo médio mensal', 'Unidades'],
        rows: [
          ['Abril de 2028', '1.800 kWh ou mais', 'cerca de 1 milhão'],
          ['Abril de 2029', '1.000 kWh ou mais', 'cerca de 1,1 milhão'],
          ['Abril de 2031', '500 kWh ou mais', 'cerca de 3,6 milhões'],
        ],
      },
    },
    {
      heading: 'Exemplo: a mesma energia, contas diferentes',
      image: {
        src: '/images/news/conta-de-luz-por-horario-aneel-aprova-regra-para-2028-detalhe.jpg',
        alt: 'Detalhe da conta de luz ilustrada com os preços dentro e fora do horário de ponta.',
        caption:
          'O horário em que os equipamentos ligam passa a pesar na conta.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'A Aneel usou como referência valores da Cemig, de Minas Gerais: cerca de R$ 0,75 por kWh fora da ponta, R$ 1,73 na ponta e R$ 0,90 na tarifa convencional. Os preços e horários reais vão variar por distribuidora.',
        'Imagine um pequeno mercado que gasta 1.000 kWh no mês. Na tarifa convencional, a conta de energia seria de R$ 900. Se 200 kWh caírem na ponta e 800 kWh fora dela, o total fica em R$ 946 (R$ 346 na ponta mais R$ 600 nos demais horários). Se a ponta cair para 100 kWh, a conta vai a R$ 848.',
        'A conta é uma simplificação: não considera o período intermediário, impostos, bandeira tarifária nem outros encargos. Ela mostra que o resultado depende de quanto do consumo dá para tirar do começo da noite.',
      ],
    },
    {
      heading: 'Aviso prévio e três meses de teste',
      paragraphs: [
        'Ninguém será enquadrado sem aviso. A distribuidora deverá notificar o consumidor e, durante três meses, enviar uma conta informativa, sem cobrança, mostrando quanto seria pago no novo modelo. Nessa fase, o consumidor pode optar por sair da modalidade.',
        'Quem tem painel solar e se enquadra na chamada geração distribuída também entra quando o consumo ou a injeção média chega a 500 kWh por mês. A Aneel permitiu que parte desses consumidores, com sistemas solicitados até 7/1/2023, mantenha tarifa sem diferença por horário até 31/12/2045. Estações comerciais de recarga de veículos elétricos também passam a seguir o preço por horário.',
      ],
    },
    {
      heading: 'O que fazer desde já',
      paragraphs: [
        'Olhe o consumo dos últimos 12 meses na sua conta de luz e calcule a média. Some os kWh de cada mês e divida por 12. Se o resultado passar de 500, sua unidade entra em alguma das etapas do calendário.',
        'Comerciantes podem listar os equipamentos que mais gastam, como fornos, câmaras frias, bombas e máquinas de lavar, e ver quais podem funcionar de manhã ou à tarde sem prejudicar o negócio. Há tempo até 2028, e nada muda na fatura de 2027 por causa dessa regra.',
      ],
    },
  ],
  faq: [
    {
      question: 'Minha casa vai pagar mais caro à noite?',
      answer:
        'Só se o consumo médio for de 500 kWh por mês ou mais, dentro do calendário de 2028 a 2031. A média das residências é de cerca de 160 kWh.',
    },
    {
      question: 'Quem tem Tarifa Social entra na regra?',
      answer:
        'Não. Beneficiários da Tarifa Social e do Desconto Social ficam de fora.',
    },
    {
      question: 'Fim de semana tem horário de ponta?',
      answer:
        'Não. Sábados, domingos e feriados nacionais têm o preço fora de ponta.',
    },
  ],
  sources: [
    {
      label:
        'Agência Brasil: Aneel aprova tarifa por horário para unidades com alto consumo',
      url: 'https://agenciabrasil.ebc.com.br/economia/noticia/2026-12/aneel-aprova-tarifa-por-horario-para-unidades-com-alto-consumo',
    },
    {
      label: 'Aneel: proposta da Tarifa Hora Certa',
      url: 'https://www.gov.br/aneel/pt-br/assuntos/noticias/2026/tarifa-hora-certa-proposta-preve-enquadramento-automatico-de-consumidores-que-usam-mais-de-500-kwh-mes',
    },
  ],
} as const satisfies NewsDocument;
