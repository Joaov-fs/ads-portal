import type { NewsDocument } from '../../types';

export const newsMp1407MegaDaVirada = {
  kind: 'news',
  slug: 'mp-1407-mega-da-virada-premio-r-1-bilhao-regra-de-3-11-aposta-ate-31-12',
  title:
    'MP 1.407 não vale para a Mega da Virada: prêmio segue em R$ 1 bilhão, dizem AGU e Caixa',
  description:
    'AGU e Caixa dizem que a MP 1.407 não muda o prêmio da Mega da Virada, que segue em R$ 1 bilhão. Apostas vão até as 22h de 31/12 e o sorteio é às 11h de 1º/1.',
  category: 'financas',
  coverImage: {
    src: '/images/news/mp-1407-mega-da-virada-premio-r-1-bilhao-regra-de-3-11-aposta-ate-31-12-foto.jpg',
    alt: 'Fila de apostadores diante de uma casa lotérica na Esplanada dos Ministérios, em Brasília.',
    credit: 'Foto: Marcos Oliveira/Agência Senado',
    license: 'CC BY 2.0',
    sourceUrl: 'https://www.flickr.com/photos/agenciasenado/36981439206/',
  },
  authorId: 'pedro-bueno-salvador',
  publishedAt: '2026-12-30',
  updatedAt: '2026-12-30',
  tags: ['loterias', 'mega-da-virada', 'caixa', 'medida-provisoria', 'agu'],
  featuredCalculators: ['porcentagem', 'cdb-liquido', 'tesouro-selic'],
  inOneMinute: {
    whatHappened:
      'Em 30/12, a AGU e a Caixa esclareceram que a MP 1.407, editada em 10/12, não altera o prêmio estimado da Mega da Virada de 2026.',
    whatChangesForYou:
      'Quem apostar até o fim do prazo concorre sob as regras originais do concurso. O corte no rateio vale para os concursos abertos depois da MP.',
    whatComesNext:
      'As apostas fecham às 22h (Brasília) de 31/12 e o sorteio ocorre às 11h de 1º/1/2027, em São Paulo. A MP segue em análise no Congresso.',
  },
  highlights: [
    {
      value: '2,11 pontos',
      label: 'Fatia a menos para prêmios e IR',
      note: 'Cai de 43,79% para 41,68% da arrecadação nos concursos novos.',
    },
    {
      value: '20/03/2027',
      label: 'Fim do prazo da MP no Congresso',
      note: 'É o último dia da janela de votação registrada pelo Congresso.',
    },
    {
      value: 'R$ 6',
      label: 'Preço da aposta simples',
      note: 'Valor informado para a Mega da Virada de 2026.',
    },
  ],
  sections: [
    {
      heading: 'O que AGU e Caixa disseram sobre o prêmio',
      image: {
        src: '/images/news/mp-1407-mega-da-virada-premio-r-1-bilhao-regra-de-3-11-aposta-ate-31-12-detalhe.jpg',
        alt: 'Detalhe de uma casa lotérica em Brasília, com apostadores em fila no balcão.',
        caption:
          'Casa lotérica na Esplanada dos Ministérios, em Brasília, em foto de 11/9/2017.',
        credit: 'Foto: Marcos Oliveira/Agência Senado',
        license: 'CC BY 2.0',
        sourceUrl: 'https://www.flickr.com/photos/agenciasenado/37028780641/',
      },
      paragraphs: [
        'A Advocacia-Geral da União e a Caixa informaram em 30/12 que a Medida Provisória 1.407, publicada em edição extra do Diário Oficial da União de 10/12/2026, não afeta o prêmio da Mega da Virada de 2026, estimado em R$ 1 bilhão. Segundo a AGU, o valor é calculado conforme as regras em vigor em 3/11/2026, data em que o concurso foi lançado.',
        'Na prática, quem aposta na Mega da Virada concorre sob as condições definidas no lançamento. A dúvida circulava desde a edição da MP, porque ela mexe na divisão da arrecadação das loterias de prognósticos numéricos, e parte da imprensa chegou a estimar perdas para o prêmio especial.',
        'A decisão judicial mais recente também não resolveu o tema de fundo. A presidente do TRF-1, em plantão, negou em 24/12 um pedido liminar de uma ação popular que buscava impedir a aplicação da MP à Mega da Virada. A decisão não é definitiva: após o recesso forense, o caso segue para o relator.',
      ],
    },
    {
      heading: 'O que a MP 1.407 muda na divisão da arrecadação',
      paragraphs: [
        'A MP altera a Lei 13.756, de 2018, e amplia a parcela das loterias numéricas destinada a entidades esportivas, além de criar uma fatia nova para a Embratur. Em contrapartida, diminui a parte que vira prêmio e imposto de renda sobre prêmios. Pelas contas publicadas pelo SouBrasília, essa soma cai de 43,79% para 41,68% da arrecadação.',
        'Um exemplo simples: em uma aposta de R$ 6 em concurso aberto depois da MP, a parte de prêmios e IR passa de R$ 2,63 para R$ 2,50, uma diferença de cerca de R$ 0,13 por aposta. Os valores são só ilustrativos e usam as porcentagens acima; o prêmio de cada concurso também depende de quantos acertam e da arrecadação total.',
        'Os concursos abertos depois da publicação da MP já usam os novos percentuais. É por isso que o texto da AGU separa o caso da Mega da Virada, aberta em 3/11, e avisa que os prêmios dos próximos sorteios poderão diminuir.',
      ],
      table: {
        caption:
          'Divisão da arrecadação das loterias numéricas, antes e depois da MP',
        columns: ['Destino', 'Antes', 'Depois'],
        rows: [
          ['Prêmios e IR sobre prêmios', '43,79%', '41,68%'],
          ['Esporte em geral', '4,36%', '4,83%'],
          ['Comitê Olímpico do Brasil', '1,73%', '2,24%'],
          ['Comitê Paralímpico Brasileiro', '0,96%', '1,26%'],
          ['Embratur', '0%', '0,83%'],
        ],
      },
    },
    {
      heading: 'Prazos para apostar e o que acontece depois',
      paragraphs: [
        'As apostas da Mega da Virada de 2026 vão até as 22h (horário de Brasília) de 31/12, em lotéricas de todo o país, no internet banking, no aplicativo Loterias Caixa e no portal oficial. Os bolões da Caixa podem ser comprados on-line até as 9h do dia do sorteio. O sorteio será às 11h de 1º/1/2027, no Espaço da Sorte, em São Paulo.',
        'No Congresso, a MP 1.407 aguardava a instalação da comissão mista, que foi designada em 15/12. Foram apresentadas 20 emendas, e o prazo de tramitação vai até 20/03/2027. Se a MP não for votada nesse período, perde a eficácia; mudanças no texto também podem alterar a divisão dos próximos concursos.',
        'Quem pretende apostar deve evitar links e mensagens de terceiros que prometem bolão ou prêmio garantido. Compre só pelos canais oficiais da Caixa e guarde o comprovante. Se ganhar, uma reserva de emergência e a quitação de dívidas com juros altos costumam ser os primeiros destinos; simule nas calculadoras de CDB líquido e Tesouro Selic do portal.',
      ],
    },
  ],
  faq: [
    {
      question: 'A MP 1.407 reduz o prêmio da Mega da Virada de 2026?',
      answer:
        'Segundo AGU e Caixa, não. O prêmio é calculado pelas regras em vigor em 3/11/2026, quando o concurso foi lançado, e segue estimado em R$ 1 bilhão.',
    },
    {
      question: 'Até quando posso apostar?',
      answer:
        'Até as 22h (horário de Brasília) de 31/12/2026. Bolões on-line da Caixa podem ser comprados até as 9h do dia do sorteio.',
    },
    {
      question: 'Quando e onde é o sorteio?',
      answer:
        'Às 11h de 1º/1/2027, no Espaço da Sorte, em São Paulo, com transmissão pelos canais da Caixa.',
    },
  ],
  sources: [
    {
      label:
        'Agência Brasil: Nova MP não vale para Mega da Virada e prêmio continua em R$ 1 bilhão',
      url: 'https://agenciabrasil.ebc.com.br/economia/noticia/2026-12/nova-mp-nao-vale-para-mega-da-virada-e-premio-continua-em-r-1-bilhao',
    },
    {
      label: 'Congresso Nacional: Medida Provisória 1.407/2026',
      url: 'https://www.congressonacional.leg.br/materias/medidas-provisorias/-/mpv/176942',
    },
    {
      label:
        'SouBrasília: MP 1.407 corta de 43,79% para 41,68% a parte das loterias que vira prêmio',
      url: 'https://soubrasilia.com/mp-1407-loterias-premios-41-68-por-cento/',
    },
    {
      label:
        'Metrópoles: Justiça nega suspender efeito de MP sobre a Mega da Virada',
      url: 'https://www.metropoles.com/colunas/grande-angular/justica-nega-suspender-efeito-de-mp-que-reduz-premios-sobre-mega-da-virada',
    },
    { label: 'Caixa: Loterias', url: 'https://loterias.caixa.gov.br/' },
  ],
} as const satisfies NewsDocument;
