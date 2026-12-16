import type { NewsDocument } from '../../types';

export const newsSistemaPagamentosMarcoLegalSancao = {
  kind: 'news',
  slug: 'sistema-de-pagamentos-marco-legal-pl-2926-vai-a-sancao',
  title:
    'Senado aprova novo marco do sistema de pagamentos e texto vai à sanção',
  description:
    'PL 2.926/2023 reforça a proteção das garantias e exige plano de recuperação de quem liquida pagamentos e ativos. Texto aguarda a sanção.',
  category: 'financas',
  coverImage: {
    src: '/images/news/sistema-de-pagamentos-marco-legal-pl-2926-vai-a-sancao.jpg',
    alt: 'Documento do projeto sobre o sistema de pagamentos ao lado de cartão, celular e moedas.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'thales-xavier',
  publishedAt: '2026-12-16',
  updatedAt: '2026-12-16',
  tags: ['bancos', 'pagamentos', 'banco-central', 'investimentos'],
  featuredCalculators: ['cdb-liquido', 'tesouro-selic'],
  highlights: [
    {
      value: 'Sanção',
      label: 'Próximo passo do PL 2.926/2023',
      note: 'O Senado aprovou o texto em 15/12.',
    },
    {
      value: '15/12',
      label: 'Data da votação no plenário',
      note: 'O projeto é de autoria do Poder Executivo.',
    },
    {
      value: 'Lei 10.214',
      label: 'Regra de 2001 que será substituída',
      note: 'A nova lei consolida as normas do setor.',
    },
  ],
  sections: [
    {
      heading: 'O que o Senado aprovou',
      paragraphs: [
        'O plenário do Senado aprovou na terça-feira, 15/12, o PL 2.926/2023, que moderniza o Sistema de Pagamentos Brasileiro. O projeto foi enviado pelo Poder Executivo, teve parecer favorável do relator, senador Rogério Carvalho, nas comissões e segue agora para sanção presidencial.',
        'O texto trata das chamadas infraestruturas do mercado financeiro: as empresas e os sistemas que ficam nos bastidores de pagamentos, transferências e negociações de ativos. É por eles que o dinheiro e os títulos passam de uma parte para outra até a operação ser concluída.',
        'Pelo projeto, a lei de 2001 que hoje organiza esse sistema é revogada e as regras de funcionamento e fiscalização passam a ficar reunidas na nova norma, com as atribuições do Banco Central, da Comissão de Valores Mobiliários e do Conselho Monetário Nacional.',
      ],
    },
    {
      heading: 'O que muda na proteção do dinheiro em trânsito',
      image: {
        src: '/images/news/sistema-de-pagamentos-marco-legal-pl-2926-vai-a-sancao-detalhe.jpg',
        alt: 'Detalhe da ilustração com o quadro das principais regras do projeto.',
        caption:
          'Garantias ficam separadas e não podem ser usadas para outras dívidas.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'Um dos pontos centrais é o destino das garantias. Os bens e direitos entregues pelos participantes para assegurar as operações ficam separados do patrimônio deles. Não podem ser tomados pela Justiça para pagar outras dívidas e ficam fora de falência e de recuperação judicial.',
        'As próprias operadoras também poderão separar parte de seus bens e recursos, o chamado patrimônio de afetação, para garantir o cumprimento das obrigações. Essa parcela recebe a mesma blindagem.',
        'Veja um exemplo simples, com valores hipotéticos. Um participante deposita R$ 10 milhões como garantia de suas operações e, depois, passa a ser cobrado por outra dívida de R$ 3 milhões. Pela regra aprovada, o credor dessa outra dívida não pode alcançar os R$ 10 milhões reservados para as operações. A lógica é impedir que o problema de uma empresa trave a liquidação de quem está do outro lado.',
      ],
      table: {
        caption: 'Principais pontos do projeto',
        columns: ['Tema', 'O que prevê o texto'],
        rows: [
          ['Garantias', 'Separadas e fora de falência e recuperação judicial'],
          ['Plano de recuperação', 'Obrigatório e aprovado pelo Banco Central'],
          [
            'Perdas acima das garantias',
            'Regras para dividir entre participantes',
          ],
          ['Forma da empresa', 'Sociedade anônima'],
          [
            'Empresas estrangeiras',
            'Por controladas no Brasil, com aval do BC',
          ],
        ],
      },
    },
    {
      heading: 'O que as operadoras terão de cumprir',
      paragraphs: [
        'As empresas do setor terão de manter e atualizar um plano de recuperação financeira, aprovado pelo Banco Central, com as medidas a adotar em caso de dificuldade. O BC pode exigir que o plano seja colocado em prática. Se o patrimônio ficar abaixo do mínimo exigido, haverá limites para distribuir lucros e pagar administradores.',
        'Quando as garantias não forem suficientes para cobrir um prejuízo, o projeto prevê regras de divisão das perdas entre os participantes. As que já atuam no mercado terão de se adaptar e adotar a forma de sociedade anônima, dentro dos prazos previstos.',
        'O texto também cobra segurança, qualidade e proteção de dados, em especial os pessoais, e prevê a conexão entre sistemas para que a falta de integração não limite a concorrência.',
      ],
    },
    {
      heading: 'E para o cliente, muda algo agora?',
      paragraphs: [
        'No dia a dia, nada muda de imediato. Quem faz um Pix, paga com cartão ou compra um título de investimento continua usando os mesmos aplicativos e bancos. O projeto ainda não é lei: falta a sanção e a publicação, e parte das exigências dependerá de regulamentação e de prazos de adaptação.',
        'O efeito esperado é indireto, com um sistema mais preparado para atravessar a quebra de um participante sem interromper a conclusão das operações. A proposta não cria indenização nova para o consumidor e não substitui o Fundo Garantidor de Créditos, que segue regras próprias para depósitos e alguns investimentos.',
        'Para o seu planejamento, vale manter os cuidados de sempre: conferir se a instituição é autorizada pelo Banco Central, guardar comprovantes e entender qual proteção existe em cada aplicação antes de investir.',
      ],
    },
  ],
  faq: [
    {
      question: 'A nova regra já está valendo?',
      answer:
        'Não. O Senado aprovou o projeto em 15/12 e ele aguarda a sanção presidencial e a publicação.',
    },
    {
      question: 'O projeto muda o Pix ou o cartão?',
      answer:
        'O texto trata das empresas e dos sistemas que processam e liquidam operações. Ele não anuncia mudança no uso do Pix ou do cartão pelo cliente.',
    },
  ],
  sources: [
    {
      label:
        'Agência Senado: projeto que moderniza o Sistema de Pagamentos vai à sanção',
      url: 'https://www12.senado.leg.br/noticias/materias/2026/12/15/projeto-que-moderniza-sistema-de-pagamentos-brasileiro-vai-a-sancao',
    },
    {
      label:
        'Agência Senado: novas regras para infraestruturas do mercado financeiro',
      url: 'https://www12.senado.leg.br/noticias/materias/2026/12/09/vao-a-plenario-novas-regras-para-infraestruturas-do-mercado-financeiro',
    },
    {
      label: 'Rádio Senado: plenário aprova novas regras para o sistema',
      url: 'https://www12.senado.leg.br/radio/1/noticia/2026/12/15/plenario-aprova-novas-regras-para-sistema-de-pagamentos-brasileiro',
    },
  ],
} as const satisfies NewsDocument;
