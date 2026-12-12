import type { NewsDocument } from '../../types';

export const newsEscala5x2ParecerPgrAdiamento = {
  kind: 'news',
  slug: 'escala-5x2-pgr-pede-ao-stf-adiar-inicio-de-16-12',
  title:
    'Escala 5x2: PGR pede ao STF que adie o início das 42 horas, previsto para 16/12',
  description:
    'Parecer de Paulo Gonet defende adiar a primeira etapa da escala 5x2 sem fixar nova data. STF julga em 14 e 15/12 e a regra de 16/12 segue valendo.',
  category: 'trabalho',
  coverImage: {
    src: '/images/news/escala-5x2-pgr-pede-ao-stf-adiar-inicio-de-16-12.jpg',
    alt: 'Ilustração com parecer sobre a escala 5x2, calendário de dezembro com os dias 14, 15 e 16 marcados e um relógio.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'sara-souza',
  publishedAt: '2026-12-12',
  updatedAt: '2026-12-12',
  tags: ['escala-5x2', 'escala-6x1', 'stf', 'jornada-de-trabalho', 'trabalho'],
  featuredCalculators: ['salario-por-hora', 'horas-extras'],
  highlights: [
    {
      value: '16/12',
      label: 'Data que a PGR quer adiar',
      note: 'Início das 42 horas e da segunda folga.',
    },
    {
      value: '14 e 15/12',
      label: 'Julgamento no plenário virtual do STF',
      note: 'Os ministros decidem sobre a transição.',
    },
    {
      value: '16/12/2027',
      label: 'Teto de 40 horas seria mantido',
      note: 'A segunda etapa não mudaria pelo parecer.',
    },
  ],
  sections: [
    {
      heading: 'O que a PGR pediu ao Supremo',
      paragraphs: [
        'O procurador-geral da República, Paulo Gonet, enviou ao Supremo Tribunal Federal (STF), em 11/12, um parecer favorável a adiar a primeira etapa da redução da jornada, marcada para 16/12. A posição acolhe em parte as ações da Confederação Nacional da Indústria (CNI) e da Confederação Nacional do Comércio (CNC), que consideram curto o prazo de dois meses dado pela emenda constitucional para reorganizar escalas, contratar e negociar com sindicatos.',
        'O parecer não propõe uma data nova. Ele pede que o STF fixe um prazo comum para três pontos: o limite de 42 horas semanais, a obrigação do segundo dia de descanso remunerado por semana e a perda de validade das cláusulas de acordos e convenções que não combinem com a nova regra. Categorias que já fecharam acordo poderiam aplicar as novas condições desde logo.',
        'A segunda etapa ficaria como está: pelo parecer, 16/12/2027 continua sendo a data do teto final de 40 horas semanais.',
      ],
    },
    {
      heading: 'O que vale enquanto o STF não decide',
      image: {
        src: '/images/news/escala-5x2-pgr-pede-ao-stf-adiar-inicio-de-16-12-detalhe.jpg',
        alt: 'Detalhe do documento com o pedido da PGR e as datas da transição.',
        caption:
          'O parecer é uma opinião enviada ao STF e não muda a regra sozinho.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'O parecer da PGR não obriga os ministros. Até que o plenário decida de outra forma, continua em vigor a liminar do ministro Flávio Dino, relator das ações 8.041 e 8.042, que manteve o início em 16/12/2026, com 42 horas semanais, dois dias de descanso e sem redução de salário.',
        'O julgamento está marcado para 14 e 15/12, no plenário virtual. Os ministros podem manter a liminar, mudar pontos dela ou acolher o pedido de adiamento. Como a sessão termina na véspera de 16/12, o trabalhador deve acompanhar o resultado antes de considerar a nova escala certa.',
        'A PGR também diverge da liminar em um ponto do dia a dia. Para Gonet, a jornada de 8 horas e 24 minutos em cinco dias depende de acordo ou convenção coletiva, admitida cláusula anterior à emenda que já preveja essa escala. A liminar permite esse desenho durante a transição mesmo sem acordo. O parecer pede ainda que o STF derrube o trecho que autorizou uma portaria do Ministério do Trabalho a tratar da compensação de folgas quando a negociação fracassar.',
      ],
      table: {
        caption: 'Liminar em vigor e pedido da PGR, em 12/12/2026',
        columns: ['Ponto', 'Liminar de Dino', 'Parecer da PGR'],
        rows: [
          [
            '42 horas e duas folgas',
            'Desde 16/12/2026',
            'Adiar, sem nova data',
          ],
          ['Teto de 40 horas', 'Dezembro de 2027', 'Manter em 16/12/2027'],
          ['Jornada de 8h24', 'Vale mesmo sem acordo', 'Exige acordo coletivo'],
        ],
      },
    },
    {
      heading: 'Quanto está em jogo no valor da hora',
      paragraphs: [
        'A redução da jornada sem corte de salário aumenta o valor de cada hora. O divisor usado no cálculo passa de 220, na semana de 44 horas, para 210, na de 42 horas.',
        'Veja o exemplo de quem ganha R$ 3.300. Com o divisor 220, a hora normal vale R$ 15,00 e a hora extra com adicional de 50% vale R$ 22,50. Com o divisor 210, a hora vai a R$ 15,71 e a extra a R$ 23,57. Em um mês com 10 horas extras, a diferença é de R$ 225,00 para R$ 235,71, antes do reflexo no descanso semanal e dos descontos.',
        'Se o STF acatasse o adiamento, o valor de R$ 15,00 continuaria até o novo prazo, para quem não tiver acordo que antecipe a mudança. Se mantiver a liminar, o novo valor passa a valer em 16/12. Quem é pago por hora, diária ou peça deve conferir o contracheque nos dois cenários.',
      ],
    },
    {
      heading: 'Como se preparar antes de 16/12',
      paragraphs: [
        'Peça ao setor de pessoal a escala prevista a partir de 16/12, por escrito, com os dois dias de folga e o horário de saída. Procure o sindicato para saber se há acordo ou convenção em negociação: pelo parecer, um acordo já fechado poderia ser aplicado mesmo com o adiamento.',
        'Empresas que já montaram a nova escala não precisam desfazê-la por causa do parecer. O que pode alterar a data é a decisão dos ministros. O PortalFina vai informar o resultado do julgamento.',
      ],
    },
  ],
  faq: [
    {
      question: 'A escala 5x2 foi adiada?',
      answer:
        'Não até 12/12/2026. O que existe é um parecer da PGR favorável ao adiamento. A decisão é do plenário do STF, que julga o tema em 14 e 15/12.',
    },
    {
      question: 'O salário pode cair com a jornada menor?',
      answer:
        'A regra em vigor reduz a jornada sem redução de salário. O que muda é o valor da hora, que fica maior.',
    },
  ],
  sources: [
    {
      label:
        'Agência Brasil: parecer de Gonet defende adiamento do início da escala 5x2',
      url: 'https://agenciabrasil.ebc.com.br/radioagencia-nacional/justica/audio/2026-12/parecer-de-gonet-defende-adiamento-do-inicio-da-escala-5x2',
    },
    {
      label:
        'InfoMoney: PGR pede que STF adie primeira etapa da redução da jornada',
      url: 'https://www.infomoney.com.br/politica/escala-5x2-pgr-pede-que-stf-adie-primeira-etapa-da-reducao-da-jornada/',
    },
    {
      label:
        'STF: STF mantém regra de transição para implementação da jornada 5x2',
      url: 'https://noticias.stf.jus.br/postsnoticias/stf-mantem-regra-de-transicao-para-implementacao-da-jornada-5x2/',
    },
    {
      label: 'Planalto: Emenda Constitucional 141, de 16/10/2026',
      url: 'https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc141.htm',
    },
  ],
} as const satisfies NewsDocument;
