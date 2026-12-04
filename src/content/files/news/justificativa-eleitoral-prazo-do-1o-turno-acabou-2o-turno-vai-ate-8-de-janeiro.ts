import type { NewsDocument } from '../../types';

export const newsJustificativaEleitoralPrazo1oTurnoAcabou = {
  kind: 'news',
  slug: 'justificativa-eleitoral-prazo-do-1o-turno-acabou-2o-turno-vai-ate-8-de-janeiro',
  title:
    'Justificativa eleitoral: prazo do 1º turno acabou em 3/12 e o do 2º turno vai até 8/1',
  description:
    'Quem faltou em 4/10 e não justificou deve regularizar a multa de R$ 3,51. Para a ausência de 25/10, o pedido pode ser feito até 8/1/2027.',
  category: 'politica',
  coverImage: {
    src: '/images/news/justificativa-eleitoral-prazo-do-1o-turno-acabou-2o-turno-vai-ate-8-de-janeiro.jpg',
    alt: 'Documento com os prazos de justificativa dos dois turnos, calendário de janeiro de 2027 com o dia 8 marcado e celular.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'pedro-bueno-salvador',
  publishedAt: '2026-12-04',
  updatedAt: '2026-12-04',
  tags: ['eleicoes', 'justificativa', 'multa', 'e-titulo', 'politica'],
  featuredCalculators: ['contador-de-dias'],
  highlights: [
    {
      value: '8/1/2027',
      label: 'Prazo para justificar o 2º turno',
      note: 'Vale para a ausência de 25/10.',
    },
    {
      value: '3/12',
      label: 'Fim do prazo do 1º turno',
      note: 'Refere-se à votação de 4/10.',
    },
    {
      value: 'R$ 3,51',
      label: 'Valor-base da multa por turno',
      note: 'Dois turnos pendentes somam R$ 7,02.',
    },
  ],
  sections: [
    {
      heading: 'O que mudou depois de 3 de dezembro',
      paragraphs: [
        'O prazo para justificar a ausência no primeiro turno das eleições de 2026, realizado em 4 de outubro, terminou em 3 de dezembro, segundo o Tribunal Superior Eleitoral (TSE). Quem não votou naquele dia e não apresentou justificativa passa a ter uma pendência com a Justiça Eleitoral, que se resolve com o pagamento da multa.',
        'Já quem faltou no segundo turno, em 25 de outubro, ainda está dentro do prazo: o TSE informa que o pedido pode ser feito até 8 de janeiro de 2027. Cada turno é tratado separadamente. Justificar a segunda ausência não apaga a primeira, e pagar a multa de um turno não quita o outro.',
        'A obrigação de votar vale para pessoas alfabetizadas de 18 a 70 anos. Para jovens de 16 e 17 anos, para quem tem mais de 70 e para analfabetos o voto é facultativo, ou seja, a falta não gera multa nem exige justificativa.',
      ],
    },
    {
      heading: 'Quanto custa e como regularizar o 1º turno',
      image: {
        src: '/images/news/justificativa-eleitoral-prazo-do-1o-turno-acabou-2o-turno-vai-ate-8-de-janeiro-detalhe.jpg',
        alt: 'Detalhe da ilustração: documento com os prazos do 1º e do 2º turno e a multa de R$ 3,51.',
        caption: 'Cada turno tem prazo e regularização próprios.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'O valor-base da multa é de R$ 3,51 por turno, segundo a Agência Brasil. O pagamento pode ser feito pelo Autoatendimento Eleitoral no site do TSE, pelo aplicativo e-Título ou em um cartório eleitoral, com opções como Pix, cartão de crédito ou guia de recolhimento (GRU).',
        'Veja a conta em duas situações. Uma pessoa que faltou nos dois turnos e não justificou o primeiro deve R$ 3,51 referentes a 4 de outubro. Se enviar a justificativa do segundo turno até 8 de janeiro e ela for aceita, o gasto fica em R$ 3,51. Se deixar o prazo passar também, a soma vai a R$ 7,02.',
        'Depois de pagar, vale conferir no e-Título ou no site do TSE se a pendência saiu do cadastro e se a certidão de quitação eleitoral já pode ser emitida. É esse documento que costuma ser exigido em concursos e em outros procedimentos.',
      ],
      table: {
        caption: 'Situação de quem não votou em 2026',
        columns: ['Ausência', 'Prazo para justificar', 'O que fazer agora'],
        rows: [
          ['1º turno (4/10)', 'Encerrado em 3/12/2026', 'Quitar a multa'],
          ['2º turno (25/10)', 'Até 8/1/2027', 'Enviar a justificativa'],
          ['Dois turnos', 'Contados em separado', 'Resolver um de cada vez'],
        ],
      },
    },
    {
      heading: 'Como justificar a falta no 2º turno',
      paragraphs: [
        'O pedido pode ser feito pelo e-Título, pelo Autoatendimento Eleitoral no site do TSE ou presencialmente em qualquer cartório eleitoral, com o requerimento de justificativa. Depois do dia da votação, é obrigatório anexar um documento que comprove o motivo da ausência, como atestado médico, comprovante de embarque ou de hospedagem.',
        'No Autoatendimento, os dados precisam ser preenchidos exatamente como estão no cadastro eleitoral. O documento é enviado digitalizado e o sistema gera um número de protocolo, que deve ser guardado para acompanhar a análise. Se o pedido não for aceito, a multa continua devida.',
        'Quem está com o título cancelado pode usar o Autoatendimento, mas não o e-Título, que atende apenas títulos em situação regular ou suspensa. Quem estava no exterior também pode justificar em até 30 dias depois de voltar ao Brasil.',
      ],
    },
    {
      heading: 'O que fica travado sem a regularização',
      paragraphs: [
        'Enquanto não justifica nem paga, o eleitor não consegue a certidão de quitação eleitoral. A lista de restrições do Código Eleitoral, reproduzida pelo TSE, inclui obter passaporte ou carteira de identidade, inscrever-se ou tomar posse em concurso público, participar de concorrência pública e renovar matrícula em estabelecimento oficial de ensino.',
        'Servidores e empregados públicos também podem ter o recebimento de vencimentos afetado a partir do segundo mês seguinte ao da eleição. E a falta em três eleições consecutivas, contando cada turno como uma, sem justificativa nem pagamento, pode levar ao cancelamento do título.',
        'Na prática, quem pretende tirar passaporte para as férias de janeiro ou espera nomeação em concurso deve resolver a pendência antes de precisar do documento. Para contar quantos dias faltam até 8 de janeiro, use a calculadora de contador de dias do portal.',
      ],
    },
  ],
  faq: [
    {
      question: 'Perdi o prazo do 1º turno. Ainda posso regularizar?',
      answer:
        'Sim, pelo pagamento da multa, no e-Título, no Autoatendimento Eleitoral do TSE ou em um cartório eleitoral.',
    },
    {
      question: 'Até quando justifico a ausência no 2º turno?',
      answer:
        'O TSE informa o prazo até 8 de janeiro de 2027, com envio de documento que comprove o motivo da falta.',
    },
    {
      question: 'Quem tem mais de 70 anos precisa justificar?',
      answer:
        'Não. Para essa faixa o voto é facultativo, assim como para quem tem 16 ou 17 anos e para analfabetos.',
    },
  ],
  sources: [
    {
      label:
        'Tribunal Superior Eleitoral: Justificativa eleitoral, prazos para cada turno das Eleições 2026',
      url: 'https://www.tse.jus.br/comunicacao/noticias/2026/Novembro/justificativa-eleitoral-confira-os-prazos-para-cada-turno-das-eleicoes-2026',
    },
    {
      label: 'Tribunal Superior Eleitoral: serviço de justificativa eleitoral',
      url: 'https://www.tse.jus.br/servicos-eleitorais/justificativa-eleitoral',
    },
    {
      label:
        'Agência Brasil: O que acontece se eu não votar? Saiba como justificar e evite multas',
      url: 'https://agenciabrasil.ebc.com.br/politica/noticia/2026-10/o-que-acontece-se-eu-nao-votar-saiba-como-justificar-e-evite-multas',
    },
    {
      label:
        'Agência Brasil: Eleitor pode justificar ausência no segundo turno até 8 de janeiro',
      url: 'https://agenciabrasil.ebc.com.br/radioagencia-nacional/politica/audio/2026-10/eleitor-pode-justificar-ausencia-no-segundo-turno-ate-8-de-janeiro',
    },
  ],
} as const satisfies NewsDocument;
