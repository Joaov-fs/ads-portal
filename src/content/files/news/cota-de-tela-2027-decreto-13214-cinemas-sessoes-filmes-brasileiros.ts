import type { NewsDocument } from '../../types';

export const newsCotaDeTela2027 = {
  kind: 'news',
  slug: 'cota-de-tela-2027-decreto-13214-cinemas-sessoes-filmes-brasileiros',
  title:
    'Cota de tela 2027: Decreto 13.214 exige de 7,5% a 16% das sessões para filmes brasileiros nos cinemas',
  description:
    'O Decreto 13.214, de 23/12, fixa a cota de tela de 2027: o percentual de sessões de filmes brasileiros depende do número de salas do cinema e só conta a partir das 13h.',
  category: 'brasil',
  coverImage: {
    src: '/images/news/cota-de-tela-2027-decreto-13214-cinemas-sessoes-filmes-brasileiros-foto.jpg',
    alt: 'Sala de cinema com poltronas reclináveis voltadas para a tela, em um shopping da Bahia.',
    caption: 'Sala de cinema em shopping da Bahia, em foto de maio de 2026.',
    credit: 'Foto: Amancio do Compromisso/Wikimedia Commons',
    license: 'CC BY-SA 4.0',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Cin%C3%A9polis_Parque_Shopping_Bahia,_Sala_Cin%C3%A9polis_VIP_06.jpg',
  },
  authorId: 'sara-souza',
  publishedAt: '2026-12-28',
  updatedAt: '2026-12-28',
  tags: ['cinema', 'cota-de-tela', 'ancine', 'decreto', 'cultura'],
  featuredCalculators: ['porcentagem'],
  inOneMinute: {
    whatHappened:
      'O governo federal publicou, em edição extra do Diário Oficial de 23/12, o decreto que obriga os cinemas a reservar uma parte das sessões de 2027 para filmes brasileiros de longa-metragem.',
    whatChangesForYou:
      'Quem vai ao cinema deve encontrar filmes nacionais em mais sessões, sobretudo em salas de grandes complexos. O decreto não mexe no preço do ingresso nem obriga o espectador a nada.',
    whatComesNext:
      'A Ancine define como a regra será comprovada e acompanhada ao longo do ano. A obrigação vale para todo o ano de 2027, e o decreto já está em vigor.',
  },
  highlights: [
    {
      value: '13h',
      label: 'Horário a partir do qual contam',
      note: 'Sessões anteriores não entram no cálculo da cota.',
    },
    {
      value: '32 títulos',
      label: 'Maior exigência de variedade',
      note: 'Complexos com 16 salas ou mais.',
    },
    {
      value: '66%',
      label: 'Limite por título em 3 a 5 salas',
      note: 'Parte das sessões diárias que um só filme pode ocupar.',
    },
  ],
  sections: [
    {
      heading: 'O que o Decreto 13.214 determina',
      paragraphs: [
        'O Decreto 13.214, de 23/12/2026, dispõe sobre a obrigatoriedade de exibição de obras cinematográficas brasileiras. Ele vale para o ano de 2027 e entrou em vigor na data da publicação, conforme o artigo 7º.',
        'A obrigação recai sobre as empresas proprietárias, locatárias ou arrendatárias de salas, espaços, locais ou complexos de exibição pública comercial. Elas devem exibir longas-metragens brasileiros respeitando um percentual mínimo de sessões e uma quantidade mínima de títulos diferentes.',
        'O decreto não fixa um número de dias nem de salas. O mínimo é um percentual das sessões, que muda conforme o tamanho da exibidora e um índice calculado a partir de quantas salas ficam em complexos maiores, o ICC (Índice de Capacidade de Cumprimento).',
      ],
    },
    {
      heading: 'Quanto cada cinema precisa exibir',
      image: {
        src: '/images/news/cota-de-tela-2027-decreto-13214-cinemas-sessoes-filmes-brasileiros-detalhe.jpg',
        alt: 'Fachada do Cine Brasília, em Brasília, com o painel de programação ao lado do muro branco.',
        caption:
          'Cine Brasília, em Brasília (DF), em foto de 2009: a cota conta as sessões, não os ingressos.',
        credit: 'Foto: Borowskki/Wikimedia Commons',
        license: 'CC0',
        sourceUrl:
          'https://commons.wikimedia.org/wiki/File:Cine_brasilia_df.jpg',
      },
      paragraphs: [
        'O Anexo I traz o percentual mínimo de sessões de filmes brasileiros. Ele sobe com o número de salas e com o ICC. Para um cinema de uma sala, o piso é 7,5%. Para exibidoras com 142 salas ou mais, a exigência vai de 15% a 16%.',
        'Um exemplo de conta: um cinema de uma sala com 4 sessões por dia a partir das 13h tem 28 sessões por semana. Com 7,5% de cota, são cerca de 2,1 sessões semanais de filme brasileiro. Os números são ilustrativos, e o cálculo real segue as regras da Ancine.',
      ],
      table: {
        caption:
          'Percentual mínimo de sessões de filmes brasileiros por exibidora (Anexo I, trechos)',
        columns: [
          'Salas da exibidora',
          'ICC até 0,60',
          'ICC de 0,60 a 0,85',
          'ICC acima de 0,85',
        ],
        rows: [
          ['1 sala', '7,5%', '8,0%', '8,5%'],
          ['4 a 6 salas', '8,5%', '9,0%', '9,5%'],
          ['16 a 21 salas', '10,0%', '10,5%', '11,0%'],
          ['46 a 55 salas', '12,0%', '12,5%', '13,0%'],
          ['99 a 118 salas', '14,0%', '14,5%', '15,0%'],
          ['142 salas ou mais', '15,0%', '15,5%', '16,0%'],
        ],
      },
    },
    {
      heading: 'Variedade de títulos e limite por filme',
      paragraphs: [
        'Não basta cumprir o percentual com um único filme. O Anexo II exige um mínimo de títulos brasileiros diferentes por complexo: 4 para uma sala, 5 para duas, 7 para três e assim por diante, até 32 títulos para complexos de 16 salas ou mais.',
        'O Anexo III limita quanto um mesmo título, de qualquer nacionalidade, pode ocupar da programação diária. Complexos de 1 ou 2 salas ficam isentos. Em complexos de 3 a 5 salas, o limite é de 66% das sessões, e, em complexos com 6 salas ou mais, de 50% das sessões.',
        'Se um título passar desse limite, o percentual mínimo de sessões de filmes brasileiros é ampliado. A ampliação é a soma dos excedentes diários apurados ao longo de 2027, de acordo com o artigo 2º.',
      ],
    },
    {
      heading: 'Quais sessões contam e o que vem a seguir',
      paragraphs: [
        'Só contam as sessões realizadas a partir das 13h no complexo, com exceção de exibições em programas de formação de público, que seguem regulamento da Ancine. O artigo 5º esclarece que só entram sessões de efetiva oferta de exibição pública comercial.',
        'A Ancine é quem define os requisitos, a validade e a forma de comprovação da cota, segundo o artigo 3º. O artigo 4º permite que ela trate também de obras premiadas em festivais e da permanência de títulos brasileiros em sessões de maior procura, com base na bilheteria.',
        'A exibição deve ocorrer de forma proporcional ao longo de 2027, e não concentrada em poucos meses. O texto do decreto não prevê multas; as consequências do descumprimento dependem da legislação citada como base, e a Ancine é o órgão que detalha o acompanhamento.',
      ],
    },
  ],
  faq: [
    {
      question: 'O que é a cota de tela?',
      answer:
        'É a obrigação de os cinemas reservarem uma parte das sessões do ano para filmes brasileiros de longa-metragem. Em 2027 ela segue o Decreto 13.214, de 23/12/2026.',
    },
    {
      question: 'O preço do ingresso muda?',
      answer:
        'O decreto não trata de preço de ingresso. Ele define percentuais de sessões, variedade de títulos e limites por filme para as exibidoras.',
    },
    {
      question: 'Todas as sessões do dia entram na conta?',
      answer:
        'Não. Só contam as sessões realizadas a partir das 13h, de acordo com o artigo 1º, com exceção de programas de formação de público previstos pela Ancine.',
    },
  ],
  sources: [
    {
      label: 'Planalto: Decreto nº 13.214, de 23 de dezembro de 2026',
      url: 'https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/decreto/d13214.htm',
    },
    {
      label: 'Planalto: resenha de atos de dezembro de 2026',
      url: 'https://portaldalegislacao.presidencia.gov.br/pages/resenha/2026-12-dezembro.html',
    },
    {
      label: 'Ancine: página oficial da Agência Nacional do Cinema',
      url: 'https://www.gov.br/ancine/',
    },
  ],
} as const satisfies NewsDocument;
