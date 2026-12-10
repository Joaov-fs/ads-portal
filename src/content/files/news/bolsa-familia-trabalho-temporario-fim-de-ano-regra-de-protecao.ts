import type { NewsDocument } from '../../types';

export const newsBolsaFamiliaTrabalhoTemporario = {
  kind: 'news',
  slug: 'bolsa-familia-trabalho-temporario-fim-de-ano-regra-de-protecao',
  title:
    'Emprego temporário no fim de ano não tira o Bolsa Família de imediato, diz ministro',
  description:
    'Renda por pessoa acima de R$ 218 e até R$ 706 pode manter 50% do Bolsa Família por até 12 meses. Veja o exemplo calculado.',
  category: 'beneficios',
  coverImage: {
    src: '/images/news/bolsa-familia-trabalho-temporario-fim-de-ano-regra-de-protecao.jpg',
    alt: 'Carteira de trabalho, cartão de benefício, calendário de dezembro e calculadora sobre a mesa.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'thales-xavier',
  publishedAt: '2026-12-10',
  updatedAt: '2026-12-10',
  tags: [
    'bolsa-familia',
    'trabalho-temporario',
    'regra-de-protecao',
    'beneficios',
    'cadastro-unico',
  ],
  featuredCalculators: ['bolsa-familia', 'porcentagem'],
  highlights: [
    {
      value: '50%',
      label: 'Do benefício na Regra de Proteção',
      note: 'Por até 12 meses no caso geral.',
    },
    {
      value: 'R$ 706',
      label: 'Teto de renda por pessoa',
    },
    {
      value: 'R$ 218',
      label: 'Linha de entrada por pessoa',
    },
    {
      value: '36 meses',
      label: 'Prazo do retorno garantido',
    },
  ],
  sections: [
    {
      heading: 'O que o ministro disse',
      paragraphs: [
        'Em entrevista ao programa Bom Dia, Ministro em 10/12, o ministro do Desenvolvimento e Assistência Social, Wellington Dias, afirmou que um aumento de renda por trabalho temporário não implica necessariamente a saída do Bolsa Família. A fala vem no período em que o comércio contrata para o fim de ano.',
        'Ele citou o caso de um trabalhador que recebe R$ 4 mil por mês durante três meses de colheita de café. Para o ministro, a renda concentrada nesse período, sozinha, não deveria causar a exclusão, porque não se mantém ao longo do ano.',
        'Muitas famílias recusam vagas curtas por medo de perder o programa e não conseguir voltar. A Regra de Proteção e o retorno garantido existem para reduzir esse risco.',
        'A permanência, porém, continua dependendo do cumprimento das regras do programa. A declaração não cria um direito novo nem dispensa a família de informar os dados corretamente.',
      ],
    },
    {
      heading: 'Como funciona a Regra de Proteção',
      image: {
        src: '/images/news/bolsa-familia-trabalho-temporario-fim-de-ano-regra-de-protecao-detalhe.jpg',
        alt: 'Detalhe da ilustração: quadro com a conta da renda por pessoa de uma família de quatro integrantes.',
        caption:
          'A conta que define a situação da família: renda total dividida pelo número de pessoas.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'A entrada no Bolsa Família é para famílias com renda de até R$ 218 por pessoa. Quem já está no programa e passa desse valor pode continuar pela Regra de Proteção, desde que a renda por pessoa não ultrapasse R$ 706.',
        'Pela Portaria 1.084, de maio de 2025, a família que entra na regra recebe 50% do benefício por até 12 meses. Há prazo menor, de até dois meses, para quem tem renda estável, como aposentadoria, pensão ou BPC. Famílias com pessoa com deficiência que recebe BPC podem ficar até 12 meses. Quem já estava na regra até junho de 2025 segue o prazo anterior, de até 24 meses.',
        'Se a renda voltar a cair e a família se enquadrar de novo nas condições, o valor integral é restabelecido. Para quem deixa o programa, o retorno garantido vale por até 36 meses.',
      ],
    },
    {
      heading: 'Exemplo com uma vaga de fim de ano',
      paragraphs: [
        'Imagine uma família de quatro pessoas, sem outra renda, que recebe R$ 700 de Bolsa Família. Um dos adultos consegue um contrato temporário de R$ 1.621, o salário mínimo de 2026.',
        'A renda por pessoa passa a ser de R$ 405,25, resultado de R$ 1.621 divididos por quatro. O valor fica acima de R$ 218 e abaixo de R$ 706. Se a regra for aplicada, a família recebe metade do benefício, R$ 350, e passa a ter R$ 1.971 por mês somando salário e programa.',
        'Se a renda do contrato fosse de R$ 3.000, a conta por pessoa chegaria a R$ 750 e ultrapassaria o teto de R$ 706. Nessa situação, o benefício pode ser cancelado, e o retorno garantido passa a ser a porta de volta quando a renda cair.',
      ],
      table: {
        caption: 'Renda por pessoa em uma família de quatro',
        columns: ['Renda total', 'Por pessoa', 'Situação'],
        rows: [
          ['R$ 800', 'R$ 200,00', 'Dentro da linha de entrada'],
          ['R$ 1.621', 'R$ 405,25', 'Pode entrar na Regra de Proteção'],
          ['R$ 3.000', 'R$ 750,00', 'Acima do teto de R$ 706'],
        ],
      },
    },
    {
      heading: 'O que a família deve fazer',
      paragraphs: [
        'Mantenha o Cadastro Único atualizado quando alguém começar ou deixar um emprego. O atendimento é feito pela assistência social do município, em geral no CRAS. Leve documentos de todos os moradores e o comprovante de renda.',
        'Guarde o contrato temporário e anote a data em que ele termina. Quando o serviço acabar e a renda cair, volte a informar a mudança, para que a situação da família seja reavaliada.',
        'Acompanhe também as mensagens do aplicativo do Bolsa Família e o extrato de pagamento, que informam se o benefício está em Regra de Proteção. Em caso de dúvida sobre prazo ou valor, confirme no CRAS antes de recusar uma oferta de trabalho.',
      ],
    },
  ],
  faq: [
    {
      question: 'Aceitar um emprego temporário cancela o benefício na hora?',
      answer:
        'Não necessariamente. Depende da renda por pessoa da família e das regras do programa. Até R$ 706 por pessoa, pode valer a Regra de Proteção.',
    },
    {
      question: 'Carteira assinada e bico contam do mesmo jeito?',
      answer:
        'A proteção considera a renda da família, venha ela de emprego formal ou informal.',
    },
  ],
  sources: [
    {
      label:
        'Agência Brasil: trabalho temporário não implica perda do Bolsa Família',
      url: 'https://agenciabrasil.ebc.com.br/economia/noticia/2026-12/trabalho-temporario-nao-implica-perda-do-bolsa-familia-diz-ministro',
    },
    {
      label: 'Secom: portaria atualiza a Regra de Proteção',
      url: 'https://www.gov.br/secom/pt-br/acompanhe-a-secom/noticias/2025/05/portaria-atualiza-regra-de-protecao-do-bolsa-familia-veja-o-que-muda',
    },
    {
      label: 'MDS: folder da Regra de Proteção',
      url: 'https://www.mds.gov.br/webarquivos/MDS/2_Acoes_e_Programas/Bolsa_Familia/Folders/Regra_de_Protecao.pdf',
    },
  ],
} as const satisfies NewsDocument;
