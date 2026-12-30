import type { NewsDocument } from '../../types';

export const newsLei15600Safristas = {
  kind: 'news',
  slug: 'lei-15600-safristas-mantem-bolsa-familia-renda-do-contrato-de-safra-fora-do-calculo',
  title:
    'Lei 15.600: renda do contrato de safra sai do cálculo e o safrista mantém o Bolsa Família',
  description:
    'A Lei 15.600, publicada em 29/12, tira a remuneração do contrato de safra da renda familiar usada para manter benefícios sociais como o Bolsa Família.',
  category: 'beneficios',
  coverImage: {
    src: '/images/news/lei-15600-safristas-mantem-bolsa-familia-renda-do-contrato-de-safra-fora-do-calculo-foto.jpg',
    alt: 'Mesa diretora do plenário da Câmara dos Deputados durante sessão conjunta do Congresso Nacional, com autoridades sentadas e a bandeira do Brasil ao fundo.',
    caption:
      'Sessão conjunta do Congresso Nacional em 17/12/2026, no plenário da Câmara dos Deputados.',
    credit: 'Foto: Ton Molina/Agência Senado',
    license: 'CC BY-SA 4.0',
    sourceUrl: 'https://www.flickr.com/photos/agenciasenado/55715188045/',
  },
  authorId: 'sara-souza',
  publishedAt: '2026-12-30',
  updatedAt: '2026-12-30',
  tags: ['safrista', 'bolsa-familia', 'trabalho-rural', 'lei', 'beneficios'],
  featuredCalculators: ['bolsa-familia', 'salario-por-hora'],
  inOneMinute: {
    whatHappened:
      'Depois da derrubada do veto presidencial pelo Congresso em 17/12, o projeto foi promulgado e virou a Lei 15.600, que saiu no Diário Oficial da União de 29/12/2026.',
    whatChangesForYou:
      'Quem já recebe o Bolsa Família ou outro benefício social e trabalha em contrato de safra não deve perder o benefício por causa do salário da colheita, que deixa de entrar na renda familiar.',
    whatComesNext:
      'Falta a regulamentação prática: o empregador fica dispensado de informar o contrato de safra no eSocial até existir um campo próprio, e o órgão gestor do Bolsa Família precisa ter acesso a esses dados.',
  },
  highlights: [
    {
      value: '7,4 mil',
      label: 'Safristas formalizados em 2025',
      note: 'Dado do Ministério do Trabalho e Emprego citado pela Agência Senado.',
    },
    {
      value: '486%',
      label: 'Alta frente a 2022',
      note: 'Aumento do número de safristas formalizados em três anos.',
    },
    {
      value: '3 anos',
      label: 'Da apresentação à lei',
      note: 'O PL 715/2023 foi apresentado em 2023 e virou lei no fim de 2026.',
    },
  ],
  sections: [
    {
      heading: 'O que a Lei 15.600 muda para o trabalhador de safra',
      paragraphs: [
        'A Lei 15.600, de 2026, foi publicada no Diário Oficial da União de 29/12/2026 e trata dos trabalhadores contratados por safra, os safristas, que atuam em colheitas temporárias, como as de laranja, uva e maçã. Segundo a Agência Senado, a remuneração desse contrato não será considerada no cálculo da renda familiar mensal usada para manter benefícios sociais, entre eles o Bolsa Família.',
        'Na prática, a lei evita um problema conhecido: a família que recebe o benefício, sobe de renda durante alguns meses de colheita e perde o auxílio justamente quando o contrato acaba e o dinheiro some. Com a regra nova, o salário do contrato de safra fica fora da conta, e o trabalhador não precisa escolher entre a vaga temporária e o benefício.',
        'A proteção vale para quem já está recebendo o benefício, conforme a Agência Senado. Outros tipos de trabalho temporário continuam entrando no cálculo da renda familiar normalmente, e o texto não cria benefício novo nem muda o valor do Bolsa Família.',
      ],
    },
    {
      heading: 'Do veto à promulgação',
      image: {
        src: '/images/news/lei-15600-safristas-mantem-bolsa-familia-renda-do-contrato-de-safra-fora-do-calculo-detalhe.jpg',
        alt: 'Mesa do plenário durante a sessão do Congresso Nacional, com um relógio de contagem de tempo à frente e a presidência ao centro.',
        caption:
          'Sessão conjunta do Congresso Nacional em 17/12/2026, quando o veto foi derrubado.',
        credit: 'Foto: Ton Molina/Agência Senado',
        license: 'CC BY-SA 4.0',
        sourceUrl: 'https://www.flickr.com/photos/agenciasenado/55714771701/',
      },
      paragraphs: [
        'O texto nasceu do PL 715/2023. A Câmara aprovou o projeto em junho de 2024, e o Senado o aprovou em dezembro de 2025, com relatoria do senador Jaime Bagattoli (PL-RO). Como houve mudança no Senado, o projeto voltou à Câmara, que concluiu a votação em maio de 2026.',
        'O presidente Lula vetou o projeto por inteiro em 10/06/2026. O argumento foi que a medida criaria uma despesa obrigatória de caráter continuado sem estimativa de impacto orçamentário e financeiro, sem indicação da origem dos recursos e sem compatibilidade com as metas fiscais. Em sessão do Congresso Nacional em 17/12/2026, o veto (identificado como Veto 29/2026) foi derrubado, e o texto seguiu para promulgação.',
        'A promulgação foi feita pelo presidente do Senado, Davi Alcolumbre, na segunda-feira, 28/12, e a lei saiu no Diário Oficial no dia seguinte. A Agência Senado não informa a data de entrada em vigor, então vale conferir o texto da Lei 15.600 no Diário Oficial.',
      ],
      table: {
        caption: 'A tramitação do PL 715/2023',
        columns: ['Etapa', 'Data'],
        rows: [
          ['Aprovação na Câmara', 'Junho de 2024'],
          ['Aprovação no Senado, com mudanças', 'Dezembro de 2025'],
          ['Votação final na Câmara', 'Maio de 2026'],
          ['Veto integral', '10/06/2026'],
          ['Veto derrubado no Congresso', '17/12/2026'],
          ['Promulgação', '28/12/2026'],
          ['Publicação no Diário Oficial', '29/12/2026'],
        ],
      },
    },
    {
      heading: 'O que muda para empregador e para o governo',
      paragraphs: [
        'Segundo a Agência Senado, o empregador fica dispensado de informar no eSocial os dados do contrato de safra para essa finalidade enquanto não for criado um campo específico no sistema. Essas informações, porém, devem ficar acessíveis ao órgão gestor do Bolsa Família, para que o governo consiga acompanhar os casos.',
        'O texto define contratos de safra como aqueles cuja duração varia conforme a atividade agrária, do preparo do solo à colheita. A formalização desse tipo de vaga cresceu: o Ministério do Trabalho e Emprego contabilizou 7,4 mil safristas formalizados em 2025, alta de 486% em relação a 2022, segundo a Agência Senado.',
        'Durante a tramitação, o relator disse que a medida dá legalidade para a colheita de frutas como laranja, uva e maçã. Para o trabalhador, o ponto central é o mesmo: poder aceitar a vaga de safra sem medo de perder o benefício. Quem tem dúvida sobre a própria situação deve procurar o CRAS ou a prefeitura, que cuidam do Cadastro Único.',
      ],
    },
  ],
  faq: [
    {
      question: 'O safrista perde o Bolsa Família ao ser contratado?',
      answer:
        'Pela Lei 15.600, a remuneração do contrato de safra não entra no cálculo da renda familiar para manter benefícios sociais. A proteção vale para quem já recebe o benefício.',
    },
    {
      question: 'A lei vale para qualquer trabalho temporário?',
      answer:
        'Não. Segundo a Agência Senado, outros tipos de trabalho temporário continuam entrando no cálculo da renda familiar.',
    },
    {
      question: 'Quando a lei entra em vigor?',
      answer:
        'A Agência Senado não informa a data de vigência. O texto está no Diário Oficial da União de 29/12/2026 e deve ser conferido por quem precisa da data exata.',
    },
  ],
  sources: [
    {
      label:
        'Agência Senado: lei garante benefício social a trabalhador contratado por safra',
      url: 'https://www12.senado.leg.br/noticias/materias/2026/12/29/lei-garante-beneficio-social-a-trabalhador-contratado-por-safra',
    },
    {
      label:
        'Agência Senado: trabalhador safrista poderá receber benefício social mesmo com renda extra',
      url: 'https://www12.senado.leg.br/noticias/materias/2026/12/17/trabalhador-safrista-podera-receber-beneficio-social-mesmo-com-renda-extra',
    },
    {
      label: 'Imprensa Nacional: Diário Oficial da União',
      url: 'https://www.in.gov.br/',
    },
  ],
} as const satisfies NewsDocument;
