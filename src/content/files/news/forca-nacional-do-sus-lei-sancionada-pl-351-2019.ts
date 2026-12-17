import type { NewsDocument } from '../../types';

export const newsForcaNacionalSusLeiSancionada = {
  kind: 'news',
  slug: 'forca-nacional-do-sus-lei-sancionada-pl-351-2019',
  title:
    'Força Nacional do SUS vira lei e passa a ser política permanente de Estado',
  description:
    'Sancionada em 17/12, a lei dá base permanente à Força Nacional do SUS, que atua em desastres e epidemias. Veja o que muda para a população.',
  category: 'brasil',
  coverImage: {
    src: '/images/news/forca-nacional-do-sus-lei-sancionada-pl-351-2019.jpg',
    alt: 'Ilustração com documento da Força Nacional do SUS, calendário de dezembro com o dia 17 marcado e maleta de atendimento.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'pedro-bueno-salvador',
  publishedAt: '2026-12-17',
  updatedAt: '2026-12-17',
  tags: ['sus', 'saude', 'emergencia', 'lei', 'desastres'],
  featuredCalculators: ['porcentagem', 'contador-de-dias'],
  highlights: [
    {
      value: '17/12',
      label: 'Sanção da lei no Palácio do Planalto',
      note: 'O projeto é o PL 351/2019.',
    },
    { value: '170+', label: 'Missões já realizadas no país' },
    { value: '80 mil', label: 'Atendimentos diretos, aproximadamente' },
    { value: '2011', label: 'Ano em que a Força foi criada por decreto' },
  ],
  sections: [
    {
      heading: 'O que foi sancionado em 17/12',
      paragraphs: [
        'O presidente Lula sancionou em 17/12 a lei que institucionaliza a Força Nacional do SUS, o programa que leva equipes, equipamentos e insumos a lugares atingidos por desastres, epidemias ou falta de assistência. O texto é o Projeto de Lei 351/2019, de autoria de Alexandre Padilha, hoje ministro da Saúde. A sanção ocorreu no Palácio do Planalto, na cerimônia de entrega da Medalha do Mérito Oswaldo Cruz.',
        'A mudança principal está na base jurídica. A Força existe desde 2011, criada por decreto, um ato que o próprio Poder Executivo pode alterar ou revogar. Agora passa a ter respaldo em lei. Segundo a Agência Brasil, governos futuros só poderão extinguir a Força ou mudar o caráter dela com aprovação do Congresso Nacional.',
        'Esta é a etapa que faltava desde a notícia anterior do portal sobre o tema: em 25/11, o Senado aprovou o projeto e o enviou à sanção. No mesmo evento de 17/12, Lula assinou um decreto que cria a Medalha do Mérito da Força Nacional do SUS, para pessoas e instituições que contribuíram com o trabalho das equipes.',
      ],
    },
    {
      heading: 'Quando as equipes entram em ação',
      image: {
        src: '/images/news/forca-nacional-do-sus-lei-sancionada-pl-351-2019-detalhe.jpg',
        alt: 'Documento com números da Força Nacional do SUS ao lado do calendário de dezembro de 2026.',
        caption:
          'A sanção de 17/12 transforma o programa em política de Estado.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'A Força é voltada à prevenção, à assistência e à resposta em situações epidemiológicas, desastres ou falta de atendimento à população, no Brasil e também em ações humanitárias no exterior. Entre as missões citadas pelo governo estão o incêndio da Boate Kiss, em Santa Maria (RS), os rompimentos de barragens em Mariana e Brumadinho (MG) e as enchentes no Rio Grande do Sul em 2023 e 2024.',
        'Em 17/12, segundo o ministro Alexandre Padilha, uma equipe da Força estava no Pará, ajudando pessoas afetadas por grandes incêndios. O ministro também informou que o programa conta com bases descentralizadas pelo país, o que encurta o caminho até a região atingida.',
        'De acordo com o Ministério da Saúde, a Força já fez mais de 170 missões, com cerca de 3 mil voluntários e 80 mil atendimentos diretos. Em uma conta simples feita pelo portal, 80 mil atendimentos divididos por 170 missões dão uma média próxima de 470 por missão. É apenas uma referência de tamanho, porque cada operação tem duração e necessidades próprias.',
      ],
      table: {
        caption: 'A Força Nacional do SUS em números',
        columns: ['Indicador', 'Dado informado'],
        rows: [
          ['Criação', '2011, por decreto'],
          ['Missões realizadas', 'mais de 170'],
          ['Voluntários mobilizados', 'cerca de 3 mil'],
          ['Atendimentos diretos', 'cerca de 80 mil'],
          ['Pessoas beneficiadas de forma indireta', 'mais de 10 milhões'],
          ['Situação em 17/12/2026', 'lei sancionada'],
        ],
      },
    },
    {
      heading: 'O que muda para quem usa o SUS',
      paragraphs: [
        'Para o paciente, nada muda na rotina de consultas, exames e receitas. A lei não cria um serviço que a pessoa possa agendar nem um benefício em dinheiro. O efeito aparece em momentos de crise, quando a rede de um município ou estado não dá conta sozinha e precisa de reforço.',
        'Nesses casos, quem mora na área atingida continua procurando atendimento nos pontos indicados pela prefeitura, pelo governo estadual e pela Defesa Civil. As equipes da Força trabalham em conjunto com os serviços locais. Em uma emergência médica, o caminho segue sendo o telefone 192, do Samu, onde o serviço está disponível.',
        'A base em lei também dá mais previsibilidade para planejar treinamento, equipamentos e recursos para mobilizar profissionais e suprimentos. O orçamento de cada ano é que define quanto dinheiro estará disponível.',
        'Na prática, vale guardar a diferença: a Força Nacional do SUS é um reforço temporário, que chega para uma situação específica e sai quando a resposta deixa de ser necessária. O acompanhamento de doenças crônicas, a vacinação de rotina e o tratamento continuado seguem com as unidades de saúde do município e do estado, mesmo durante uma missão.',
      ],
    },
    {
      heading: 'Quem pode participar como voluntário',
      paragraphs: [
        'O cadastro de voluntários é feito pelo Ministério da Saúde, que informava em novembro que as inscrições estavam abertas. Profissionais interessados devem consultar a página oficial da Força Nacional do SUS no portal gov.br para ver as áreas procuradas, as exigências e a capacitação. Estar no cadastro não garante convocação, que depende da missão e do perfil necessário.',
        'O programa informou ainda que já promoveu mais de 80 ações de treinamento, com cerca de 20 mil pessoas capacitadas. Desconfie de mensagens que cobrem taxa para incluir alguém na equipe ou que peçam senha da conta gov.br: confirme qualquer convocação nos canais oficiais do ministério.',
      ],
    },
  ],
  faq: [
    {
      question: 'A Força Nacional do SUS é um programa novo?',
      answer:
        'Não. Ela foi criada em 2011 por decreto. A lei sancionada em 17/12 dá base permanente ao que já funcionava.',
    },
    {
      question: 'A lei muda o atendimento no posto de saúde?',
      answer:
        'Não. A Força atua em desastres, epidemias e situações de falta de assistência, em apoio à rede local.',
    },
  ],
  sources: [
    {
      label: 'Agência Gov: Lula sanciona lei da Força Nacional do SUS',
      url: 'https://agenciagov.ebc.com.br/noticias/202612/lula-e-padilha-entregam-medalha-do-merito-oswaldo-cruz-a-137-personalidades-e-instituicoes',
    },
    {
      label: 'Agência Brasil: governo institucionaliza Força Nacional do SUS',
      url: 'https://agenciabrasil.ebc.com.br/politica/noticia/2026-12/governo-institucionaliza-forca-nacional-do-sus-e-premia-cientistas',
    },
    {
      label: 'Agência Gov: Força Nacional do SUS completa 15 anos',
      url: 'https://agenciagov.ebc.com.br/noticias/202611/forca-nacional-do-sus-completa-15-anos-com-mais-de-10-milhoes-de-pessoas-beneficiadas-em-todo-o-brasil',
    },
  ],
} as const satisfies NewsDocument;
