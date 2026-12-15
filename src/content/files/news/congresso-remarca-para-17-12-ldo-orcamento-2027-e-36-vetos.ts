import type { NewsDocument } from '../../types';

export const newsCongressoRemarca1712 = {
  kind: 'news',
  slug: 'congresso-remarca-para-17-12-ldo-orcamento-2027-e-36-vetos',
  title:
    'Congresso remarca para 17/12 a votação da LDO, do Orçamento de 2027 e de 36 vetos',
  description:
    'Sessão do Congresso passou de 15/12 para 17/12, às 12h. Pauta tem LDO, Orçamento de 2027 e 36 vetos, entre eles o do reajuste do Judiciário.',
  category: 'politica',
  coverImage: {
    src: '/images/news/congresso-remarca-para-17-12-ldo-orcamento-2027-e-36-vetos.jpg',
    alt: 'Ilustração com a pauta do Congresso, calendário de dezembro com o dia 17 marcado e documentos da LDO e dos vetos.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'thales-xavier',
  publishedAt: '2026-12-14',
  updatedAt: '2026-12-14',
  tags: ['ldo', 'orcamento', 'congresso', 'vetos', 'servidores'],
  featuredCalculators: ['porcentagem', 'salario-liquido'],
  highlights: [
    {
      value: '17/12',
      label: 'Nova data da sessão, às 12h',
      note: 'Antes estava prevista para 15/12.',
    },
    {
      value: '36',
      label: 'Vetos presidenciais na pauta',
      note: '30 parciais e 6 totais.',
    },
    {
      value: '257 e 41',
      label: 'Votos para derrubar um veto',
      note: 'Deputados e senadores, contados à parte.',
    },
  ],
  sections: [
    {
      heading: 'O que mudou no calendário',
      paragraphs: [
        'A sessão conjunta de deputados e senadores que estava prevista para 15/12, às 10h, foi remarcada para quinta-feira, 17/12, às 12h. A pauta publicada pela Agência Senado foi atualizada em 14/12 com a nova data.',
        'Na quinta podem ser votados o projeto da Lei de Diretrizes Orçamentárias (LDO) de 2027, o PLN 2/2026, e o projeto da Lei Orçamentária Anual de 2027, o PLN 24/2026. A LDO já passou pela Comissão Mista de Orçamento. O Orçamento ainda precisa ser aprovado na comissão antes de ir ao plenário.',
        'Isso significa que a data não garante a votação de tudo. A Rádio Senado informou que o Orçamento pode até ficar para o próximo ano, enquanto a aprovação da LDO é tratada como imprescindível para o funcionamento do governo.',
      ],
    },
    {
      heading: 'Quais vetos interessam ao leitor',
      image: {
        src: '/images/news/congresso-remarca-para-17-12-ldo-orcamento-2027-e-36-vetos-detalhe.jpg',
        alt: 'Detalhe da ilustração com a data da sessão, o número de vetos e os votos necessários para derrubá-los.',
        caption: 'A pauta reúne 36 vetos, cada um decidido separadamente.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'São 36 vetos, sendo 30 parciais, que atingem apenas trechos de uma lei, e 6 totais, que barram o projeto inteiro. Entre os parciais há dispositivos da Lei Geral do Esporte, do ECA Digital e do marco legal do transporte público coletivo urbano.',
        'Entre os totais estão o uso do vale-cultura em atividades esportivas e as idades máximas para ingresso nas polícias militares e nos corpos de bombeiros militares dos estados e do Distrito Federal.',
        'A pauta também inclui os vetos a reajustes de servidores do Judiciário e do Ministério Público da União. No caso do Judiciário, a lei sancionada em dezembro de 2025 teve vetadas as parcelas previstas para 2027 e 2028. Se o veto cair, voltam duas parcelas de 8%, previstas para 2027 e 2028.',
        'Um exemplo mostra o peso da primeira parcela: sobre uma remuneração básica de R$ 10.000, um reajuste de 8% acrescenta R$ 800 por mês, antes dos descontos de imposto e previdência. O valor real de cada servidor depende do cargo e das parcelas que compõem o salário.',
      ],
      table: {
        caption: 'Alguns vetos na pauta de 17/12',
        columns: ['Veto', 'Assunto'],
        rows: [
          ['VET 14/2023, parcial', 'Lei Geral do Esporte'],
          ['VET 32/2025, parcial', 'ECA Digital'],
          ['VET 30/2026, parcial', 'Transporte público coletivo urbano'],
          ['VET 24/2024, total', 'Vale-cultura em atividades esportivas'],
          ['VET 1/2026, total', 'Idade máxima na PM e nos bombeiros'],
          ['VET 45/2025', 'Reajuste do Judiciário da União'],
          ['VET 17/2026', 'Reajuste do Ministério Público da União'],
        ],
      },
    },
    {
      heading: 'Como um veto é derrubado',
      paragraphs: [
        'Para derrubar um veto, a Constituição exige maioria absoluta nas duas Casas: pelo menos 257 deputados e 41 senadores. As contagens são separadas, e faltar voto em apenas uma delas basta para o veto ser mantido.',
        'Na prática, se 300 deputados votarem pela derrubada, mas só 40 senadores fizerem o mesmo, o trecho continua fora da lei. Por outro lado, quando as duas marcas são alcançadas, o texto vetado passa a valer depois de promulgado.',
        'Quem espera o resultado de um veto específico deve conferir o placar item a item. A decisão sobre um não interfere nos outros, e alguns podem ser retirados da votação e ficar para outra sessão.',
      ],
    },
    {
      heading: 'O que a LDO define para 2027',
      paragraphs: [
        'A LDO estabelece as metas e as regras para montar o Orçamento. O texto aprovado na comissão fixa meta de superávit primário de R$ 73,22 bilhões, ou 0,5% do PIB, com margem de tolerância de R$ 36,61 bilhões, e limite de R$ 2,56 trilhões para as despesas primárias.',
        'Os valores de cada programa, como saúde, educação e obras, aparecem na lei orçamentária. Mudanças feitas no plenário podem alterar os números, e a sessão pode ser acompanhada pelos canais oficiais do Senado e da Câmara.',
      ],
    },
  ],
  faq: [
    {
      question: 'A votação de 15/12 foi mantida?',
      answer:
        'Não. A sessão do Congresso com a LDO e os vetos passou para 17/12, às 12h.',
    },
    {
      question: 'O reajuste do Judiciário já está garantido?',
      answer:
        'Não. As parcelas de 2027 e 2028 só voltam se o veto for derrubado por deputados e senadores.',
    },
  ],
  sources: [
    {
      label: 'Senado Notícias: LDO de 2027 e vetos na pauta do Congresso',
      url: 'https://www12.senado.leg.br/noticias/materias/2026/12/11/ldo-de-2027-e-vetos-presidenciais-estao-na-pauta-do-congresso-na-terca',
    },
    {
      label: 'Rádio Senado: Congresso pode votar leis orçamentárias em 17/12',
      url: 'https://www12.senado.leg.br/noticias/audios/2026/12/congresso-pode-votar-leis-orcamentarias-na-quinta-feira',
    },
    {
      label: 'Senado Notícias: veto às parcelas de 2027 e 2028 do Judiciário',
      url: 'https://www12.senado.leg.br/noticias/materias/2025/12/22/reajuste-do-judiciario-e-sancionado-com-veto-as-parcelas-de-2027-e-2028',
    },
    {
      label: 'O Liberal: Congresso remarca sessão para quinta-feira',
      url: 'https://www.oliberal.com/economia/congresso-remarca-sessao-de-votacao-da-ldo-loa-e-vetos-para-a-quinta-feira-1.1204372',
    },
    {
      label: 'Constituição Federal: artigo 66',
      url: 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm',
    },
  ],
} as const satisfies NewsDocument;
