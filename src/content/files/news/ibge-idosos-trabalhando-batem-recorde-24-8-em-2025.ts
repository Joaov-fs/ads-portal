import type { NewsDocument } from '../../types';

export const newsIbgeIdososTrabalhando2025 = {
  kind: 'news',
  slug: 'ibge-idosos-trabalhando-batem-recorde-24-8-em-2025',
  title:
    'Um em cada quatro idosos trabalha: taxa chega a 24,8% em 2025, recorde do IBGE',
  description:
    'IBGE aponta 24,8% das pessoas com 60 anos ou mais ocupadas em 2025, cerca de 8,7 milhões. Veja o perfil e o que muda para quem se aposentou.',
  category: 'trabalho',
  coverImage: {
    src: '/images/news/ibge-idosos-trabalhando-batem-recorde-24-8-em-2025.jpg',
    alt: 'Carteira de trabalho, óculos, relógio e uma ficha com a taxa de ocupação de pessoas com 60 anos ou mais, de 24,8% em 2025.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'sara-souza',
  publishedAt: '2026-12-05',
  updatedAt: '2026-12-05',
  tags: [
    'idosos',
    'emprego',
    'ibge',
    'aposentadoria',
    'inss',
    'fgts',
    'trabalho',
  ],
  featuredCalculators: ['inss', 'salario-liquido', 'fgts-multa'],
  highlights: [
    {
      value: '24,8%',
      label: 'Idosos ocupados em 2025',
      note: 'Maior taxa da série iniciada em 2012.',
    },
    {
      value: '8,7 mi',
      label: 'Pessoas de 60+ trabalhando',
      note: 'Número aproximado.',
    },
    {
      value: '42,2%',
      label: 'Trabalham por conta própria',
      note: 'Entre os idosos ocupados.',
    },
    {
      value: '2,4%',
      label: 'Desocupação entre idosos',
      note: 'Chegou a 5,5% em 2021.',
    },
  ],
  sections: [
    {
      heading: 'O que mostrou o IBGE',
      paragraphs: [
        'A Síntese de Indicadores Sociais, divulgada pelo IBGE em 4 de dezembro de 2026, mostra que 24,8% das pessoas com 60 anos ou mais estavam ocupadas em 2025. É o maior percentual da série, que começa em 2012, quando a taxa era de cerca de 22%.',
        'Em números, são aproximadamente 8,7 milhões de pessoas nessa faixa etária com algum trabalho. A população com 60 anos ou mais passou de 22,2 milhões em 2012 para 35,2 milhões em 2025, o que ajuda a explicar o peso cada vez maior do grupo no mercado.',
        'A desocupação entre os idosos, que considera quem procurou trabalho e não encontrou, ficou em 2,4% em 2025. Em 2021, tinha chegado a 5,5%.',
      ],
      table: {
        caption: 'Ocupação de idosos em 2025',
        columns: ['Grupo', 'Homens', 'Mulheres'],
        rows: [
          ['60 anos ou mais', '35,3%', '16,6%'],
          ['60 a 69 anos', '49,8%', '26,2%'],
          ['70 anos ou mais', '16,2%', '5,7%'],
        ],
      },
    },
    {
      heading: 'Conta própria e informalidade pesam',
      image: {
        src: '/images/news/ibge-idosos-trabalhando-batem-recorde-24-8-em-2025-detalhe.jpg',
        alt: 'Detalhe da ilustração: ficha com 24,8% de idosos ocupados em 2025 e carteira de trabalho.',
        caption:
          'A taxa de ocupação de pessoas com 60 anos ou mais é a maior desde 2012.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'Entre os idosos que trabalham, 42,2% atuam por conta própria. No total de ocupados com 14 anos ou mais, essa fatia é de 25,4%.',
        'A formalização também varia conforme a renda de aposentadoria. Entre os ocupados com 60 anos ou mais que não recebiam aposentadoria nem pensão, 57% estavam formalizados. Entre os que recebiam um desses benefícios, a proporção era de 32,6%.',
        'Na faixa de 60 a 69 anos, quem não tinha benefício trabalhava com muito mais frequência: 53,8% estavam ocupados, contra 24,7% entre os que recebiam aposentadoria ou pensão.',
      ],
    },
    {
      heading: 'Aposentado que trabalha com carteira: faça a conta',
      paragraphs: [
        'Quem já é aposentado pelo INSS e volta a trabalhar com carteira assinada continua obrigado a contribuir para a Previdência sobre o novo salário. O empregador também deposita o FGTS, de 8% da remuneração, e o contrato segue as regras da CLT para férias e 13º salário.',
        'Exemplo: num salário de R$ 2.000, a contribuição ao INSS em 2026 é calculada por faixas. São 7,5% sobre os primeiros R$ 1.621, ou cerca de R$ 121,58, mais 9% sobre os R$ 379 restantes, ou R$ 34,11. O desconto fica em cerca de R$ 155,69 por mês. O depósito de FGTS é de R$ 160 por mês e não sai do salário.',
        'Em um ano completo, só os 12 salários mensais geram R$ 1.920 em depósitos de FGTS, sem contar o 13º e o terço de férias. A contribuição previdenciária de quem já se aposentou, em regra, não aumenta o valor da aposentadoria. A calculadora de INSS do portal mostra o desconto para outros salários.',
      ],
      table: {
        caption: 'Salário de R$ 2.000 em 2026',
        columns: ['Item', 'Valor mensal'],
        rows: [
          ['INSS na primeira faixa, 7,5%', 'R$ 121,58'],
          ['INSS na segunda faixa, 9%', 'R$ 34,11'],
          ['INSS total aproximado', 'R$ 155,69'],
          ['Depósito de FGTS pelo empregador, 8%', 'R$ 160,00'],
        ],
      },
    },
    {
      heading: 'Renda da casa depende dos benefícios e do trabalho',
      paragraphs: [
        'O levantamento também olha o peso de cada fonte na renda dos domicílios com idosos. Em lares com renda por pessoa entre meio e um salário mínimo, aposentadorias e pensões respondem por 48,6% do total. Nos lares com até um quarto de salário mínimo por pessoa, os programas sociais chegam a 40,6%.',
        'Para quem está perto de se aposentar ou já passou dos 60 sem benefício, vale consultar o extrato de contribuições no Meu INSS e conferir se todos os vínculos aparecem. Idosos de 65 anos ou mais em famílias de baixa renda podem avaliar o Benefício de Prestação Continuada, que exige cumprir os requisitos de renda e cadastro.',
      ],
    },
  ],
  faq: [
    {
      question: 'Quantos idosos trabalham no Brasil?',
      answer:
        'Cerca de 8,7 milhões em 2025, o equivalente a 24,8% das pessoas com 60 anos ou mais, segundo o IBGE.',
    },
    {
      question: 'Aposentado que volta a trabalhar paga INSS?',
      answer:
        'Sim. A lei trata o aposentado que exerce atividade como segurado obrigatório sobre essa remuneração.',
    },
    {
      question: 'Aposentado com carteira assinada tem FGTS?',
      answer:
        'Sim. O empregador deposita 8% da remuneração na conta do FGTS, como nos demais contratos CLT.',
    },
  ],
  sources: [
    {
      label:
        'Agência Brasil: nível de ocupação de idosos cresce e é o mais alto da série histórica',
      url: 'https://agenciabrasil.ebc.com.br/economia/noticia/2026-12/nivel-de-ocupacao-de-idosos-cresce-e-o-mais-alto-da-serie-historica',
    },
    {
      label:
        'NSC Total: número de brasileiros com mais de 60 anos trabalhando bate recorde',
      url: 'https://www.nsctotal.com.br/economia/numero-de-brasileiros-com-mais-de-60-anos-trabalhando-bate-recorde-historico-e-chega-a-88-milhoes',
    },
    {
      label: 'Expresso Carioca: trabalho entre idosos atinge recorde no Brasil',
      url: 'https://www.expressocarioca.com.br/trabalho-entre-idosos-atinge-recorde-no-brasil-com-87-milhoes-de-pessoas-ocupadas/',
    },
    {
      label: 'Planalto: Lei 8.212/1991, custeio da Previdência Social',
      url: 'https://www.planalto.gov.br/ccivil_03/leis/l8212cons.htm',
    },
  ],
} as const satisfies NewsDocument;
