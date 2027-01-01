import type { NewsDocument } from '../../types';

export const newsEnamed2027Edital = {
  kind: 'news',
  slug: 'enamed-2027-prova-16-de-maio-inscricoes-6-1-a-1-2',
  title:
    'Enamed 2027: prova de Medicina será em 16/5, e as faculdades inscrevem os alunos de 6/1 a 1/2',
  description:
    'O Inep publicou o edital do Enamed 2027. A prova de Medicina da 1ª edição é em 16/5, e a nota passa a ser condição para concluir o curso.',
  category: 'brasil',
  coverImage: {
    src: '/images/news/enamed-2027-prova-16-de-maio-inscricoes-6-1-a-1-2-foto.jpg',
    alt: 'Estudantes sentados em uma sala de aula universitária de parede de tijolos, de frente para um professor que escreve na lousa.',
    caption:
      'Sala de aula universitária, em foto de arquivo da Agência Brasil.',
    credit: 'Foto: Arquivo/ABr',
    license: 'CC BY 3.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:AlunosEnem2010.JPG',
  },
  authorId: 'thales-xavier',
  publishedAt: '2027-01-01',
  updatedAt: '2027-01-01',
  tags: ['enamed', 'medicina', 'inep', 'educacao', 'prova', '2027'],
  featuredCalculators: ['contador-de-dias'],
  inOneMinute: {
    whatHappened:
      'O Inep publicou o Edital nº 191, de 29/12/2026, com as regras e os prazos das duas edições de 2027 do Exame Nacional de Avaliação da Formação Médica.',
    whatChangesForYou:
      'Quem cursa o 8º ou o 12º semestre de Medicina faz a prova na 1ª edição, e a nota entra no histórico. Quem está no 4º semestre não faz a primeira etapa agora.',
    whatComesNext:
      'A instituição de ensino inscreve os estudantes até 1/2. Depois, o aluno complementa os dados no Sistema Enamed, de 15 a 26/2.',
  },
  highlights: [
    {
      value: '13h30',
      label: 'Início da prova, em Brasília',
      note: 'Os portões fecham às 13h, e a prova termina às 18h30.',
    },
    {
      value: '3 etapas',
      label: 'Ao longo do curso de Medicina',
      note: 'No fim do 4º, do 8º e do 12º semestre.',
    },
    {
      value: '12h',
      label: 'Abertura dos portões',
      note: 'O candidato tem uma hora para entrar no local de prova.',
    },
  ],
  sections: [
    {
      heading: 'O que o edital do Enamed 2027 define',
      image: {
        src: '/images/news/enamed-2027-prova-16-de-maio-inscricoes-6-1-a-1-2-detalhe.jpg',
        alt: 'Detalhe de estudantes em uma sala de aula universitária, com parede de tijolos e lousa ao fundo.',
        caption:
          'O exame reúne estudantes de Medicina de todo o país em três momentos do curso.',
        credit: 'Foto: Arquivo/ABr',
        license: 'CC BY 3.0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:AlunosEnem2010.JPG',
      },
      paragraphs: [
        'O Instituto Nacional de Estudos e Pesquisas Educacionais Anísio Teixeira (Inep) publicou o Edital nº 191, assinado em 29/12/2026 pelo presidente do órgão, com as diretrizes e os prazos do Enamed em 2027. O exame terá duas edições no ano, chamadas de 2027/1 e 2027/2.',
        'A primeira edição tem prova marcada para 16/5. Os portões abrem às 12h e fecham às 13h, no horário de Brasília. A prova começa às 13h30 e termina às 18h30. Quem chegar depois do fechamento dos portões não entra.',
        'O Enamed é aplicado em três etapas, sempre ao fim de um período do curso: do 4º semestre, do 8º e do 12º. A participação é componente curricular obrigatório da graduação em Medicina, e o registro da nota no histórico escolar é condição necessária para a conclusão do curso.',
      ],
    },
    {
      heading: 'Quem faz a prova em 2027/1 e quem fica de fora',
      paragraphs: [
        'Em 2027/1, excepcionalmente, não haverá inscrição nem aplicação da primeira etapa para os estudantes do 4º semestre. Fazem a prova os alunos do 8º semestre, que estão a caminho do internato, e os do 12º, que estão concluindo o curso.',
        'Os estudantes que ingressam no curso preenchem o Questionário do Ingressante, mas não participam da prova do Enamed 2027.',
        'Na transição, os alunos do 12º semestre em 2027 devem ser inscritos na terceira etapa. Nesse caso, a nota da terceira etapa no Relatório de Desempenho será a registrada no histórico escolar.',
      ],
      table: {
        caption: 'Etapas do Enamed e quem faz cada uma',
        columns: ['Etapa', 'Quando ocorre', 'Situação em 2027/1'],
        rows: [
          ['Primeira', 'Ao fim do 4º semestre', 'Sem inscrição nem prova'],
          ['Segunda', 'Ao fim do 8º semestre', 'Inscrição pela instituição'],
          ['Terceira', 'Ao fim do 12º semestre', 'Inscrição pela instituição'],
        ],
      },
    },
    {
      heading: 'Prazos: o que a faculdade e o aluno precisam fazer',
      paragraphs: [
        'A inscrição não é feita pelo estudante. Ela é feita pela instituição, por meio do coordenador do curso, entre 6/1 e 1/2, no Sistema Enade Medicina, para os alunos do 8º e do 12º semestres. O CPF é documento obrigatório para efetivar a inscrição, e o edital diz que não haverá inscrição condicional nem fora dos prazos.',
        'Depois da inscrição, o estudante complementa os dados no Sistema Enamed entre 15 e 26/2. É nessa etapa que ele pode, por exemplo, pedir atendimento especializado para a prova. Quem não escolher o município de prova no prazo terá a prova no município da sede do curso de graduação.',
        'O edital também avisa que não haverá dispensa de prova por mobilidade acadêmica, intercâmbio ou atividade acadêmica obrigatória. O calendário completo, com retificações, cartão de confirmação e resultados, está no próprio edital.',
      ],
    },
    {
      heading: 'O que acontece com quem não tem resultado válido',
      paragraphs: [
        'O edital prevê que, se o estudante não tiver resultado válido na edição seguinte, será atribuída nota zero à etapa. Não haverá uma terceira oportunidade destinada exclusivamente a sanar a ausência de resultado válido.',
        'A colação de grau e a conclusão do curso ficam condicionadas à comprovação da situação regular no Enamed. Na prática, o aluno do 12º semestre que não tiver a nota registrada pode ter a conclusão do curso travada.',
        'Os resultados individuais saem no Boletim de Desempenho, no Sistema Enamed. Os resultados dos cursos são medidos pela proporção de estudantes que atingem o nível proficiente nas terceiras etapas do ano, e as faculdades devem divulgar os resultados das três últimas edições.',
      ],
    },
  ],
  faq: [
    {
      question: 'O estudante precisa se inscrever sozinho no Enamed?',
      answer:
        'Não. A inscrição do 8º e do 12º semestres é feita pela instituição, pelo coordenador do curso, de 6/1 a 1/2. O aluno complementa os dados depois, de 15 a 26/2.',
    },
    {
      question: 'Quem está no 4º semestre faz a prova em 16/5?',
      answer:
        'Não. Em 2027/1, excepcionalmente, não haverá inscrição nem aplicação da primeira etapa para o 4º semestre, segundo o edital.',
    },
    {
      question: 'Posso ser dispensado da prova por estar em intercâmbio?',
      answer:
        'Não. O edital diz que não há dispensa por mobilidade acadêmica, intercâmbio ou atividade acadêmica obrigatória.',
    },
  ],
  sources: [
    {
      label: 'Inep: Edital nº 191, de 29 de dezembro de 2026 (Enamed 2027)',
      url: 'https://www.gov.br/inep/pt-br/dou/edital_n_191_de_29_de_dezembro_de_2026.pdf',
    },
    {
      label: 'Rádio Gov: Enamed 2027, Inep publica edital com regras e prazos',
      url: 'https://radiogov.ebc.com.br/programas/e-noticia/enamed-2027-inep-publica-edital-com-regras-e-prazos',
    },
    {
      label: 'Inep: página do Enamed',
      url: 'https://www.gov.br/inep/pt-br/areas-de-atuacao/avaliacao-e-exames-educacionais/enamed',
    },
  ],
} as const satisfies NewsDocument;
