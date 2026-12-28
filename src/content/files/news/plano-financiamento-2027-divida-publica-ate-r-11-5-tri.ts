import type { NewsDocument } from '../../types';

export const newsPlanoFinanciamento2027Divida = {
  kind: 'news',
  slug: 'plano-financiamento-2027-divida-publica-ate-r-11-5-tri',
  title:
    'Tesouro projeta dívida pública de até R$ 11,5 trilhões em 2027 e quer reduzir peso da Selic',
  description:
    'Plano Anual de Financiamento 2027 prevê dívida de R$ 10,9 a R$ 11,5 trilhões no fim do ano e menos papéis ligados à Selic. Veja o efeito no Tesouro Direto.',
  category: 'mercado',
  coverImage: {
    src: '/images/news/plano-financiamento-2027-divida-publica-ate-r-11-5-tri-foto.jpg',
    alt: 'Letreiro do Ministério da Fazenda na fachada do prédio, em Brasília.',
    caption: 'O Ministério da Fazenda, onde fica o Tesouro Nacional.',
    credit: 'Foto: Marcos Oliveira/Agência Senado',
    license: 'CC BY 2.0',
    sourceUrl: 'https://www.flickr.com/photos/agenciasenado/37172079345/',
  },
  authorId: 'pedro-bueno-salvador',
  publishedAt: '2026-12-20',
  updatedAt: '2026-12-20',
  tags: [
    'divida-publica',
    'tesouro-nacional',
    'selic',
    'tesouro-direto',
    'paf',
  ],
  featuredCalculators: ['tesouro-selic', 'cdb-x-poupanca'],
  inOneMinute: {
    whatHappened:
      'O Tesouro divulgou o plano de financiamento de 2027, com a dívida pública federal crescendo e uma fatia um pouco menor de títulos ligados à Selic.',
    whatChangesForYou:
      'Nada muda de imediato no seu Tesouro Direto. A direção é ofertar mais prefixados e títulos ligados à inflação, mas as taxas continuam variando todo dia.',
    whatComesNext:
      'As ofertas de títulos ao longo de 2027 vão mostrar se o plano está sendo cumprido. Compare o retorno líquido antes de escolher um título.',
  },
  highlights: [
    {
      value: 'R$ 9,896 tri',
      label: 'Dívida projetada para o fim de 2026',
      note: 'Dentro da faixa do plano deste ano.',
    },
    {
      value: '3,7 a 4,1 anos',
      label: 'Prazo médio em 2027',
      note: 'Em 2026 a projeção é de 3,9 anos.',
    },
    {
      value: 'R$ 1,217 tri',
      label: 'Reserva de caixa do Tesouro',
      note: 'Cobre 6,6 meses de vencimentos internos.',
    },
  ],
  sections: [
    {
      heading: 'O que o Tesouro divulgou na sexta-feira (18/12)',
      paragraphs: [
        'O Tesouro Nacional apresentou em 18/12 o Plano Anual de Financiamento (PAF) de 2027, o documento que diz quanto o governo pretende dever no fim do ano e de que forma vai se financiar. A dívida pública federal está acima de R$ 9,5 trilhões, patamar recorde, e a projeção para o fim de 2026 é de R$ 9,896 trilhões, dentro da faixa original do plano deste ano, que ia de R$ 9,3 a R$ 10,3 trilhões.',
        'Para o fim de 2027, a faixa prevista é de R$ 10,9 trilhões a R$ 11,5 trilhões. Segundo a reportagem da Agência Brasil, o plano passou a ser divulgado em dezembro do ano anterior, e não mais no fim de janeiro.',
        'Pelas contas do portal, o aumento esperado em relação à projeção de 2026 vai de cerca de R$ 1,0 trilhão (R$ 10,9 tri menos R$ 9,896 tri) a cerca de R$ 1,6 trilhão (R$ 11,5 tri menos R$ 9,896 tri). Em proporção, isso é uma alta de aproximadamente 10% a 16%.',
      ],
    },
    {
      heading: 'Menos papéis ligados à Selic: como fica a composição',
      image: {
        src: '/images/news/plano-financiamento-2027-divida-publica-ate-r-11-5-tri-detalhe.jpg',
        alt: 'Fachada do prédio do Ministério da Fazenda.',
        caption: 'Prédio do Ministério da Fazenda, em Brasília.',
        credit: 'Foto: Pillar Pedreira/Agência Senado',
        license: 'CC BY 2.0',
        sourceUrl: 'https://www.flickr.com/photos/agenciasenado/35452533486/',
      },
      paragraphs: [
        'O Tesouro pretende reduzir um pouco o peso dos títulos corrigidos pela taxa Selic. A faixa para 2027 é de 47% a 51% da dívida, contra projeção de 51,3% para o fim de 2026. Os papéis corrigidos pela inflação (IPCA) ficam entre 22% e 26%, os prefixados entre 22% e 26% e os atrelados ao câmbio entre 3% e 7%.',
        'A reportagem informa que os percentuais de 2026 não somam 100% e que os dados não incluem operações com futuros de dólar do Banco Central. Por isso, vale ler a tabela como a meta de cada faixa, e não como uma divisão fechada.',
      ],
      table: {
        caption:
          'Composição da dívida pública federal: projeção de 2026 e faixa de 2027',
        columns: ['Tipo de título', 'Projeção 2026', 'Faixa 2027'],
        rows: [
          ['Ligados à Selic', '51,3%', '47% a 51%'],
          ['Ligados ao IPCA', '23,1%', '22% a 26%'],
          ['Prefixados', '23,1%', '22% a 26%'],
          ['Ligados ao câmbio', '3,8%', '3% a 7%'],
        ],
      },
    },
    {
      heading: 'Prazo, vencimentos e reserva de caixa',
      paragraphs: [
        'O prazo médio da dívida, que indica em quantos anos em média os títulos vencem, deve ficar entre 3,7 e 4,1 anos no fim de 2027, contra 3,9 anos projetados para o fim de 2026. A parcela que vence nos próximos 12 meses deve cair de 20,1% para uma faixa de 15% a 19%.',
        'Segundo a reportagem, as reservas internacionais cobrem os vencimentos externos de 2027, de R$ 27,6 bilhões. Já a reserva de liquidez do Tesouro, de R$ 1,217 trilhão, cobre 6,6 meses de vencimentos da dívida interna. Em resumo, o plano busca reduzir o risco de o governo precisar rolar uma parcela grande da dívida de uma vez.',
      ],
    },
    {
      heading: 'O que isso muda para quem investe no Tesouro Direto',
      paragraphs: [
        'O plano é uma meta de gestão, não uma garantia de rentabilidade para quem compra títulos. A oferta de cada papel depende do mercado ao longo de 2027, e as taxas mudam todos os dias. Para o investidor, a informação útil é a direção: o Tesouro quer depender menos da Selic e pretende ampliar, dentro das faixas, a oferta de prefixados e títulos atrelados à inflação.',
        'Exemplo de conta: se a dívida de 2027 ficar no limite de R$ 10,9 trilhões e 47% estiver ligada à Selic, esse bloco seria de cerca de R$ 5,12 trilhões. Com R$ 11,5 trilhões e 51%, seria de cerca de R$ 5,87 trilhões. Ou seja, mesmo com a redução do percentual, o valor em reais ligado à Selic pode continuar alto, porque a dívida total cresce.',
        'Para comparar o retorno de um título pós-fixado com outras aplicações, use as calculadoras do portal. Nada disso é recomendação de investimento: a escolha depende do prazo, do objetivo e da tolerância a oscilações.',
      ],
    },
  ],
  faq: [
    {
      question: 'Quanto a dívida pública federal pode chegar em 2027?',
      answer:
        'O Plano Anual de Financiamento 2027 prevê dívida entre R$ 10,9 trilhões e R$ 11,5 trilhões no fim do ano. A projeção para o fim de 2026 é de R$ 9,896 trilhões.',
    },
    {
      question: 'O que é o Plano Anual de Financiamento (PAF)?',
      answer:
        'É o documento em que o Tesouro Nacional apresenta metas para o tamanho, a composição e o prazo da dívida pública federal no ano seguinte.',
    },
    {
      question: 'O plano muda a rentabilidade do meu Tesouro Direto?',
      answer:
        'Não diretamente. O plano indica a estratégia de emissão do Tesouro. A rentabilidade de cada título depende das taxas do dia da compra e do tipo de papel.',
    },
  ],
  sources: [
    {
      label:
        'Agência Brasil: Dívida Pública Federal pode alcançar até R$ 11,5 trilhões em 2027',
      url: 'https://agenciabrasil.ebc.com.br/economia/noticia/2026-12/divida-publica-federal-pode-alcancar-ate-r-115-trilhoes-em-2027',
    },
    {
      label: 'Tesouro Transparente: Plano Anual de Financiamento (PAF)',
      url: 'https://www.tesourotransparente.gov.br/publicacoes/plano-anual-de-financiamento-paf',
    },
  ],
} as const satisfies NewsDocument;
