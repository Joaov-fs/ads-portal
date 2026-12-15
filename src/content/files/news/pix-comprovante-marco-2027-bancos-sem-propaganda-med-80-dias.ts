import type { NewsDocument } from '../../types';

export const newsPixComprovanteMarco2027 = {
  kind: 'news',
  slug: 'pix-comprovante-marco-2027-bancos-sem-propaganda-med-80-dias',
  title:
    'Pix muda em 1º/03/2027: comprovante sem propaganda, alerta de favorito e MED mais claro',
  description:
    'Regras do Banco Central valem a partir de 1º/03/2027: comprovante do Pix sem anúncio ou link, alerta se o favorito mudar e prazo do MED de 80 dias.',
  category: 'financas',
  coverImage: {
    src: '/images/news/pix-comprovante-marco-2027-bancos-sem-propaganda-med-80-dias.jpg',
    alt: 'Documento sobre as regras do Pix, calendário de março de 2027 com o dia 1 marcado e celular mostrando um comprovante sem anúncios.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'thales-xavier',
  publishedAt: '2026-12-15',
  updatedAt: '2026-12-15',
  tags: ['pix', 'med', 'golpes', 'banco-central', 'comprovante', 'financas'],
  featuredCalculators: ['contador-de-dias'],
  highlights: [
    {
      value: '1º/03/2027',
      label: 'Início das novas regras',
      note: 'Bancos têm até lá para adaptar os apps.',
    },
    {
      value: '80 dias',
      label: 'Prazo para pedir o MED',
      note: 'Contados da data da transação.',
    },
    {
      value: '11 dias',
      label: 'Resposta do banco',
      note: 'Para informar se a contestação foi aceita.',
    },
  ],
  sections: [
    {
      heading: 'O que muda no Pix a partir de 1º/03/2027',
      paragraphs: [
        'O Banco Central definiu que um pacote de regras de segurança do Pix começa a valer em 1º/03/2027. Até essa data, bancos e instituições de pagamento precisam adaptar seus aplicativos. As mudanças tratam de três pontos: o comprovante, o pedido de devolução em caso de golpe e os contatos favoritos.',
        'O comprovante do Pix não poderá mais trazer propaganda, publicidade, oferta comercial, hiperlink ou qualquer conteúdo sem relação com a transação. A regra busca dificultar golpes em que um link falso aparece num comprovante aparentemente legítimo.',
        'Nos contatos favoritos, a instituição deverá guardar a chave Pix usada na transação e avisar o usuário se a identificação do recebedor ligada a essa chave mudar. Na prática, quem paga sempre o mesmo contato passa a ser alertado se a chave for repassada para outra pessoa.',
      ],
    },
    {
      heading: 'MED: prazos continuam os mesmos, o pedido fica mais detalhado',
      image: {
        src: '/images/news/pix-comprovante-marco-2027-bancos-sem-propaganda-med-80-dias-detalhe.jpg',
        alt: 'Detalhe do documento com a data 1º/03/2027 e os prazos de 80 e 11 dias.',
        caption: 'Datas e prazos das regras do Pix citados na notícia.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'O Mecanismo Especial de Devolução (MED) é o caminho para contestar um Pix feito em golpe ou fraude. Os prazos gerais não mudam: o usuário tem até 80 dias, contados da data da transação, para pedir a devolução, e a instituição tem até 11 dias depois da contestação para informar se o pedido foi considerado procedente e quais são os próximos passos.',
        'O que muda é a tela do pedido. A partir de 1º/03/2027, o aplicativo deve usar linguagem mais próxima do dia a dia para ajudar a pessoa a identificar o tipo de golpe, permitir explicar em detalhes o que aconteceu, contextualizar a transação e anexar documentos e comprovantes. Essas informações podem ser usadas pelo banco da vítima e pelo banco que recebeu o dinheiro.',
        'Desde a notícia anterior do portal sobre o prazo de 80 dias do MED, a novidade é a data de vigência dessas mudanças nos aplicativos: 1º/03/2027.',
      ],
      table: {
        caption: 'Resumo das regras com data confirmada',
        columns: ['Ponto', 'O que vale'],
        rows: [
          ['Comprovante', 'Sem propaganda, oferta comercial ou link'],
          ['Contato favorito', 'Alerta se o recebedor da chave mudar'],
          ['Pedido do MED', 'Mais campos e anexo de documentos'],
          ['Prazo para contestar', 'Até 80 dias da transação'],
          ['Resposta da instituição', 'Até 11 dias após a contestação'],
        ],
      },
    },
    {
      heading: 'Exemplo: contando os 80 dias do MED',
      paragraphs: [
        'Imagine um Pix feito em 10/03/2027 numa situação de golpe. Contando 80 dias a partir da transação, o último dia para pedir a devolução pelo MED seria 29/05/2027. Se a pessoa contestar em 20/05/2027, a instituição teria até 31/05/2027 para informar se considerou o pedido procedente.',
        'A devolução não é automática. Ela depende de haver dinheiro disponível na conta de quem recebeu e da análise das instituições. O MED também não funciona como reembolso geral: produto não entregue ou insatisfação com uma compra, sem fraude, não se enquadram. Quanto antes o pedido for feito, maior a chance de o valor ainda estar na conta do golpista.',
        'A calculadora de contador de dias do portal ajuda a conferir o prazo a partir da data do seu Pix.',
      ],
    },
    {
      heading: 'O que ainda é proposta e não tem data',
      paragraphs: [
        'No Fórum Pix de 26/11, o Banco Central também apresentou a agenda de 2027. Ela inclui um indicador de probabilidade de fraude calculado em tempo real para cada transação e compartilhado com os bancos, que decidiriam autorizar ou rejeitar. Há ainda a regulamentação de mensagens no Pix, com opção de mascarar conteúdo ofensivo nos aplicativos, aprimoramentos do Pix Automático e uma ferramenta para devolução de Pix enviado por engano.',
        'Nenhum desses itens tem data de início definida, e as matérias oficiais dizem que as medidas ainda dependem de etapas de implementação e não estarão necessariamente disponíveis no começo do ano. A integração com o sistema europeu TIPS também não tem implementação confirmada.',
      ],
    },
  ],
  faq: [
    {
      question: 'Desde quando o comprovante do Pix não pode ter propaganda?',
      answer:
        'A norma do Banco Central entra em vigor em 1º/03/2027. Os bancos têm até essa data para adaptar os sistemas.',
    },
    {
      question: 'Qual é o prazo para pedir a devolução de um Pix com golpe?',
      answer:
        'Até 80 dias a partir da data da transação, pelo MED. A instituição tem até 11 dias após a contestação para informar o resultado.',
    },
    {
      question: 'O Banco Central vai bloquear automaticamente Pix suspeitos?',
      answer:
        'Não há essa regra com data. O indicador de fraude é uma proposta: o Banco Central compartilharia o risco e os bancos decidiriam autorizar ou rejeitar a transação.',
    },
  ],
  sources: [
    {
      label:
        'Agência Brasil: BC proíbe publicidade em comprovantes do Pix a partir de março de 2027',
      url: 'https://agenciabrasil.ebc.com.br/economia/noticia/2026-09/bc-proibe-publicidade-em-comprovantes-do-pix-partir-de-marco-de-2027',
    },
    {
      label:
        'Agência Brasil: Pix terá novas regras de segurança e melhorias em 2027',
      url: 'https://agenciabrasil.ebc.com.br/economia/noticia/2026-11/pix-tera-novas-regras-de-seguranca-e-melhorias-em-2027',
    },
    {
      label:
        'Agência Gov: Banco Central projeta novos mecanismos de segurança para o Pix em 2027',
      url: 'https://agenciagov.ebc.com.br/noticias/202611/forum-pix-projeta-avancos-para-2027',
    },
    {
      label:
        'Banco Central: Requisitos mínimos para a experiência do usuário do Pix, versão 7.4',
      url: 'https://bcb.gov.br/content/estabilidadefinanceira/pix/Regulamento_Pix/versoes_futuras/IV_RequisitosMinimosparaExperienciadoUsuario-versao7-4.pdf',
    },
  ],
} as const satisfies NewsDocument;
