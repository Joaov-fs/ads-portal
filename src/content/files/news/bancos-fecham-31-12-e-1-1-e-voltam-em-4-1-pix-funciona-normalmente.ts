import type { NewsDocument } from '../../types';

export const newsBancosAnoNovo2026 = {
  kind: 'news',
  slug: 'bancos-fecham-31-12-e-1-1-e-voltam-em-4-1-pix-funciona-normalmente',
  title:
    'Bancos fecham em 31/12 e 1º/1 e voltam em 4/1; Pix funciona normalmente',
  description:
    'Agências ficam sem atendimento em 31/12 e 1º/1, e 30/12 é o último dia de expediente de 2026. Pix e canais digitais seguem 24 horas, mas há regras para boletos.',
  category: 'brasil',
  coverImage: {
    src: '/images/news/bancos-fecham-31-12-e-1-1-e-voltam-em-4-1-pix-funciona-normalmente-foto.jpg',
    alt: 'Fachada do edifício da Caixa Econômica Federal em Brasília, com o letreiro azul da instituição em primeiro plano.',
    caption: 'Edifício da Caixa Econômica Federal, em Brasília, em 26/8/2026.',
    credit: 'Foto: Pedro França/Agência Senado',
    license: 'CC BY-SA 4.0',
    sourceUrl: 'https://www.flickr.com/photos/agenciasenado/55489874840/',
  },
  authorId: 'sara-souza',
  publishedAt: '2026-12-29',
  updatedAt: '2026-12-29',
  tags: ['bancos', 'feriado', 'ano-novo', 'pix', 'boletos', 'febraban'],
  featuredCalculators: ['contador-de-dias'],
  inOneMinute: {
    whatHappened:
      'A Febraban informou que as agências não terão atendimento ao público na virada do ano, e que as compensações bancárias, incluindo TED, ficam suspensas nesses dias.',
    whatChangesForYou:
      'Quem precisa de saque, depósito em agência ou pagamento de tributo deve resolver até quarta-feira. Contas de consumo que vencem nos dias sem expediente podem ser pagas no dia útil seguinte, sem acréscimo.',
    whatComesNext:
      'O atendimento presencial é retomado na segunda-feira, 4 de janeiro de 2027. Até lá, o Pix e os aplicativos dos bancos continuam disponíveis.',
  },
  highlights: [
    {
      value: '30/12',
      label: 'Último dia de agência em 2026',
      note: 'Com expediente e compensações normais.',
    },
    {
      value: '4 dias',
      label: 'Sem agência aberta',
      note: 'De 31/12 a 3/1, contando o fim de semana.',
    },
    {
      value: '24 h',
      label: 'Funcionamento do Pix',
      note: 'Inclusive nos feriados.',
    },
  ],
  sections: [
    {
      heading: 'Quais dias os bancos fecham na virada do ano',
      paragraphs: [
        'Segundo a Federação Brasileira de Bancos (Febraban), as agências não abrem para atendimento presencial em 31 de dezembro (quinta-feira) nem em 1º de janeiro (sexta-feira, feriado nacional). O sábado, 2 de janeiro, e o domingo, 3 de janeiro, também não têm expediente. O atendimento volta na segunda-feira, 4 de janeiro de 2027.',
        'O último dia com expediente e compensações bancárias normais em 2026 é quarta-feira, 30 de dezembro. Quem precisa sacar dinheiro no caixa, depositar um cheque, resolver algo que exija ir à agência ou pagar um boleto de tributo deve fazer isso até essa data.',
        'Em 31 de dezembro, as instituições também não fazem compensação, o que inclui as transferências por TED. Só ocorrem operações internas entre as instituições. As salas de autoatendimento podem funcionar, a critério de cada banco.',
      ],
      table: {
        caption: 'Funcionamento das agências na virada do ano',
        columns: ['Dia', 'Agência', 'Compensação e TED'],
        rows: [
          ['Quarta, 30/12', 'Aberta, expediente normal', 'Normal'],
          ['Quinta, 31/12', 'Sem atendimento', 'Suspensa'],
          ['Sexta, 1º/1', 'Sem atendimento (feriado)', 'Suspensa'],
          ['Sábado e domingo, 2 e 3/1', 'Sem atendimento', 'Sem compensação'],
          ['Segunda, 4/1', 'Atendimento retomado', 'Normal'],
        ],
      },
    },
    {
      heading: 'O que acontece com boletos e contas que vencem nesses dias',
      image: {
        src: '/images/news/bancos-fecham-31-12-e-1-1-e-voltam-em-4-1-pix-funciona-normalmente-detalhe.jpg',
        alt: 'Detalhe da fachada e do letreiro de uma agência da Caixa Econômica Federal.',
        caption:
          'Agências ficam fechadas em 31/12 e 1º/1. Foto de 26/8/2026, em Brasília.',
        credit: 'Foto: Pedro França/Agência Senado',
        license: 'CC BY-SA 4.0',
        sourceUrl: 'https://www.flickr.com/photos/agenciasenado/55489874840/',
      },
      paragraphs: [
        'A orientação divulgada pelo setor separa dois casos. As contas de consumo, como água, energia e telefone, que vencem em dia sem expediente podem ser pagas no dia útil seguinte, sem acréscimo. Para um vencimento em 31/12 ou 1º/1, o primeiro dia útil é segunda-feira, 4/1.',
        'Já os tributos com vencimento em dia sem expediente devem ser pagos antecipadamente, para evitar juros e multa. Na prática, quem tem imposto para pagar no fim do ano deve quitar até quarta-feira, 30/12, ou agendar o pagamento no aplicativo do banco antes disso.',
        'Quem recebe as cobranças pelo DDA (Débito Direto Autorizado), que mostra os boletos no aplicativo do banco, pode pagá-las pelo celular. Vale conferir a data de vencimento de cada uma.',
        'Um exemplo de organização: quem tem uma conta de luz de R$ 250,00 com vencimento em 31/12 pode pagá-la em 4/1 sem acréscimo, desde que seja conta de consumo. Se o mesmo valor for um tributo, o pagamento deve sair até 30/12.',
      ],
    },
    {
      heading: 'Pix e canais digitais seguem funcionando',
      paragraphs: [
        'O Pix funciona 24 horas por dia, todos os dias, inclusive nos feriados, e os canais digitais dos bancos ficam no ar durante todo o recesso. Quem vai viajar ou fazer compras na virada pode contar com transferências e pagamentos por Pix e com o aplicativo do banco.',
        'A diferença está nos meios que dependem de compensação, como a TED, que não é processada em 31/12 e nos dias sem expediente. Uma transferência feita nessas datas só deve ser concluída no primeiro dia útil, 4/1.',
        'Para quem precisa de dinheiro em espécie, a recomendação é sacar até 30/12, já que as agências estão fechadas nos dias seguintes e os caixas eletrônicos funcionam a critério de cada banco.',
      ],
    },
  ],
  faq: [
    {
      question: 'Os bancos abrem em 31 de dezembro de 2026?',
      answer:
        'Não. Segundo a Febraban, não há atendimento presencial nem compensação em 31/12. O último dia de expediente normal é 30/12, e as agências voltam a atender em 4/1.',
    },
    {
      question: 'Posso fazer Pix em 31/12 e 1º/1?',
      answer:
        'Sim. O Pix funciona 24 horas por dia, inclusive nos feriados, e os aplicativos dos bancos seguem disponíveis.',
    },
    {
      question: 'Conta de luz que vence em 31/12 tem multa se paga em 4/1?',
      answer:
        'Contas de consumo, como água, energia e telefone, que vencem em dia sem expediente podem ser pagas no dia útil seguinte, sem acréscimo. Tributos devem ser pagos antes.',
    },
  ],
  sources: [
    {
      label:
        'Agência Brasil: Bancos terão horários especiais de funcionamento no fim do ano',
      url: 'https://agenciabrasil.ebc.com.br/geral/noticia/2026-12/bancos-terao-horarios-especiais-de-funcionamento-no-fim-do-ano',
    },
    {
      label: 'Febraban: expediente bancário no fim do ano',
      url: 'https://portal.febraban.org.br/',
    },
    {
      label: 'Banco Central: Pix',
      url: 'https://www.bcb.gov.br/estabilidadefinanceira/pix',
    },
  ],
} as const satisfies NewsDocument;
