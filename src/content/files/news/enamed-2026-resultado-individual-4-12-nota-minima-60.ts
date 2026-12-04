import type { NewsDocument } from '../../types';

export const newsEnamed2026ResultadoIndividual = {
  kind: 'news',
  slug: 'enamed-2026-resultado-individual-4-12-nota-minima-60',
  title:
    'Enamed 2026: resultado sai em 4/12 e é preciso nota 60 para ser considerado proficiente',
  description:
    'Inep libera em 4/12 a nota individual e o gabarito definitivo do Enamed 2026. Veja como consultar, o que muda para o registro médico e os prazos.',
  category: 'brasil',
  coverImage: {
    src: '/images/news/enamed-2026-resultado-individual-4-12-nota-minima-60.jpg',
    alt: 'Boletim do Enamed 2026 com a nota de corte 60, calendário de dezembro e um estetoscópio.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'pedro-bueno-salvador',
  publishedAt: '2026-12-04',
  updatedAt: '2026-12-04',
  tags: ['enamed', 'medicina', 'inep', 'educacao'],
  featuredCalculators: ['contador-de-dias', 'porcentagem'],
  highlights: [
    {
      value: '60',
      label: 'Nota de corte para proficiência',
      note: 'Pontuação calculada pela TRI.',
    },
    {
      value: '152,9 mil',
      label: 'Inscritos na 2ª edição',
      note: 'Alta de mais de 58% sobre o ano anterior.',
    },
    {
      value: '12/1/2027',
      label: 'Resultado para alunos do 4º ano',
      note: 'Por boletim de desempenho.',
    },
  ],
  sections: [
    {
      heading: 'O que foi liberado em 4/12',
      paragraphs: [
        'O Instituto Nacional de Estudos e Pesquisas Educacionais Anísio Teixeira (Inep) marcou para 4/12/2026 a divulgação do resultado individual final e do gabarito definitivo da 2ª edição do Exame Nacional de Avaliação da Formação Médica (Enamed) para os concluintes de medicina. A prova foi aplicada em 13 de setembro.',
        'A edição teve 152,9 mil inscritos, mais de 58% acima do ano anterior, com a inclusão dos estudantes do 4º ano do curso. Para esse grupo, o resultado final chega mais tarde, a partir de 12/1/2027, por meio de um boletim de desempenho.',
        'A nota é informada no Sistema Enamed, no endereço eletrônico do Inep, e o acesso ao boletim usa CPF e senha da conta gov.br. A pontuação também é compartilhada com a instituição de ensino, em caráter restrito.',
      ],
    },
    {
      heading: 'Como a nota funciona',
      image: {
        src: '/images/news/enamed-2026-resultado-individual-4-12-nota-minima-60-detalhe.jpg',
        alt: 'Detalhe do boletim do Enamed com a nota de corte e os prazos.',
        caption:
          'A partir de 60 pontos, o participante é considerado proficiente.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'A pontuação é calculada pela Teoria de Resposta ao Item (TRI), método que considera a dificuldade e o comportamento das questões. Por isso, o número de acertos no gabarito não se transforma diretamente em nota.',
        'O ponto de corte é de 60 pontos: quem tira 60 ou mais é considerado proficiente. Em um exemplo hipotético, um participante com 57 pontos ficaria 3 pontos abaixo da linha, o equivalente a 5% de 60. Um participante com 66 ficaria 6 pontos acima, ou 10% além do mínimo.',
        'A nota individual não é a mesma coisa que o conceito do curso, que vai de 1 a 5. O Conceito Enade das graduações está previsto para sair a partir de 14/12, no portal do Inep.',
      ],
      table: {
        caption: 'Próximas datas do Enamed 2026',
        columns: ['Data', 'O que sai'],
        rows: [
          [
            '4/12/2026',
            'Resultado individual e gabarito definitivo dos concluintes',
          ],
          ['A partir de 14/12/2026', 'Conceito Enade dos cursos'],
          ['A partir de 12/1/2027', 'Resultado dos alunos do 4º ano'],
        ],
      },
    },
    {
      heading: 'O que muda para o registro de médico',
      paragraphs: [
        'Lei sancionada em novembro passou a exigir a proficiência para o registro no Conselho Regional de Medicina (CRM). Segundo a Agência Brasil, quem não alcançar o mínimo pode refazer o exame a cada seis meses, mas fica impedido de exercer a medicina até ser aprovado.',
        'A nota do Enamed também vale como a etapa objetiva do Exame Nacional de Residência (Enare), usado na seleção para vagas de residência médica. Quem pretende concorrer deve guardar o boletim e conferir o edital do processo em que vai se inscrever, com datas e critérios próprios.',
      ],
    },
    {
      heading: 'O que fazer agora',
      paragraphs: [
        'Antes de consultar, confira se a conta gov.br está ativa e se a senha funciona. Acesse apenas o Sistema Enamed pelo caminho oficial do Inep e desconfie de mensagens que ofereçam a nota em troca de pagamento, senha ou código recebido por SMS.',
        'Se algum dado do boletim parecer errado, consulte o edital do exame, que reúne as regras da edição, e procure os canais de atendimento do Inep.',
        'Para quem é do 4º ano, a espera é mais longa: de 4/12/2026 a 12/1/2027 são 39 dias corridos. A calculadora de contagem de dias do portal ajuda a acompanhar esse e os outros prazos.',
      ],
    },
  ],
  faq: [
    {
      question: 'Onde consultar a nota do Enamed 2026?',
      answer:
        'No Sistema Enamed, do Inep. O acesso ao boletim usa CPF e senha da conta gov.br.',
    },
    {
      question: 'Quem tira menos de 60 pode trabalhar como médico?',
      answer:
        'Pela regra descrita pela Agência Brasil, não. O registro no CRM depende da proficiência, e o exame pode ser refeito a cada seis meses.',
    },
  ],
  sources: [
    {
      label:
        'Agência Brasil: Enamed 2026, resultados individuais serão divulgados nesta sexta',
      url: 'https://agenciabrasil.ebc.com.br/educacao/noticia/2026-12/enamed-2026-resultados-individuais-serao-divulgados-nesta-sexta',
    },
    {
      label: 'Inep: edital do Enamed 2026',
      url: 'https://download.inep.gov.br/enamed/edital_71_de_28_de_maio_de_2026.pdf',
    },
    {
      label: 'Inep: portal oficial',
      url: 'https://www.gov.br/inep/pt-br',
    },
  ],
} as const satisfies NewsDocument;
