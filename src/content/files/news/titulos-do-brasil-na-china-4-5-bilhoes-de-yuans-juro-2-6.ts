import type { NewsDocument } from '../../types';

export const newsTitulosChinaResultado = {
  kind: 'news',
  slug: 'titulos-do-brasil-na-china-4-5-bilhoes-de-yuans-juro-2-6',
  title:
    'Brasil capta 4,5 bilhões de yuans na China e vai pagar juros de 2,60% a 2,99% ao ano',
  description:
    'Tesouro divulga o resultado da 1ª emissão no mercado chinês: papéis de 3 e 5 anos, dinheiro previsto para 17/12. Veja a conta dos juros em reais.',
  category: 'mercado',
  coverImage: {
    src: '/images/news/titulos-do-brasil-na-china-4-5-bilhoes-de-yuans-juro-2-6.jpg',
    alt: 'Ilustração com o resumo dos títulos em yuan, uma cédula, uma calculadora e o calendário com 17 de dezembro marcado.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'sara-souza',
  publishedAt: '2026-12-10',
  updatedAt: '2026-12-10',
  tags: ['tesouro-nacional', 'divida-publica', 'china', 'cambio', 'mercado'],
  featuredCalculators: ['porcentagem', 'tesouro-selic'],
  highlights: [
    {
      value: '¥ 4,5 bi',
      label: 'Total captado em yuans',
      note: 'Soma das duas séries.',
    },
    {
      value: '2,60%',
      label: 'Juro ao ano no papel de 3 anos',
      note: 'Vencimento em 17/12/2029.',
    },
    {
      value: '2,99%',
      label: 'Juro ao ano no papel de 5 anos',
      note: 'Vencimento em 17/12/2031.',
    },
    {
      value: '17/12',
      label: 'Liquidação financeira',
      note: 'Data prevista para a entrada do dinheiro.',
    },
  ],
  sections: [
    {
      heading: 'O resultado divulgado em 10 de dezembro',
      paragraphs: [
        'O Tesouro Nacional divulgou em 10/12 o resultado da primeira emissão de títulos do Brasil no mercado doméstico chinês. O país captou 4,5 bilhões de yuans, a moeda da China, em duas séries: 3,9 bilhões com prazo de três anos e 600 milhões com prazo de cinco anos.',
        'A diferença em relação ao anúncio de 8/12 está na taxa e no volume. Naquele dia, o juro ainda dependia da procura e a oferta podia chegar a 5 bilhões de yuans. Agora os números estão fechados: a série de três anos paga 2,60% ao ano e a de cinco anos, 2,99% ao ano.',
        'Os papéis saíram a 100% do valor de face, ou seja, sem desconto nem ágio. Segundo o Tesouro, foi a primeira emissão de um governo da América Latina nesse mercado e a segunda maior estreia de um país já registrada nele.',
      ],
    },
    {
      heading: 'As duas séries lado a lado',
      image: {
        src: '/images/news/titulos-do-brasil-na-china-4-5-bilhoes-de-yuans-juro-2-6-detalhe.jpg',
        alt: 'Detalhe da ilustração: prazos, valores em yuan e juros das duas séries de títulos.',
        caption:
          'Prazos, valores e juros das duas séries, em ilustração do PortalFina.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'Os juros são pagos uma vez por ano, sempre em 17 de dezembro, e o principal é devolvido no vencimento. A liquidação financeira, quando o dinheiro de fato muda de mãos, está prevista para 17/12/2026.',
        'O Tesouro também informou o prêmio em relação à referência usada no mercado local, os títulos do China Development Bank: 1,23 ponto percentual a mais na série curta e 1,56 ponto na série longa. É o adicional que os investidores cobraram para emprestar a um emissor que chega pela primeira vez.',
        'A coordenação principal foi do Bank of China, com participação do Bank of Communications, da China International Capital Corporation, do HSBC na China e do Industrial and Commercial Bank of China.',
      ],
      table: {
        caption: 'Resultado da emissão em yuan',
        columns: ['Item', 'Série de 3 anos', 'Série de 5 anos'],
        rows: [
          ['Valor', '3,9 bilhões de yuans', '600 milhões de yuans'],
          ['Juro ao ano', '2,60%', '2,99%'],
          ['Vencimento', '17/12/2029', '17/12/2031'],
          ['Preço', '100% do valor', '100% do valor'],
        ],
      },
    },
    {
      heading: 'Quanto isso dá em reais',
      paragraphs: [
        'O comunicado traz os valores só em yuans. Para ter uma ideia em reais, use a cotação de R$ 0,85 por yuan, a mesma citada pela Agência Brasil quando a oferta foi anunciada. Nesse câmbio, os 4,5 bilhões equivalem a cerca de R$ 3,83 bilhões.',
        'Nos juros, a série de três anos custa 101,4 milhões de yuans por ano (2,60% de 3,9 bilhões) e a de cinco anos, 17,94 milhões (2,99% de 600 milhões). Somando, são 119,34 milhões de yuans, algo perto de R$ 101 milhões anuais no mesmo câmbio.',
        'A conta é ilustrativa. Como a dívida é em moeda chinesa, o valor em reais sobe se o yuan se valorizar e cai se ele perder força. Com o yuan a R$ 0,90, os mesmos juros passariam a cerca de R$ 107 milhões por ano. Não está considerada nenhuma proteção cambial.',
      ],
    },
    {
      heading: 'O que muda para o investidor comum',
      paragraphs: [
        'Nada muda nas aplicações do dia a dia. Os títulos foram vendidos na China e não entram no Tesouro Direto, onde o investidor brasileiro continua comprando Tesouro Selic, IPCA+ e prefixados em reais.',
        'Também não dá para comparar os 2,60% em yuan com as taxas de dois dígitos pagas no Brasil como se fossem a mesma coisa. Cada juro carrega a inflação e o risco da própria moeda. O interesse do governo está em diversificar de quem toma emprestado e em que moeda, além de criar uma referência de preço para empresas brasileiras que queiram captar na China.',
        'Para quem quer calcular o rendimento de uma aplicação em reais, a calculadora de Tesouro Selic do PortalFina mostra a estimativa líquida, já descontado o Imposto de Renda.',
      ],
    },
  ],
  faq: [
    {
      question: 'Quanto o Brasil captou na China?',
      answer:
        'Foram 4,5 bilhões de yuans, sendo 3,9 bilhões em três anos e 600 milhões em cinco anos.',
    },
    {
      question: 'Posso comprar esses títulos pelo Tesouro Direto?',
      answer:
        'Não. A emissão foi feita no mercado chinês e não cria um produto no Tesouro Direto.',
    },
    {
      question: 'Quando o dinheiro entra?',
      answer: 'A liquidação financeira está prevista para 17/12/2026.',
    },
  ],
  sources: [
    {
      label:
        'Agência Gov: Brasil anuncia resultado da primeira emissão no mercado doméstico chinês',
      url: 'https://agenciagov.ebc.com.br/noticias/202612/brasil-anuncia-resultado-de-sua-primeira-emissao-no-mercado-domestico-chines-1',
    },
    {
      label:
        'Agência Brasil: Tesouro anuncia primeira oferta de títulos da dívida no mercado chinês',
      url: 'https://agenciabrasil.ebc.com.br/economia/noticia/2026-12/tesouro-anuncia-primeira-oferta-de-titulos-da-divida-no-mercado-chines',
    },
  ],
} as const satisfies NewsDocument;
