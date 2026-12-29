import type { NewsDocument } from '../../types';

export const newsNotificacaoEletronicaMultas2027 = {
  kind: 'news',
  slug: 'notificacao-eletronica-de-multas-de-transito-vale-para-todo-o-pais-a-partir-de-1-1-2027-sne-cnh-do-brasil',
  title:
    'Multas de trânsito passam a ser notificadas pelo app CNH do Brasil a partir de 1º/1/2027',
  description:
    'A partir de 1º/1/2027, a notificação de multa de trânsito é eletrônica por padrão, pelo SNE. Veja quem entra, como desativar e o desconto de 40%.',
  category: 'brasil',
  coverImage: {
    src: '/images/news/notificacao-eletronica-de-multas-de-transito-vale-para-todo-o-pais-a-partir-de-1-1-2027-sne-cnh-do-brasil-foto.jpg',
    alt: 'Carro branco passando por um radar de velocidade instalado em poste de metal em uma avenida.',
    caption:
      'Radar de velocidade na Estrada Parque Taguatinga, no Distrito Federal.',
    credit: 'Foto: Edilson Rodrigues/Agência Senado',
    license: 'CC BY 2.0',
    sourceUrl: 'https://www.flickr.com/photos/agenciasenado/52294108807/',
  },
  authorId: 'pedro-bueno-salvador',
  publishedAt: '2026-12-29',
  updatedAt: '2026-12-29',
  tags: ['multas', 'transito', 'cnh', 'senatran', 'detran', 'notificacao'],
  featuredCalculators: ['salario-liquido'],
  inOneMinute: {
    whatHappened:
      'O governo federal, por meio da Senatran, passa a enviar por padrão pelo aplicativo as notificações de infração de todo o país, conforme a Lei 14.440/2022, a partir de 1º/1/2027.',
    whatChangesForYou:
      'Motorista e proprietário que ainda não estavam no Sistema de Notificação Eletrônica entram automaticamente e deixam de receber a multa pelos Correios. Quem quiser o papel precisa pedir a desativação.',
    whatComesNext:
      'Quem usa o app CNH do Brasil deve conferir o cadastro e as notificações a partir de janeiro, para não perder prazo de defesa nem de pagamento com desconto.',
  },
  highlights: [
    {
      value: '60%',
      label: 'Parte da multa paga com o desconto',
      note: 'Vale para quem reconhece a infração e abre mão de defesa e recurso.',
    },
    {
      value: 'R$ 78,09',
      label: 'Economia em uma multa de R$ 195,23',
      note: 'Diferença entre pagar o valor cheio e pagar com 40% de desconto.',
    },
  ],
  sections: [
    {
      heading: 'O que muda em 1º de janeiro de 2027',
      paragraphs: [
        'A partir de 1º/1/2027, as notificações de infração de trânsito passam a ser feitas prioritariamente por meio eletrônico, em todo o país, pelo Sistema de Notificação Eletrônica (SNE). A base é a Lei 14.440/2022, que alterou o artigo 282-A do Código de Trânsito Brasileiro. O envio postal continua possível em caráter excepcional, quando o proprietário ou condutor se manifesta de forma prévia e expressa, conforme a regulamentação do Contran.',
        'O sistema é coordenado pela Secretaria Nacional de Trânsito (Senatran), em parceria com o Serpro. A consulta é feita pelo aplicativo CNH do Brasil e pelo Portal de Serviços da Senatran.',
        'Na prática, quem recebia a multa em papel pelos Correios passa a ver a notificação no aplicativo, com os prazos e as opções de defesa ou pagamento.',
      ],
    },
    {
      heading: 'Quem entra automaticamente e como pedir o papel',
      image: {
        src: '/images/news/notificacao-eletronica-de-multas-de-transito-vale-para-todo-o-pais-a-partir-de-1-1-2027-sne-cnh-do-brasil-detalhe.jpg',
        alt: 'Radar de velocidade em poste de metal ao lado de um carro vermelho em movimento.',
        caption:
          'As infrações flagradas por radar também passam a ser notificadas pelo meio eletrônico.',
        credit: 'Foto: Edilson Rodrigues/Agência Senado',
        license: 'CC BY 2.0',
        sourceUrl: 'https://www.flickr.com/photos/agenciasenado/52294108717/',
      },
      paragraphs: [
        'A adesão ao SNE é automática para quem ainda não tinha se cadastrado, sem necessidade de pedir. Quem já usava o sistema continua recebendo por ele. Quem tinha cancelado a adesão mantém a situação anterior e segue recebendo pelos Correios, segundo as informações divulgadas por órgãos de trânsito estaduais e municipais.',
        'Quem prefere continuar recebendo a notificação em papel deve pedir a desativação do serviço eletrônico, pelo aplicativo CNH do Brasil ou pelo Portal de Serviços da Senatran. O histórico de notificações não se perde com a desativação, segundo o Detran do Espírito Santo.',
        'O Detran de Minas Gerais informa que quem não está no aplicativo CNH do Brasil continua recebendo a notificação física pelos Correios. Como as regras de cadastro podem variar por órgão autuador, vale conferir a situação no aplicativo antes de 1º de janeiro.',
      ],
    },
    {
      heading: 'Desconto de 40%: a conta e a condição',
      paragraphs: [
        'Quem reconhece a infração e abre mão de apresentar defesa prévia e recurso administrativo tem 40% de desconto no pagamento da multa, desde que pague dentro do prazo. Os demais infratores têm 20% de desconto até a data de vencimento, de acordo com o Detran de Minas Gerais. Cada multa tem seu prazo, que aparece na notificação.',
        'Exemplo com uma multa de R$ 195,23, valor usado só para a conta: com 40% de desconto, o pagamento fica em R$ 117,14 (60% do valor original). Com 20% de desconto, fica em R$ 156,18. Quem apresenta defesa ou recurso não tem o desconto de 40%.',
        'A decisão deve ser tomada com calma: abrir mão da defesa significa aceitar a infração, que também gera pontos na CNH quando a infração os prevê.',
      ],
      table: {
        caption:
          'Multa de R$ 195,23 com os descontos informados pelo Detran-MG',
        columns: ['Situação', 'Desconto', 'Valor a pagar'],
        rows: [
          ['Sem desconto', '0%', 'R$ 195,23'],
          [
            'Pagamento até o vencimento, sem renunciar à defesa',
            '20%',
            'R$ 156,18',
          ],
          [
            'Reconhece a infração e abre mão de defesa e recurso',
            '40%',
            'R$ 117,14',
          ],
        ],
      },
    },
    {
      heading: 'Cuidado com golpes e o que fazer agora',
      paragraphs: [
        'A Senatran alerta que nenhuma notificação de infração é enviada por WhatsApp ou SMS. Mensagens com link para pagar multa por esses canais devem ser tratadas como suspeitas. A consulta correta é pelo aplicativo CNH do Brasil, pelo Portal de Serviços da Senatran ou pelo site do Detran do estado.',
        'Antes de 1º de janeiro, vale abrir o aplicativo, conferir o cadastro, atualizar o e-mail e o telefone e decidir se prefere o meio eletrônico ou o papel.',
      ],
    },
  ],
  faq: [
    {
      question: 'Preciso me cadastrar no SNE para receber multa eletrônica?',
      answer:
        'Não. Quem ainda não estava cadastrado entra automaticamente a partir de 1º/1/2027, segundo os órgãos de trânsito. Quem quiser receber em papel pode pedir a desativação.',
    },
    {
      question: 'Como continuar recebendo a multa pelos Correios?',
      answer:
        'Peça a desativação do serviço eletrônico pelo aplicativo CNH do Brasil ou pelo Portal de Serviços da Senatran. Quem já havia cancelado a adesão mantém a situação anterior.',
    },
    {
      question: 'Multa pode chegar por WhatsApp ou SMS?',
      answer:
        'Não. A Senatran informa que nenhuma notificação de infração é enviada por WhatsApp ou SMS. Desconfie de links recebidos nesses canais.',
    },
  ],
  sources: [
    {
      label:
        'Agência de Notícias do Acre: Notificações de infrações de trânsito passam a ser eletrônicas a partir de janeiro de 2027',
      url: 'https://agencia.ac.gov.br/notificacoes-de-infracoes-de-transito-passam-a-ser-eletronicas-a-partir-de-janeiro-de-2027/',
    },
    {
      label:
        'Agência Minas: Notificações de autuações de trânsito do Detran-MG serão digitais a partir de 1/1/2027',
      url: 'https://www.agenciaminas.mg.gov.br/noticia/notificacoes-de-autuacoes-de-transito-do-detran-mg-serao-digitais-a-partir-de-112027',
    },
    {
      label:
        'Detran-ES: Notificações de trânsito serão automaticamente eletrônicas',
      url: 'https://detran.es.gov.br/notificacoes-de-transito-serao-automaticamente-eletronicas',
    },
    {
      label:
        'Prefeitura de Curitiba: Notificações de multas de trânsito passam a ser eletrônicas a partir de janeiro',
      url: 'https://www.curitiba.pr.gov.br/noticias/notificacoes-de-multas-de-transito-passam-a-ser-eletronicas-a-partir-de-janeiro/86576',
    },
  ],
} as const satisfies NewsDocument;
