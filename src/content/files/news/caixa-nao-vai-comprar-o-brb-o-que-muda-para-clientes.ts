import type { NewsDocument } from '../../types';

export const newsCaixaNaoVaiComprarBrb = {
  kind: 'news',
  slug: 'caixa-nao-vai-comprar-o-brb-o-que-muda-para-clientes',
  title:
    'Caixa não vai comprar o BRB: veja o que muda para clientes e o que cobre o FGC',
  description:
    'Ministro da Fazenda descartou em 14/12 a compra do BRB pela Caixa. Não há anúncio de bloqueio de contas. Entenda os próximos passos e o FGC.',
  category: 'financas',
  coverImage: {
    src: '/images/news/caixa-nao-vai-comprar-o-brb-o-que-muda-para-clientes.jpg',
    alt: 'Ficha sobre o BRB ao lado de calendário de dezembro com os dias 14 e 21 marcados, cartão, celular e dinheiro.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'sara-souza',
  publishedAt: '2026-12-14',
  updatedAt: '2026-12-14',
  tags: ['brb', 'caixa', 'bancos', 'fgc', 'cdb', 'financas'],
  featuredCalculators: ['cdb-liquido', 'cdb-x-poupanca'],
  highlights: [
    {
      value: 'R$ 250 mil',
      label: 'Limite do FGC por CPF',
      note: 'Por instituição ou conglomerado.',
    },
    {
      value: '14/12',
      label: 'Compra pela Caixa descartada',
      note: 'Anúncio do ministro da Fazenda.',
    },
    {
      value: '21/12',
      label: '2ª votação prevista no DF',
      note: 'Mudança na Lei Orgânica.',
    },
  ],
  sections: [
    {
      heading: 'O que o ministro da Fazenda anunciou',
      paragraphs: [
        'A Caixa Econômica Federal não vai comprar o Banco de Brasília (BRB). O ministro da Fazenda, Dario Durigan, afirmou em 14/12 que a Caixa concluiu os estudos sobre o banco e que "o caminho não é a aquisição pela Caixa". Segundo ele, não faria sentido transferir o problema do BRB para o banco federal.',
        'As duas instituições tinham assinado em 23/11 um acordo de confidencialidade para trocar informações. O documento não obrigava a Caixa a comprar o BRB nem a colocar dinheiro nele. A compra era a alternativa preferida do governo do Distrito Federal, que tem cerca de 53% do capital do banco.',
        'O ministro não antecipou quais medidas podem ser adotadas. No mesmo dia, ele tinha reunião marcada com a governadora do DF, Celina Leão.',
      ],
    },
    {
      heading: 'Como o BRB chegou a essa situação e o que vem agora',
      image: {
        src: '/images/news/caixa-nao-vai-comprar-o-brb-o-que-muda-para-clientes-detalhe.jpg',
        alt: 'Detalhe da ficha sobre o BRB e do calendário de dezembro de 2026.',
        caption: 'As datas e os números citados sobre o caso.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'A crise vem de operações com o Banco Master, liquidado pelo Banco Central em novembro de 2025. O BRB movimentou R$ 16,7 bilhões em operações com o Master, e a Polícia Federal aponta indícios de irregularidade em pelo menos R$ 12,2 bilhões. Esses valores não são o mesmo que prejuízo. A estimativa de perda, feita no início de 2026, era de R$ 6,6 bilhões.',
        'Em 9/12, a Câmara Legislativa do DF aprovou projetos que autorizam a transferência do controle do banco. A prioridade é a federalização, ou seja, passar o BRB para uma estatal da União, mas os textos permitem a venda à iniciativa privada se isso não avançar. Uma mudança na Lei Orgânica do DF, necessária para a reorganização, tem segunda votação prevista para 21/12.',
        'Com a recusa da Caixa, a venda a um investidor privado ganha espaço entre as alternativas. Não há comprador definido nem privatização confirmada.',
      ],
    },
    {
      heading: 'O que muda para quem tem conta ou investimento no BRB',
      paragraphs: [
        'A recusa da Caixa, sozinha, não interrompe serviços. Não houve anúncio de bloqueio de contas, e salários, boletos e Pix não mudam por causa dessa declaração. Vale acompanhar os comunicados do próprio banco e desconfiar de mensagens que peçam senha ou transferência "para proteger o dinheiro".',
        'O Fundo Garantidor de Créditos (FGC) protege conta corrente, poupança, CDB, RDB, LCI e LCA, entre outros produtos, nas instituições associadas. O limite é de R$ 250 mil por CPF ou CNPJ em cada instituição ou conglomerado, somando principal e rendimentos. Há ainda um teto de R$ 1 milhão a cada quatro anos.',
        'A garantia só é acionada se o Banco Central decretar intervenção ou liquidação. Não há anúncio de nenhuma das duas para o BRB. Fundos de investimento, previdência PGBL e VGBL e títulos públicos não entram na cobertura do FGC.',
      ],
    },
    {
      heading: 'Exemplo: quanto do seu dinheiro estaria coberto',
      paragraphs: [
        'Imagine um cliente com R$ 5 mil na conta, R$ 15 mil na poupança e R$ 80 mil em CDB no mesmo banco associado. A soma é de R$ 100 mil, abaixo do limite, e estaria toda dentro da cobertura em caso de acionamento do fundo.',
        'Outro cliente tem R$ 320 mil em CDB no mesmo conglomerado. A garantia alcançaria R$ 250 mil, e os outros R$ 70 mil ficariam como crédito a receber no processo de liquidação, sem prazo certo. Abrir várias aplicações no mesmo banco não aumenta o limite.',
        'Quem passa do teto pode conferir os vencimentos e a possibilidade de resgate antes de decidir qualquer coisa. Sacar um CDB antes do prazo nem sempre é permitido e pode mudar o imposto e o rendimento. A calculadora de CDB líquido do portal ajuda a comparar o que sobra depois do Imposto de Renda.',
      ],
    },
  ],
  faq: [
    {
      question: 'O BRB quebrou?',
      answer:
        'Não há anúncio de intervenção nem de liquidação. O que foi descartado em 14/12 é a compra pela Caixa.',
    },
    {
      question: 'Preciso tirar meu dinheiro do BRB?',
      answer:
        'O anúncio de 14/12 não trouxe orientação para sacar. Confira quanto você tem no banco e compare com o limite de R$ 250 mil do FGC.',
    },
    {
      question: 'Cada conta no mesmo banco tem um limite do FGC?',
      answer:
        'Não. O limite é por CPF ou CNPJ e por instituição ou conglomerado, somando todos os produtos cobertos.',
    },
  ],
  sources: [
    {
      label: 'Agência Brasil: Dario Durigan descarta compra do BRB pela Caixa',
      url: 'https://agenciabrasil.ebc.com.br/economia/noticia/2026-12/dario-durigan-descarta-compra-do-brb-pela-caixa',
    },
    {
      label:
        'CartaCapital: Durigan afasta compra do BRB pela Caixa e frustra plano de federalização',
      url: 'https://www.cartacapital.com.br/economia/durigan-afasta-compra-do-brb-pela-caixa-e-frustra-plano-de-federalizacao/',
    },
    {
      label: 'IstoÉ: Caixa descarta compra do BRB',
      url: 'https://istoe.com.br/caixa-descarta-compra-brb-crise-banco-master',
    },
    {
      label: 'FGC: sobre a garantia',
      url: 'https://www.fgc.org.br/en/sobre-garantia-fgc',
    },
  ],
} as const satisfies NewsDocument;
