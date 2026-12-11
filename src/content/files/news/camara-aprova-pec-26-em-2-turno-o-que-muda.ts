import type { NewsDocument } from '../../types';

export const newsCamaraPec26SegundoTurno = {
  kind: 'news',
  slug: 'camara-aprova-pec-26-em-2-turno-o-que-muda',
  title:
    'PEC do ajuste fiscal passa em 2º turno por 362 a 121 e vai à promulgação',
  description:
    'Câmara concluiu a PEC 26 em 11/12: trava de 1,8% nos gastos, corte de 10% nas emendas e fundo eleitoral menor. Veja o que muda.',
  category: 'politica',
  coverImage: {
    src: '/images/news/camara-aprova-pec-26-em-2-turno-o-que-muda.jpg',
    alt: 'Folha da PEC 26/2026 com o placar de 362 a 121, calendário de dezembro com o dia 11 marcado e calculadora.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'sara-souza',
  publishedAt: '2026-12-11',
  updatedAt: '2026-12-11',
  tags: ['camara', 'ajuste-fiscal', 'pec', 'orcamento', 'emendas'],
  featuredCalculators: ['porcentagem'],
  highlights: [
    {
      value: '362 a 121',
      label: 'Placar do 2º turno',
      note: 'Houve 2 abstenções.',
    },
    {
      value: '1,8%',
      label: 'Teto de alta real da despesa',
      note: 'Quando a dívida cresce em relação ao PIB.',
    },
    {
      value: '10%',
      label: 'Corte nas emendas',
      note: 'O governo havia proposto 30%.',
    },
  ],
  sections: [
    {
      heading: 'O que mudou desde o primeiro turno',
      paragraphs: [
        'A Câmara dos Deputados aprovou em 11 de dezembro, em segundo turno, a PEC 26/2026, a proposta de emenda à Constituição do ajuste fiscal. Foram 362 votos a favor, 121 contra e 2 abstenções. Eram necessários pelo menos 308.',
        'Na notícia anterior, a proposta tinha passado só pelo primeiro turno, por 356 a 116, e ainda faltavam os destaques, que são votações de trechos em separado. Agora a análise na Câmara terminou e o texto segue para a promulgação pelo Congresso. Não há sanção presidencial.',
        'A principal mudança feita pelos deputados foi retirar o limite aos repasses da União aos fundos de estados e municípios (FPE e FPM) e à complementação do Fundeb, o fundo da educação básica. Como a alteração apenas suprime um trecho, o entendimento é que a proposta não precisa voltar ao Senado.',
      ],
      table: {
        caption: 'Principais pontos da PEC aprovada',
        columns: ['Item', 'Regra'],
        rows: [
          ['Despesa quando a dívida sobe', 'alta real de até 1,8% ao ano'],
          ['Gasto com pessoal', 'corrigido apenas pela inflação'],
          ['Custeio da administração', 'corte de 30%'],
          ['Fundo Eleitoral', 'corte de 30%'],
          ['Incentivos fiscais', 'corte de 20%'],
          ['Emendas parlamentares', 'corte de 10%'],
        ],
      },
    },
    {
      heading: 'A trava de 1,8% em números',
      image: {
        src: '/images/news/camara-aprova-pec-26-em-2-turno-o-que-muda-detalhe.jpg',
        alt: 'Detalhe da folha da PEC 26 com placar, trava de gastos e corte nas emendas.',
        caption: 'Resumo da PEC 26 em ilustração do PortalFina.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'A trava é acionada quando a dívida do governo cresce em relação ao PIB, a soma de tudo o que o país produz. Para o Orçamento de 2027, a comparação é entre 2024 e 2025, quando a dívida passou de 76,3% para 78,6% do PIB. Por isso as restrições passam a valer logo após a promulgação.',
        'A regra fiscal atual permite que a despesa cresça até 2,5% acima da inflação. Com a trava, o limite cai para 1,8%. Em um exemplo hipotético com despesa de R$ 100 bilhões, o teto sairia de R$ 102,5 bilhões para R$ 101,8 bilhões, em valores já corrigidos pela inflação: são R$ 700 milhões a menos.',
        'Nas emendas parlamentares, o corte final foi de 10%. Sobre os R$ 57,7 bilhões previstos para 2027, isso representa cerca de R$ 5,7 bilhões.',
      ],
    },
    {
      heading: 'O que muda para o cidadão',
      paragraphs: [
        'O texto não define valor de aposentadoria, benefício social ou salário mínimo. Os limites atingem o total das despesas, e o efeito sobre cada programa depende das leis e do Orçamento de cada ano. Quem é servidor federal deve acompanhar a regra de pessoal, que segura o gasto na inflação enquanto os gatilhos estiverem ativos.',
        'No corte do custeio, saúde e educação ficam de fora. A proposta também muda regras de precatórios, que são dívidas do poder público reconhecidas pela Justiça: os de alto valor passam por uma câmara de conciliação antes de entrar no Orçamento.',
        'Outro ponto é eleitoral: o texto volta a permitir doações de empresas a campanhas, proibidas por decisão do Supremo Tribunal Federal em 2015. Os deputados retiraram a condição que ligava essas doações ao gatilho da dívida e à redução do fundo público.',
      ],
    },
    {
      heading: 'Quando passa a valer e quanto economiza',
      paragraphs: [
        'As regras dependem da promulgação, em sessão do Congresso. Até 11 de dezembro, não havia data anunciada.',
        'Sobre a economia, o governo projetava cerca de R$ 78 bilhões por ano a partir de 2027 para o conjunto do pacote. Depois das mudanças feitas pelos deputados, as estimativas publicadas são menores, entre cerca de R$ 59 bilhões e R$ 66 bilhões em 2027, e variam conforme o cálculo.',
        'O pacote tem ainda um projeto de lei separado, com taxa sobre grandes empresas de tecnologia e aumento de tributo de bancos, que seguiu outro caminho e voltou ao Senado.',
      ],
    },
  ],
  faq: [
    {
      question: 'A PEC do ajuste fiscal já está valendo?',
      answer:
        'Ainda não. A votação terminou na Câmara em 11/12, e a emenda passa a valer com a promulgação pelo Congresso.',
    },
    {
      question: 'A proposta precisa de sanção do presidente?',
      answer:
        'Não. Emendas à Constituição são promulgadas pelo Congresso, sem sanção nem veto.',
    },
    {
      question: 'Saúde e educação entram no corte do custeio?',
      answer: 'Não. O corte de 30% no custeio poupa essas duas áreas.',
    },
  ],
  sources: [
    {
      label:
        'CartaCapital: Câmara aprova PEC em 2º turno e Congresso conclui aval ao ajuste fiscal',
      url: 'https://www.cartacapital.com.br/economia/camara-aprova-pec-em-2o-turno-e-congresso-conclui-aval-ao-ajuste-fiscal-de-lula/',
    },
    {
      label:
        'Times Brasil: Câmara aprova PEC do ajuste fiscal em segundo turno',
      url: 'https://timesbrasil.com.br/brasil/camara-aprova-pec-ajuste-fiscal-segundo-turno/',
    },
    {
      label:
        'Diario de Pernambuco: Câmara aprova PEC do ajuste fiscal, que segue para a promulgação',
      url: 'https://www.diariodepernambuco.com.br/brasil/2026/12/11731309-camara-aprova-pec-do-ajuste-fiscal-que-segue-para-a-promulgacao.html',
    },
    {
      label: 'Agência Senado: Senado aprova PEC do ajuste fiscal',
      url: 'https://www12.senado.leg.br/noticias/materias/2026/12/10/senado-aprova-pec-do-ajuste-fiscal-texto-vai-a-camara',
    },
    {
      label: 'Migalhas: Câmara aprova PEC do ajuste fiscal',
      url: 'https://www.migalhas.com.br/quentes/470374/camara-aprova-pec-do-ajuste-fiscal-texto-segue-para-promulgacao',
    },
  ],
} as const satisfies NewsDocument;
