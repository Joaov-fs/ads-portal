import type { NewsDocument } from '../../types';

export const newsPec26AjusteFiscalSenado = {
  kind: 'news',
  slug: 'pec-26-ajuste-fiscal-senado-vota-10-12-emendas-corte-10',
  title:
    'PEC do ajuste fiscal: Senado retoma votação em 10/12 com corte de 10% nas emendas',
  description:
    'PEC 26/2026 cria gatilhos quando a dívida sobe: limite à despesa, corte em emendas e no fundo eleitoral. Veja o que muda.',
  category: 'politica',
  coverImage: {
    src: '/images/news/pec-26-ajuste-fiscal-senado-vota-10-12-emendas-corte-10.jpg',
    alt: 'Documento da PEC 26/2026, gráfico de dívida em alta e calendário de dezembro de 2026 com o dia 10 marcado.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'pedro-bueno-salvador',
  publishedAt: '2026-12-10',
  updatedAt: '2026-12-10',
  tags: ['senado', 'ajuste-fiscal', 'pec', 'emendas', 'orcamento'],
  featuredCalculators: ['porcentagem'],
  highlights: [
    {
      value: '10%',
      label: 'Corte nas emendas com o gatilho',
      note: 'O texto original previa 30%.',
    },
    {
      value: '30%',
      label: 'Corte no fundo eleitoral',
      note: 'Também em despesas de custeio.',
    },
    {
      value: '1,8%',
      label: 'Limite de alta real da despesa',
      note: 'Vale quando a dívida cresce.',
    },
    {
      value: '49',
      label: 'Votos necessários no Senado',
      note: 'Em cada um dos dois turnos.',
    },
  ],
  sections: [
    {
      heading: 'Em que pé está a votação',
      paragraphs: [
        'O Senado marcou para as 10h de 10/12 a retomada da votação da PEC 26/2026, a proposta de emenda à Constituição do ajuste fiscal. Faltavam o texto principal e dois destaques, que são pedidos para votar trechos em separado. Esta notícia foi preparada antes do resultado.',
        'A proposta foi apresentada pelo senador Jaques Wagner (PT-BA) e tem como relator o senador Camilo Santana (PT-CE). Em 9/12, o plenário aprovou por 52 votos a 23 um calendário especial, que permite votar a PEC sem os prazos normais do regimento. A oposição criticou o fato de o texto não ter passado pela Comissão de Constituição e Justiça.',
        'O debate durou quase cinco horas e foi suspenso na madrugada de 10/12 por um impasse sobre o Fundeb. O relator retirou o trecho que permitiria usar até 10% da complementação federal ao fundo para pagar merenda e transporte escolar.',
        'Para passar, a PEC precisa de pelo menos 49 votos em dois turnos. Depois, ainda vai à Câmara dos Deputados.',
      ],
    },
    {
      heading: 'Quando os cortes são acionados',
      image: {
        src: '/images/news/pec-26-ajuste-fiscal-senado-vota-10-12-emendas-corte-10-detalhe.jpg',
        alt: 'Detalhe da ilustração: documento da PEC 26/2026 com corte de 10% nas emendas, de 30% no fundo eleitoral e despesa real até 1,8%.',
        caption: 'Principais travas do substitutivo do relator.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'A PEC cria os chamados gatilhos, travas automáticas que entram em ação quando a dívida pública cresce em relação ao PIB de um ano para o outro. Quando isso acontece, o Orçamento seguinte passa a ter limites.',
        'O principal é o teto de 1,8% ao ano para o crescimento da despesa acima da inflação. As despesas de custeio definidas na Lei de Diretrizes Orçamentárias são cortadas em 30%, com exceção de saúde e educação. O fundo eleitoral também perde 30%, enquanto o fundo partidário foi poupado.',
        'A despesa com pessoal de cada Poder só poderá crescer pela inflação enquanto o gatilho estiver ativo. Isso entrou com uma emenda do senador Rogério Marinho (PL-RN), aceita em parte pelo relator. O texto também proíbe criar novas vinculações de receita ou pisos de despesa até 2030.',
      ],
      table: {
        caption: 'O que a PEC prevê quando o gatilho é acionado',
        columns: ['Item', 'Regra'],
        rows: [
          ['Despesa acima da inflação', 'alta de até 1,8% ao ano'],
          ['Despesas de custeio', 'corte de 30%, exceto saúde e educação'],
          ['Emendas parlamentares', 'corte de 10%'],
          ['Fundo eleitoral', 'corte de 30%'],
          ['Gasto com pessoal', 'alta limitada à inflação'],
        ],
      },
    },
    {
      heading: 'Emendas, doações e o que saiu do texto',
      paragraphs: [
        'As emendas individuais, de bancada e de comissão terão corte de 10%, em vez dos 30% da proposta original. A redução vale só no ano em que o gatilho for acionado e não se acumula nos seguintes. Em uma conta de exemplo, de cada R$ 100 milhões em emendas, sobrariam R$ 90 milhões, contra R$ 70 milhões na versão inicial.',
        'Segundo o jornal O Tempo, o relator também voltou a permitir doações de empresas para campanhas, apenas nos anos em que o fundo eleitoral for cortado, com limite de 30% do valor do fundo de 2026 corrigido pela inflação. O Supremo Tribunal Federal proíbe essas doações desde 2015.',
        'Também de acordo com o jornal, saiu do texto a exigência de esgotar os recursos no órgão antes de ir à Justiça em casos de INSS e BPC, o benefício pago a idosos e pessoas com deficiência de baixa renda.',
        'O substitutivo ainda traz regras sobre jornada e descanso semanal, para dar segurança jurídica à redução da jornada aprovada em outubro, permitindo que acordos coletivos distribuam folgas ao longo do mês. Como o texto pode mudar nos destaques e na Câmara, essas regras ainda não valem.',
      ],
    },
    {
      heading: 'O que muda para o cidadão',
      paragraphs: [
        'Nada muda de imediato: uma PEC só produz efeito depois de aprovada pelo Senado e pela Câmara em dois turnos e promulgada. As regras são pensadas para o Orçamento de 2027 em diante.',
        'O governo estima que as novas medidas economizem cerca de R$ 78 bilhões por ano. Metade da economia fica reservada enquanto a dívida crescer, e o restante pode financiar investimentos e outras despesas prioritárias.',
        'Para o leitor, o ponto prático é acompanhar o texto final antes de tirar conclusões sobre benefícios, concursos e reajustes. A trava do gasto com pessoal atinge o total de cada Poder, e não significa, por si só, um reajuste definido para cada servidor.',
      ],
    },
  ],
  faq: [
    {
      question: 'A PEC do ajuste fiscal já está valendo?',
      answer:
        'Não. Em 10/12 ela estava em votação no Senado e ainda precisa passar pela Câmara e ser promulgada.',
    },
    {
      question: 'Quanto as emendas parlamentares seriam cortadas?',
      answer:
        'Em 10%, apenas no ano em que o gatilho for acionado, segundo o texto do relator.',
    },
  ],
  sources: [
    {
      label:
        'Agência Senado: Votação da PEC do ajuste fiscal deve ser retomada às 10h',
      url: 'https://www12.senado.leg.br/noticias/materias/2026/12/10/votacao-da-pec-do-ajuste-fiscal-deve-ser-retomada-as-10h-desta-quinta-feira',
    },
    {
      label:
        'O Tempo: Camilo reduz corte nas emendas para 10% e PEC vai à votação',
      url: 'https://www.otempo.com.br/politica/congresso/2026/12/9/camilo-santana-reduz-corte-nas-emendas-para-10-e-pec-do-ajuste-fiscal-vai-a-votacao-no-senado',
    },
  ],
} as const satisfies NewsDocument;
