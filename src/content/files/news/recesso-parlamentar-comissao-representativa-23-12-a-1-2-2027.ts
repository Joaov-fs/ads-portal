import type { NewsDocument } from '../../types';

export const newsRecessoParlamentar2026 = {
  kind: 'news',
  slug: 'recesso-parlamentar-comissao-representativa-23-12-a-1-2-2027',
  title:
    'Recesso parlamentar começa em 23/12 e Comissão Representativa com 23 titulares atua até 1º/02/2027',
  description:
    'O recesso do Congresso começa em 23/12 e a Comissão Representativa cuida só de urgências até 1º/02/2027. Veja o que pode e o que não pode andar nesse período.',
  category: 'politica',
  coverImage: {
    src: '/images/news/recesso-parlamentar-comissao-representativa-23-12-a-1-2-2027-foto.jpg',
    alt: "Prédio do Congresso Nacional à noite, refletido no espelho d'água.",
    caption: 'O Congresso Nacional, em Brasília, ao anoitecer.',
    credit: 'Foto: Pedro França/Agência Senado',
    license: 'CC BY-SA 4.0',
    sourceUrl: 'https://www.flickr.com/photos/agenciasenado/55461738225/',
  },
  authorId: 'pedro-bueno-salvador',
  publishedAt: '2026-12-22',
  updatedAt: '2026-12-22',
  tags: [
    'congresso',
    'recesso-parlamentar',
    'comissao-representativa',
    'camara',
    'senado',
  ],
  featuredCalculators: ['porcentagem'],
  inOneMinute: {
    whatHappened:
      'O Congresso entra em recesso de fim de ano, e uma comissão de deputados e senadores passa a cuidar só de assuntos urgentes.',
    whatChangesForYou:
      'Nenhuma lei nova nasce do Congresso nesse período. Projetos já aprovados, como o do brigadista florestal, seguem para sanção ou veto normalmente.',
    whatComesNext:
      'A sessão legislativa recomeça em 2 de fevereiro. Até lá, projetos pendentes ficam parados e o prazo das medidas provisórias fica suspenso.',
  },
  highlights: [
    {
      value: '16 e 7',
      label: 'Deputados e senadores titulares',
      note: 'Indicados pelos partidos conforme o tamanho das bancadas.',
    },
    {
      value: '46 nomes',
      label: 'Com os suplentes',
      note: 'Titulares e suplentes em igual número.',
    },
  ],
  sections: [
    {
      heading: 'O que começa em 23/12 no Congresso Nacional',
      paragraphs: [
        'O recesso parlamentar de fim de ano começa em 23/12/2026. A partir dessa data, a Comissão Representativa do Congresso Nacional passa a atuar oficialmente, e o colegiado fica em funcionamento até 1º/02/2027, segundo a Agência Brasil.',
        'Durante o recesso, o plenário da Câmara dos Deputados e o do Senado não têm as sessões deliberativas habituais. Quem trabalha no período é a comissão, que exerce as atribuições de caráter urgente que não possam esperar o início do período legislativo.',
        'Na prática, isso significa que votações comuns de projetos, que movimentaram o fim da sessão legislativa, só voltam a ser possíveis depois que os trabalhos forem reabertos. A Constituição fixa o início da sessão legislativa em 2 de fevereiro.',
      ],
    },
    {
      heading: 'Quem faz parte da Comissão Representativa',
      image: {
        src: '/images/news/recesso-parlamentar-comissao-representativa-23-12-a-1-2-2027-detalhe.jpg',
        alt: 'Palácio do Congresso Nacional iluminado à noite.',
        caption: 'O Congresso Nacional à noite.',
        credit: 'Foto: Jonas Pereira/Agência Senado',
        license: 'CC BY-SA 4.0',
        sourceUrl: 'https://www.flickr.com/photos/agenciasenado/55545004373/',
      },
      paragraphs: [
        'A comissão tem 16 deputados e 7 senadores titulares, com o mesmo número de suplentes. Os nomes são indicados pelos partidos, com base no número de integrantes de cada bancada. A Câmara aprovou a lista de deputados na segunda-feira, 21/12, e o Senado já havia definido seus sete representantes na semana anterior.',
        'Somando os titulares, são 16 + 7 = 23 parlamentares. Com os suplentes, que são em igual número, o grupo total chega a 46 nomes, entre quem atua de fato e quem pode substituir.',
      ],
      table: {
        caption: 'Comissão Representativa do Congresso, recesso 2026/2027',
        columns: ['Item', 'Número ou data'],
        rows: [
          ['Início do recesso', '23/12/2026'],
          ['Fim da atuação da comissão', '1º/02/2027'],
          ['Deputados titulares', '16'],
          ['Senadores titulares', '7'],
          ['Total de titulares', '23'],
        ],
      },
    },
    {
      heading: 'O que muda para o cidadão durante o recesso',
      paragraphs: [
        'Projetos já aprovados pelas duas Casas seguem para a sanção ou o veto da Presidência da República, e o prazo constitucional para isso corre normalmente, porque depende do Executivo. É o caso de textos aprovados nos últimos dias, como o que regulamenta a profissão de brigadista florestal e o que cria o programa Mais Cultura nas Escolas.',
        'Já os projetos que ainda dependem de votação, como o marco legal da inteligência artificial, que a Câmara adiou para 2027, ficam parados até a volta dos trabalhos. A Constituição também prevê que o prazo de vigência das medidas provisórias é suspenso durante o recesso, e volta a contar quando o Congresso retoma as atividades.',
        'Para quem acompanha mudanças de regras que afetam o bolso, o efeito é de espera: nenhuma lei nova de iniciativa do Congresso nasce nesse intervalo, exceto sanções de textos que já estavam prontos.',
      ],
    },
  ],
  faq: [
    {
      question: 'Até quando vai o recesso do Congresso?',
      answer:
        'A Comissão Representativa atua de 23/12/2026 até 1º/02/2027. A sessão legislativa começa em 2 de fevereiro, conforme a Constituição.',
    },
    {
      question: 'Quantos parlamentares integram a Comissão Representativa?',
      answer:
        'São 23 titulares: 16 deputados e 7 senadores. Há também suplentes, em igual número.',
    },
    {
      question: 'O Congresso pode votar projetos durante o recesso?',
      answer:
        'As sessões deliberativas ordinárias não acontecem. A comissão cuida apenas das atribuições de caráter urgente que não possam esperar o período legislativo.',
    },
  ],
  sources: [
    {
      label: 'Agência Brasil: Recesso parlamentar começa nesta quarta-feira',
      url: 'https://agenciabrasil.ebc.com.br/politica/noticia/2026-12/recesso-parlamentar-comeca-nesta-quarta-feira',
    },
    {
      label:
        'Constituição Federal: artigos 57 e 58 (sessão legislativa e comissão representativa)',
      url: 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm',
    },
  ],
} as const satisfies NewsDocument;
