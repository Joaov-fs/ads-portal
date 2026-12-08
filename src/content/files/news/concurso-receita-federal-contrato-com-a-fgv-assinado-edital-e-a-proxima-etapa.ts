import type { NewsDocument } from '../../types';

export const newsConcursoReceitaContratoFgv = {
  kind: 'news',
  slug: 'concurso-receita-federal-contrato-com-a-fgv-assinado-edital-e-a-proxima-etapa',
  title:
    'Concurso da Receita: contrato com a FGV é publicado e edital é o próximo passo',
  description:
    'Contrato 34/2026 saiu no Diário Oficial em 7/12 e confirma a FGV na seleção de 146 vagas. Veja o que falta e como montar o plano de estudos.',
  category: 'trabalho',
  coverImage: {
    src: '/images/news/concurso-receita-federal-contrato-com-a-fgv-assinado-edital-e-a-proxima-etapa.jpg',
    alt: 'Contrato assinado, caneta, calendário de dezembro de 2026 e livros de estudo.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'thales-xavier',
  publishedAt: '2026-12-08',
  updatedAt: '2026-12-08',
  tags: ['concursos', 'receita-federal', 'fgv', 'servidor-publico', 'trabalho'],
  featuredCalculators: ['contador-de-dias', 'salario-liquido'],
  highlights: [
    {
      value: '146',
      label: 'Vagas no concurso',
      note: '116 de analista e 30 de auditor.',
    },
    {
      value: '7/12',
      label: 'Contrato no Diário Oficial',
      note: 'Contrato Administrativo 34/2026.',
    },
    {
      value: 'R$ 24.113,71',
      label: 'Inicial de auditor-fiscal',
      note: 'Bruto, com auxílio-alimentação.',
    },
    {
      value: 'R$ 13.927,99',
      label: 'Inicial de analista-tributário',
      note: 'Bruto, com auxílio-alimentação.',
    },
  ],
  sections: [
    {
      heading: 'O que mudou com a publicação do contrato',
      paragraphs: [
        'A Receita Federal formalizou a contratação da Fundação Getulio Vargas (FGV) para organizar o concurso da Carreira Tributária e Aduaneira. O extrato do Contrato Administrativo 34/2026 foi publicado no Diário Oficial da União em 7/12.',
        'Até a semana anterior, a FGV era a banca escolhida, mas o contrato ainda não havia sido publicado. Com essa etapa cumprida, o passo seguinte é a elaboração do edital de abertura e o planejamento das fases da seleção.',
        'O edital ainda não saiu. A previsão informada anteriormente pelo Ministério da Fazenda é de publicação até o início de janeiro de 2027. Datas de inscrição, valor da taxa, regras de isenção, conteúdo e locais de prova só passam a valer quando o documento for publicado.',
      ],
    },
    {
      heading: 'Quantas vagas e quanto pagam os cargos',
      image: {
        src: '/images/news/concurso-receita-federal-contrato-com-a-fgv-assinado-edital-e-a-proxima-etapa-detalhe.jpg',
        alt: 'Detalhe da ilustração com o contrato e as vagas por cargo.',
        caption: 'Os dois cargos da seleção exigem nível superior.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'São 146 vagas: 116 para analista-tributário e 30 para auditor-fiscal. Os dois cargos exigem diploma de nível superior e têm jornada de 40 horas semanais.',
        'Os valores iniciais abaixo são brutos e incluem o auxílio-alimentação de R$ 1.192. Sobre a remuneração ainda incidem Imposto de Renda e contribuição previdenciária, de modo que o valor depositado é menor.',
        'A diferença entre os cargos é de R$ 10.185,72 por mês na largada. Já a oferta de vagas é quase quatro vezes maior para analista, o que entra na conta de quem vai escolher onde concentrar o estudo.',
      ],
      table: {
        caption: 'Vagas e remuneração inicial bruta',
        columns: ['Cargo', 'Vagas', 'Inicial com auxílio'],
        rows: [
          ['Analista-tributário', '116', 'R$ 13.927,99'],
          ['Auditor-fiscal', '30', 'R$ 24.113,71'],
        ],
      },
    },
    {
      heading: 'Plano de estudos: a conta até o fim de fevereiro',
      paragraphs: [
        'Há expectativa, ainda sem confirmação oficial, de provas a partir de fevereiro de 2027. Para organizar o tempo, dá para trabalhar com uma data de referência e ajustar depois. De 8/12/2026 a 28/2/2027 são 82 dias.',
        'Quem estudar 3 horas por dia acumula 246 horas nesse intervalo. Com folga aos domingos, são 70 dias úteis de estudo e 210 horas. Quem trabalha o dia todo e consegue 2 horas diárias, sem folga, chega a 164 horas.',
        'Antes do edital, o mais seguro é priorizar disciplinas que costumam fazer parte da área fiscal, como português, raciocínio lógico, direito tributário, direito constitucional, direito administrativo e contabilidade, e revisar a lista quando o conteúdo oficial for publicado. Resolver provas anteriores ajuda a medir o ritmo e a achar os pontos fracos.',
        'Um jeito prático de dividir as 210 horas do cenário com folga é reservar metade para as matérias específicas, um quarto para as básicas e um quarto para questões e simulados. Isso dá cerca de 105, 52 e 52 horas. A proporção é apenas um ponto de partida e deve ser revista quando o edital informar o peso de cada prova.',
      ],
    },
    {
      heading: 'Cuidados enquanto o edital não sai',
      paragraphs: [
        'Não existe inscrição antecipada. Desconfie de mensagens, perfis e páginas que cobram taxa, prometem vaga ou oferecem reserva de lugar antes da publicação. A inscrição será feita apenas pelos canais indicados no edital.',
        'Vale conferir desde já se o diploma está registrado e se os documentos pessoais estão em dia. Também é prudente reservar dinheiro para a taxa e para um eventual deslocamento até a cidade de prova.',
        'Quando o edital for publicado, comece pelo cronograma e pelos prazos de isenção, que costumam terminar antes das inscrições. Depois, leia os requisitos de cada cargo, as regras de cotas, o peso de cada prova e a descrição do curso de formação.',
        'Quem pensa em disputar os dois cargos deve verificar se os horários das provas permitem fazer ambas. Se não permitirem, a escolha terá de ser feita na inscrição, considerando o número de vagas, o conteúdo cobrado e o tempo disponível para se preparar.',
      ],
    },
  ],
  faq: [
    {
      question: 'O edital do concurso da Receita já foi publicado?',
      answer:
        'Não até a data desta publicação. O que saiu em 7/12 foi o extrato do contrato com a FGV.',
    },
    {
      question: 'Quantas vagas serão oferecidas?',
      answer:
        'São 146 vagas, sendo 116 para analista-tributário e 30 para auditor-fiscal, ambos de nível superior.',
    },
  ],
  sources: [
    {
      label:
        'Receita Federal: contratação da FGV para o concurso é formalizada',
      url: 'https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/dezembro/comunicado-receita-federal-formaliza-contratacao-da-fgv-para-realizacao-do-concurso-da-carreira-tributaria-e-aduaneira',
    },
    {
      label:
        'Ministério da Fazenda: etapas da contratação da FGV para o concurso',
      url: 'https://www.gov.br/fazenda/pt-br/assuntos/noticias/2026/novembro/receita-federal-avanca-na-contratacao-da-fgv-para-organizacao-do-concurso-da-carreira-tributaria-e-aduaneira',
    },
    {
      label:
        'Ministério da Gestão: autorização dos concursos da Receita e do Banco Central',
      url: 'https://www.gov.br/gestao/pt-br/assuntos/noticias/2026/Julho/governo-do-brasil-autoriza-concursos-publicos-para-receita-federal-e-banco-central',
    },
  ],
} as const satisfies NewsDocument;
