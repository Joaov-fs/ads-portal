import type { NewsDocument } from '../../types';

export const newsBolsaTesouroFimDeAno2026 = {
  kind: 'news',
  slug: 'bolsa-e-tesouro-direto-no-fim-de-ano-2026-sem-pregao-24-e-31-12',
  title:
    'Bolsa e Tesouro Direto não negociam em 24 e 31/12: veja até quando vender para ter o dinheiro',
  description:
    'A B3 não terá pregão nem liquidação em 24 e 31/12. Venda de ações até 21/12 paga em 23/12, e o resgate do Tesouro tem horário limite.',
  category: 'mercado',
  coverImage: {
    src: '/images/news/bolsa-e-tesouro-direto-no-fim-de-ano-2026-sem-pregao-24-e-31-12.jpg',
    alt: 'Calendário de dezembro de 2026 com os dias 24, 25 e 31 marcados, celular com gráfico e moedas.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'pedro-bueno-salvador',
  publishedAt: '2026-12-13',
  updatedAt: '2026-12-13',
  tags: ['bolsa', 'b3', 'tesouro-direto', 'investimentos', 'mercado'],
  featuredCalculators: ['tesouro-selic', 'contador-de-dias'],
  highlights: [
    {
      value: '24 e 31/12',
      label: 'Dias sem pregão na B3',
      note: 'Também não há liquidação de ações e títulos.',
    },
    {
      value: '21/12',
      label: 'Venda de ações que paga em 23/12',
      note: 'Pela regra de dois dias úteis.',
    },
    {
      value: '13h',
      label: 'Corte do resgate no mesmo dia',
      note: 'Regra do Tesouro Direto em dias úteis.',
    },
  ],
  sections: [
    {
      heading: 'O que não funciona em 24 e 31/12',
      paragraphs: [
        'Quem precisa de dinheiro investido para as festas ou para as contas de janeiro tem menos dias úteis do que o calendário sugere. O calendário de feriados de 2026 da B3 mostra que não haverá sessão de negociação em 24/12, véspera de Natal, nem em 31/12, véspera de Ano Novo. Os dois caem numa quinta-feira.',
        'Nesses dias também não há liquidação, que é a etapa em que o dinheiro e o ativo trocam de mãos. A regra vale para ações e para títulos públicos. No Tesouro Direto, a B3 informa que não haverá negociação nem confirmação de operações em 24/12 e em 31/12.',
        'Como 25/12 e 1º/1 são feriados nacionais e caem na sexta-feira, a Bolsa fica dois dias úteis seguidos parada em cada virada. O último pregão de 2026 será na quarta-feira, 30/12, e o primeiro de 2027 na segunda-feira, 4/1.',
      ],
      table: {
        caption: 'B3 no fim de 2026',
        columns: ['Data', 'Como fica'],
        rows: [
          ['23/12 (quarta)', 'Pregão normal'],
          ['24/12 (quinta)', 'Sem negociação e sem liquidação'],
          ['25/12 (sexta)', 'Feriado de Natal'],
          ['28 a 30/12', 'Pregão normal'],
          ['31/12 (quinta)', 'Sem negociação e sem liquidação'],
          ['1º/1 (sexta)', 'Feriado de Ano Novo'],
          ['4/1/2027 (segunda)', 'Bolsa volta a operar'],
        ],
      },
    },
    {
      heading: 'Ações: quando a venda vira dinheiro na conta',
      image: {
        src: '/images/news/bolsa-e-tesouro-direto-no-fim-de-ano-2026-sem-pregao-24-e-31-12-detalhe.jpg',
        alt: 'Detalhe de um quadro com datas de venda e de pagamento das ações no fim de ano.',
        caption:
          'As vendas perto dos feriados demoram mais para ser liquidadas.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'Na venda de ações à vista, a B3 usa o prazo conhecido como D+2: o pagamento é liquidado dois dias úteis depois do negócio. Dias sem liquidação não entram na conta, e é isso que estica a espera no fim do ano.',
        'Quem vender na segunda-feira, 21/12, recebe na quarta, 23/12. Já a venda feita na terça, 22/12, só é liquidada em 28/12, porque 24 e 25 ficam de fora. Na última semana do ano, a venda de 28/12 paga em 30/12, mas a de 29/12 fica para 4/1/2027.',
        'Em um exemplo prático, quem vende R$ 5.000 em ações para pagar uma despesa que vence em 24/12 precisa fechar o negócio até 21/12. Um dia depois, os R$ 5.000 chegam apenas na segunda-feira seguinte. O repasse da corretora para a conta do banco também segue os horários de cada instituição.',
      ],
      table: {
        caption: 'Venda de ações e data de liquidação (D+2)',
        columns: ['Dia da venda', 'Liquidação'],
        rows: [
          ['21/12 (segunda)', '23/12'],
          ['22/12 (terça)', '28/12'],
          ['23/12 (quarta)', '29/12'],
          ['28/12 (segunda)', '30/12'],
          ['29/12 (terça)', '4/1/2027'],
          ['30/12 (quarta)', '5/1/2027'],
        ],
      },
    },
    {
      heading: 'Tesouro Direto: o horário de 13h faz diferença',
      paragraphs: [
        'No Tesouro Direto, o resgate pedido até 13h de um dia útil é liquidado no mesmo dia, em condições normais de mercado. Depois desse horário, o dinheiro sai no dia útil seguinte. A regra é do Tesouro Nacional e vale desde setembro de 2021.',
        'Perto dos feriados, poucas horas podem custar cinco dias. Um resgate pedido em 23/12 antes das 13h entra no mesmo dia. Se o pedido for feito depois desse horário, o próximo dia útil é 28/12. O mesmo vale para 30/12: antes das 13h, o valor sai no próprio dia; depois, só em 4/1/2027.',
        'Vale conferir o preço antes de confirmar. Títulos prefixados e atrelados à inflação oscilam, e a venda antes do vencimento pode render menos ou mais do que o contratado. O Tesouro Selic costuma variar pouco, por isso é o mais usado para reserva de emergência. O Imposto de Renda é descontado sobre o rendimento, com alíquota que cai conforme o tempo de aplicação.',
      ],
    },
    {
      heading: 'Imposto de Renda: o mês da venda muda a conta',
      paragraphs: [
        'Quem pensa em vender ações no fim do ano precisa olhar também o total do mês. Segundo a Receita Federal, o ganho em operações comuns com ações é isento quando a soma das vendas no mês é de até R$ 20 mil. A isenção não vale para day trade nem para cotas de fundos de índice de ações.',
        'Suponha uma carteira de R$ 30 mil, com R$ 4.000 de lucro. Vendida inteira em dezembro, ela passa do limite, e o ganho fica sujeito à alíquota de 15%, o que dá R$ 600. Dividida em R$ 15 mil em dezembro e R$ 15 mil em janeiro, cada mês fica abaixo de R$ 20 mil e não há imposto sobre esse ganho.',
        'A divisão tem risco: o preço das ações pode cair entre uma venda e outra e anular a economia. Quando houver imposto, o recolhimento é feito pelo próprio investidor, por meio de DARF, até o último dia útil do mês seguinte ao da venda.',
      ],
    },
    {
      heading: 'O que fazer nesta reta final',
      paragraphs: [
        'Liste as despesas que vencem entre 24/12 e 5/1 e veja de qual aplicação o dinheiro vai sair. Programe a venda de ações com pelo menos dois dias úteis de folga e, no Tesouro Direto, faça o pedido pela manhã.',
        'Lembre ainda que os bancos têm regras próprias para o fim do ano, com atendimento reduzido em 24/12 e sem atendimento ao público em 31/12. O Pix continua funcionando, inclusive nos feriados.',
      ],
    },
  ],
  faq: [
    {
      question: 'A Bolsa abre em 24 de dezembro de 2026?',
      answer:
        'Não. A B3 não terá sessão de negociação em 24/12 nem em 31/12, e também não haverá liquidação de ações nesses dias.',
    },
    {
      question: 'Se eu vender ações em 30/12, quando recebo?',
      answer:
        'Pela regra de dois dias úteis, a liquidação fica para 5/1/2027, porque 31/12 e 1º/1 não contam.',
    },
    {
      question: 'Até que horas pedir o resgate do Tesouro Direto?',
      answer:
        'Até 13h de um dia útil para a liquidação no mesmo dia. Depois disso, o pagamento sai no dia útil seguinte.',
    },
  ],
  sources: [
    {
      label:
        'B3: Ofício Circular 041/2026, calendário de feriados em 2026 (errata)',
      url: 'https://www.b3.com.br/data/files/20/57/01/AA/06A1F910ADC36BE9AC094EA8/OC%20041-2026-VNC%20ERRATA%20-%20CALENDARIO%20DE%20FERIADOS%20EM%202026_PT.pdf',
    },
    {
      label: 'B3 Bora Investir: data de liquidação (D+2 nas ações à vista)',
      url: 'https://borainvestir.b3.com.br/glossario/data-de-liquidacao/',
    },
    {
      label:
        'Tesouro Nacional: Tesouro Direto passa a ter resgate no mesmo dia',
      url: 'https://www.gov.br/tesouronacional/pt-br/noticias/tesouro-direto-passa-a-ter-resgate-no-mesmo-dia',
    },
    {
      label: 'Receita Federal: isenções em operações na bolsa de valores',
      url: 'https://www.gov.br/receitafederal/pt-br/assuntos/meu-imposto-de-renda/pagamento/renda-variavel/bolsa-de-valores-1/isencoes',
    },
  ],
} as const satisfies NewsDocument;
