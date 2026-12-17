import type { NewsDocument } from '../../types';

export const newsPlanoBrb24Bilhoes = {
  kind: 'news',
  slug: 'plano-do-brb-separa-r-24-bilhoes-o-que-muda-para-clientes',
  title:
    'BRB: plano separa R$ 24 bilhões em dívidas e passa a conta para o governo do DF',
  description:
    'Fazenda apresentou em 17/12 a saída para o BRB: R$ 24 bilhões vão para uma estrutura do DF, sem aporte da União. Veja o que isso significa.',
  category: 'financas',
  coverImage: {
    src: '/images/news/plano-do-brb-separa-r-24-bilhoes-o-que-muda-para-clientes.jpg',
    alt: 'Ficha do plano para o BRB com R$ 24 bilhões separados, ao lado de cartão, celular e dinheiro.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'thales-xavier',
  publishedAt: '2026-12-17',
  updatedAt: '2026-12-17',
  tags: ['brb', 'bancos', 'fgc', 'df', 'financas'],
  featuredCalculators: ['cdb-liquido', 'cdb-x-poupanca'],
  highlights: [
    {
      value: 'R$ 24 bi',
      label: 'Passivo que sai do balanço do BRB',
      note: 'Passa para uma estrutura do governo do DF.',
    },
    {
      value: 'R$ 12 bi',
      label: 'Recursos líquidos levados ao Master',
      note: 'Origem da crise, segundo a Fazenda.',
    },
    {
      value: 'R$ 250 mil',
      label: 'Limite do FGC por CPF',
      note: 'Por instituição ou conglomerado.',
    },
  ],
  sections: [
    {
      heading: 'O que o plano prevê',
      paragraphs: [
        'O ministro da Fazenda, Dario Durigan, afirmou em 17/12 que a solução para o Banco de Brasília (BRB) passa por separar cerca de R$ 24 bilhões em obrigações do banco, ligadas a depósitos judiciais e à exposição ao Banco Master.',
        'Esse valor sai do balanço do BRB e vai para uma estrutura independente, montada e administrada pelo Governo do Distrito Federal (GDF). O formato ainda será definido: pode ser uma empresa estatal, uma fundação ou um fundo.',
        'Durigan descartou a federalização do banco e disse que a União não vai colocar dinheiro para cobrir as perdas, nem dar garantia do Tesouro. "O ônus do problema não pode ser nacionalizado pelo Governo Federal", afirmou.',
        'A Caixa vai cuidar apenas das operações financeiras, sem receber aporte e sem assumir perdas do Master. O Fundo Garantidor de Créditos (FGC) deve oferecer uma linha temporária de liquidez para o BRB seguir funcionando enquanto a separação é feita.',
      ],
    },
    {
      heading: 'Quem paga a conta e em quanto tempo',
      image: {
        src: '/images/news/plano-do-brb-separa-r-24-bilhoes-o-que-muda-para-clientes-detalhe.jpg',
        alt: 'Detalhe da ficha do plano para o BRB.',
        caption: 'Os pontos principais apresentados pela Fazenda em 17/12.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'Pelo desenho apresentado, o GDF assume o passivo separado e paga aos poucos, com o crescimento dos repasses constitucionais que recebe. Entre as fontes citadas estão o Fundo Constitucional do DF e os fundos de participação.',
        'Os depósitos judiciais são valores ligados a processos em tribunais estaduais, como os da Bahia e da Paraíba. Eles são devolvidos quando a Justiça manda. Por isso, os pagamentos podem se estender por três, cinco, dez anos ou mais.',
        'Só como referência de tamanho: se R$ 24 bilhões fossem divididos em parcelas iguais por dez anos, sem juros nem correção, seriam R$ 2,4 bilhões por ano, ou R$ 200 milhões por mês. Não é o cronograma oficial, que ainda não existe.',
        'O plano foi montado com a governadora Celina Leão, o Banco Central, a Caixa e o FGC. Durigan e Celina têm uma videoconferência prevista para 18/12 com o ministro Luiz Fux, do Supremo Tribunal Federal (STF), para tratar dos aspectos jurídicos. O plano ainda depende desses ajustes.',
      ],
    },
    {
      heading: 'O que muda para quem tem dinheiro no BRB',
      paragraphs: [
        'O anúncio não trouxe bloqueio de contas nem orientação para sacar. A proposta é justamente manter o banco em operação. Salários, boletos e Pix não mudam por causa dessa divulgação.',
        'A garantia do FGC cobre conta corrente, poupança, CDB, RDB, LCI e LCA, entre outros produtos, até R$ 250 mil por CPF ou CNPJ em cada instituição ou conglomerado. Ela só é acionada se o Banco Central decretar intervenção ou liquidação, o que não foi anunciado.',
        'Exemplo: um cliente com R$ 30 mil na poupança e R$ 240 mil em CDB no mesmo banco soma R$ 270 mil. Se o fundo fosse acionado, a cobertura alcançaria R$ 250 mil, e os outros R$ 20 mil ficariam como crédito a receber no processo, sem prazo certo.',
        'Desconfie de ligações e mensagens que usem a notícia para pedir senha, código ou transferência "para proteger o dinheiro". Consulte apenas os canais oficiais do banco.',
      ],
    },
  ],
  faq: [
    {
      question: 'A Caixa vai comprar o BRB?',
      answer:
        'Não. Em 14/12 a Fazenda descartou a compra, e no plano de 17/12 a Caixa cuida só das operações financeiras.',
    },
    {
      question: 'O plano já está valendo?',
      answer:
        'Não por completo. A estrutura do DF ainda precisa ser definida, e há conversa marcada no STF sobre a parte jurídica.',
    },
  ],
  sources: [
    {
      label:
        'Agência Brasil: plano para BRB prevê repasse de dívida de R$ 24 bi ao DF',
      url: 'https://agenciabrasil.ebc.com.br/economia/noticia/2026-12/plano-para-brb-preve-repasse-de-divida-de-r-24-bi-ao-distrito-federal',
    },
    {
      label: 'FGC: sobre a garantia',
      url: 'https://www.fgc.org.br/en/sobre-garantia-fgc',
    },
  ],
} as const satisfies NewsDocument;
