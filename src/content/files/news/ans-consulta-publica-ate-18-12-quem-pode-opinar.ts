import type { NewsDocument } from '../../types';

export const newsAnsConsultaPublica1812 = {
  kind: 'news',
  slug: 'ans-consulta-publica-ate-18-12-quem-pode-opinar',
  title:
    'ANS abre consultas até 18/12 e aceita opinião de qualquer pessoa cadastrada',
  description:
    'A ANS ouve operadoras e cidadãos sobre serviços públicos do setor de planos de saúde até 18/12. Veja quem pode participar, como funciona e o que está em avaliação.',
  category: 'brasil',
  coverImage: {
    src: '/images/news/ans-consulta-publica-ate-18-12-quem-pode-opinar.jpg',
    alt: 'Ficha da consulta pública, calendário de dezembro de 2026 com o dia 18 marcado e celular com formulário de respostas.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'sara-souza',
  publishedAt: '2026-12-06',
  updatedAt: '2026-12-06',
  tags: ['ans', 'planos-de-saude', 'consulta-publica', 'saude', 'consumidor'],
  featuredCalculators: ['contador-de-dias'],
  highlights: [
    {
      value: '18/12',
      label: 'Fim do prazo das consultas',
      note: 'Contribuições enviadas até essa data.',
    },
    {
      value: '4',
      label: 'Serviços em consulta',
      note: 'Segundo a Agência Brasil.',
    },
    {
      value: '2021',
      label: 'Conselho existe desde',
      note: 'Canal de opiniões e sugestões na ANS.',
    },
  ],
  sections: [
    {
      heading: 'O que a ANS está perguntando e até quando',
      paragraphs: [
        'A Agência Nacional de Saúde Suplementar (ANS), que regula os planos de saúde no país, abriu consultas pelo Conselho de Usuários de Serviços Públicos. As contribuições podem ser enviadas até 18 de dezembro. O convite vale para representantes de operadoras, administradoras de benefícios, prestadores de serviços e cidadãos.',
        'A divulgação, feita pela Agência Brasil em 1º de dezembro, fala em quatro serviços em consulta. Entre os citados estão a atualização de dados cadastrais de operadoras e administradoras de benefícios, a emissão de certidões cadastrais e a aprovação de programas de promoção da saúde.',
        'O objetivo é medir se esses serviços são conhecidos, como as pessoas chegam até eles e qual o nível de satisfação de quem os usa. Não se trata de uma mudança de regra: a ANS não anunciou nova norma nessa etapa, apenas a coleta de avaliações e sugestões.',
      ],
    },
    {
      heading: 'Quem pode participar e como funciona',
      image: {
        src: '/images/news/ans-consulta-publica-ate-18-12-quem-pode-opinar-detalhe.jpg',
        alt: 'Detalhe da ficha da consulta pública e do calendário de dezembro com o dia 18 em destaque.',
        caption:
          'Resumo da consulta da ANS, em ilustração do PortalFina: prazo em 18/12 e participação voluntária.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'A participação é voluntária. Quem se cadastra na plataforma do Conselho de Usuários pode responder a todas as consultas ou só às que interessarem, e pode entrar ou sair do conselho a qualquer momento.',
        'Segundo a ouvidora interina da ANS, Fernanda Guedes, mesmo quem não faz parte do público prioritário de determinada consulta pode responder. O motivo é que a agência também testa serviços voltados ao cidadão. Também é possível enviar sugestões para melhorar o atendimento e os processos.',
        'O Conselho de Usuários existe na ANS desde 2021 e funciona como canal para opiniões, reclamações e sugestões sobre os serviços prestados pela agência.',
      ],
      table: {
        caption: 'Resumo da consulta da ANS',
        columns: ['Item', 'O que se sabe'],
        rows: [
          ['Prazo para contribuir', 'Até 18/12'],
          [
            'Quem pode participar',
            'Operadoras, prestadores e cidadãos cadastrados',
          ],
          ['Tipo de participação', 'Voluntária, pode sair a qualquer momento'],
          [
            'Serviços citados',
            'Cadastro de operadoras, certidões e programas de promoção da saúde',
          ],
        ],
      },
    },
    {
      heading: 'Por que isso interessa a quem tem plano de saúde',
      paragraphs: [
        'Quem tem plano de saúde, individual, empresarial ou coletivo, depende de operadoras que mantêm cadastro e programas aprovados na ANS. As respostas ajudam a agência a ver onde o serviço público é pouco conhecido ou difícil de usar, e isso pode orientar melhorias de atendimento.',
        'O leitor não precisa ser beneficiário para participar, desde que se cadastre na plataforma. Vale conferir o endereço do conselho na página oficial da ANS, para não cair em golpe: a agência não cobra nada para participar de consultas.',
        'Para não perder o prazo, a calculadora de contador de dias do portal ajuda a contar quantos dias faltam até 18/12. Em 6 de dezembro, restam 12 dias.',
      ],
    },
  ],
  faq: [
    {
      question: 'Preciso ter plano de saúde para participar?',
      answer:
        'Segundo a ANS, mesmo quem não está no público prioritário de uma consulta pode responder, desde que esteja cadastrado na plataforma do Conselho de Usuários.',
    },
    {
      question: 'A consulta muda alguma regra dos planos?',
      answer:
        'Não há nova regra anunciada nessa etapa. A ANS coleta avaliações sobre serviços públicos e sugestões de melhoria.',
    },
    {
      question: 'Até quando posso enviar minha opinião?',
      answer:
        'Até 18 de dezembro, conforme divulgado pela Agência Brasil em 1º de dezembro de 2026.',
    },
  ],
  sources: [
    {
      label:
        'Agência Brasil: ANS abre consultas públicas para ouvir operadoras de planos e cidadãos',
      url: 'https://agenciabrasil.ebc.com.br/radioagencia-nacional/saude/audio/2026-12/ans-abre-consultas-publicas-para-ouvir-operadoras-de-planos-e-cidadaos',
    },
    {
      label: 'ANS: Participe do Conselho de Usuários dos Serviços Públicos',
      url: 'https://www.gov.br/ans/pt-br/assuntos/noticias/sociedade/participe-do-conselho-de-usuarios-dos-servicos-publicos-da-ans',
    },
  ],
} as const satisfies NewsDocument;
