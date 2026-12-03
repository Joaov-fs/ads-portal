import type { NewsDocument } from '../../types';

export const newsEstatutoAprendizSenadoAprova = {
  kind: 'news',
  slug: 'estatuto-do-aprendiz-senado-aprova-pl-6461-com-mudanca-e-texto-volta-a-camara',
  title:
    'Estatuto do Aprendiz: Senado aprova com mudança na cota e texto volta à Câmara',
  description:
    'O Senado aprovou em 2/12 o PL 6.461/2019: contrato de até 2 anos, cota de 5% a 15% e proteção à gestante. Emenda sobre a cota leva o texto de volta à Câmara.',
  category: 'trabalho',
  coverImage: {
    src: '/images/news/estatuto-do-aprendiz-senado-aprova-pl-6461-com-mudanca-e-texto-volta-a-camara.jpg',
    alt: 'Quadro com o PL 6.461/2019, carteira de trabalho, crachá e celular em ilustração sobre aprendizagem profissional.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'pedro-bueno-salvador',
  publishedAt: '2026-12-03',
  updatedAt: '2026-12-03',
  tags: ['aprendiz', 'trabalho', 'senado', 'jovens', 'primeiro-emprego'],
  featuredCalculators: ['salario-por-hora', 'salario-liquido'],
  highlights: [
    {
      value: '5% a 15%',
      label: 'Cota de aprendizes',
      note: 'Para empresas de médio e grande porte.',
    },
    {
      value: '35 a 33',
      label: 'Placar da emenda sobre a cota',
      note: 'Mudança obriga nova votação na Câmara.',
    },
    {
      value: '2 anos',
      label: 'Duração máxima do contrato',
      note: 'Há exceções para PcD e curso técnico.',
    },
  ],
  sections: [
    {
      heading: 'O que aconteceu no Senado em 2/12',
      paragraphs: [
        'O Plenário do Senado aprovou em 2/12 o PL 6.461/2019, que cria o Estatuto do Aprendiz e reorganiza a aprendizagem profissional no país. A votação tinha sido adiada em outras ocasiões por falta de acordo. O relator, senador Veneziano Vital do Rêgo (MDB-PB), rejeitou as emendas apresentadas em Plenário e defendeu manter o texto que veio da Câmara.',
        'Uma emenda da senadora Tereza Cristina (PP-MS), porém, foi aprovada em destaque por 35 votos a 33. Ela retira da base de cálculo da cota funções incompatíveis com o trabalho de menores de 18 anos, atividades sazonais, funções de contrato de safra e outras de natureza incompatível. Segundo a Rádio Senado, o relator estimou que a exclusão pode resultar em cerca de 377 mil vagas a menos.',
        'Como houve mudança, o projeto volta para nova análise da Câmara dos Deputados. As páginas consultadas não informam prazo para essa votação. Até a conclusão do processo e a eventual sanção, continuam valendo as regras atuais da CLT.',
      ],
    },
    {
      heading: 'Quem pode ser aprendiz e como seria o contrato',
      image: {
        src: '/images/news/estatuto-do-aprendiz-senado-aprova-pl-6461-com-mudanca-e-texto-volta-a-camara-detalhe.jpg',
        alt: 'Detalhe do quadro com o PL 6.461/2019, cota de 5% a 15% e contrato de até 2 anos.',
        caption: 'Regras centrais do texto aprovado pelo Senado.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'O texto dá preferência à contratação de adolescentes de 14 a 18 anos incompletos, admite jovens de até 24 anos incompletos e não impõe idade máxima para pessoas com deficiência. Têm prioridade pessoas em situação de vulnerabilidade, como integrantes de famílias do CadÚnico ou do Bolsa Família, jovens retirados do trabalho infantil e estudantes da rede pública.',
        'O contrato é escrito, com anotação na Carteira de Trabalho, frequência escolar para quem não concluiu a educação básica e formação teórica e prática. A duração máxima é de dois anos, podendo ser maior para pessoa com deficiência, com justificativa, e chegar a três anos para quem faz curso técnico de nível médio. A jornada é de até seis horas por dia, ou oito horas para quem já concluiu a educação básica.',
        'O vale-transporte fica assegurado. Para menores de 18 anos, as férias devem coincidir com o recesso escolar. A aprendiz gestante ganha garantia provisória de emprego, com prorrogação do contrato até o fim da proteção, sem transformá-lo em contrato por prazo indeterminado.',
      ],
      table: {
        caption: 'Principais regras do texto aprovado no Senado',
        columns: ['Tema', 'Regra'],
        rows: [
          [
            'Idade',
            '14 a 24 anos incompletos; sem teto para pessoa com deficiência',
          ],
          ['Contrato', 'Até 2 anos, com exceções'],
          ['Jornada', 'Até 6 horas, ou 8 horas com educação básica concluída'],
          ['Cota', '5% a 15% em empresas de médio e grande porte'],
          ['Micro e pequenas empresas', 'Contratação facultativa'],
          ['Gestante', 'Garantia provisória de emprego'],
        ],
      },
    },
    {
      heading: 'Quantos aprendizes a empresa teria de contratar',
      paragraphs: [
        'Pelo texto, a cota vai de no mínimo 5% a no máximo 15% dos trabalhadores nas empresas de médio e grande porte. Num exemplo, uma empresa com 200 vagas que entrem no cálculo teria de manter entre 10 e 30 aprendizes. Se 40 dessas vagas fossem excluídas da base pela emenda, a conta passaria a ser feita sobre 160, e o mínimo cairia para 8. Há regras específicas para alguns setores.',
        'A contratação é facultativa para microempresas e empresas de pequeno porte, para empregador rural pessoa física, para empresas muito pequenas e para alguns negócios de telemarketing com grande participação de jovens no quadro. A administração pública também pode contratar aprendizes, com regulamento próprio.',
      ],
    },
    {
      heading: 'Quanto ganha um aprendiz pela regra atual',
      paragraphs: [
        'Salário não foi detalhado nas notícias sobre o texto aprovado. Pela CLT em vigor, o aprendiz tem direito ao salário mínimo por hora, salvo condição mais favorável. Com o mínimo de 2026, de R$ 1.621, o valor da hora, considerando 220 horas mensais, é de cerca de R$ 7,37.',
        'Uma jornada de 6 horas por dia e 30 horas por semana equivale a cerca de 150 horas mensais, o que dá aproximadamente R$ 1.105 brutos. O FGTS do contrato de aprendizagem, na lei atual, é de 2% sobre a remuneração, ou cerca de R$ 22 por mês nesse exemplo, depositados pelo empregador. Pisos regionais e acordos coletivos mais favoráveis podem elevar o salário.',
        'Para o jovem que procura uma vaga, a orientação é verificar entidades formadoras e empresas da cidade, manter a matrícula escolar em dia e conferir se o contrato registra jornada, curso e data de término.',
      ],
    },
  ],
  faq: [
    {
      question: 'O Estatuto do Aprendiz já está valendo?',
      answer:
        'Não. O Senado aprovou o texto com mudança em 2/12 e ele volta à Câmara. Até a conclusão, valem as regras atuais da CLT.',
    },
    {
      question: 'Qual é a cota de aprendizes no texto?',
      answer:
        'De 5% a 15% dos trabalhadores em empresas de médio e grande porte, com exclusões de algumas funções da base de cálculo.',
    },
    {
      question: 'Até que idade se pode ser aprendiz?',
      answer:
        'Até 24 anos incompletos, com preferência para 14 a 18. Para pessoas com deficiência não há limite máximo.',
    },
  ],
  sources: [
    {
      label:
        'Agência Senado: modificado no Senado, Estatuto do Aprendiz volta para a Câmara',
      url: 'https://www12.senado.leg.br/noticias/materias/2026/12/02/modificado-no-senado-estatuto-do-aprendiz-volta-para-a-camara',
    },
    {
      label:
        'Rádio Senado: Senado aprova, com alterações, o Estatuto do Aprendiz',
      url: 'https://www12.senado.leg.br/radio/1/noticia/2026/12/02/senado-aprova-com-alteracoes-o-estatuto-do-aprendiz',
    },
    {
      label: 'Planalto: Consolidação das Leis do Trabalho (art. 428)',
      url: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del5452.htm',
    },
    {
      label: 'Planalto: Lei 8.036/1990, do FGTS',
      url: 'https://www.planalto.gov.br/ccivil_03/leis/l8036consol.htm',
    },
  ],
} as const satisfies NewsDocument;
