import type { NewsDocument } from '../../types';

export const newsStfReferendoCbsIbs2027 = {
  kind: 'news',
  slug: 'stf-referendo-mantem-cbs-e-ibs-em-janeiro-de-2027-placar-de-7-a-3',
  title:
    'STF mantém CBS e IBS em janeiro de 2027 por 7 a 3 e confirma a alíquota de 10,5%',
  description:
    'O plenário do STF referendou em 18/12 a decisão de Toffoli e manteve a cobrança da CBS e do IBS em 1º/01/2027. Veja o placar, o motivo da divergência e o que fazer.',
  category: 'economia',
  coverImage: {
    src: '/images/news/stf-referendo-mantem-cbs-e-ibs-em-janeiro-de-2027-placar-de-7-a-3.jpg',
    alt: 'Ficha com o placar de 7 a 3 do STF, calendário de janeiro de 2027 com o dia 1º marcado e etiqueta com a CBS de 10,5%.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'thales-xavier',
  publishedAt: '2026-12-18',
  updatedAt: '2026-12-18',
  tags: ['reforma-tributaria', 'cbs', 'ibs', 'stf', 'impostos', 'empresas'],
  featuredCalculators: ['porcentagem', 'simples-nacional'],
  highlights: [
    {
      value: '7 a 3',
      label: 'Placar do plenário do STF',
      note: 'Referendo da decisão de Dias Toffoli.',
    },
    {
      value: '10,5%',
      label: 'Alíquota de referência da CBS',
      note: 'Fixada pelo Senado para 2027.',
    },
    {
      value: '1º/01/2027',
      label: 'Início da cobrança mantido',
      note: 'CBS e IBS entram na fase inicial.',
    },
  ],
  sections: [
    {
      heading: 'O que o STF decidiu em 18/12',
      paragraphs: [
        'O plenário do Supremo Tribunal Federal (STF) referendou, por 7 votos a 3, a decisão do ministro Dias Toffoli que negou o pedido para adiar a cobrança da Contribuição sobre Bens e Serviços (CBS) e do Imposto sobre Bens e Serviços (IBS). Com isso, as duas novas cobranças seguem previstas para 1º de janeiro de 2027.',
        'O julgamento foi virtual e tratou de duas ações: a ADI 8.053, apresentada em conjunto pelas confederações da agricultura (CNA), do comércio (CNC) e do transporte (CNT), e a ADI 8.071, da Confederação Nacional de Serviços (CNS). As entidades questionam dispositivos da Emenda Constitucional 132/2023 e da Lei Complementar 214/2025 que dispensam a noventena, o prazo de 90 dias, na fixação das alíquotas de referência.',
        'Em 16/12, Toffoli negou as liminares e levou o caso ao plenário. Na notícia anterior do PortalFina, a sessão ainda estava aberta. Agora há resultado: a decisão foi mantida e a cobrança não foi adiada.',
      ],
      table: {
        caption: 'Como votaram os ministros no referendo',
        columns: ['Posição', 'Ministros', 'Votos'],
        rows: [
          [
            'Mantêm a decisão de Toffoli',
            'Toffoli, Dino, Zanin, Cármen Lúcia, Moraes, Fachin e Gilmar Mendes',
            '7',
          ],
          ['Divergência parcial', 'Fux, André Mendonça e Nunes Marques', '3'],
        ],
      },
    },
    {
      heading: 'Por que três ministros divergiram',
      image: {
        src: '/images/news/stf-referendo-mantem-cbs-e-ibs-em-janeiro-de-2027-placar-de-7-a-3-detalhe.jpg',
        alt: 'Detalhe da ficha com o placar de 7 a 3, a alíquota de 10,5% e o início em 1º/01/2027.',
        caption: 'O resultado vale para as liminares, não para o mérito.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'A divergência foi aberta por Luiz Fux e acompanhada por André Mendonça e Nunes Marques. Eles defenderam que a noventena fosse respeitada para a CBS, sem mudar o calendário do IBS. O argumento é que a CBS é uma contribuição social e, por isso, o prazo de 90 dias seria uma proteção do contribuinte contra surpresas.',
        'Fux lembrou que, depois de fixada a alíquota, restaram 21 dias para quem paga o tributo se preparar. Nunes Marques escreveu que divulgar a alíquota em prazo tão curto transforma a proteção contra a surpresa em ficção jurídica. Fux também apontou o risco de restituição de valores se a cobrança for declarada inconstitucional no mérito.',
        'A maioria seguiu o relator, que entendeu que o prazo anual foi respeitado, já que a lei que regulamenta a reforma é de janeiro de 2025, e que não ficou demonstrado perigo na demora para suspender o calendário.',
        'O resultado é sobre as medidas cautelares. O julgamento de mérito das duas ações ainda não foi marcado, e o STF não deu a palavra final sobre a constitucionalidade das regras.',
      ],
    },
    {
      heading: 'O que muda para empresas e consumidores',
      paragraphs: [
        'Para as empresas, o calendário não muda. A CBS, com alíquota de referência de 10,5% em 2027, fixada pelo Senado e abaixo dos 11,3% calculados pelo TCU, passa a ser cobrada em 1º/01/2027 no lugar do PIS e da Cofins. O IBS começa pequeno: 0,05% para os estados e 0,05% para os municípios em 2027 e 2028. A transição completa vai até 2033.',
        'A CNC estima que a exigência de recolhimento antecipado para aproveitar créditos poderia reter cerca de R$ 42,7 bilhões por mês em capital de giro e gerar um custo financeiro de R$ 10,4 bilhões em 2027. É uma estimativa da própria entidade, não um número oficial do governo.',
        'Para o consumidor, nenhuma providência é necessária. O efeito aparece nos preços de forma gradual e varia por produto, porque há reduções de alíquota, isenções e regimes específicos, e o PIS e a Cofins deixam de existir ao mesmo tempo.',
      ],
    },
    {
      heading: 'Exemplo: como a alíquota de 10,5% funciona na prática',
      paragraphs: [
        'A CBS é não cumulativa: a empresa desconta o que pagou nas compras que dão direito a crédito. Num exemplo simplificado, uma empresa vende R$ 2.000 em mercadorias. Sem crédito, a CBS seria de R$ 210 (10,5% de R$ 2.000).',
        'Se ela comprou R$ 1.200 em insumos com direito ao crédito pela mesma alíquota, abate R$ 126 (10,5% de R$ 1.200) e recolhe R$ 84. A conta real muda conforme o setor e o regime tributário, então use a conta como ordem de grandeza.',
        'O que fazer agora: confira com o contador se o sistema de emissão de notas, o cadastro de produtos e os contratos de preço estão prontos para 1º/01/2027. Quem está no Simples Nacional deve confirmar como ficou a sua opção para a CBS e o IBS em 2027.',
      ],
    },
  ],
  faq: [
    {
      question: 'A reforma tributária foi adiada?',
      answer:
        'Não. Em 18/12 o plenário do STF referendou, por 7 votos a 3, a decisão que negou o adiamento. CBS e IBS seguem previstos para 1º/01/2027.',
    },
    {
      question: 'O STF já decidiu de vez se a cobrança é constitucional?',
      answer:
        'Não. O julgamento tratou das liminares. O mérito das ações ADI 8.053 e ADI 8.071 ainda será analisado.',
    },
    {
      question: 'Qual é a alíquota da CBS em 2027?',
      answer:
        'A alíquota de referência é de 10,5%, fixada pelo Senado. O IBS terá 0,05% estadual e 0,05% municipal em 2027.',
    },
  ],
  sources: [
    {
      label:
        'Migalhas: STF mantém início da reforma tributária em janeiro de 2027',
      url: 'https://www.migalhas.com.br/quentes/470927/stf-mantem-inicio-da-reforma-tributaria-em-janeiro-de-2027',
    },
    {
      label: 'Exame: reforma tributária tem início em janeiro mantido pelo STF',
      url: 'https://exame.com/brasil/reforma-tributaria-tem-inicio-em-janeiro-mantido-pelo-stf-veja-os-proximos-passos/',
    },
    {
      label:
        'STF: relator rejeita pedido para adiar os novos tributos sobre consumo',
      url: 'https://noticias.stf.jus.br/postsnoticias/relator-rejeita-pedido-para-adiar-cobranca-de-novos-tributos-sobre-consumo-a-partir-de-janeiro-de-2027/',
    },
  ],
} as const satisfies NewsDocument;
