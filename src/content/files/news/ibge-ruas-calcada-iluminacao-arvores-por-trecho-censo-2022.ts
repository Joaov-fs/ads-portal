import type { NewsDocument } from '../../types';

export const newsIbgeEntornoPorTrecho = {
  kind: 'news',
  slug: 'ibge-ruas-calcada-iluminacao-arvores-por-trecho-censo-2022',
  title:
    'IBGE libera consulta de calçada, iluminação e árvores por trecho de rua',
  description:
    'Dados do Censo 2022 agora podem ser vistos por lado de quadra. Veja os dez itens medidos, como consultar de graça e como usar antes de alugar.',
  category: 'brasil',
  coverImage: {
    src: '/images/news/ibge-ruas-calcada-iluminacao-arvores-por-trecho-censo-2022.jpg',
    alt: 'Ilustração com ficha sobre o entorno das ruas, mapa de um cruzamento com casas e árvores e uma lupa.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'pedro-bueno-salvador',
  publishedAt: '2026-12-16',
  updatedAt: '2026-12-16',
  tags: ['ibge', 'censo-2022', 'cidades', 'moradia', 'acessibilidade'],
  featuredCalculators: ['reajuste-aluguel', 'financiamento-sac-price'],
  highlights: [
    {
      value: '10 itens',
      label: 'Medidos no entorno das casas',
      note: 'De calçada a ponto de ônibus.',
    },
    {
      value: '174,2 mi',
      label: 'Moradores em setores pesquisados',
      note: '86,2% de 202,1 milhões.',
    },
    {
      value: '11,4 mi',
      label: 'Lados de quadra mapeados',
      note: 'Cada lado aparece separado.',
    },
  ],
  sections: [
    {
      heading: 'O que o IBGE liberou em 16/12',
      paragraphs: [
        'O Instituto Brasileiro de Geografia e Estatística (IBGE) passou a mostrar, em 16/12, as características do entorno das moradias por trecho de rua. A unidade usada é a face de quadra, ou seja, cada um dos lados de um quarteirão, como o pedaço de calçada que vai de uma esquina à outra.',
        'É a primeira vez que o resultado aparece nesse nível de detalhe na Plataforma Geográfica Interativa do instituto. Antes, o público encontrava esses números por município, por setor censitário e por favela.',
        'Os dados foram coletados no Censo 2022 por cerca de 30 mil recenseadores. Portanto, eles retratam a rua como ela estava naquele ano. Uma obra, um poste novo ou uma árvore plantada depois não aparecem.',
        'O IBGE classifica o produto como experimental, porque usa um método novo. Vale ler o resultado como uma boa primeira pista, e não como uma vistoria do endereço.',
      ],
    },
    {
      heading: 'Quais são os dez itens medidos',
      image: {
        src: '/images/news/ibge-ruas-calcada-iluminacao-arvores-por-trecho-censo-2022-detalhe.jpg',
        alt: 'Detalhe da ficha ilustrada com iluminação, calçada, rampa e arborização por trecho.',
        caption: 'Cada lado de quadra aparece com as próprias características.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'O levantamento reúne dez pontos que afetam o dia a dia de quem mora ou caminha pelo local. Na maior parte, a informação é sobre a existência do item, e não sobre a qualidade dele.',
        'A iluminação pública é um bom exemplo: a presença de um poste com luminária conta, mesmo que a lâmpada esteja queimada. Já o obstáculo na calçada é o item que registra um problema, algo que atrapalha a passagem.',
      ],
      table: {
        caption: 'O que dá para consultar em cada trecho',
        columns: ['Tema', 'Item medido'],
        rows: [
          ['Via', 'Capacidade de circulação e pavimentação'],
          ['Drenagem', 'Bueiro ou boca de lobo'],
          ['Segurança à noite', 'Iluminação pública'],
          [
            'Transporte',
            'Ponto de ônibus ou van e sinalização para bicicletas',
          ],
          ['Pedestre', 'Calçada e obstáculo na calçada'],
          ['Acessibilidade', 'Rampa para cadeirante'],
          ['Ambiente', 'Arborização'],
        ],
      },
    },
    {
      heading: 'Como consultar a sua rua',
      paragraphs: [
        'A consulta é gratuita e fica na Plataforma Geográfica Interativa do Censo 2022, no endereço indicado nas fontes ao fim desta matéria. Procure o município, aproxime o mapa até o bairro e selecione o lado da quadra que interessa.',
        'Além de ver no mapa, é possível baixar os arquivos em formato vetorial ou em tabela, opção útil para estudantes, associações de moradores e prefeituras.',
        'A cobertura tem limites. A pesquisa do entorno alcançou cerca de 340 mil setores censitários, onde viviam 174,2 milhões de pessoas, o equivalente a 86,2% dos 202,1 milhões de moradores de domicílios permanentes. Ficam de fora, portanto, cerca de 27,9 milhões de pessoas, e o seu endereço pode não ter informação.',
      ],
    },
    {
      heading: 'Para que isso serve na prática',
      paragraphs: [
        'Quem vai alugar ou comprar um imóvel em outro bairro pode olhar o mapa antes da visita e anotar o que conferir pessoalmente. Imagine uma família com um cadeirante que avalia um aluguel de R$ 1.800 por mês. São R$ 21.600 em um ano de contrato. Ver antes se o trecho tinha calçada e rampa em 2022 evita gastar tempo com um endereço que talvez não atenda.',
        'Depois do filtro inicial, visite o local de dia e à noite, teste o caminho até o ponto de ônibus e converse com vizinhos. O mapa não informa preço, violência, barulho nem risco de alagamento.',
        'Moradores também podem usar o resultado como ponto de partida para pedir melhorias à prefeitura. Junte o dado do IBGE com fotos atuais e o número do protocolo da reclamação, para mostrar que o problema continua.',
      ],
    },
  ],
  faq: [
    {
      question: 'Os dados são atuais?',
      answer:
        'Não. Eles foram coletados no Censo 2022 e não registram mudanças feitas depois.',
    },
    {
      question: 'Iluminação marcada no mapa quer dizer que a luz funciona?',
      answer:
        'Não. O levantamento registra a existência da iluminação, independentemente de funcionamento.',
    },
  ],
  sources: [
    {
      label:
        'IBGE: dados de calçadas, iluminação e arborização por trecho de rua',
      url: 'https://agenciadenoticias.ibge.gov.br/agencia-noticias/2012-agencia-de-noticias/noticias/49089-ibge-passa-a-divulgar-dados-de-calcadas-iluminacao-e-arborizacao-por-trecho-de-rua',
    },
    {
      label: 'Agência Brasil: como estão ruas, iluminação e arborização',
      url: 'https://agenciabrasil.ebc.com.br/meio-ambiente/noticia/2026-12/ibge-mostra-como-estao-ruas-iluminacao-e-arborizacao-no-seu-bairro',
    },
    {
      label: 'IBGE: mapa do entorno dos domicílios no Censo 2022',
      url: 'https://www.ibge.gov.br/apps/PUED/2022/',
    },
  ],
} as const satisfies NewsDocument;
