import type { NewsDocument } from '../../types';

export const newsSenadoAprovaPec26 = {
  kind: 'news',
  slug: 'senado-aprova-pec-26-por-68-a-7-ajuste-fiscal-vai-a-camara',
  title: 'Senado aprova PEC do ajuste fiscal por 68 a 7 e texto vai à Câmara',
  description:
    'PEC 26 passou em dois turnos no Senado com corte de 10% nas emendas quando a dívida subir. Veja o que mudou no texto e o que falta para valer.',
  category: 'politica',
  coverImage: {
    src: '/images/news/senado-aprova-pec-26-por-68-a-7-ajuste-fiscal-vai-a-camara.jpg',
    alt: 'Ilustração com folha da PEC 26/2026 e o placar de dois turnos no Senado, balança, gráfico e calendário de dezembro de 2026.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'pedro-bueno-salvador',
  publishedAt: '2026-12-10',
  updatedAt: '2026-12-10',
  tags: ['senado', 'ajuste-fiscal', 'pec', 'emendas', 'orcamento'],
  featuredCalculators: ['porcentagem'],
  highlights: [
    {
      value: '68 a 7',
      label: 'Placar no 1º turno',
      note: 'No 2º turno foram 66 a 8.',
    },
    {
      value: '10%',
      label: 'Corte nas emendas com o gatilho',
      note: 'Individuais, de bancada e de comissão.',
    },
    {
      value: '30%',
      label: 'Corte no custeio e fundo eleitoral',
      note: 'Saúde e educação ficam de fora.',
    },
    {
      value: 'R$ 78 bi',
      label: 'Economia anual estimada',
      note: 'Estimativa do governo.',
    },
  ],
  sections: [
    {
      heading: 'O que o Senado aprovou em 10/12',
      paragraphs: [
        'O plenário do Senado aprovou em 10/12 a PEC 26/2026, a proposta de emenda à Constituição do ajuste fiscal. Foram 68 votos a favor e 7 contra no primeiro turno e 66 a 8 no segundo. Uma PEC precisa de pelo menos 49 dos 81 senadores em cada votação, e o texto passou com folga. Agora segue para a Câmara dos Deputados.',
        'Desde a notícia anterior, quando a votação ainda estava em aberto, o que mudou é o resultado e a versão final. Os senadores da oposição fizeram um acordo com o relator, Camilo Santana (PT-CE), e retiraram os pedidos para votar trechos em separado, os chamados destaques. Com isso, o texto do relator foi aprovado sem essa etapa.',
        'A proposta original é do senador Jaques Wagner (PT-BA). O relator apresentou um substitutivo, isto é, uma nova versão que substitui o texto inicial e que foi a base da votação.',
      ],
    },
    {
      heading: 'Como funcionam as travas quando a dívida cresce',
      image: {
        src: '/images/news/senado-aprova-pec-26-por-68-a-7-ajuste-fiscal-vai-a-camara-detalhe.jpg',
        alt: 'Detalhe da ilustração: folha com os placares de 68 a 7 e 66 a 8 e o corte de 10% nas emendas.',
        caption: 'Placar nos dois turnos e próximo destino do texto.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'A PEC cria gatilhos, que são travas automáticas acionadas quando a dívida pública aumenta em proporção ao PIB, o total de bens e serviços produzidos no país. Quando isso acontece, o Orçamento passa a ter limites: o crescimento das despesas acima da inflação fica em até 1,8% ao ano.',
        'Também há corte de 30% nas despesas de custeio previstas na Lei de Diretrizes Orçamentárias, com exceção de saúde e educação, e o mesmo percentual no Fundo Eleitoral. As emendas parlamentares individuais, de bancada e de comissão perdem 10%.',
        'Em uma conta de exemplo, de cada R$ 100 milhões em emendas, sobrariam R$ 90 milhões no ano do gatilho. Já uma despesa de custeio de R$ 10 milhões atingida pelo corte de 30% ficaria em R$ 7 milhões. São números hipotéticos, usados só para mostrar o efeito dos percentuais.',
      ],
      table: {
        caption: 'O que a PEC prevê quando o gatilho é acionado',
        columns: ['Item', 'Regra'],
        rows: [
          ['Despesa acima da inflação', 'alta de até 1,8% ao ano'],
          ['Despesas de custeio', 'corte de 30%, exceto saúde e educação'],
          ['Fundo Eleitoral', 'corte de 30%'],
          ['Emendas parlamentares', 'corte de 10%'],
        ],
      },
    },
    {
      heading: 'O que saiu do texto na versão final',
      paragraphs: [
        'O relator tirou da proposta as mudanças sobre a escala 5x2 de trabalho. Também saiu a obrigação de usar metade da economia com custeio administrativo e emendas para equilibrar as contas.',
        'A pedido do senador Rogério Marinho (PL-RN), foi excluída a possibilidade de a União vender parte dos direitos sobre os lucros do petróleo para abastecer um novo fundo de investimentos.',
        'Outra mudança permite contratar novos servidores até os limites previstos em lei, mesmo no período em que o custeio sofre o corte de 30%. Isso não cria concurso nem garante nomeação: cada órgão continua dependendo de autorização e de espaço no Orçamento.',
        'A PEC ainda trata de um programa de gestão de benefícios contra fraudes, de novas regras para precatórios, que são dívidas do poder público reconhecidas pela Justiça, e do combate a supersalários.',
      ],
    },
    {
      heading: 'O que muda para o cidadão e o que falta',
      paragraphs: [
        'Nada muda de imediato. Uma PEC só passa a valer depois de aprovada também na Câmara, em dois turnos e com pelo menos 308 dos 513 deputados em cada um, e de ser promulgada pelo Congresso. Se os deputados alterarem o conteúdo, o texto volta ao Senado.',
        'O governo estima economizar cerca de R$ 78 bilhões por ano com as novas medidas. Elas se somam aos R$ 56 bilhões previstos para 2027 com o primeiro pacote, aprovado em novembro e sancionado como Lei Complementar 239. Com o projeto de arrecadação que a Câmara aprovou em 9/12, o impacto estimado supera R$ 640 bilhões entre 2027 e 2030.',
        'Esse projeto de arrecadação, o PL 6.155/2026, é uma proposta separada e ainda precisa ser analisado pelo Senado. Entre outros pontos, ele eleva de 20% para 25% a contribuição sobre o lucro dos bancos a partir de abril de 2027 e cria uma cobrança de 5% sobre a receita de grandes empresas de tecnologia.',
        'Para o leitor, o ponto prático é esperar o texto final antes de tirar conclusões sobre serviços públicos, concursos ou reajustes. As travas atingem os totais do Orçamento e não definem, sozinhas, o valor de um salário ou de um benefício específico.',
      ],
    },
  ],
  faq: [
    {
      question: 'A PEC do ajuste fiscal já está valendo?',
      answer:
        'Não. Ela passou no Senado em 10/12 e ainda precisa ser aprovada na Câmara em dois turnos e promulgada.',
    },
    {
      question: 'Quais gastos são cortados quando o gatilho é acionado?',
      answer:
        'Custeio e Fundo Eleitoral têm corte de 30% e as emendas parlamentares, de 10%. Saúde e educação ficam fora do corte de custeio.',
    },
  ],
  sources: [
    {
      label:
        'Agência Senado: Senado aprova PEC do ajuste fiscal; texto vai à Câmara',
      url: 'https://www12.senado.leg.br/noticias/materias/2026/12/10/senado-aprova-pec-do-ajuste-fiscal-texto-vai-a-camara',
    },
    {
      label:
        'Agência Senado: Votação da PEC do ajuste fiscal deve ser retomada às 10h',
      url: 'https://www12.senado.leg.br/noticias/materias/2026/12/10/votacao-da-pec-do-ajuste-fiscal-deve-ser-retomada-as-10h-desta-quinta-feira',
    },
    {
      label: 'Agência Senado: Projeto com medidas fiscais chega ao Senado',
      url: 'https://www12.senado.leg.br/noticias/materias/2026/12/10/aprovado-na-camara-projeto-com-medidas-fiscais-chega-ao-senado',
    },
  ],
} as const satisfies NewsDocument;
