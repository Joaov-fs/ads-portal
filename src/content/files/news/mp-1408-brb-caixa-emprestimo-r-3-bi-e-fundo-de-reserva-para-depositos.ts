import type { NewsDocument } from '../../types';

export const newsMp1408Brb = {
  kind: 'news',
  slug: 'mp-1408-brb-caixa-emprestimo-r-3-bi-e-fundo-de-reserva-para-depositos',
  title:
    'MP 1.408 cria regime para os depósitos do BRB: empréstimo de R$ 3 bi da Caixa e fundo de reserva',
  description:
    'A MP 1.408/2026 vale desde 19/12 e põe em prática o acordo do BRB no STF: nova estatal do DF, R$ 3 bi da Caixa em 10 anos e sem garantia da União.',
  category: 'politica',
  coverImage: {
    src: '/images/news/mp-1408-brb-caixa-emprestimo-r-3-bi-e-fundo-de-reserva-para-depositos-foto.jpg',
    alt: 'Edifício-sede da Caixa Econômica Federal em Brasília.',
    caption:
      'Sede da Caixa em Brasília. O banco fará o empréstimo de R$ 3 bilhões previsto na MP.',
    credit: 'Foto: Leonardo Sá/Agência Senado',
    license: 'CC BY 2.0',
    sourceUrl: 'https://www.flickr.com/photos/agenciasenado/51829466735/',
  },
  authorId: 'sara-souza',
  publishedAt: '2026-12-22',
  updatedAt: '2026-12-22',
  tags: [
    'brb',
    'medida-provisoria',
    'caixa',
    'distrito-federal',
    'precatorios',
  ],
  featuredCalculators: ['porcentagem', 'cdi'],
  inOneMinute: {
    whatHappened:
      'Uma medida provisória pôs em prática o acordo do BRB homologado no STF: as obrigações judiciais do banco passam para uma nova estatal do Distrito Federal.',
    whatChangesForYou:
      'Para quem tem conta, cartão ou depósito no BRB, nada muda agora. Quem espera precatório ou RPV de tribunal com dinheiro no banco deve seguir os avisos do tribunal.',
    whatComesNext:
      'A MP vale desde 19/12, mas o Congresso precisa aprová-la para virar lei. O empréstimo da Caixa só sai depois da adesão do banco, do DF e dos tribunais.',
  },
  highlights: [
    {
      value: 'R$ 24 bi',
      label: 'Separados para a nova estatal',
      note: 'Segundo a Agência Brasil.',
    },
    {
      value: '5 tribunais',
      label: 'Entram no acordo',
      note: 'DF, Alagoas, Bahia, Maranhão e Paraíba.',
    },
    {
      value: '15 anos',
      label: 'Contratos dos tribunais com a Caixa',
      note: 'Prazo mínimo, com juros de até 75% da Selic.',
    },
    {
      value: '50%',
      label: 'Dividendos do BRB para a estatal',
      note: 'Dos dividendos obrigatórios.',
    },
  ],
  sections: [
    {
      heading: 'O que a medida provisória faz',
      paragraphs: [
        'O governo federal publicou em 19/12/2026, em edição extra do Diário Oficial da União, a Medida Provisória 1.408, assinada pelo presidente Lula e pelo secretário-executivo da Fazenda, Rogério Ceron. O texto cria um regime jurídico transitório para executar o acordo entre o Governo do Distrito Federal (GDF) e a União que o ministro Luiz Fux homologou no STF em 18/12.',
        'Esta é uma continuação das notícias do portal sobre o acordo do BRB. O que mudou desde a homologação é que o acerto ganhou um instrumento legal: a MP vale desde a publicação, mas precisa ser aprovada pelo Congresso Nacional para se tornar definitiva.',
        'O regime trata dos depósitos judiciais e administrativos e dos valores de precatórios e requisições de pequeno valor (RPV) que estão no Banco de Brasília. Esses compromissos poderão ser transferidos para uma empresa pública não financeira criada pelo Distrito Federal. A adesão depende de o banco, do governo distrital e dos tribunais de Justiça aderirem integralmente ao acordo.',
      ],
    },
    {
      heading: 'Empréstimo da Caixa e fundo de reserva',
      image: {
        src: '/images/news/mp-1408-brb-caixa-emprestimo-r-3-bi-e-fundo-de-reserva-para-depositos-detalhe.jpg',
        alt: 'Prédio do Congresso Nacional ao anoitecer.',
        caption:
          'A MP tem força de lei, mas precisa ser votada pelo Congresso.',
        credit: 'Foto: Pedro França/Agência Senado',
        license: 'CC BY-SA 4.0',
        sourceUrl: 'https://www.flickr.com/photos/agenciasenado/55461347286/',
      },
      paragraphs: [
        'A Caixa poderá abrir uma linha de liquidez de R$ 3 bilhões para o BRB, depois da homologação e da adesão ao acordo. O prazo de pagamento é de 10 anos e a remuneração máxima é de 100% da taxa média do CDI. A garantia será a cessão de recebíveis ou de outros ativos financeiros do GDF e de suas entidades.',
        'A Caixa também criará um Fundo de Reserva Extraordinário. Pelo texto, ele será formado por pelo menos 25% da remuneração pela Selic dos depósitos judiciais e por 70% dos novos depósitos judiciais no TJDFT nos processos em que o Distrito Federal for parte. Se o fundo não bastar, o GDF terá de contratar uma operação de crédito com a Caixa e dar em garantia cotas dos fundos de participação dos estados e dos municípios.',
        'A MP determina ainda que o GDF destine à nova empresa bens públicos e 50% dos dividendos obrigatórios do BRB. A gestão ficará com um comitê formado em paridade pelo Conselho Nacional de Justiça (CNJ), pela Caixa e pelo Executivo do DF.',
      ],
      table: {
        caption: 'Números da MP 1.408/2026',
        columns: ['Item', 'O que o texto prevê'],
        rows: [
          ['Linha de liquidez da Caixa', 'R$ 3 bilhões'],
          ['Prazo e juros do empréstimo', '10 anos, até 100% do CDI'],
          [
            'Contratos dos tribunais com a Caixa',
            'Mínimo de 15 anos, até 75% da Selic',
          ],
          [
            'Fundo de reserva',
            'Ao menos 25% da remuneração pela Selic dos depósitos',
          ],
          ['Dividendos do BRB para a nova empresa', '50% dos obrigatórios'],
        ],
      },
    },
    {
      heading: 'Quem está protegido e o que a União não assume',
      paragraphs: [
        'Segundo a Agência Brasil, a medida busca proteger os recursos de processos judiciais, de órgãos públicos, de precatórios e de RPVs mantidos no BRB. O valor segregado para a nova estatal é de cerca de R$ 24 bilhões, e cinco tribunais entram no acordo: Distrito Federal, Alagoas, Bahia, Maranhão e Paraíba.',
        'O texto afirma que o regime não implica concessão de garantia pela União. Em outras palavras, o Tesouro Nacional não assume as obrigações do GDF nem oferece aval às operações com a Caixa. O custo do arranjo fica com o Distrito Federal e com os ativos que ele destinar à nova empresa.',
        'Para o cliente comum do BRB, não há mudança imediata em conta, cartão ou depósito: a MP trata das obrigações judiciais e do arranjo financeiro. Quem é credor de precatório ou RPV pago por tribunal que tenha dinheiro no BRB deve acompanhar os comunicados do próprio tribunal.',
      ],
    },
    {
      heading: 'Uma conta para entender os percentuais',
      paragraphs: [
        'Os percentuais da MP são ligados à Selic, hoje em 13,75% ao ano. Como exemplo, e não como valor previsto no texto: a remuneração máxima de 75% da Selic nos contratos dos tribunais equivale a 10,3125% ao ano (13,75 x 0,75). Sobre R$ 1 milhão em depósitos, daria R$ 103.125 por ano.',
        'Já a reserva de pelo menos 25% dessa remuneração pela Selic equivaleria a 3,4375% ao ano sobre o saldo de depósitos (13,75 x 0,25). Sobre os mesmos R$ 1 milhão, seriam R$ 34.375 por ano. A base real dependerá dos saldos e das regras finais dos contratos. A calculadora de porcentagem do portal permite testar outros valores.',
      ],
    },
  ],
  faq: [
    {
      question: 'A MP 1.408 já está valendo?',
      answer:
        'Sim. Ela produz efeitos desde a publicação, em 19/12/2026, mas precisa ser aprovada pelo Congresso Nacional para se tornar definitiva.',
    },
    {
      question: 'A União garante as dívidas do BRB com a MP?',
      answer:
        'Não. O texto afirma que o regime não implica concessão de garantia pela União.',
    },
    {
      question: 'Muda algo na conta de quem é cliente do BRB?',
      answer:
        'Não há mudança imediata anunciada. A MP trata de depósitos judiciais, precatórios, RPVs e do arranjo financeiro do banco.',
    },
  ],
  sources: [
    {
      label:
        'Agência Brasil: Governo federal edita medida provisória para proteger depósitos no BRB',
      url: 'https://agenciabrasil.ebc.com.br/politica/noticia/2026-12/governo-federal-edita-medida-provisoria-para-proteger-depositos-no-brb',
    },
    {
      label: 'Medida Provisória nº 1.408, de 19 de dezembro de 2026 (DOU)',
      url: 'https://atlaspublico.com.br/regulacao/dou/medida-provisoria-n-1-408-de-19-de-dezembro-de-2026-1055858',
    },
    {
      label:
        'Space Money: MP do socorro ao BRB e crédito de R$ 3 bilhões da Caixa',
      url: 'https://www.spacemoney.com.br/politica/mp-socorro-brb-caixa-credito-3-bilhoes/',
    },
  ],
} as const satisfies NewsDocument;
