import type { NewsDocument } from '../../types';

export const newsPndResultado15Dezembro = {
  kind: 'news',
  slug: 'prova-nacional-docente-resultado-15-12-como-ver-a-nota',
  title:
    'Prova Nacional Docente: resultado sai em 15/12 e a nota fica no Gov.br do candidato',
  description:
    'O Inep libera em 15/12 o resultado da PND 2026, feita por mais de 625,9 mil inscritos. Veja como consultar o Boletim de Desempenho com o login do Gov.br.',
  category: 'brasil',
  coverImage: {
    src: '/images/news/prova-nacional-docente-resultado-15-12-como-ver-a-nota.jpg',
    alt: 'Ilustração com a ficha da Prova Nacional Docente, calendário de dezembro de 2026 com o dia 15 marcado e celular mostrando o Boletim de Desempenho.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'sara-souza',
  publishedAt: '2026-12-15',
  updatedAt: '2026-12-15',
  tags: ['educacao', 'professores', 'inep', 'prova-nacional-docente', 'mec'],
  featuredCalculators: ['salario-liquido'],
  highlights: [
    {
      value: '15/12',
      label: 'Resultado da PND 2026',
      note: 'Notas individuais no Sistema PND.',
    },
    {
      value: '625,9 mil',
      label: 'Inscritos na prova',
      note: 'Aplicada em 20/09, em 806 cidades.',
    },
    {
      value: '2.031',
      label: 'Redes que aderiram',
      note: 'Estados, capitais e municípios.',
    },
  ],
  sections: [
    {
      heading: 'O que o Inep divulga em 15/12',
      paragraphs: [
        'O Instituto Nacional de Estudos e Pesquisas Educacionais Anísio Teixeira, o Inep, divulga em 15 de dezembro o resultado final da Prova Nacional Docente de 2026, a PND. O resultado vai para os candidatos e também para as secretarias de educação que aderiram ao exame.',
        'A prova foi aplicada em 20 de setembro, em 806 cidades, e teve mais de 625,9 mil inscritos. Neste ano foram avaliadas 21 licenciaturas. A PND foi criada pelo Ministério da Educação em 2025 e faz parte do programa Mais Professores para o Brasil.',
        'Atenção para o que o exame não é: segundo o MEC, a PND não é um concurso nem uma certificação pública. Ela também não substitui o edital de seleção de cada rede de ensino.',
      ],
    },
    {
      heading: 'Como consultar a nota no Sistema PND',
      image: {
        src: '/images/news/prova-nacional-docente-resultado-15-12-como-ver-a-nota-detalhe.jpg',
        alt: 'Detalhe da ficha com os números da PND 2026 e do calendário com o dia 15 de dezembro marcado.',
        caption:
          'Números da PND 2026 divulgados pelo governo, em ilustração do PortalFina.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'O desempenho individual fica disponível no Boletim de Desempenho, dentro do Sistema PND. O acesso é feito pela Página do Participante, no portal da prova no site do Inep.',
        'O login usa o número do CPF e a senha da conta Gov.br. Quem não lembra a senha deve recuperá-la antes, pelo próprio Gov.br, para não perder tempo na hora de consultar.',
        'Guarde o boletim em PDF ou em captura de tela. Ele pode ser pedido por redes de ensino que usem a PND em processos seletivos.',
      ],
    },
    {
      heading: 'Como as redes de ensino usam o resultado',
      paragraphs: [
        'Segundo o governo, 2.031 entes federativos aderiram à PND em 2026. A adesão alcança 96% das capitais e 85% dos estados, um crescimento superior a 30% em relação à edição anterior. Desse total, 615 manifestaram interesse em usar os resultados ainda em 2026.',
        'As notas podem entrar em processos de contratação de professores para a educação básica pública. Depois da divulgação, a rede acessa o Sistema PND e consulta as notas somente dos docentes que se inscreveram no processo seletivo daquela rede.',
        'Na prática, ter nota na PND não garante vaga. Quem quer trabalhar em uma rede precisa acompanhar o edital dela, com requisitos, prazos e critérios próprios.',
      ],
      table: {
        caption: 'PND 2026 em números',
        columns: ['Item', 'Dado'],
        rows: [
          ['Prova aplicada em', '20/09/2026'],
          ['Resultado final', '15/12/2026'],
          ['Inscritos', 'mais de 625,9 mil'],
          ['Cidades de aplicação', '806'],
          ['Licenciaturas avaliadas', '21'],
          ['Entes federativos aderentes', '2.031'],
        ],
      },
    },
    {
      heading: 'O que a prova cobrou',
      paragraphs: [
        'A matriz de 2026 é a mesma da avaliação teórica do Enade das Licenciaturas. A parte geral tem 30 questões objetivas e uma discursiva, e o componente específico de cada curso tem 50 questões objetivas.',
        'O gabarito preliminar e a grade de correção da questão discursiva foram divulgados em outubro no site do Inep. O governo informa que o Brasil já teve mais de 10 mil professores selecionados pela PND.',
        'O valor do salário depende de cada rede. Quando o edital informar a remuneração bruta, use a calculadora de salário líquido do portal para estimar o que sobra depois do INSS e do Imposto de Renda.',
      ],
    },
  ],
  faq: [
    {
      question: 'Onde vejo minha nota da PND 2026?',
      answer:
        'No Boletim de Desempenho do Sistema PND, pela Página do Participante no site do Inep, com CPF e senha do Gov.br.',
    },
    {
      question: 'A PND é um concurso público?',
      answer:
        'Não. Segundo o MEC, ela não é concurso nem certificação pública. As notas podem ser usadas por redes em processos de contratação.',
    },
    {
      question: 'Ter nota na PND garante vaga de professor?',
      answer:
        'Não. A vaga depende do edital e do processo seletivo de cada rede de ensino que use o resultado.',
    },
  ],
  sources: [
    {
      label:
        'Agência Brasil: Resultado individual de exame para docentes será publicado nesta terça',
      url: 'https://agenciabrasil.ebc.com.br/educacao/noticia/2026-12/resultado-individual-de-exame-para-docentes-sera-publicado-nesta-terca',
    },
    {
      label: 'Inep: PND 2026, entenda como funciona a prova',
      url: 'https://www.gov.br/inep/pt-br/centrais-de-conteudo/noticias/prova-nacional-docente/pnd-2026-entenda-como-funciona-a-prova',
    },
    {
      label: 'Ministério da Educação',
      url: 'https://www.gov.br/mec/pt-br',
    },
  ],
} as const satisfies NewsDocument;
