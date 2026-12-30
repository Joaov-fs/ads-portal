import type { NewsDocument } from '../../types';

export const newsSubvencoesCombustiveis521Bi = {
  kind: 'news',
  slug: 'subvencoes-aos-combustiveis-somam-r-52-1-bi-e-tesouro-fala-em-retirada-futura',
  title:
    'Subvenções aos combustíveis somam R$ 52,1 bi e Tesouro fala em retirada futura',
  description:
    'O Tesouro informou em 29/12 que as subvenções a combustíveis já usaram 89% da verba de R$ 58,4 bi em 2026. Sem elas, o resultado primário seria positivo.',
  category: 'economia',
  coverImage: {
    src: '/images/news/subvencoes-aos-combustiveis-somam-r-52-1-bi-e-tesouro-fala-em-retirada-futura-foto.jpg',
    alt: 'Frentista de máscara abastece um carro em um posto de combustível de Brasília.',
    credit: 'Foto: Edilson Rodrigues/Agência Senado',
    license: 'CC BY 2.0',
    sourceUrl: 'https://www.flickr.com/photos/agenciasenado/52295355609/',
  },
  authorId: 'sara-souza',
  publishedAt: '2026-12-30',
  updatedAt: '2026-12-30',
  tags: ['combustiveis', 'subvencao', 'tesouro-nacional', 'contas-publicas'],
  featuredCalculators: ['porcentagem'],
  inOneMinute: {
    whatHappened:
      'O secretário do Tesouro Nacional, Daniel Cardoso Leal, disse em coletiva em 29/12 que as subvenções aos combustíveis impediram um superávit primário em 2026.',
    whatChangesForYou:
      'Nada muda agora na bomba. O dinheiro público ajuda a segurar o preço, e uma retirada futura dos subsídios pode tirar esse alívio do preço do diesel, da gasolina e do etanol.',
    whatComesNext:
      'Não há data para encerrar as subvenções. Segundo o Tesouro, a decisão caberá à próxima equipe econômica, e o resultado fechado de 2026 sai em janeiro de 2027.',
  },
  highlights: [
    {
      value: '89%',
      label: 'Da verba de 2026 já foi paga',
      note: 'Pagamentos até 27/12, sobre a dotação atualizada.',
    },
    {
      value: 'R$ 58,4 bi',
      label: 'Verba prevista no Orçamento',
      note: 'Dotação orçamentária atualizada para as subvenções.',
    },
    {
      value: '93%',
      label: 'Dos pagamentos foi para o diesel',
      note: 'O restante cobre outros combustíveis.',
    },
    {
      value: '0,5% do PIB',
      label: 'Déficit estrutural atual',
      note: 'Era próximo ou acima de 2% do PIB, segundo o Tesouro.',
    },
  ],
  sections: [
    {
      heading: 'O que o Tesouro disse sobre as subvenções',
      paragraphs: [
        'Em entrevista coletiva sobre as contas de novembro, o secretário do Tesouro Nacional, Daniel Cardoso Leal, afirmou que as medidas de contenção de preço dos combustíveis foram o que impediu o governo de fechar 2026 com superávit primário. Segundo ele, sem essas medidas o resultado do ano seria positivo.',
        'As medidas começaram em março de 2026 e foram ampliadas e prorrogadas depois. Elas combinam subvenções, que são pagamentos do governo para que o preço final não suba, e desonerações tributárias, que reduzem impostos. Abrangem diesel, gasolina e etanol.',
        'Até 27/12, as subvenções pagas somavam R$ 52,1 bilhões. Esse valor equivale a 89% da dotação orçamentária atualizada para o tema, de R$ 58,4 bilhões. O diesel ficou com 93% dos pagamentos.',
      ],
      table: {
        caption: 'Subvenções e resultado primário em 2026',
        columns: ['Indicador', 'Valor'],
        rows: [
          ['Subvenções pagas até 27/12', 'R$ 52,1 bi'],
          ['Déficit primário de janeiro a novembro', 'R$ 47 bi'],
          ['Déficit primário em 12 meses', 'R$ 23,8 bi'],
        ],
      },
    },
    {
      heading: 'O que isso significa nas contas do governo',
      image: {
        src: '/images/news/subvencoes-aos-combustiveis-somam-r-52-1-bi-e-tesouro-fala-em-retirada-futura-detalhe.jpg',
        alt: 'Painel de uma bomba de combustível mostrando valor a pagar, litros e preço por litro.',
        caption:
          'Painel de bomba em posto de Brasília. Foto de arquivo ilustra o abastecimento, não os preços atuais.',
        credit: 'Foto: Edilson Rodrigues/Agência Senado',
        license: 'CC BY 2.0',
        sourceUrl: 'https://www.flickr.com/photos/agenciasenado/52295092238/',
      },
      paragraphs: [
        'De janeiro a novembro, o Governo Central acumula déficit primário de R$ 47 bilhões. Em 12 meses, o déficit é de R$ 23,8 bilhões, o que corresponde a 0,18% do PIB. O resultado primário é a diferença entre o que o governo arrecada e o que gasta, sem contar os juros da dívida.',
        'Uma conta simples, feita pelo PortalFina com os números divulgados: as subvenções pagas até 27/12 (R$ 52,1 bilhões) superam o déficit acumulado até novembro (R$ 47 bilhões) em R$ 5,1 bilhões. Não é a conta oficial do Tesouro, que também considera as desonerações e o calendário de pagamentos, mas ajuda a entender o peso do tema.',
        'Leal também citou o déficit estrutural, que desconsidera efeitos pontuais da economia. Segundo ele, o indicador caiu de algo próximo ou acima de 2% do PIB para cerca de 0,5% do PIB.',
      ],
    },
    {
      heading: 'O que muda para o motorista e quando pode mudar',
      paragraphs: [
        'Por enquanto, o preço nos postos segue com o efeito das medidas. Leal disse que, em algum momento, será necessário pensar em retirar os subsídios ou subvenções aos combustíveis, mas não indicou data.',
        'Segundo a Agência Brasil, a decisão ficará com a futura equipe econômica. O ministro do Planejamento, Bruno Moretti, já havia condicionado a redução das medidas à melhora do mercado internacional de petróleo.',
        'Na prática, quem abastece com frequência deve acompanhar três pontos: a renovação ou o fim das medidas, o preço do petróleo no mercado internacional e o preço médio levantado pela ANP nos postos. Retirar a subvenção sem queda do petróleo tende a pressionar o preço final, principalmente do diesel, que também afeta o frete e os alimentos.',
      ],
    },
    {
      heading: 'Como conferir a parcela da verba já usada',
      paragraphs: [
        'A conta pode ser feita na calculadora de porcentagem. Dividindo R$ 52,1 bilhões por R$ 58,4 bilhões, o resultado é cerca de 89%, o mesmo número citado pelo Tesouro.',
        'A diferença que ainda resta na dotação é de R$ 6,3 bilhões (R$ 58,4 bilhões menos R$ 52,1 bilhões). Esse saldo é um cálculo do PortalFina e não significa que o governo vá gastar tudo, nem que a verba será suficiente caso as medidas sejam prorrogadas.',
        'O Tesouro deve divulgar o resultado fechado de 2026 em janeiro de 2027. Esse número mostrará o tamanho final das subvenções no ano.',
      ],
    },
  ],
  faq: [
    {
      question: 'O que são as subvenções aos combustíveis?',
      answer:
        'São pagamentos do governo federal para segurar o preço final dos combustíveis. Em 2026, somavam R$ 52,1 bilhões até 27/12, segundo o Tesouro.',
    },
    {
      question: 'O preço dos combustíveis vai subir por causa disso?',
      answer:
        'Não há decisão de retirar as medidas e nenhuma data foi definida. O Tesouro apenas afirmou que, em algum momento, será necessário pensar nessa retirada.',
    },
    {
      question: 'Quem decide o fim das subvenções?',
      answer:
        'Segundo o secretário do Tesouro, a decisão caberá à futura equipe econômica. O Planejamento já condicionou a redução à melhora do mercado internacional de petróleo.',
    },
  ],
  sources: [
    {
      label:
        'Agência Brasil: Subsídios aos combustíveis impediram superávit em 2026, diz Tesouro',
      url: 'https://agenciabrasil.ebc.com.br/economia/noticia/2026-12/subsidios-aos-combustiveis-impediram-superavit-em-2026-diz-tesouro',
    },
    {
      label: 'Agência Brasil: Déficit do Governo Central cai 55% em novembro',
      url: 'https://agenciabrasil.ebc.com.br/economia/noticia/2026-12/deficit-do-governo-central-cai-55-em-novembro',
    },
    {
      label: 'Tesouro Nacional: Resultado do Tesouro Nacional (RTN)',
      url: 'https://www.gov.br/tesouronacional/pt-br/estatisticas-fiscais-e-planejamento/resultado-do-tesouro-nacional-rtn',
    },
  ],
} as const satisfies NewsDocument;
