import type { NewsDocument } from '../../types';

export const newsAnvisaOzivyGlinovySemaglutida = {
  kind: 'news',
  slug: 'anvisa-aprova-ozivy-e-glinovy-duas-novas-canetas-de-semaglutida',
  title:
    'Anvisa aprova Ozivy e Glinovy, duas novas canetas de semaglutida: uma para obesidade e outra para diabetes',
  description:
    'A Anvisa registrou o Ozivy, da EMS, para controle de peso e o Glinovy, da Libbs, para diabetes tipo 2. Preço e chegada às farmácias ainda não saíram.',
  category: 'brasil',
  coverImage: {
    src: '/images/news/anvisa-aprova-ozivy-e-glinovy-duas-novas-canetas-de-semaglutida.jpg',
    alt: 'Ficha de novos registros da Anvisa com Ozivy para controle de peso e Glinovy para diabetes tipo 2, ao lado de duas canetas injetoras.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'sara-souza',
  publishedAt: '2026-12-07',
  updatedAt: '2026-12-07',
  tags: ['anvisa', 'semaglutida', 'saude', 'obesidade', 'diabetes'],
  featuredCalculators: ['porcentagem'],
  highlights: [
    {
      value: '2',
      label: 'Novas canetas de semaglutida',
      note: 'Ozivy (EMS) e Glinovy (Libbs).',
    },
    {
      value: '2,4 mg',
      label: 'Maior dose do Ozivy',
      note: 'Também há apresentação de 1,7 mg.',
    },
    {
      value: '4.779',
      label: 'Resolução-RE do Ozivy',
      note: 'A do Glinovy é a 4.793.',
    },
  ],
  sections: [
    {
      heading: 'O que a Anvisa aprovou',
      paragraphs: [
        'A Anvisa publicou no Diário Oficial da União, em 7 de dezembro, dois novos registros de medicamentos com semaglutida, as Resoluções-RE 4.779 e 4.793, ambas de 4 de dezembro. A semaglutida é um agonista do receptor de GLP-1, usado no controle do peso e no tratamento do diabetes tipo 2.',
        'O primeiro é o Ozivy, da EMS, com registro novo para obesidade. A EMS já tinha o Ozivy registrado para diabetes. A Anvisa o apresenta como o primeiro medicamento fabricado no Brasil autorizado para controle de peso. Ele foi desenvolvido por comparabilidade ao Wegovy, e o insumo farmacêutico ativo vem da China. As apresentações para obesidade são de 1,7 mg e 2,4 mg.',
        'O segundo é o Glinovy, da Libbs, indicado para diabetes tipo 2. Ele será produzido pela Onesource Specialty Pharma, na Índia.',
      ],
      table: {
        caption: 'Os dois registros publicados em 7/12',
        columns: ['Produto', 'Laboratório', 'Indicação', 'Resolução-RE'],
        rows: [
          ['Ozivy', 'EMS', 'Obesidade (controle de peso)', '4.779'],
          ['Glinovy', 'Libbs', 'Diabetes tipo 2', '4.793'],
        ],
      },
    },
    {
      heading: 'O que muda para o paciente',
      image: {
        src: '/images/news/anvisa-aprova-ozivy-e-glinovy-duas-novas-canetas-de-semaglutida-detalhe.jpg',
        alt: 'Detalhe da ficha de novos registros da Anvisa com Ozivy, Glinovy, semaglutida e as resoluções 4.779 e 4.793.',
        caption:
          'Os dois registros de semaglutida publicados em 7 de dezembro de 2026.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'Por enquanto, a mudança é de oferta: há mais duas opções de semaglutida registradas no Brasil. A fabricante do Ozivy ainda não detalhou preço nem a data de chegada às farmácias, e o Glinovy também não tem preço ou previsão divulgados.',
        'O uso deve seguir a bula e ocorrer com prescrição e acompanhamento médico. A dose, a indicação e a troca de um produto por outro dependem de avaliação do médico, e quem usa uma caneta hoje não deve trocar por conta própria.',
        'Registro na Anvisa não significa que o produto já está à venda. Até a chegada às farmácias, desconfie de anúncios de canetas com esses nomes em redes sociais e de vendedores sem farmácia ou CNPJ conhecido.',
      ],
    },
    {
      heading: 'Como conferir se uma caneta é regular',
      paragraphs: [
        'Para saber se um medicamento tem registro, o leitor pode consultar o nome na página de consulta de produtos da Anvisa e comparar com o número do registro na caixa. Produto sem registro não pode ser vendido nem divulgado.',
        'Compre só em farmácias e drogarias com endereço e CNPJ identificáveis, guarde a nota fiscal e a receita, e pergunte ao médico ou ao farmacêutico sobre a conservação da caneta, que costuma ter regras de temperatura na bula.',
      ],
    },
  ],
  faq: [
    {
      question: 'O Ozivy já está à venda nas farmácias?',
      answer:
        'Não há data de chegada divulgada. A fabricante ainda não detalhou preço nem previsão para as novas apresentações.',
    },
    {
      question: 'Posso trocar minha caneta atual por uma delas?',
      answer:
        'Só com orientação médica. A escolha do medicamento e da dose depende de avaliação individual e da bula.',
    },
    {
      question: 'O Glinovy serve para emagrecer?',
      answer:
        'Não. O registro do Glinovy é para diabetes tipo 2. A indicação para controle de peso foi aprovada para o Ozivy.',
    },
  ],
  sources: [
    {
      label: 'Agência Brasil: Anvisa aprova duas novas canetas emagrecedoras',
      url: 'https://agenciabrasil.ebc.com.br/saude/noticia/2026-12/anvisa-aprova-duas-novas-canetas-emagrecedoras',
    },
    {
      label:
        'CNN Brasil: Anvisa aprova canetas de semaglutida para obesidade e diabete',
      url: 'https://www.cnnbrasil.com.br/saude/anvisa-aprova-canetas-de-semaglutida-para-obesidade-e-diabete/',
    },
    { label: 'Anvisa', url: 'https://www.gov.br/anvisa/pt-br' },
  ],
} as const satisfies NewsDocument;
