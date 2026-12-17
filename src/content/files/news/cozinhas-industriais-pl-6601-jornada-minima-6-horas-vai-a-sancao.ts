import type { NewsDocument } from '../../types';

export const newsCozinhasIndustriaisSancao = {
  kind: 'news',
  slug: 'cozinhas-industriais-pl-6601-jornada-minima-6-horas-vai-a-sancao',
  title:
    'Trabalhador de cozinha industrial: projeto com jornada mínima de 6 horas vai à sanção',
  description:
    'Senado aprovou em 16/12 o PL 6.601/2025, com regras de piso, jornada e insalubridade para refeitórios e cozinhas industriais.',
  category: 'trabalho',
  coverImage: {
    src: '/images/news/cozinhas-industriais-pl-6601-jornada-minima-6-horas-vai-a-sancao.jpg',
    alt: 'Ilustração com o resumo do projeto para cozinhas industriais, marmitas e relógio.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'sara-souza',
  publishedAt: '2026-12-17',
  updatedAt: '2026-12-17',
  tags: ['trabalho', 'clt', 'insalubridade', 'piso-salarial', 'senado'],
  featuredCalculators: ['insalubridade', 'salario-liquido', 'periculosidade'],
  highlights: [
    {
      value: '6 horas',
      label: 'Jornada diária mínima',
      note: 'Norma coletiva não pode reduzir abaixo disso.',
    },
    {
      value: 'PL 6.601/25',
      label: 'Projeto que vai à sanção',
      note: 'Aprovado pelo Senado em 16/12.',
    },
    {
      value: 'R$ 324,20',
      label: 'Insalubridade média em 2026',
      note: 'Exemplo: 20% do salário mínimo de R$ 1.621.',
    },
  ],
  sections: [
    {
      heading: 'O que foi aprovado',
      paragraphs: [
        'O Senado aprovou em 16/12 o Projeto de Lei 6.601/2025, do deputado Marcos Pereira (Republicanos-SP), que trata dos direitos de profissionais de unidades de refeições coletivas. A relatora na Comissão de Assuntos Sociais foi a senadora Damares Alves (Republicanos-DF), com uma emenda de redação. O texto segue para sanção presidencial.',
        'Entram nessa categoria os refeitórios, as centrais de preparo e as cozinhas industriais que atendem empresas, escolas e hospitais. São cozinheiros, auxiliares e outros profissionais que preparam e servem refeições em grande quantidade.',
        'Enquanto não houver sanção e publicação, nada muda na rotina de quem trabalha no setor. O presidente ainda pode sancionar ou vetar o texto, no todo ou em parte. A notícia do Senado não informa data de início de vigência.',
      ],
    },
    {
      heading: 'Piso e jornada',
      image: {
        src: '/images/news/cozinhas-industriais-pl-6601-jornada-minima-6-horas-vai-a-sancao-detalhe.jpg',
        alt: 'Detalhe da ilustração com jornada mínima de 6 horas e próximo passo.',
        caption: 'Os principais pontos do texto que aguarda sanção.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'O projeto garante o piso salarial definido em acordos ou convenções coletivas da categoria. Se houver conflito entre normas, prevalece a condição mais favorável ao empregado. Na administração pública e nas estatais, o piso segue o regime jurídico aplicável e os limites do orçamento.',
        'A jornada continua regida pela CLT e pelas negociações coletivas, mas com um limite: a norma coletiva não pode reduzir o período diário para menos de seis horas. Os intervalos previstos em lei continuam valendo.',
        'O projeto não fixa um valor de piso em reais. Para saber quanto vale o da sua região, é preciso consultar a convenção coletiva do sindicato da categoria.',
      ],
      table: {
        caption: 'Principais pontos do PL 6.601/2025',
        columns: ['Tema', 'Regra prevista'],
        rows: [
          ['Piso', 'Acordo ou convenção coletiva'],
          ['Jornada diária', 'Mínimo de 6 horas'],
          ['Insalubridade e periculosidade', 'Regras da CLT'],
          ['Aposentadoria especial', 'Se cumpridos os requisitos legais'],
          ['Próximo passo', 'Sanção presidencial'],
        ],
      },
    },
    {
      heading: 'Calor, risco e insalubridade',
      paragraphs: [
        'O texto manda aplicar as regras da CLT sobre insalubridade e periculosidade. Isso não significa adicional automático: o direito depende da avaliação das condições de trabalho e do enquadramento nas normas de segurança.',
        'Veja um exemplo calculado. Quando a insalubridade é reconhecida no grau médio, o adicional é de 20% sobre o salário mínimo, na regra usada em geral. Com o mínimo de 2026, de R$ 1.621, o valor é de R$ 324,20 por mês. No grau mínimo, de 10%, são R$ 162,10, e no máximo, de 40%, R$ 648,40. Convenções coletivas podem adotar base mais favorável.',
        'As empresas também terão de organizar o trabalho considerando o volume de refeições, o esforço físico e as condições das cozinhas, como calor, umidade e variação de temperatura, além de normas sanitárias, segurança dos alimentos e riscos ergonômicos.',
      ],
    },
    {
      heading: 'Aposentadoria especial e o que fazer agora',
      paragraphs: [
        'O projeto prevê a possibilidade de aposentadoria especial, desde que cumpridos os requisitos legais. Não basta trabalhar em cozinha industrial: é necessário comprovar a exposição a agentes nocivos nos termos exigidos pela Previdência, com os documentos fornecidos pelo empregador.',
        'Por enquanto, o trabalhador pode guardar holerites, cópia da convenção coletiva e documentos sobre as condições do ambiente. Esse material ajuda a conferir o piso, a jornada e eventuais adicionais quando a lei for publicada.',
        'Em caso de dúvida sobre um pagamento, o caminho é procurar o sindicato, o setor de pessoal da empresa ou orientação jurídica.',
        'Um segundo exemplo ajuda a ver o peso do adicional no ano. Com insalubridade média de R$ 324,20 por mês, o total em 12 meses chega a R$ 3.890,40, sem contar os reflexos em férias, 13º e FGTS. O número vale apenas quando o direito é reconhecido, e muda quando o salário mínimo é reajustado.',
        'Quem acompanha o tema deve observar a publicação no Diário Oficial da União. É lá que aparecem a data em que a lei começa a valer e eventuais vetos a partes do texto aprovado.',
      ],
    },
  ],
  faq: [
    {
      question: 'A jornada de 6 horas já vale?',
      answer:
        'Ainda não como lei. O projeto precisa ser sancionado e publicado.',
    },
    {
      question: 'Todo trabalhador de cozinha terá adicional de insalubridade?',
      answer:
        'Não. O adicional depende das condições de trabalho, avaliadas conforme as regras da CLT.',
    },
  ],
  sources: [
    {
      label:
        'Agência Senado: proteção a trabalhadores de refeitórios vai à sanção',
      url: 'https://www12.senado.leg.br/noticias/materias/2026/12/16/protecao-a-trabalhadores-de-refeitorios-e-cozinhas-industriais-vai-a-sancao',
    },
    {
      label: 'Planalto: Consolidação das Leis do Trabalho',
      url: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del5452.htm',
    },
  ],
} as const satisfies NewsDocument;
