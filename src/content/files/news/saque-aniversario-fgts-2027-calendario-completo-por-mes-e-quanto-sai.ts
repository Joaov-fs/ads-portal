import type { NewsDocument } from '../../types';

export const newsSaqueAniversarioFgtsCalendario2027 = {
  kind: 'news',
  slug: 'saque-aniversario-fgts-2027-calendario-completo-por-mes-e-quanto-sai',
  title:
    'Saque-aniversário do FGTS 2027: veja o calendário por mês de nascimento e quanto sai',
  description:
    'Calendário de 2027 começa em 4/01 para nascidos em janeiro. Veja as datas de cada mês, a tabela do saque e quanto sai com saldo de R$ 400 a R$ 25 mil.',
  category: 'beneficios',
  coverImage: {
    src: '/images/news/saque-aniversario-fgts-2027-calendario-completo-por-mes-e-quanto-sai.jpg',
    alt: 'Documento com exemplos de saldo e saque, calendário de janeiro de 2027 com o dia 4 marcado, carteira de trabalho e dinheiro.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'thales-xavier',
  publishedAt: '2026-12-03',
  updatedAt: '2026-12-03',
  tags: ['fgts', 'saque-aniversario', 'calendario-2027', 'beneficios'],
  featuredCalculators: ['fgts-multa', 'rescisao-clt', 'porcentagem'],
  highlights: [
    {
      value: '4/01/2027',
      label: 'Abertura do calendário de 2027',
      note: 'Para quem nasceu em janeiro, com saque até 31/03.',
    },
    {
      value: '26/02/2027',
      label: 'Prazo dos nascidos em dezembro',
      note: 'Vale para o ciclo de 2026, aberto em 1º/12.',
    },
    {
      value: 'R$ 750',
      label: 'Saque com saldo de R$ 2.000',
      note: '30% do saldo mais parcela de R$ 150.',
    },
  ],
  sections: [
    {
      heading: 'O calendário de 2027, mês a mês',
      paragraphs: [
        'O calendário do saque-aniversário do FGTS para 2027 começa em 4 de janeiro, para os trabalhadores que nasceram em janeiro e aderiram a essa modalidade. A janela de cada grupo abre no primeiro dia útil do mês de aniversário e fecha no último dia útil do segundo mês seguinte. Na prática, são cerca de três meses para retirar o dinheiro.',
        'Quem perde o prazo não perde o saldo: o valor volta para a conta do FGTS. A retirada pela modalidade só fica disponível de novo no ciclo seguinte. Por isso, vale anotar a data final do seu mês.',
      ],
      table: {
        caption: 'Saque-aniversário do FGTS em 2027',
        columns: ['Mês de nascimento', 'Começa em', 'Termina em'],
        rows: [
          ['Janeiro', '4/01/2027', '31/03/2027'],
          ['Fevereiro', '1º/02/2027', '30/04/2027'],
          ['Março', '1º/03/2027', '31/05/2027'],
          ['Abril', '1º/04/2027', '30/06/2027'],
          ['Maio', '3/05/2027', '30/07/2027'],
          ['Junho', '1º/06/2027', '31/08/2027'],
          ['Julho', '1º/07/2027', '30/09/2027'],
          ['Agosto', '2/08/2027', '29/10/2027'],
          ['Setembro', '1º/09/2027', '30/11/2027'],
          ['Outubro', '1º/10/2027', '30/12/2027'],
          ['Novembro', '1º/11/2027', '31/01/2028'],
          ['Dezembro', '1º/12/2027', '25/02/2028'],
        ],
      },
    },
    {
      heading: 'Quanto sai: tabela de alíquotas e exemplos em reais',
      image: {
        src: '/images/news/saque-aniversario-fgts-2027-calendario-completo-por-mes-e-quanto-sai-detalhe.jpg',
        alt: 'Detalhe do documento com saques de R$ 200, R$ 750, R$ 2.250 e R$ 4.150 conforme o saldo.',
        caption: 'Quanto maior o saldo, menor a fatia que sai a cada ano.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'O cálculo usa a soma dos saldos de todas as contas do FGTS no nome do trabalhador, ativas e inativas. Sobre esse total é aplicada a alíquota da faixa e, a partir de R$ 500,01, soma-se uma parcela adicional fixa. A tabela está no anexo da Lei 8.036/1990.',
        'Com saldo de R$ 400, saem R$ 200, ou metade. Com R$ 2.000, a conta é 30% (R$ 600) mais R$ 150, total de R$ 750. Com R$ 8.000, são 20% (R$ 1.600) mais R$ 650, total de R$ 2.250. Com R$ 25.000, são 5% (R$ 1.250) mais R$ 2.900, total de R$ 4.150.',
        'Nos exemplos, a fatia que sai cai de 50% no saldo de R$ 400 para cerca de 16,6% no saldo de R$ 25.000. O restante continua na conta, com as regras normais do fundo.',
      ],
      table: {
        caption: 'Tabela do saque-aniversário',
        columns: ['Saldo total no FGTS', 'Alíquota', 'Parcela adicional'],
        rows: [
          ['Até R$ 500', '50%', 'Sem parcela'],
          ['De R$ 500,01 a R$ 1.000', '40%', 'R$ 50'],
          ['De R$ 1.000,01 a R$ 5.000', '30%', 'R$ 150'],
          ['De R$ 5.000,01 a R$ 10.000', '20%', 'R$ 650'],
          ['De R$ 10.000,01 a R$ 15.000', '15%', 'R$ 1.150'],
          ['De R$ 15.000,01 a R$ 20.000', '10%', 'R$ 1.900'],
          ['Acima de R$ 20.000', '5%', 'R$ 2.900'],
        ],
      },
    },
    {
      heading: 'Quem nasceu em outubro, novembro ou dezembro ainda tem prazo',
      paragraphs: [
        'Enquanto o calendário de 2027 não começa, três grupos do ciclo de 2026 estão com a janela aberta. Quem nasceu em outubro pode sacar até 30/12/2026. Quem nasceu em novembro tem até 29/01/2027. Quem nasceu em dezembro pode retirar desde 1º/12/2026 até 26/02/2027.',
        'A primeira adesão ao saque-aniversário pode ser feita a qualquer momento e tem efeito imediato. Para quem faz aniversário em dezembro e ainda não aderiu, a escolha precisa ser feita até o fim do mês para alcançar o ciclo atual. Adesão deixada para janeiro vale apenas para o calendário seguinte.',
      ],
    },
    {
      heading: 'Antes de aderir: o que muda na demissão',
      paragraphs: [
        'O trabalhador só pode estar em uma das duas modalidades. No saque-rescisão, que é o padrão, quem é demitido sem justa causa pode retirar o saldo da conta. No saque-aniversário, a pessoa recebe uma parte do dinheiro todo ano, mas na demissão sem justa causa fica com direito à multa rescisória, sem o saque do saldo integral.',
        'Voltar ao saque-rescisão não é imediato. Pela lei, a mudança só vale no primeiro dia do 25º mês depois do pedido, e depende de não haver saques futuros cedidos a banco em empréstimo. Um pedido feito em janeiro de 2027, por exemplo, só passaria a valer em fevereiro de 2029.',
        'A adesão e a consulta ao saldo são feitas no aplicativo FGTS. Quem já antecipou parcelas deve conferir no contrato quanto do próximo saque está comprometido, porque o valor cedido ao banco não cai na conta do trabalhador. A calculadora de multa do FGTS ajuda a comparar quanto ficaria disponível em uma eventual demissão.',
      ],
    },
  ],
  faq: [
    {
      question: 'Quando começa o saque-aniversário de 2027?',
      answer:
        'Em 4/01/2027, para quem nasceu em janeiro e aderiu à modalidade. O prazo desse grupo vai até 31/03/2027.',
    },
    {
      question: 'Quem não sacar no prazo perde o dinheiro?',
      answer:
        'Não. O valor volta para a conta do FGTS, e a retirada pela modalidade fica para o ciclo seguinte.',
    },
    {
      question: 'Quanto sai com saldo de R$ 5.000?',
      answer:
        'R$ 1.650: são 30% do saldo (R$ 1.500) mais a parcela adicional de R$ 150.',
    },
  ],
  sources: [
    {
      label:
        'Agência Brasil: saque-aniversário FGTS 2027, calendário completo e valores',
      url: 'https://agenciabrasil.ebc.com.br/economia/noticia/2026-12/saque-aniversario-fgts-2027-veja-calendario-completo-e-valores',
    },
    {
      label: 'Lei 8.036/1990 (Lei do FGTS), artigos 20-A a 20-D e anexo',
      url: 'https://www.planalto.gov.br/ccivil_03/leis/l8036consol.htm',
    },
    {
      label: 'FGTS: saque-aniversário',
      url: 'https://www.fgts.gov.br/Paginas/trabalhador/saque/saque-aniversario.aspx',
    },
  ],
} as const satisfies NewsDocument;
