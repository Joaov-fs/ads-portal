import type { NewsDocument } from '../../types';

export const newsAnvisaInsumosCanetas270Dias = {
  kind: 'news',
  slug: 'anvisa-suspende-insumos-canetas-manipuladas-270-dias',
  title:
    'Anvisa suspende por 270 dias a importação de insumos para canetas emagrecedoras manipuladas',
  description:
    'Decisão de 16/12 atinge insumos como semaglutida e tirzepatida para manipulação. Canetas com registro seguem à venda. Veja o que muda para o paciente.',
  category: 'brasil',
  coverImage: {
    src: '/images/news/anvisa-suspende-insumos-canetas-manipuladas-270-dias.jpg',
    alt: 'Ilustração com ficha sobre canetas, caneta injetora, frascos, calendário com o dia 16/12 marcado e lupa.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'pedro-bueno-salvador',
  publishedAt: '2026-12-16',
  updatedAt: '2026-12-16',
  tags: ['anvisa', 'saude', 'medicamentos', 'consumidor'],
  featuredCalculators: ['contador-de-dias', 'porcentagem'],
  highlights: [
    {
      value: '270 dias',
      label: 'Suspensão da importação de insumos',
      note: 'A Anvisa precisa reavaliar a medida antes do fim do prazo.',
    },
    {
      value: '37',
      label: 'Remédios GLP-1 já regularizados',
      note: 'Segundo diretora da agência.',
    },
    {
      value: '8 de 59',
      label: 'Manipulados com composição diferente',
      note: 'Análise da Polícia Federal comparada com os rótulos.',
    },
  ],
  sections: [
    {
      heading: 'O que a Anvisa decidiu em 16/12',
      paragraphs: [
        'A Diretoria Colegiada da Agência Nacional de Vigilância Sanitária (Anvisa) suspendeu por 270 dias a importação dos insumos usados por farmácias de manipulação para preparar as chamadas canetas emagrecedoras. A decisão foi tomada na quarta-feira, 16/12, e atinge princípios ativos da classe GLP-1, como a semaglutida e a tirzepatida.',
        'Na mesma reunião, a diretoria não aprovou a proposta que criaria regras novas para importar, qualificar fornecedores e controlar a qualidade desses insumos. Prevaleceu a suspensão temporária, até que os critérios do mercado sejam revistos. A agência também revogou a Nota Técnica 200/2025, que tratava do assunto.',
        'Um dos pontos considerados foi um laudo da Polícia Federal sobre produtos manipulados e contrabandeados. Em 59 amostras manipuladas que puderam ser comparadas com o rótulo, 8 tinham composição diferente da informada, o equivalente a cerca de 14%.',
      ],
    },
    {
      heading: 'O que continua permitido',
      image: {
        src: '/images/news/anvisa-suspende-insumos-canetas-manipuladas-270-dias-detalhe.jpg',
        alt: 'Detalhe da ficha ilustrada: importação suspensa por 270 dias, para manipulação, e venda mantida para produtos com registro.',
        caption: 'Os principais pontos da decisão de 16/12.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'A decisão não proíbe os medicamentos industrializados com registro na Anvisa. Eles seguem as regras que já valiam para fabricação, importação e venda. Segundo a agência, há 37 medicamentos análogos de GLP-1 regularizados no país.',
        'A manipulação também não foi proibida. Farmácias podem usar insumos que já tinham recebido liberação definitiva da Anvisa antes da suspensão, desde que cumpram as normas sanitárias. Essas liberações podem ser revistas se a fiscalização encontrar problemas.',
        'Cargas que ainda aguardam autorização, inclusive as embarcadas antes da medida, precisam passar por análise no Instituto Nacional de Controle de Qualidade em Saúde (INCQS). Antes da liberação final, não podem ser vendidas, fracionadas nem manipuladas.',
      ],
      table: {
        caption: 'Como fica cada situação',
        columns: ['Produto ou insumo', 'Situação'],
        rows: [
          ['Caneta industrializada com registro', 'Venda continua'],
          ['Insumo já liberado em definitivo', 'Pode ser usado'],
          ['Carga aguardando autorização', 'Depende de análise do INCQS'],
          ['Nova importação para manipulação', 'Suspensa por 270 dias'],
        ],
      },
    },
    {
      heading: 'O que fazer se você usa caneta manipulada',
      paragraphs: [
        'Não interrompa nem troque o tratamento por conta própria. Converse com o médico que fez a receita sobre a continuidade, inclusive se a farmácia informar que o estoque pode acabar. Semaglutida e tirzepatida exigem acompanhamento e a troca de produto pode mudar a dose.',
        'Pergunte à farmácia de onde vem o insumo e guarde receita, nota fiscal e embalagem. Desconfie de canetas vendidas sem receita, por redes sociais ou aplicativos de mensagem, ou trazidas de outro país sem registro. Se sentir um efeito indesejado, procure atendimento e registre a ocorrência no VigiMed, o sistema de notificação da Anvisa.',
        'A agência informou no julgamento que, entre agosto de 2025 e agosto de 2026, houve 1.904 notificações de eventos adversos no país, sendo 1.623 graves e 30 com morte. Uma notificação registra uma suspeita e não prova, sozinha, que o remédio causou o problema.',
      ],
    },
    {
      heading: 'Quanto tempo dura e o que vem depois',
      paragraphs: [
        'São 270 dias, cerca de nove meses. Contados a partir de 16/12/2026, eles chegam a 12/09/2027. A contagem oficial depende da entrada em vigor do ato que formaliza a decisão, por isso confira a data publicada. A Anvisa precisa reavaliar a suspensão antes do fim do prazo e pode revê-la a qualquer momento com justificativa técnica.',
        'A agência também vai rever a norma sobre produtos estéreis manipulados. A previsão é apresentar a análise de impacto e uma proposta de consulta pública na terceira reunião ordinária pública de 2027. Um grupo de trabalho deve revisar as liberações definitivas já concedidas, e a fiscalização sobre importadores, distribuidores e farmácias será reforçada.',
      ],
    },
  ],
  faq: [
    {
      question: 'A Anvisa proibiu as canetas emagrecedoras?',
      answer:
        'Não. A suspensão vale para a importação de insumos usados na manipulação. Medicamentos industrializados com registro continuam à venda.',
    },
    {
      question: 'Farmácia de manipulação ainda pode preparar semaglutida?',
      answer:
        'Pode com insumos já liberados em definitivo pela Anvisa e dentro das normas sanitárias. Novas importações estão suspensas.',
    },
  ],
  sources: [
    {
      label:
        'CNN Brasil: Anvisa rejeita regras e suspende importação para canetas manipuladas',
      url: 'https://www.cnnbrasil.com.br/saude/anvisa-rejeita-regras-e-suspende-importacao-para-canetas-manipuladas/',
    },
    {
      label:
        'Metrópoles: Anvisa suspende importação de insumos para GLP-1 manipulado por 270 dias',
      url: 'https://www.metropoles.com/saude/anvisa-suspende-importacao-de-insumos-para-glp-1-manipulado-por-270-dias',
    },
    {
      label:
        'Correio Braziliense: Anvisa pausa importação de insumos para canetas emagrecedoras',
      url: 'https://www.correiobraziliense.com.br/brasil/2026/12/7555509-anvisa-pausa-importacao-de-insumos-para-canetas-emagrecedoras.html',
    },
    {
      label: 'Anvisa: proposta sobre insumos de canetas na pauta de 16/12',
      url: 'https://www.gov.br/anvisa/pt-br/assuntos/noticias-anvisa/2026/proposta-de-norma-sobre-de-importacao-e-qualidade-de-insumos-de-canetas-sera-apreciada-em-16-de-dezembro',
    },
  ],
} as const satisfies NewsDocument;
