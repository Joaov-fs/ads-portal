import type { NewsDocument } from '../../types';

export const newsPortaria2184HoristaPecista = {
  kind: 'news',
  slug: 'escala-5x2-portaria-2184-horista-e-pecista-mantem-salario',
  title:
    'Escala 5x2: nova portaria manda reajustar hora, diária e peça para o salário não cair',
  description:
    'A Portaria 2.184 do Trabalho protege o ganho mensal de horistas, diaristas e pecistas com as 42 horas em 16/12 e amplia a compensação de folgas.',
  category: 'trabalho',
  coverImage: {
    src: '/images/news/escala-5x2-portaria-2184-horista-e-pecista-mantem-salario.jpg',
    alt: 'Documento sobre a Portaria 2.184 ao lado de calendário de dezembro com o dia 16 marcado, relógio e calculadora.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'pedro-bueno-salvador',
  publishedAt: '2026-12-12',
  updatedAt: '2026-12-12',
  tags: ['escala-5x2', 'jornada-de-trabalho', 'horista', 'portaria', 'salario'],
  featuredCalculators: ['salario-por-hora', 'horas-extras', 'dsr'],
  highlights: [
    {
      value: '16/12',
      label: 'Início das 42 horas semanais',
      note: 'Com dois dias de descanso remunerado.',
    },
    {
      value: 'R$ 15,72',
      label: 'Nova hora de quem ganhava R$ 15',
      note: 'Cálculo do portal, com divisor 210.',
    },
    {
      value: '19,05%',
      label: 'Descanso semanal dos avulsos',
      note: 'De 16/12/2026 a 15/12/2027.',
    },
    {
      value: '180 dias',
      label: 'Prazo para negociar compensação',
      note: 'Contado da vigência da emenda.',
    },
  ],
  sections: [
    {
      heading: 'O que a Portaria 2.184 define',
      paragraphs: [
        'O Ministério do Trabalho e Emprego publicou em 11 de dezembro, em edição extra do Diário Oficial da União, a Portaria nº 2.184/2026. Ela ajusta as regras da escala 5x2, que começa em 16/12 com jornada máxima de 42 horas semanais e dois dias de descanso remunerado.',
        'O ponto que mais pesa no bolso é a proteção de quem não recebe um salário fixo por mês. Para quem ganha por hora, por dia, por tarefa ou por peça, o valor de cada unidade precisa ser ajustado para manter a remuneração mensal que a pessoa recebia antes da redução da jornada. A regra vale, por exemplo, para trabalhadores de fábrica e de linha de montagem, comércio, serviços, centrais de atendimento e quem recebe por produção.',
        'A portaria fixa o resultado que deve ser garantido, o mesmo ganho no mês, e não uma fórmula única de reajuste. Segundo o jornal A Crítica, ela altera as Portarias 2.041 e 2.141, publicadas antes para regulamentar a emenda constitucional do fim da escala 6x1.',
      ],
    },
    {
      heading: 'Quanto a hora precisa subir: a conta com R$ 15',
      image: {
        src: '/images/news/escala-5x2-portaria-2184-horista-e-pecista-mantem-salario-detalhe.jpg',
        alt: 'Detalhe do documento com as 42 horas, o ajuste da hora, da diária e da peça e o calendário de dezembro.',
        caption: 'A nova regra trata do valor da hora, da diária e da peça.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'O mês de quem trabalha 44 horas por semana é calculado com 220 horas. Com 42 horas semanais, o divisor passa a ser 210, e com 40 horas, a partir de 16/12/2027, passa a 200.',
        'Um horista que hoje recebe R$ 15,00 por hora soma R$ 3.300,00 em um mês de 220 horas. Se a hora continuasse em R$ 15,00 com 210 horas, o total cairia para R$ 3.150,00, uma perda de R$ 150,00. Para manter os R$ 3.300,00, a hora precisa ser de pelo menos R$ 15,72: são R$ 3.301,20 em 210 horas. Na etapa de 40 horas, a hora passa a pelo menos R$ 16,50.',
        'Para quem ganha por peça, a lógica é parecida. Suponha 1.000 peças por mês a R$ 3,00, ou R$ 3.000,00. Se a produção cair na mesma proporção das horas, serão cerca de 954 peças, e o preço de cada uma precisaria ir a R$ 3,15 para o mês continuar em R$ 3.000,00. Esse exemplo é um cálculo do portal, e a portaria não traz essa proporção.',
      ],
      table: {
        caption:
          'Valor mínimo da hora para manter o ganho mensal (cálculo do portal)',
        columns: [
          'Hora atual (220h)',
          'Ganho no mês',
          'Com 42h (210h)',
          'Com 40h (200h)',
        ],
        rows: [
          ['R$ 10,00', 'R$ 2.200,00', 'R$ 10,48', 'R$ 11,00'],
          ['R$ 15,00', 'R$ 3.300,00', 'R$ 15,72', 'R$ 16,50'],
          ['R$ 20,00', 'R$ 4.400,00', 'R$ 20,96', 'R$ 22,00'],
        ],
      },
    },
    {
      heading: 'Folgas: quem pode compensar o segundo descanso',
      paragraphs: [
        'A portaria amplia a possibilidade de compensação. Em atividades cujas condições técnicas ou operacionais impeçam, por um período, os dois repousos na mesma semana, empresas e sindicatos podem combinar um regime especial por convenção ou acordo coletivo. Antes, o texto já tratava de categorias como motoristas de longa distância, petroleiros, aquaviários, mineração em área remota e aviação.',
        'A mudança não é automática. É preciso negociar e cumprir as condições da norma, e o prazo para as categorias fazerem esses acordos é de 180 dias a partir da entrada em vigor da emenda.',
        'Há também uma regra para trabalhadores alojados, que ficam longe de casa ou da base do contrato de forma contínua. Por acordo coletivo, um dos dois descansos semanais pode ser compensado enquanto a pessoa estiver deslocada. O outro continua sendo concedido na semana.',
      ],
    },
    {
      heading: 'Trabalhador avulso e o que fazer antes de 16/12',
      paragraphs: [
        'Para os avulsos, como os que atuam em portos por meio de sindicato ou órgão gestor, a portaria muda o percentual do repouso semanal remunerado: passa a 19,05% de 16/12/2026 a 15/12/2027 e a 20% a partir de 16/12/2027. Em R$ 1.000,00 de serviços, o descanso vale R$ 190,50 na primeira etapa e R$ 200,00 na segunda. Pela regra atual, de um sexto, são R$ 166,67.',
        'Quem é horista, diarista ou pecista deve guardar os holerites de outubro a dezembro para comparar o ganho antes e depois. Se o valor do mês cair por causa da nova jornada, procure o setor de pessoal e o sindicato. Vale perguntar também se existe acordo coletivo em negociação sobre as folgas.',
        'O Supremo Tribunal Federal analisa em 14 e 15/12 as ações sobre a transição da escala 5x2, no plenário virtual. Até lá, segue valendo o calendário com 42 horas a partir de 16/12, e um resultado diferente pode alterar pontos da aplicação.',
      ],
    },
  ],
  faq: [
    {
      question: 'Quem ganha por hora vai receber menos com as 42 horas?',
      answer:
        'Não pode. A Portaria 2.184 manda ajustar o valor da hora para manter a remuneração mensal que o trabalhador recebia antes.',
    },
    {
      question: 'A empresa pode dar só uma folga por semana?',
      answer:
        'Só em situações específicas e com acordo ou convenção coletiva, com a folga compensada depois. A compensação não é automática.',
    },
    {
      question: 'Quando passam a valer as 42 horas semanais?',
      answer: 'Em 16/12/2026. A jornada de 40 horas começa em 16/12/2027.',
    },
  ],
  sources: [
    {
      label:
        'Agência Brasil: Escala 5x2, portaria estende compensação de folgas a mais categorias',
      url: 'https://agenciabrasil.ebc.com.br/economia/noticia/2026-12/escala-5x2-portaria-estende-compensacao-de-folgas-mais-categorias',
    },
    {
      label:
        'A Crítica: portaria manda reajustar valor da hora para salário não cair na escala 5x2',
      url: 'https://acritica.net/economia/portaria-2184-mte-escala-5x2-valor-hora-salario-folgas/',
    },
    {
      label:
        'Sou Brasília: Portaria 2.184 garante a horista o mesmo salário na escala 5x2',
      url: 'https://soubrasilia.com/portaria-2184-escala-5x2-horista-salario-preservado/',
    },
  ],
} as const satisfies NewsDocument;
