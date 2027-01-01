import type { NewsDocument } from '../../types';

export const newsSimplesCgsn200Marco2027 = {
  kind: 'news',
  slug: 'simples-nacional-res-cgsn-200-cbs-e-ibs-so-em-1-de-marco-e-regime-de-caixa-acaba',
  title:
    'Simples Nacional: Resolução CGSN 200 leva CBS e IBS para 1º/3/2027 e mantém o fim do regime de caixa',
  description:
    'O Comitê Gestor do Simples cumpriu a decisão do STF: em janeiro e fevereiro vale a tabela de 2026, e a cobrança de CBS e IBS fica para março.',
  category: 'financas',
  coverImage: {
    src: '/images/news/simples-nacional-res-cgsn-200-cbs-e-ibs-so-em-1-de-marco-e-regime-de-caixa-acaba-foto.jpg',
    alt: 'Banca de frutas com mamões, abacates e limões em uma feira coberta com pequenos comerciantes.',
    caption: 'Banca de frutas na Feira do Produtor, em Vicente Pires (DF).',
    credit: 'Foto: Marcos Oliveira/Agência Senado',
    license: 'CC BY 2.0',
    sourceUrl: 'https://www.flickr.com/photos/agenciasenado/43692927735/',
  },
  authorId: 'sara-souza',
  publishedAt: '2027-01-01',
  updatedAt: '2027-01-01',
  tags: ['simples-nacional', 'reforma-tributaria', 'cbs', 'ibs', 'financas'],
  featuredCalculators: ['simples-nacional', 'fator-r', 'das-limite-mei'],
  inOneMinute: {
    whatHappened:
      'Em 28/12/2026, o Comitê Gestor do Simples Nacional aprovou por unanimidade a Resolução CGSN 200, que adapta o regime ao adiamento da reforma tributária homologado pelo STF.',
    whatChangesForYou:
      'Quem está no Simples apura janeiro e fevereiro com as tabelas de 2026. A mudança de cálculo por causa de CBS e IBS só chega com o fato gerador de março.',
    whatComesNext:
      'Antes de março, confira no PGDAS-D como ficam a receita bruta e a segregação de receitas. O fim do regime de caixa, em vigor desde 1º/1, não foi adiado.',
  },
  highlights: [
    {
      value: 'R$ 3,6 mi',
      label: 'Sublimite único de ICMS e ISS',
      note: 'Mantido para 2027 no Simples Nacional.',
    },
    {
      value: '2 meses',
      label: 'Tabelas de 2026 em vigor',
      note: 'Janeiro e fevereiro de 2027.',
    },
  ],
  sections: [
    {
      heading: 'O que o Comitê Gestor do Simples decidiu em 28/12',
      paragraphs: [
        'O Comitê Gestor do Simples Nacional (CGSN) aprovou por unanimidade, em 28/12/2026, a Resolução CGSN nº 200/2026. A norma cumpre a decisão do Supremo Tribunal Federal que homologou o acordo adiando para 1º de março de 2027 o início da cobrança da Contribuição sobre Bens e Serviços (CBS) e do Imposto sobre Bens e Serviços (IBS).',
        'A Receita Federal divulgou o resumo em 30/12. Na prática, a resolução corrige o calendário que o próprio Comitê havia fixado na Resolução CGSN 196, de novembro, quando as regras ligadas a CBS e IBS valeriam a partir de 1º de janeiro de 2027. O que mudou desde aquela notícia é o início: janeiro e fevereiro ficam fora.',
        'Para as empresas optantes, isso significa que, em janeiro e fevereiro de 2027, o cálculo e o recolhimento seguem as tabelas de 2026. A guia continua única, o DAS, e a alíquota efetiva continua dependendo da receita bruta dos últimos 12 meses.',
      ],
    },
    {
      heading: 'O que ficou para março e o que não foi adiado',
      image: {
        src: '/images/news/simples-nacional-res-cgsn-200-cbs-e-ibs-so-em-1-de-marco-e-regime-de-caixa-acaba-detalhe.jpg',
        alt: 'Corredor de uma feira coberta com bancas de hortifrúti, de farinha e de pimentas.',
        caption:
          'Comerciantes de pequeno porte, como os de feiras, estão entre os que apuram pelo Simples Nacional.',
        credit: 'Foto: Marcos Oliveira/Agência Senado',
        license: 'CC BY 2.0',
        sourceUrl: 'https://www.flickr.com/photos/agenciasenado/43692927255/',
      },
      paragraphs: [
        'Foram para 1º de março de 2027 a cobrança de IBS e CBS e as regras de aproveitamento de créditos, a ampliação do conceito de receita bruta, as mudanças nos períodos de cálculo da receita bruta acumulada e da folha de salários dos últimos 12 meses, as novas regras de segregação de receitas e as alterações na tributação de IPI, PIS/Pasep e Cofins.',
        'Seguem valendo em 2027 o fim do regime de caixa, com tributação pelas receitas auferidas, independentemente de a venda já ter sido recebida; a opção pelo Simples feita em 2026, com efeitos a partir de 1º de janeiro de 2027; e o sublimite único de R$ 3,6 milhões para recolhimento de ICMS e ISS pelo Simples Nacional.',
      ],
      table: {
        caption: 'Resolução CGSN 200: o que muda e quando',
        columns: ['Tema', 'Quando vale'],
        rows: [
          ['Cobrança de IBS e CBS e créditos', 'A partir de 1º/3/2027'],
          ['Novas regras de segregação de receitas', 'A partir de 1º/3/2027'],
          ['Tabelas de cálculo do DAS', '2026 em janeiro e fevereiro'],
          ['Fim do regime de caixa', 'Mantido, vale em 2027'],
          ['Sublimite de ICMS e ISS', 'R$ 3,6 milhões, mantido'],
        ],
      },
    },
    {
      heading: 'Como fica o cálculo do DAS em janeiro e fevereiro',
      paragraphs: [
        'Exemplo ilustrativo: uma loja de comércio no Anexo I fatura R$ 30.000 em janeiro. Com a alíquota nominal de 4% da primeira faixa, o cálculo simples é R$ 30.000 x 4% = R$ 1.200. A alíquota efetiva real pode ser menor ou maior, conforme a receita dos últimos 12 meses, e deve ser conferida no PGDAS-D ou na calculadora do portal.',
        'Como o regime de caixa acabou, o que conta é a receita do mês em que a venda foi faturada, mesmo que o cliente pague só depois. Quem vende a prazo precisa reservar o valor do imposto antes de o dinheiro entrar.',
        'Empresas no regime regular de IBS e CBS não precisam fazer nova opção. A escolha já feita continua válida, mas os efeitos tributários começam em 1º de março de 2027.',
      ],
    },
    {
      heading: 'O que fazer agora',
      paragraphs: [
        'Em janeiro e fevereiro, emita as notas e apure o DAS como em 2026. Use o período para ajustar o sistema de notas e a contabilidade às regras de segregação de receitas que passam a valer em março.',
        'Tem direito ao Simples quem cumpre os requisitos de enquadramento e fez a opção no prazo. Dúvidas sobre o seu caso devem ser conferidas no Portal do Simples Nacional, que publica as resoluções do Comitê.',
      ],
    },
  ],
  faq: [
    {
      question: 'Em janeiro e fevereiro o Simples já cobra CBS e IBS?',
      answer:
        'Não. Segundo a Receita Federal, as optantes continuam calculando e recolhendo com as tabelas de 2026 nesses dois meses. A cobrança de IBS e CBS começa em 1º de março de 2027.',
    },
    {
      question: 'O regime de caixa voltou?',
      answer:
        'Não. A resolução manteve para 2027 a tributação pelas receitas auferidas, independentemente do recebimento.',
    },
    {
      question: 'Preciso fazer nova opção pelo regime regular de IBS e CBS?',
      answer:
        'Não. Quem já escolheu o regime regular mantém a opção, e os efeitos tributários passam a valer em 1º de março de 2027.',
    },
  ],
  sources: [
    {
      label:
        'Receita Federal: Simples Nacional, mudanças na tributação decorrentes da Reforma Tributária ficam para março de 2027',
      url: 'https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/dezembro/simples-nacional-mudancas-na-tributacao-decorrentes-da-reforma-tributaria-ficam-para-marco-de-2027',
    },
    {
      label:
        'Receita Federal: Comitê Gestor do Simples Nacional publica novas regras e a transição da Reforma Tributária (Resolução CGSN 196)',
      url: 'https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/novembro/comite-gestor-do-simples-nacional-publica-novas-regras-para-o-simples-nacional-e-para-a-transicao-da-reforma-tributaria',
    },
    {
      label: 'Portal do Simples Nacional: notícias do CGSN',
      url: 'https://www8.receita.fazenda.gov.br/simplesnacional/',
    },
  ],
} as const satisfies NewsDocument;
