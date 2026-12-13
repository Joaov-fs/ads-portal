import type { NewsDocument } from '../../types';

export const newsCongressoBetsSupersalariosSemana1412 = {
  kind: 'news',
  slug: 'congresso-mp-das-bets-e-supersalarios-semana-de-14-12',
  title: 'Governo quer votar MP das bets e supersalários na semana de 14/12',
  description:
    'Líder do governo disse em 13/12 que quer votar os dois temas antes do recesso. Veja o que já vale para apostas e o que ainda depende do Congresso.',
  category: 'politica',
  coverImage: {
    src: '/images/news/congresso-mp-das-bets-e-supersalarios-semana-de-14-12.jpg',
    alt: 'Pauta da semana do Congresso, calendário de dezembro com os dias 15 a 17 marcados, microfone e celular.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'sara-souza',
  publishedAt: '2026-12-13',
  updatedAt: '2026-12-13',
  tags: ['congresso', 'bets', 'supersalarios', 'orcamento'],
  featuredCalculators: ['porcentagem'],
  highlights: [
    {
      value: '22/12',
      label: 'Início do recesso no Congresso',
      note: 'Resta pouco mais de uma semana.',
    },
    {
      value: 'MP 1.394',
      label: 'Medida que proíbe as bets',
      note: 'Em vigor, mas depende de votação.',
    },
    {
      value: '15/12',
      label: 'Votação marcada da LDO 2027',
      note: 'Sessão conjunta do Congresso.',
    },
  ],
  sections: [
    {
      heading: 'O que o governo disse que quer votar',
      paragraphs: [
        'O líder do governo na Câmara, deputado Paulo Pimenta (PT-RS), afirmou em 13/12 que o Executivo quer votar na semana de 14/12 a medida provisória que acabou com as bets e a regulamentação do fim dos supersalários. A declaração foi feita em uma gravação divulgada no domingo.',
        'Trata-se de uma intenção, não de uma votação confirmada. A inclusão de um texto na pauta depende das presidências da Câmara e do Senado e de acordo entre os líderes. Até a votação, datas e conteúdo podem mudar.',
        'O calendário é curto. O esforço concentrado começa em 15/12 e o recesso está previsto para 22/12. A mesma semana tem a votação da Lei de Diretrizes Orçamentárias de 2027, marcada para 15/12, e a expectativa de votar o Orçamento no dia 17/12.',
      ],
    },
    {
      heading: 'Bets: o que já vale e o que falta',
      image: {
        src: '/images/news/congresso-mp-das-bets-e-supersalarios-semana-de-14-12-detalhe.jpg',
        alt: 'Detalhe da pauta com MP das bets, supersalários, LDO e Orçamento.',
        caption:
          'A MP das bets já está em vigor, mas só vira lei se for aprovada pelos deputados e senadores.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'A Medida Provisória 1.394, publicada em 25/09, proíbe a exploração, a oferta, a intermediação e a publicidade de apostas de quota fixa em todo o país. A regra alcança empresas do exterior que ofereçam apostas a quem está no Brasil e impede bancos de processar transações para essa finalidade.',
        'Uma medida provisória tem força de lei desde a publicação. Ou seja, a proibição não precisa da votação para valer agora. O que a votação decide é se ela continua valendo de forma definitiva, e com qual texto.',
        'O caminho tem etapas: análise por uma comissão mista de deputados e senadores, votação no plenário da Câmara e depois no plenário do Senado. O prazo da medida foi prorrogado por mais 60 dias em novembro. Se o Congresso não concluir a votação dentro do prazo, que fica suspenso no recesso, a MP perde a validade.',
        'Para o consumidor, o alerta prático é o mesmo: site ou aplicativo que ofereça aposta agora está fora da lei. Não envie dinheiro, documentos ou senha, mesmo que o anúncio prometa saque de saldo antigo.',
      ],
    },
    {
      heading: 'Supersalários: o que está em jogo',
      paragraphs: [
        'Supersalários são pagamentos no serviço público acima do teto constitucional, hoje de R$ 46.366,19 por mês, valor do subsídio de um ministro do Supremo Tribunal Federal. Em geral, o excesso vem de verbas indenizatórias, como auxílios e ressarcimentos.',
        'Em 10/12, o presidente Lula disse que enviaria um projeto sobre o assunto ao Congresso. A declaração de 13/12 não traz o número da proposta que o governo pretende votar. Também não detalha quais verbas passariam a contar no teto nem quando a nova regra começaria.',
        'Sem o texto, não é possível calcular quanto seria economizado ou quem seria atingido. Nada muda no contracheque de nenhum servidor antes de aprovação nas duas Casas e sanção. Trabalhadores do setor privado não são alcançados pelo teto do funcionalismo.',
      ],
    },
    {
      heading: 'Datas para acompanhar',
      paragraphs: [
        'A tabela resume o que já tem data e o que ainda não tem. Sessões podem ser adiadas, então vale conferir a pauta oficial da Câmara e do Senado no dia.',
      ],
      table: {
        caption: 'Agenda do Congresso antes do recesso',
        columns: ['Tema', 'Situação'],
        rows: [
          ['LDO 2027', 'Votação marcada para 15/12'],
          ['Orçamento de 2027', 'Sessão prevista para 17/12'],
          ['MP das bets', 'Governo quer votar; sem data fixada'],
          ['Supersalários', 'Governo quer votar; sem data fixada'],
          ['Recesso', 'Previsto a partir de 22/12'],
        ],
      },
    },
  ],
  faq: [
    {
      question: 'As bets voltam a funcionar se a votação ficar para 2027?',
      answer:
        'Não de imediato. A proibição continua valendo enquanto a medida provisória estiver dentro do prazo de vigência.',
    },
    {
      question: 'Os supersalários serão cortados nesta semana?',
      answer:
        'Não há essa garantia. O governo quer votar o tema, mas qualquer mudança depende de aprovação na Câmara e no Senado.',
    },
  ],
  sources: [
    {
      label:
        'Brasil 247: governo quer votar fim das bets e dos supersalários na semana',
      url: 'https://www.brasil247.com/brasilia/governo-lula-quer-votar-fim-das-bets-e-dos-supersalarios-ainda-nesta-semana/',
    },
    {
      label: 'Metrópoles: a pauta do Congresso até o fim de 2026',
      url: 'https://www.metropoles.com/brasil/alem-do-orcamento-o-que-pode-aparecer-na-pauta-do-congresso-ainda-em-2026',
    },
    {
      label: 'Agência Senado: MP proíbe bets',
      url: 'https://www12.senado.leg.br/noticias/materias/2026/09/28/mp-proibe-bets-e-determina-encerramento-das-operacoes-em-30-dias',
    },
    {
      label:
        'Agência Brasil: Congresso prorroga por 60 dias MP que proíbe bets',
      url: 'https://agenciabrasil.ebc.com.br/politica/noticia/2026-11/congresso-prorroga-por-60-dias-mp-que-proibe-bets-no-pais',
    },
    {
      label: 'Agência Brasil: Lula diz que enviará projeto sobre supersalários',
      url: 'https://agenciabrasil.ebc.com.br/politica/noticia/2026-12/lula-diz-que-enviara-projeto-para-regular-supersalarios-de-servidores',
    },
  ],
} as const satisfies NewsDocument;
