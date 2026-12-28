import type { NewsDocument } from '../../types';

export const newsFocus28Dezembro2026 = {
  kind: 'news',
  slug: 'focus-28-dezembro-ultimo-focus-de-2026-ipca-5-21-pib-de-2026-cai-a-1-67-e-selic-de-2027-fica-em-12-75',
  title:
    'Último Focus de 2026: IPCA do ano sobe a 5,21%, PIB de 2026 cai a 1,67% e Selic de 2027 fica em 12,75%',
  description:
    'O Focus de 28/12 elevou o IPCA de 2026 para 5,21% e cortou o PIB de 2026 para 1,67%; a Selic esperada para 2027 seguiu em 12,75%.',
  category: 'mercado',
  coverImage: {
    src: '/images/news/focus-28-dezembro-ultimo-focus-de-2026-ipca-5-21-pib-de-2026-cai-a-1-67-e-selic-de-2027-fica-em-12-75-foto.jpg',
    alt: 'Fachada do edifício-sede do Banco Central do Brasil, em Brasília, com céu nublado.',
    credit: 'Foto: Leonardo Sá/Agência Senado',
    license: 'CC BY 2.0',
    sourceUrl: 'https://www.flickr.com/photos/agenciasenado/51829086929/',
  },
  authorId: 'sara-souza',
  publishedAt: '2026-12-28',
  updatedAt: '2026-12-28',
  tags: ['focus', 'selic', 'ipca', 'dolar', 'inflacao', 'juros', 'pib'],
  featuredCalculators: ['porcentagem', 'cdb-liquido', 'cdi'],
  inOneMinute: {
    whatHappened:
      'O Banco Central divulgou em 28/12 o último boletim Focus de 2026, e o mercado elevou a inflação do ano e reduziu o crescimento esperado.',
    whatChangesForYou:
      'Juros altos por mais tempo: a renda fixa segue rendendo bem, e o crédito e o financiamento continuam caros para quem precisa de empréstimo.',
    whatComesNext:
      'O próximo Focus sai em 4/1/2027, e o IBGE divulga o IPCA fechado de 2026 em janeiro, o número que vai mostrar se a projeção se confirmou.',
  },
  highlights: [
    {
      value: '81',
      label: 'projeções de Selic em 5 dias',
      note: 'Número de estimativas atualizadas que formam a mediana.',
    },
    {
      value: '7 semanas',
      label: 'IPCA de 2029 parado',
      note: 'A projeção segue em 4,00%.',
    },
    {
      value: '1,00 p.p.',
      label: 'Queda esperada da Selic',
      note: 'Da taxa atual de 13,75% para a mediana de 2027.',
    },
  ],
  sections: [
    {
      heading: 'O que mudou no último Focus do ano',
      paragraphs: [
        'O boletim Focus, pesquisa semanal do Banco Central com as projeções de instituições financeiras, foi divulgado na segunda-feira, 28 de dezembro, o último de 2026. A mediana para o IPCA de 2026 subiu de 5,20% para 5,21%, e a de 2028, de 4,07% para 4,10%, a segunda alta seguida. A de 2027 ficou parada em 5,38%.',
        'O PIB de 2026 foi reduzido de 1,69% para 1,67%, a segunda queda seguida, e o de 2027 permaneceu em 0,60%. A Selic esperada para o fim de 2027 seguiu em 12,75% ao ano, enquanto a taxa em vigor, definida pelo Copom em dezembro, é de 13,75%.',
        'No câmbio, o dólar esperado para o fim de 2026 ficou em R$ 5,68, e o de 2027, em R$ 5,55, praticamente sem alteração em relação ao boletim de 21/12.',
      ],
      table: {
        caption: 'Projeções do boletim Focus (mediana)',
        columns: ['Indicador', 'Focus de 21/12', 'Focus de 28/12'],
        rows: [
          ['IPCA de 2026', '5,20%', '5,21%'],
          ['IPCA de 2027', '5,38%', '5,38%'],
          ['IPCA de 2028', '4,07%', '4,10%'],
          ['PIB de 2026', '1,69%', '1,67%'],
          ['PIB de 2027', '0,60%', '0,60%'],
          ['Selic no fim de 2027', '12,75%', '12,75%'],
          ['Dólar no fim de 2026', 'R$ 5,68', 'R$ 5,68'],
          ['Dólar no fim de 2027', 'R$ 5,55', 'R$ 5,55'],
        ],
      },
    },
    {
      heading: 'Inflação acima da meta e economia mais fraca',
      image: {
        src: '/images/news/focus-28-dezembro-ultimo-focus-de-2026-ipca-5-21-pib-de-2026-cai-a-1-67-e-selic-de-2027-fica-em-12-75-detalhe.jpg',
        alt: 'Entrada do edifício-sede do Banco Central do Brasil, em Brasília, vista da rua.',
        caption:
          'Sede do Banco Central, em Brasília, responsável pelo boletim Focus e pela condução da Selic (foto de 2021).',
        credit: 'Foto: Leonardo Sá/Agência Senado',
        license: 'CC BY 2.0',
        sourceUrl: 'https://www.flickr.com/photos/agenciasenado/51829466485/',
      },
      paragraphs: [
        'A projeção do IPCA de 2026, de 5,21%, segue acima do teto da meta de inflação, de 4,5%. Para 2027, o mercado espera 5,38%, também acima do teto, e só em 2028 a estimativa volta para perto da meta, em 4,10%.',
        'O crescimento é o outro lado: a economia de 2026 deve avançar 1,67%, e a de 2027, apenas 0,60%. Inflação alta com crescimento baixo costuma manter a Selic elevada por mais tempo, o que encarece financiamentos e cartão e sustenta o rendimento da renda fixa.',
        'O Focus é uma pesquisa de expectativas, não uma decisão. Quem define a Selic é o Copom, e as projeções podem mudar a cada segunda-feira.',
      ],
    },
    {
      heading: 'Quanto isso muda no seu bolso',
      paragraphs: [
        'Na inflação, uma cesta de R$ 1.000 em 2026 passa a custar R$ 1.052,10 com IPCA de 5,21%, e em 2027 chegaria a R$ 1.053,80 com IPCA de 5,38%.',
        'No câmbio, US$ 1.000 no fim de 2026 custariam R$ 5.680, o mesmo valor da semana anterior.',
        'Na renda fixa, com a Selic em 12,75% no fim de 2027 e o CDI cerca de 0,10 ponto abaixo, um CDB a 100% do CDI rende cerca de R$ 1.043,63 líquidos em 12 meses a cada R$ 10.000, já descontado o IR de 17,5%, alíquota de prazos acima de 360 dias.',
        'Os cálculos são simplificados, com um ano fechado e juros simples, só para comparar cenários. Para o seu caso, use a calculadora de CDB líquido.',
      ],
      table: {
        caption: 'Exemplos em reais com as projeções do Focus de 28/12',
        columns: ['Exemplo', 'Resultado'],
        rows: [
          ['Cesta de R$ 1.000 com IPCA de 2026', 'R$ 1.052,10'],
          ['Cesta de R$ 1.000 com IPCA de 2027', 'R$ 1.053,80'],
          ['US$ 1.000 no fim de 2026', 'R$ 5.680'],
          ['CDB a 100% do CDI, R$ 10.000 em 12 meses (líquido)', 'R$ 1.043,63'],
        ],
      },
    },
  ],
  faq: [
    {
      question: 'O Focus define a taxa Selic?',
      answer:
        'Não. O Focus reúne o que as instituições esperam. Quem decide a Selic é o Copom, que se reúne a cada 45 dias aproximadamente.',
    },
    {
      question: 'Quando sai o próximo Focus?',
      answer:
        'O próximo boletim sai na segunda-feira, 4/1/2027, o primeiro do novo ano, com as projeções atualizadas.',
    },
    {
      question: 'Preciso mudar meu investimento por causa do Focus?',
      answer:
        'A Selic esperada para 2027 não mudou nesta semana. Para a reserva de emergência, o mais importante é ter liquidez diária e comparar o rendimento líquido.',
    },
  ],
  sources: [
    {
      label: 'Banco Central do Brasil: boletim Focus',
      url: 'https://www.bcb.gov.br/publicacoes/focus',
    },
    {
      label: 'Canal Rural: Focus mantém projeção da Selic de 2027 em 12,75%',
      url: 'https://www.canalrural.com.br/economia/focus-mantem-projecao-da-selic-de-2027-em-1275/',
    },
    {
      label:
        'Ativo Virtual: Focus eleva IPCA de 2028 a 4,10% e corta PIB de 2026 a 1,67%',
      url: 'https://www.ativovirtual.com.br/avnews/artigos/focus-eleva-ipca-de-2028-a-410-e-corta-pib-de-2026-a-167',
    },
  ],
} as const satisfies NewsDocument;
