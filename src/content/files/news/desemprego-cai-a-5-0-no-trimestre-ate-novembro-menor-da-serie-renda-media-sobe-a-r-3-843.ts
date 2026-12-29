import type { NewsDocument } from '../../types';

export const newsPnadDesemprego5Novembro2026 = {
  kind: 'news',
  slug: 'desemprego-cai-a-5-0-no-trimestre-ate-novembro-menor-da-serie-renda-media-sobe-a-r-3-843',
  title:
    'Desemprego cai a 5,0%, o menor da série do IBGE, e renda média chega a R$ 3.843',
  description:
    'A PNAD Contínua do trimestre até novembro mostra desocupação de 5,0%, recorde de 103,8 milhões de ocupados e rendimento médio de R$ 3.843, o maior da série.',
  category: 'economia',
  coverImage: {
    src: '/images/news/desemprego-cai-a-5-0-no-trimestre-ate-novembro-menor-da-serie-renda-media-sobe-a-r-3-843-foto.jpg',
    alt: 'Fachada do prédio do Ministério do Trabalho e Emprego, em Brasília, com pessoas caminhando na calçada.',
    caption: 'Fachada do Ministério do Trabalho e Emprego, em Brasília.',
    credit: 'Foto: Marcos Oliveira/Agência Senado',
    license: 'CC BY 2.0',
    sourceUrl: 'https://www.flickr.com/photos/agenciasenado/37029915031/',
  },
  authorId: 'sara-souza',
  publishedAt: '2026-12-29',
  updatedAt: '2026-12-29',
  tags: ['desemprego', 'pnad', 'ibge', 'emprego', 'renda', 'informalidade'],
  featuredCalculators: ['salario-liquido', 'seguro-desemprego'],
  inOneMinute: {
    whatHappened:
      'O IBGE divulgou em 29/12/2026 a PNAD Contínua do trimestre de setembro a novembro: a taxa de desocupação caiu para o menor nível desde o início da série, em 2012.',
    whatChangesForYou:
      'Há mais gente trabalhando e a renda média real subiu na comparação com um ano antes. O dado não garante vaga nem aumento para ninguém, mas mostra um mercado de trabalho mais aquecido.',
    whatComesNext:
      'O IBGE divulga o resultado do trimestre encerrado em dezembro em 29/01/2027, o que vai fechar o balanço de 2026 para emprego e renda.',
  },
  highlights: [
    {
      value: '103,8 mi',
      label: 'Pessoas ocupadas',
      note: 'Maior contingente da série, com 775 mil a mais que um ano antes.',
    },
    {
      value: '5,5 mi',
      label: 'Pessoas desocupadas',
      note: '279 mil a menos que no trimestre encerrado em agosto.',
    },
    {
      value: '37,4%',
      label: 'Taxa de informalidade',
      note: 'Equivale a 38,8 milhões de trabalhadores informais.',
    },
    {
      value: 'R$ 394 bi',
      label: 'Massa de rendimento',
      note: 'Soma de tudo o que os ocupados ganham, a maior da série.',
    },
  ],
  sections: [
    {
      heading: 'Desocupação de 5,0% é a menor desde 2012',
      paragraphs: [
        'A taxa de desocupação ficou em 5,0% no trimestre encerrado em novembro de 2026, segundo a PNAD Contínua. Ela caiu 0,3 ponto percentual frente ao trimestre encerrado em agosto, quando estava em 5,3%, e ficou estável na comparação com o mesmo trimestre de 2025, de 5,2%. É a menor taxa da série histórica, iniciada em 2012.',
        'Em pessoas, são 5,5 milhões de desocupados, queda de 4,8% no trimestre, o equivalente a 279 mil pessoas a menos procurando trabalho. Em relação a um ano antes, o número ficou estável.',
        'O resultado vem depois do 5,1% medido até outubro. A novidade é que o indicador agora está em um patamar inédito, e não mais apenas empatado com o menor valor registrado antes.',
      ],
    },
    {
      heading: 'Quantos trabalham, em que posição e com que renda',
      image: {
        src: '/images/news/desemprego-cai-a-5-0-no-trimestre-ate-novembro-menor-da-serie-renda-media-sobe-a-r-3-843-detalhe.jpg',
        alt: 'Detalhe do prédio do Ministério do Trabalho e Emprego, com as letras douradas da fachada.',
        caption:
          'A PNAD Contínua acompanha emprego, renda e informalidade em todo o país.',
        credit: 'Foto: Marcos Oliveira/Agência Senado',
        license: 'CC BY 2.0',
        sourceUrl: 'https://www.flickr.com/photos/agenciasenado/37029915031/',
      },
      paragraphs: [
        'A população ocupada chegou a 103,8 milhões de pessoas, o maior número da série. Foram 316 mil a mais que no trimestre anterior (alta de 0,3%) e 775 mil a mais que um ano antes (alta de 0,8%). O nível de ocupação, que mede a parcela das pessoas em idade de trabalhar que estão ocupadas, ficou em 59,0%.',
        'O rendimento médio real habitual de todos os trabalhos foi de R$ 3.843, o maior da série. Ficou estável no trimestre e subiu 2,8% em um ano, o equivalente a R$ 103 a mais por mês. A massa de rendimento real habitual somou R$ 394,0 bilhões, também recorde, com alta de 1,3% no trimestre e de 3,5% em um ano.',
        'Um exemplo de leitura: um rendimento de R$ 3.843 por mês soma R$ 46.116 ao longo de 12 meses. Esse valor é uma média de todos os trabalhadores, inclusive formais e informais, e não o salário típico de uma categoria.',
      ],
      table: {
        caption: 'Principais resultados da PNAD Contínua até novembro de 2026',
        columns: [
          'Indicador',
          'Set a nov 2026',
          'Jun a ago 2026',
          'Set a nov 2025',
        ],
        rows: [
          ['Taxa de desocupação', '5,0%', '5,3%', '5,2%'],
          ['Taxa de subutilização', '12,7%', '13,1%', '13,5%'],
          [
            'Rendimento médio real habitual',
            'R$ 3.843',
            'R$ 3.809',
            'R$ 3.739',
          ],
        ],
      },
    },
    {
      heading: 'Carteira assinada, informalidade e subutilização',
      paragraphs: [
        'O número de empregados no setor privado com carteira assinada, sem contar os domésticos, ficou em 39,4 milhões, estável no trimestre e na comparação anual. Os empregados sem carteira somaram 13,9 milhões, e os trabalhadores por conta própria, 26,1 milhões, ambos estáveis.',
        'A taxa de informalidade foi de 37,4%, o que corresponde a 38,8 milhões de pessoas. Era de 37,5% no trimestre anterior e de 37,7% um ano antes. Os empregadores chegaram a 4,5 milhões, recorde, com alta de 9,1% em um ano. O setor público tem 13,2 milhões de empregados, também recorde, e os domésticos somam 5,5 milhões.',
        'A taxa composta de subutilização da força de trabalho, que reúne desocupados, subocupados por insuficiência de horas e pessoas que gostariam de trabalhar mas não procuraram vaga, caiu para 12,7%. São 14,4 milhões de pessoas, o menor contingente da série, com queda de 3,5% no trimestre e de 6,2% em um ano. Os desalentados, que desistiram de procurar emprego, são 2,4 milhões, 8,1% a menos que um ano antes.',
      ],
    },
    {
      heading: 'O que o dado significa para quem procura ou tem emprego',
      paragraphs: [
        'A PNAD Contínua é uma pesquisa por amostra de domicílios e mede todos os tipos de ocupação, inclusive os sem carteira. Por isso, ela não substitui o Caged, que registra apenas os empregos formais, e os dois indicadores podem se mover de forma diferente em um mesmo período.',
        'Para quem está empregado com carteira, a calculadora de salário líquido mostra quanto sobra depois do desconto de INSS e de Imposto de Renda. Quem perdeu o emprego formal pode conferir na calculadora do seguro-desemprego as parcelas a que tem direito, desde que cumpra os requisitos.',
        'O próximo número será o do trimestre encerrado em dezembro, com divulgação prevista para 29/01/2027. Ele permitirá comparar 2026 inteiro com 2025.',
      ],
    },
  ],
  faq: [
    {
      question: 'Qual é a taxa de desemprego mais recente do IBGE?',
      answer:
        'É de 5,0%, no trimestre de setembro a novembro de 2026, divulgada em 29/12/2026. É a menor da série histórica iniciada em 2012.',
    },
    {
      question: 'Quantas pessoas estão trabalhando no Brasil segundo a PNAD?',
      answer:
        'São 103,8 milhões de pessoas ocupadas no trimestre encerrado em novembro, o maior número da série, entre formais e informais.',
    },
    {
      question: 'Qual é a renda média do trabalhador?',
      answer:
        'O rendimento médio real habitual de todos os trabalhos foi de R$ 3.843, o maior da série, com alta de 2,8% em um ano. É uma média geral, que não representa o salário de uma categoria específica.',
    },
  ],
  sources: [
    {
      label:
        'IBGE: Taxa de desocupação é de 5,0% e taxa de subutilização é de 12,7% no trimestre encerrado em novembro',
      url: 'https://agenciadenoticias.ibge.gov.br/agencia-sala-de-imprensa/2013-agencia-de-noticias/releases/49191-taxa-de-desocupacao-e-de-5-0-e-taxa-de-subutilizacao-e-de-12-7-no-trimestre-encerrado-em-novembro',
    },
    {
      label:
        'Agência Gov: IBGE, desocupação cai para 5% e atinge menor taxa da série histórica',
      url: 'https://agenciagov.ebc.com.br/noticias/202612/ibge-desocupacao-cai-para-5-e-atinge-menor-taxa-da-serie-historica',
    },
    {
      label: 'IBGE: PNAD Contínua, página da pesquisa',
      url: 'https://www.ibge.gov.br/estatisticas/sociais/saude/17270-pnad-continua.html',
    },
  ],
} as const satisfies NewsDocument;
