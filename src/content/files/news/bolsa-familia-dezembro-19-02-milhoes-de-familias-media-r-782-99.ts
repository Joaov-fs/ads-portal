import type { NewsDocument } from '../../types';

export const newsBolsaFamiliaDezembroNumeros = {
  kind: 'news',
  slug: 'bolsa-familia-dezembro-19-02-milhoes-de-familias-media-r-782-99',
  title:
    'Bolsa Família chega a 19,02 milhões de famílias em dezembro, com média de R$ 782,99',
  description:
    'Pagamento de dezembro foi liberado em 10/12 para todos os finais de NIS. Veja o valor médio, os números por região e como conferir sua parcela.',
  category: 'beneficios',
  coverImage: {
    src: '/images/news/bolsa-familia-dezembro-19-02-milhoes-de-familias-media-r-782-99.jpg',
    alt: 'Documento com os números do Bolsa Família de dezembro, celular com o valor médio, calendário com o dia 10 e moedas.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'sara-souza',
  publishedAt: '2026-12-10',
  updatedAt: '2026-12-10',
  tags: ['bolsa-familia', 'beneficios', 'caixa', 'nis'],
  featuredCalculators: ['bolsa-familia'],
  highlights: [
    {
      value: 'R$ 782,99',
      label: 'Benefício médio de dezembro',
      note: 'Média por família.',
    },
    {
      value: '19,02 mi',
      label: 'Famílias atendidas',
      note: 'Cerca de 48,8 milhões de pessoas.',
    },
    {
      value: 'R$ 14,8 bi',
      label: 'Investimento federal no mês',
      note: 'Total da folha de dezembro.',
    },
  ],
  sections: [
    {
      heading: 'Os números do Bolsa Família em dezembro',
      paragraphs: [
        'O Bolsa Família atende 19,02 milhões de famílias em dezembro, o equivalente a 48,8 milhões de pessoas. O benefício médio é de R$ 782,99 por família, com investimento federal de R$ 14,8 bilhões.',
        'Diferente do calendário tradicional, escalonado pelo final do Número de Identificação Social (NIS), o dinheiro de dezembro ficou disponível para todos em 10/12. Segundo o governo, a mudança de datas não altera o valor dos benefícios nem gera gasto adicional.',
        'Em relação a novembro, quando o programa teve cerca de 19,07 milhões de famílias e média de R$ 783,63, são aproximadamente 50 mil famílias a menos e R$ 0,64 a menos na média.',
      ],
    },
    {
      heading: 'Quanto cada região recebe em média',
      image: {
        src: '/images/news/bolsa-familia-dezembro-19-02-milhoes-de-familias-media-r-782-99-detalhe.jpg',
        alt: 'Detalhe do documento com as famílias atendidas, o valor médio e a data de pagamento.',
        caption:
          'Números da folha de dezembro do Bolsa Família, em ilustração do PortalFina.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'O Nordeste concentra o maior número de famílias, 8,87 milhões, seguido por Sudeste, Norte, Sul e Centro-Oeste. A maior média é a do Norte, de R$ 815,55.',
      ],
      table: {
        caption: 'Bolsa Família em dezembro de 2026, por região',
        columns: ['Região', 'Famílias', 'Benefício médio'],
        rows: [
          ['Nordeste', '8,87 milhões', 'R$ 777,15'],
          ['Sudeste', '5,37 milhões', 'R$ 776,40'],
          ['Norte', '2,47 milhões', 'R$ 815,55'],
          ['Sul', '1,29 milhão', 'R$ 776,92'],
          ['Centro-Oeste', 'mais de 1 milhão', 'R$ 797,17'],
        ],
      },
    },
    {
      heading: 'Como se calcula o valor da sua parcela',
      paragraphs: [
        'A média não é o valor que cada família recebe. Desde outubro, o programa tem piso de R$ 691 por família, e os valores por integrante dependem da composição da casa: R$ 164 do Benefício de Renda de Cidadania por pessoa, R$ 173 por criança de 0 a 6 anos e R$ 58 de adicional por gestante, nutriz ou jovem de 7 a 18 anos incompletos.',
        'Exemplo: uma família com dois adultos, uma criança de 4 anos e um jovem de 10 anos soma R$ 656 de Renda de Cidadania (4 x R$ 164), mais R$ 35 de Benefício Complementar para chegar ao piso de R$ 691. Depois entram R$ 173 pela criança menor e R$ 58 pelo jovem, total de R$ 922. O valor real aparece no extrato.',
        'Para planejar o mês: quem recebe a média de R$ 782,99 em 10/12 e quer que o dinheiro cubra os 22 dias até 31/12, contando as duas datas, tem cerca de R$ 35,59 por dia.',
      ],
    },
    {
      heading: 'Como consultar e movimentar sem fila',
      paragraphs: [
        'Pelo Caixa Tem ou pelo aplicativo Bolsa Família, é possível ver o valor e a data, pagar contas e fazer Pix. Com o cartão do programa, dá para comprar no débito e sacar em lotéricas, correspondentes Caixa Aqui, caixas eletrônicos e agências.',
        'Se a parcela não aparecer ou vier diferente do esperado, confira o extrato e procure o setor do Cadastro Único do seu município para verificar se há pendência ou bloqueio. Desconfie de mensagens que pedem senha, código ou pagamento para liberar o benefício.',
        'Como o pagamento caiu de uma vez, muita gente terá um intervalo maior até a parcela de janeiro. Separe primeiro aluguel, gás, luz e comida, e deixe as compras de fim de ano para o que sobrar.',
      ],
    },
  ],
  faq: [
    {
      question: 'Todas as famílias recebem R$ 782,99?',
      answer:
        'Não. É a média. O valor depende da composição de cada família, com piso de R$ 691.',
    },
    {
      question: 'Preciso esperar a data do meu NIS em dezembro?',
      answer:
        'Não. O dinheiro de dezembro ficou disponível em 10/12 para todos os finais de NIS.',
    },
  ],
  sources: [
    {
      label: 'MDS: Bolsa Família chega a 19,02 milhões de famílias em dezembro',
      url: 'https://www.gov.br/mds/pt-br/noticias-e-conteudos/Noticias/2026/bolsa-familia-chega-a-19-02-milhoes-de-familias-em-dezembro',
    },
    {
      label:
        'Agência Gov: Bolsa Família chega a 19,02 milhões de famílias em dezembro',
      url: 'https://agenciagov.ebc.com.br/noticias/202612/bolsa-familia-chega-a-19-02-milhoes-de-familias-em-dezembro',
    },
  ],
} as const satisfies NewsDocument;
