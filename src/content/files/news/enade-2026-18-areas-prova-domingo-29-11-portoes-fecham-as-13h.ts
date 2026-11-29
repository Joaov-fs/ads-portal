import type { NewsDocument } from '../../types';

export const newsEnade2026Prova29Novembro = {
  kind: 'news',
  slug: 'enade-2026-18-areas-prova-domingo-29-11-portoes-fecham-as-13h',
  title:
    'Enade 2026 é em 29/11 para 18 áreas: portões fecham às 13h e a prova vai até as 17h30',
  description:
    'Concluintes de 14 bacharelados e 4 cursos de tecnologia fazem o Enade em 29/11. Veja horários, quem é obrigado a fazer, o que levar e o que acontece com quem falta.',
  category: 'brasil',
  coverImage: {
    src: '/images/news/enade-2026-18-areas-prova-domingo-29-11-portoes-fecham-as-13h.jpg',
    alt: 'Documento com os horários do Enade 2026, calendário de novembro com o dia 29 marcado e celular com a mensagem de portões fechando às 13h.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'thales-xavier',
  publishedAt: '2026-11-29',
  updatedAt: '2026-11-29',
  tags: ['enade', 'inep', 'ensino-superior', 'prova', 'faculdade'],
  featuredCalculators: ['porcentagem', 'contador-de-dias'],
  highlights: [
    {
      value: '13h',
      label: 'Portões fecham (Brasília)',
      note: 'Os portões abrem às 12h. Depois das 13h não entra mais ninguém.',
    },
    {
      value: '18 áreas',
      label: 'Cursos avaliados',
      note: '14 bacharelados e 4 cursos superiores de tecnologia.',
    },
    {
      value: '17h30',
      label: 'Término da prova',
      note: 'A prova começa às 13h30 e dura 4 horas.',
    },
  ],
  sections: [
    {
      heading: 'Qual é o horário do Enade em 29/11',
      paragraphs: [
        'O Inep aplica as provas do Enade 2026 no domingo, 29/11, pelo horário de Brasília. Os portões abrem às 12h e fecham às 13h. A prova começa às 13h30 e termina às 17h30, ou seja, são 4 horas de duração.',
        'Quem mora em estado com horário diferente do de Brasília deve fazer a conta com o relógio de Brasília. A regra do portão é rígida: chegar às 13h01 significa perder a prova. Por isso, vale sair com folga, principalmente em cidades com trânsito ou transporte reduzido aos domingos.',
        'O participante precisa levar um documento oficial de identificação com foto, conforme o edital do Inep. A lista completa de documentos aceitos está no edital, e conferir antes evita surpresa na porta do local de prova.',
      ],
      table: {
        caption: 'Horários do Enade em 29/11 (horário de Brasília)',
        columns: ['Etapa', 'Horário'],
        rows: [
          ['Abertura dos portões', '12h'],
          ['Fechamento dos portões', '13h'],
          ['Início da prova', '13h30'],
          ['Término da prova', '17h30'],
        ],
      },
    },
    {
      heading: 'Quais cursos fazem o Enade neste ciclo',
      image: {
        src: '/images/news/enade-2026-18-areas-prova-domingo-29-11-portoes-fecham-as-13h-detalhe.jpg',
        alt: 'Detalhe da ilustração: documento com a data da prova, o horário dos portões, o início e o término.',
        caption: 'Horários do Enade em 29/11/2026, segundo o Inep.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'São 18 áreas ao todo. Nos bacharelados entram Arquitetura e Urbanismo, Sistemas de Informação, Ciência da Computação, Biologia, Química e as engenharias Civil, Mecânica, Elétrica, Química, Ambiental, de Computação, de Produção, de Controle e Automação e de Alimentos.',
        'Nos cursos superiores de tecnologia, a prova vale para Análise e Desenvolvimento de Sistemas, Gestão da Tecnologia da Informação, Gestão Ambiental e Redes de Computadores.',
        'A conta bate: 14 bacharelados mais 4 cursos de tecnologia somam as 18 áreas anunciadas.',
      ],
    },
    {
      heading: 'Quem é obrigado a fazer a prova',
      paragraphs: [
        'O Enade é componente curricular obrigatório e faz parte do Sinaes, o sistema de avaliação da educação superior. A inscrição é obrigatória para os estudantes habilitados nas áreas avaliadas.',
        'Segundo o Inep, no bacharelado é habilitado quem cumpriu 80% ou mais da carga horária mínima do curso e não colou grau até 31/08/2026, ou quem tem a conclusão prevista, com 100% da carga horária, até julho de 2027. Nos cursos de tecnologia, o piso é de 75% da carga horária mínima, também sem colação até 31/08/2026, ou conclusão prevista até dezembro de 2026.',
        'Exemplo prático: num bacharelado com carga horária mínima de 3.200 horas, 80% correspondem a 2.560 horas (3.200 x 0,80). Num curso de tecnologia de 1.600 horas, 75% correspondem a 1.200 horas (1.600 x 0,75). Cada instituição informa a carga horária exata do curso, que pode variar.',
      ],
    },
    {
      heading: 'O que acontece com quem não comparece',
      paragraphs: [
        'Pela regra do Inep, a ausência sem justificativa deixa o estudante em situação irregular, o que impede a colação de grau. Quem tem um motivo de força maior deve procurar a coordenação do curso e acompanhar as orientações do Inep no Sistema Enade.',
        'Depois das 17h, o participante pode sair levando o caderno de questões e a folha de anotações. A folha traz o código alfanumérico de confirmação de presença e pode ser entregue ao coordenador do curso, que valida o código no Sistema Enade. Guardar essa folha é a forma mais simples de comprovar que a prova foi feita.',
        'A página do Inep consultada para esta matéria não informa a data de divulgação dos resultados. Quando o Instituto divulgar o cronograma, o portal atualiza este texto.',
      ],
    },
  ],
  faq: [
    {
      question: 'Até que horas posso entrar para fazer o Enade?',
      answer:
        'Os portões fecham às 13h, pelo horário de Brasília. A prova começa às 13h30 e termina às 17h30.',
    },
    {
      question: 'O que preciso levar?',
      answer:
        'Um documento oficial de identificação com foto, conforme o edital do Inep. Confira no edital quais documentos são aceitos.',
    },
    {
      question: 'Posso levar o caderno de questões embora?',
      answer:
        'Sim, depois das 17h o participante pode levar o caderno de questões e a folha de anotações, que traz o código de confirmação de presença.',
    },
  ],
  sources: [
    {
      label:
        'Inep: Provas do Enade para concluintes de bacharelado e de tecnologia ocorrem neste domingo (29)',
      url: 'https://www.gov.br/inep/pt-br/centrais-de-conteudo/noticias/enade/provas-do-enade-para-concluintes-de-bacharelado-e-de-tecnologia-ocorrem-neste-domingo-29',
    },
    {
      label:
        'Agência Brasil: Enade 2026, estudantes de 18 áreas fazem a prova neste domingo',
      url: 'https://agenciabrasil.ebc.com.br/educacao/noticia/2026-11/enade-2026-estudantes-de-18-areas-fazem-prova-neste-domingo',
    },
    { label: 'Sistema Enade (Inep)', url: 'https://enade.inep.gov.br/' },
  ],
} as const satisfies NewsDocument;
