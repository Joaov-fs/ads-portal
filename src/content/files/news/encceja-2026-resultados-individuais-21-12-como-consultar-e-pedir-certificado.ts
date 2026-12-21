import type { NewsDocument } from '../../types';

export const newsEncceja2026Resultados = {
  kind: 'news',
  slug: 'encceja-2026-resultados-individuais-21-12-como-consultar-e-pedir-certificado',
  title:
    'Encceja 2026: resultados individuais saem em 21/12; veja como consultar e quem pode pedir o certificado',
  description:
    'O Inep divulgou em 21/12 os resultados do Encceja 2026. Veja como consultar a nota, o mínimo de 100 pontos por área e a nota 5 na redação para certificar.',
  category: 'brasil',
  coverImage: {
    src: '/images/news/encceja-2026-resultados-individuais-21-12-como-consultar-e-pedir-certificado.jpg',
    alt: 'Documento do Encceja 2026 com nota mínima de 100 por área e 5 na redação, calendário de dezembro com o dia 21 marcado e envelope.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'pedro-bueno-salvador',
  publishedAt: '2026-12-21',
  updatedAt: '2026-12-21',
  tags: ['encceja', 'inep', 'certificado', 'educacao', 'ensino-medio'],
  featuredCalculators: ['contador-de-dias'],
  highlights: [
    {
      value: '100 pontos',
      label: 'Mínimo em cada área',
      note: 'Além de nota igual ou superior a 5 na redação.',
    },
    {
      value: '21/12',
      label: 'Resultado individual divulgado',
      note: 'Inclui o Encceja PPL.',
    },
  ],
  sections: [
    {
      heading: 'Como consultar o resultado do Encceja 2026',
      paragraphs: [
        'O Inep divulgou em 21/12/2026 os resultados individuais do Encceja 2026, inclusive os do Encceja PPL, aplicado a pessoas privadas de liberdade e a jovens em medida socioeducativa com privação de liberdade. A consulta é feita na Página do Participante, no Sistema Encceja (enccejanacional.inep.gov.br), com o CPF e a senha da conta gov.br.',
        'As páginas oficiais consultadas não trazem, no trecho lido, o número de inscritos, de presentes nem de aprovados nesta edição. Por isso, a notícia se limita ao que o Inep detalha: como consultar e quais são os critérios para certificar.',
      ],
    },
    {
      heading: 'Quem pode pedir o certificado',
      image: {
        src: '/images/news/encceja-2026-resultados-individuais-21-12-como-consultar-e-pedir-certificado-detalhe.jpg',
        alt: 'Detalhe da ilustração: documento do Encceja 2026 com nota mínima de 100 por área, nota mínima 5 na redação, divulgação em 21/12 e consulta no Sistema Encceja.',
        caption:
          'Critérios de habilitação do Encceja, em ilustração do PortalFina.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'É considerado habilitado quem tem pelo menos 100 pontos em cada área do conhecimento e nota igual ou superior a 5 na redação. Quem cumpre os dois critérios pode pedir o certificado de conclusão do ensino fundamental ou do ensino médio.',
        'Para Língua Portuguesa, Língua Estrangeira Moderna, Artes e Educação Física (ensino fundamental) e para Linguagens, Códigos e suas Tecnologias (ensino médio), também é preciso ter nota 5 ou mais na redação, na mesma edição.',
      ],
      table: {
        caption: 'Critérios de habilitação no Encceja 2026',
        columns: ['Critério', 'Valor'],
        rows: [
          ['Pontuação em cada área', 'No mínimo 100 pontos'],
          ['Redação', 'Nota igual ou superior a 5'],
          ['Quem cumpre tudo', 'Pode pedir o certificado'],
          [
            'Quem cumpre só em algumas áreas',
            'Pode pedir a declaração parcial',
          ],
        ],
      },
    },
    {
      heading: 'E quem não atingiu o mínimo em todas as áreas?',
      paragraphs: [
        'Quem atingiu o mínimo apenas em algumas áreas pode pedir a Declaração Parcial de Proficiência. Em edições futuras, essa pessoa poderá fazer apenas as provas das áreas em que não alcançou a pontuação. O pedido do certificado ou da declaração é feito à instituição certificadora indicada na inscrição.',
        'O Encceja foi criado pelo Inep em 2002, é gratuito e voluntário e atende quem não concluiu o ensino fundamental ou médio na idade regular. As páginas consultadas não informam prazo para pedir o certificado; confirme a data com a instituição certificadora de sua inscrição.',
      ],
    },
  ],
  faq: [
    {
      question: 'Onde vejo meu resultado do Encceja 2026?',
      answer:
        'Na Página do Participante, no Sistema Encceja (enccejanacional.inep.gov.br), com CPF e senha da conta gov.br.',
    },
    {
      question: 'Qual é a nota mínima para ser habilitado?',
      answer:
        'No mínimo 100 pontos em cada área do conhecimento e nota 5 ou mais na redação.',
    },
    {
      question: 'O que é a declaração parcial de proficiência?',
      answer:
        'Documento para quem atingiu o mínimo só em algumas áreas. Em edições futuras, a pessoa poderá fazer só as provas das áreas que faltam.',
    },
  ],
  sources: [
    {
      label: 'Inep: Divulgados resultados do Encceja 2026',
      url: 'https://www.gov.br/inep/pt-br/centrais-de-conteudo/noticias/encceja/divulgados-resultados-do-encceja-2026',
    },
    {
      label:
        'Agência Brasil: Inep divulga resultados individuais do Encceja 2026',
      url: 'https://agenciabrasil.ebc.com.br/educacao/noticia/2026-12/inep-divulga-resultados-individuais-do-encceja-2026',
    },
    {
      label: 'Inep: página de resultados do Encceja',
      url: 'https://www.gov.br/inep/pt-br/areas-de-atuacao/avaliacao-e-exames-educacionais/encceja/resultados',
    },
  ],
} as const satisfies NewsDocument;
