import type { NewsDocument } from '../../types';

export const newsOrcamento2027Receita151 = {
  kind: 'news',
  slug: 'orcamento-2027-receita-sobe-r-15-1-bi-cide-digital-csll-bancos',
  title:
    'Orçamento de 2027 ganha R$ 15,1 bilhões de receita com taxa digital e CSLL dos bancos',
  description:
    'Comissão de Orçamento aprovou em 14/12 mais R$ 15,1 bilhões na previsão de receita de 2027. Veja de onde vem o dinheiro e o que afeta você.',
  category: 'economia',
  coverImage: {
    src: '/images/news/orcamento-2027-receita-sobe-r-15-1-bi-cide-digital-csll-bancos.jpg',
    alt: 'Ilustração com a composição da receita extra do Orçamento de 2027, celular com a taxa digital e cédulas.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'pedro-bueno-salvador',
  publishedAt: '2026-12-14',
  updatedAt: '2026-12-14',
  tags: ['orcamento', 'impostos', 'contas-publicas', 'bancos', 'investimentos'],
  featuredCalculators: ['porcentagem', 'lci-lca'],
  highlights: [
    {
      value: 'R$ 15,1 bi',
      label: 'Receita a mais prevista para 2027',
      note: 'Aprovada na Comissão de Orçamento.',
    },
    {
      value: 'R$ 52,2 bi',
      label: 'Alta sobre a proposta original',
      note: 'Soma as duas revisões.',
    },
    {
      value: 'R$ 7 bi',
      label: 'Previsão com a Cide digital',
      note: 'Cobrança de 5% sobre grandes empresas.',
    },
  ],
  sections: [
    {
      heading: 'O que a comissão aprovou',
      paragraphs: [
        'A Comissão Mista de Orçamento aprovou em 14/12 uma nova revisão da receita do projeto de Orçamento de 2027. A previsão de arrecadação primária subiu R$ 15,1 bilhões por causa das mudanças de impostos aprovadas pelo Congresso no pacote de ajuste fiscal, o PL 6.155/2026.',
        'É a segunda revisão. A primeira tinha somado R$ 37,1 bilhões, puxada principalmente pelas receitas da União com a exploração de petróleo. Juntas, as duas colocam a estimativa R$ 52,2 bilhões acima da proposta enviada pelo governo.',
        'Desse total, R$ 31,5 bilhões ficam com a União depois de descontadas as transferências obrigatórias a estados e municípios. O relator da receita é o deputado Neto Carletto (Avante-BA).',
      ],
    },
    {
      heading: 'De onde vem o dinheiro',
      image: {
        src: '/images/news/orcamento-2027-receita-sobe-r-15-1-bi-cide-digital-csll-bancos-detalhe.jpg',
        alt: 'Detalhe da ilustração com os valores previstos para a Cide digital, a CSLL dos bancos, os investimentos e o Sistema S.',
        caption: 'A Cide digital é a maior parcela da receita extra.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'A maior fatia é a Cide digital, uma contribuição de 5% sobre a receita bruta obtida no Brasil por grandes empresas de tecnologia. A CSLL dos bancos, que sobe de 20% para 25%, vem em seguida.',
        'As duas cobranças só entram em vigor 90 dias depois da publicação da lei. Quando a comissão votou, o projeto ainda aguardava a sanção presidencial.',
        'Para entender a escala: se uma plataforma alcançada pela regra tiver R$ 100 milhões de receita tributável, a alíquota cheia de 5% corresponde a R$ 5 milhões. O texto permite redução para empresas que usam muita mão de obra no Brasil.',
      ],
      table: {
        caption: 'Principais parcelas da revisão de 2027',
        columns: ['Origem', 'Previsão'],
        rows: [
          ['Cide digital', 'R$ 7 bilhões'],
          ['CSLL dos bancos', 'R$ 4 bilhões'],
          ['Imposto sobre investimentos antes isentos', 'R$ 2,5 bilhões'],
          ['Sistema S', 'R$ 1,5 bilhão'],
        ],
      },
    },
    {
      heading: 'O que pode pesar no seu bolso',
      paragraphs: [
        'A parte que atinge diretamente a pessoa física é a dos investimentos. O pacote cria alíquota de 5% sobre rendimentos de títulos que eram isentos, como LCI e LCA, além de regras para fundos imobiliários e Fiagro. Títulos emitidos e integralizados até 31/12/2026 continuam isentos.',
        'Em um exemplo, um papel novo, alcançado pela regra, que renda R$ 1.000 pagaria R$ 50 de imposto e deixaria R$ 950 para o investidor. Antes de comparar aplicações, confira a data de emissão do título e use o rendimento líquido, não apenas a taxa anunciada.',
        'Nos demais itens, o imposto é cobrado de empresas. O efeito sobre preços de serviços digitais ou tarifas bancárias não está definido na lei e não há número oficial sobre repasse.',
      ],
    },
    {
      heading: 'Próximos passos do Orçamento',
      paragraphs: [
        'A receita revisada vai ser incorporada pelo relator-geral, o senador Eduardo Braga (MDB-AM), ao parecer final do Orçamento. Esse parecer precisa ser votado na comissão e depois no plenário do Congresso, que tem sessão indicada para 17/12.',
        'Previsão de receita não é dinheiro em caixa. Ela serve para limitar quanto pode ser programado de despesa no ano e pode ser revista ao longo de 2027 conforme a arrecadação efetiva. Os gastos também seguem as travas da Emenda Constitucional 143, promulgada em 11/12.',
      ],
    },
  ],
  faq: [
    {
      question: 'A Cide digital é um imposto sobre quem usa redes sociais?',
      answer:
        'Não. A contribuição é cobrada de grandes empresas de tecnologia sobre a receita obtida no Brasil, e não diretamente do usuário.',
    },
    {
      question: 'Minha LCI ou LCA antiga vai pagar imposto?',
      answer:
        'Os títulos emitidos e integralizados até 31/12/2026 continuam isentos, segundo o texto aprovado.',
    },
  ],
  sources: [
    {
      label:
        'Senado Notícias: comissão eleva receita de 2027 em R$ 15,1 bilhões',
      url: 'https://www12.senado.leg.br/noticias/materias/2026/12/14/cmo-eleva-em-mais-r-15-1-bilhoes-previsao-de-receita-para-2027',
    },
    {
      label: 'Agência Câmara: revisão da receita do Orçamento de 2027',
      url: 'https://www.camara.leg.br/noticias/1329327-comissao-mista-de-orcamento-aprova-revisao-da-receita-prevista-no-orcamento-de-2027',
    },
    {
      label: 'Agência Brasil: o que muda com o pacote de ajuste fiscal',
      url: 'https://agenciabrasil.ebc.com.br/economia/noticia/2026-12/entenda-o-que-muda-com-o-pacote-de-ajuste-fiscal',
    },
  ],
} as const satisfies NewsDocument;
