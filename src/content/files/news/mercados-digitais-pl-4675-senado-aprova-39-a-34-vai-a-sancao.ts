import type { NewsDocument } from '../../types';

export const newsMercadosDigitaisSenadoSancao = {
  kind: 'news',
  slug: 'mercados-digitais-pl-4675-senado-aprova-39-a-34-vai-a-sancao',
  title:
    'Senado aprova por 39 a 34 regras do Cade para big techs e projeto vai à sanção',
  description:
    'PL 4.675/2025 dá ao Cade poder para impor obrigações a grandes plataformas digitais. Veja quem pode ser alcançado e quando as regras valem.',
  category: 'politica',
  coverImage: {
    src: '/images/news/mercados-digitais-pl-4675-senado-aprova-39-a-34-vai-a-sancao.jpg',
    alt: 'Ilustração de documento sobre mercados digitais, celular com tela de escolha de aplicativo e lupa.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'pedro-bueno-salvador',
  publishedAt: '2026-12-16',
  updatedAt: '2026-12-16',
  tags: ['big-techs', 'cade', 'concorrencia', 'senado', 'consumidor'],
  featuredCalculators: ['porcentagem'],
  highlights: [
    {
      value: '39 a 34',
      label: 'Placar no Senado',
      note: 'Votação de 16/12, em regime de urgência.',
    },
    {
      value: 'R$ 5 bi',
      label: 'Receita no Brasil',
      note: 'Ou R$ 50 bilhões no mundo.',
    },
    {
      value: '60 dias',
      label: 'Prazo para valer',
      note: 'Contados da publicação da lei.',
    },
    {
      value: '5 a 10',
      label: 'Grupos atingidos',
      note: 'Estimativa do governo.',
    },
  ],
  sections: [
    {
      heading: 'O que o Senado decidiu em 16/12',
      paragraphs: [
        'O plenário do Senado aprovou em 16/12, por 39 votos a 34, o PL 4.675/2025, de autoria do Poder Executivo. O projeto muda a Lei de Defesa da Concorrência, a Lei 12.529/2011, para que o Cade possa agir de forma preventiva sobre grandes plataformas digitais.',
        'A Câmara tinha aprovado o texto em 3/12. O relator no Senado, senador Veneziano Vital do Rêgo (MDB-PB), manteve a redação dos deputados e rejeitou as quatro emendas apresentadas em plenário. Com isso, o projeto não volta à Câmara: segue para a sanção presidencial, que pode aprovar ou vetar trechos.',
        'A proposta cria dentro do Cade uma superintendência dedicada aos mercados digitais. Ela investiga, e o Tribunal do órgão decide quem será enquadrado, quais obrigações serão impostas e quais multas serão aplicadas. Não há criação de nova agência nem exigência de autorização prévia para as empresas.',
      ],
    },
    {
      heading: 'Quem pode ser enquadrado e o que passa a ser exigido',
      image: {
        src: '/images/news/mercados-digitais-pl-4675-senado-aprova-39-a-34-vai-a-sancao-detalhe.jpg',
        alt: 'Detalhe do documento com o placar da votação e o próximo passo do projeto.',
        caption: 'A lei só começa a valer 60 dias depois de publicada.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'Só entram na mira grupos com receita acima de R$ 50 bilhões no mundo ou de R$ 5 bilhões no Brasil, valores corrigidos pela inflação. Passar do limite não basta: o Cade precisa demonstrar, com direito de defesa, que a empresa controla o acesso a um ecossistema digital e atende a características previstas na lei.',
        'A designação dura até 6 anos, renováveis, e vale apenas para os serviços citados na decisão. O governo estima que de 5 a 10 grupos sejam afetados. As obrigações são definidas caso a caso.',
      ],
      table: {
        caption: 'Exemplos de obrigações que o Cade poderá impor',
        columns: ['Tipo', 'O que pode mudar'],
        rows: [
          ['Transparência', 'Aviso antecipado de mudanças nos termos de uso'],
          ['Portabilidade', 'Ferramentas gratuitas para levar seus dados'],
          [
            'Escolha',
            'Aceitar lojas e apps de terceiros e facilitar a troca do padrão',
          ],
          [
            'Proibições',
            'Favorecer produto próprio na busca e fazer venda casada',
          ],
          ['Vendedores', 'Sem bloqueio à venda direta por outros canais'],
        ],
      },
    },
    {
      heading: 'O que muda para o usuário e o comerciante, na prática',
      paragraphs: [
        'Nada muda de imediato. Depois da sanção e da publicação, ainda há 60 dias até a lei entrar em vigor. Só então o Cade poderá abrir os processos de designação, que têm prazo de defesa. Os efeitos para quem usa celular, marketplace ou loja de aplicativos tendem a aparecer aos poucos.',
        'Para o consumidor, o projeto abre espaço para escolher com mais facilidade o navegador, o buscador ou a loja de apps padrão. Para quem vende pela internet, a intenção é limitar práticas como dar preferência ao produto da própria plataforma. Um pequeno lojista que hoje depende de um único marketplace poderá, conforme as obrigações definidas, ter mais liberdade para vender por outros canais.',
        'O texto também exige que as empresas enquadradas tenham escritório e representantes legais atualizados no Brasil. As multas podem chegar a R$ 5 milhões, além de multas diárias. A lei proíbe o Cade de impor medidas que violem a liberdade de expressão ou interfiram na moderação de conteúdo.',
        'A votação apertada mostra que há divergência: a oposição se posicionou contra o projeto no plenário, e senadores tentaram mudar o texto com destaques, todos rejeitados. Se houver veto presidencial, o Congresso ainda poderá mantê-lo ou derrubá-lo.',
      ],
    },
  ],
  faq: [
    {
      question: 'A nova regra já está valendo?',
      answer:
        'Não. O projeto depende de sanção, publicação e de um prazo de 60 dias para entrar em vigor.',
    },
    {
      question: 'A lei vale para qualquer site ou aplicativo?',
      answer:
        'Não. Só para grupos acima do limite de receita e que o Cade designar após processo com direito de defesa.',
    },
    {
      question: 'O Cade vai poder mandar apagar publicações?',
      answer:
        'Não. O texto proíbe medidas que interfiram na moderação de conteúdo ou violem a liberdade de expressão.',
    },
  ],
  sources: [
    {
      label:
        'Agência Senado: regulamentação dos mercados digitais vai à sanção',
      url: 'https://www12.senado.leg.br/noticias/materias/2026/12/16/regulamentacao-dos-mercados-digitais-vai-a-sancao',
    },
    {
      label:
        'Agência Brasil: Câmara aprova projeto para regular concorrência em mercados digitais',
      url: 'https://agenciabrasil.ebc.com.br/politica/noticia/2026-12/camara-aprova-projeto-para-regular-concorrencia-em-mercados-digitais',
    },
  ],
} as const satisfies NewsDocument;
