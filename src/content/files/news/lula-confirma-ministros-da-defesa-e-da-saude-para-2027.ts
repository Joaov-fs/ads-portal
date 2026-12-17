import type { NewsDocument } from '../../types';

export const newsLulaDefesaSaude2027 = {
  kind: 'news',
  slug: 'lula-confirma-ministros-da-defesa-e-da-saude-para-2027',
  title:
    'Lula confirma Elias Rosa na Defesa e Padilha na Saúde no governo que começa em 2027',
  description:
    'Em 17/12, Lula confirmou Márcio Elias Rosa na Defesa e Alexandre Padilha na Saúde. Veja os nomes já anunciados e o que ainda falta definir.',
  category: 'politica',
  coverImage: {
    src: '/images/news/lula-confirma-ministros-da-defesa-e-da-saude-para-2027.jpg',
    alt: 'Lista de ministros de 2027 com Fazenda, Segurança Pública, Defesa e Saúde ao lado de um calendário de janeiro de 2027.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'pedro-bueno-salvador',
  publishedAt: '2026-12-17',
  updatedAt: '2026-12-17',
  tags: ['governo-lula', 'ministro', 'saude', 'defesa', 'politica'],
  featuredCalculators: ['porcentagem'],
  highlights: [
    {
      value: '4',
      label: 'Ministros já confirmados',
      note: 'Fazenda, Segurança Pública, Defesa e Saúde.',
    },
    {
      value: '17/12',
      label: 'Anúncio de Defesa e Saúde',
      note: 'Posse do novo mandato em janeiro de 2027.',
    },
    {
      value: '99%',
      label: 'Equipe pronta, segundo Lula',
      note: 'Os demais nomes saem depois.',
    },
  ],
  sections: [
    {
      heading: 'Quem Lula confirmou em 17/12',
      paragraphs: [
        'O presidente Lula confirmou em 17/12 dois nomes para o governo que começa em janeiro de 2027. Márcio Elias Rosa vai comandar o Ministério da Defesa, e Alexandre Padilha continua no Ministério da Saúde.',
        'O anúncio da Defesa veio pela manhã. O de Padilha foi feito em um evento sobre o Sistema Único de Saúde (SUS), em Brasília. "Eu não preciso dizer para você que o Padilha vai continuar sendo o ministro da Saúde", afirmou o presidente.',
        'Elias Rosa é hoje ministro do Desenvolvimento, Indústria, Comércio e Serviços. Ele vai substituir José Múcio Monteiro, que havia pedido para deixar o cargo e combinou de ficar até o fim do mandato atual.',
        'Padilha é médico e professor universitário. Já tinha sido ministro da Saúde no governo Dilma Rousseff, quando foi criado o programa Mais Médicos, e voltou à pasta em março de 2025.',
      ],
    },
    {
      heading: 'Os ministros já anunciados para 2027',
      image: {
        src: '/images/news/lula-confirma-ministros-da-defesa-e-da-saude-para-2027-detalhe.jpg',
        alt: 'Detalhe da lista de ministros de 2027 e do calendário de janeiro.',
        caption:
          'O dia 5 de janeiro, marcado no calendário, é a data da posse presidencial.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'Com os dois nomes, são quatro os ministros confirmados até a tarde de 17/12. Luiz Carlos Trabuco, hoje no conselho do Bradesco, foi anunciado para a Fazenda em 26/11. O vice-presidente Geraldo Alckmin foi escolhido para o novo Ministério da Segurança Pública em 30/11.',
        'Lula disse que o ministério está "99% pronto" e que vai apresentar os demais nomes no tempo certo. Reportagens citam outros cotados, mas nenhum deles é oficial até a confirmação do presidente. Por isso, eles não entram na tabela abaixo.',
        'No mesmo evento, o presidente declarou que saúde e educação "são intocáveis". A frase não muda regra nenhuma por si só: o dinheiro de cada área é definido no Orçamento, votado pelo Congresso.',
      ],
      table: {
        caption: 'Ministros confirmados para o mandato que começa em 2027',
        columns: ['Ministério', 'Nome', 'Situação'],
        rows: [
          ['Fazenda', 'Luiz Carlos Trabuco', 'anunciado em 26/11'],
          ['Segurança Pública', 'Geraldo Alckmin', 'anunciado em 30/11'],
          ['Defesa', 'Márcio Elias Rosa', 'anunciado em 17/12'],
          ['Saúde', 'Alexandre Padilha', 'permanece, anunciado em 17/12'],
        ],
      },
    },
    {
      heading: 'O que muda para o cidadão',
      paragraphs: [
        'Nada muda de imediato. Os programas, os serviços do SUS e as regras das Forças Armadas seguem como estão. A troca de equipe só vale com o novo mandato, e a posse presidencial está marcada para 5 de janeiro de 2027.',
        'Na Saúde, a permanência do ministro indica continuidade no comando de áreas como vacinação, atendimento em postos e hospitais e compra de remédios. Isso não é garantia de que todos os programas seguirão iguais: mudanças podem ser anunciadas a qualquer momento por portaria ou lei.',
        'Na Defesa, a pasta reúne Exército, Marinha e Aeronáutica. Para quem pensa em concurso militar ou alistamento, continuam valendo os editais e os prazos já publicados.',
        'Para acompanhar, vale olhar o Diário Oficial da União no início de janeiro, quando as nomeações são formalizadas, e desconfiar de listas completas de ministros que circulem antes do anúncio.',
      ],
    },
  ],
  faq: [
    {
      question: 'Quando os novos ministros assumem?',
      answer:
        'No mandato que começa em janeiro de 2027. A posse presidencial está marcada para 5/01.',
    },
    {
      question: 'Padilha é um ministro novo?',
      answer:
        'Não. Ele já comanda a Saúde desde março de 2025 e foi confirmado para continuar.',
    },
  ],
  sources: [
    {
      label: 'CartaCapital: Lula anuncia Márcio Elias Rosa na Defesa',
      url: 'https://www.cartacapital.com.br/politica/lula-anuncia-marcio-elias-rosa-como-ministro-da-defesa/',
    },
    {
      label: 'Exame: Lula confirma Padilha como ministro da Saúde',
      url: 'https://exame.com/brasil/lula-confirma-alexandre-padilha-como-ministro-da-saude-no-proximo-mandato/',
    },
    {
      label: 'Brasil de Fato: Padilha na Saúde e equipe 99% definida',
      url: 'https://brasildefato.com.br/2026/12/17/lula-confirma-padilha-na-saude-e-afirma-que-equipe-ministerial-esta-99-definida',
    },
  ],
} as const satisfies NewsDocument;
