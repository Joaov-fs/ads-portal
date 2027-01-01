import type { NewsDocument } from '../../types';

export const newsCadUnico2027Renda871 = {
  kind: 'news',
  slug: 'cadunico-2027-renda-de-ate-r-871-50-por-pessoa-gas-do-povo-e-tarifa-social',
  title:
    'CadÚnico em 2027 aceita renda de até R$ 871,50 por pessoa, R$ 61 a mais que em 2026',
  description:
    'Com o mínimo de R$ 1.743, o teto por pessoa do CadÚnico sobe de R$ 810,50 para R$ 871,50. Veja as contas por tamanho de família e o efeito no Gás do Povo.',
  category: 'beneficios',
  coverImage: {
    src: '/images/news/cadunico-2027-renda-de-ate-r-871-50-por-pessoa-gas-do-povo-e-tarifa-social-foto.jpg',
    alt: 'Fachada azul de um Centro de Referência de Assistência Social (CRAS), com placa na parede, calçada de pedra e céu de fim de tarde.',
    caption:
      'CRAS de Doutor Severiano (RN): é em postos como este que a família faz ou atualiza o CadÚnico.',
    credit: 'Foto: Marcos Elias de Oliveira Júnior',
    license: 'CC0',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:CRAS_-_Doutor_Severiano_(RN).JPG',
  },
  authorId: 'sara-souza',
  publishedAt: '2027-01-01',
  updatedAt: '2027-01-01',
  tags: ['cadunico', 'salario-minimo', 'gas-do-povo', 'bolsa-familia', '2027'],
  featuredCalculators: ['bolsa-familia', 'porcentagem'],
  inOneMinute: {
    whatHappened:
      'O critério do Cadastro Único é meio salário mínimo por pessoa. Com o mínimo de 2027 em R$ 1.743, o limite da família passou a ser de R$ 871,50 para cada morador.',
    whatChangesForYou:
      'Uma família que estava um pouco acima do limite de 2026 pode agora caber no critério. Estar no cadastro não garante benefício: cada programa tem suas regras.',
    whatComesNext:
      'Quem se enquadra deve procurar o CRAS do município com CPF e documento de todos. Quem já está inscrito precisa atualizar os dados a cada 24 meses.',
  },
  highlights: [
    {
      value: 'R$ 5.229',
      label: 'Renda total de uma família de 6',
      note: 'É o limite por pessoa multiplicado por seis moradores.',
    },
    {
      value: '7,5%',
      label: 'Alta do limite por pessoa',
      note: 'É o mesmo reajuste do salário mínimo, de R$ 1.621 para R$ 1.743.',
    },
    {
      value: '18 meses',
      label: 'Quando a família já pode ser chamada',
      note: 'A atualização obrigatória continua sendo a cada 24 meses.',
    },
  ],
  sections: [
    {
      heading: 'Quanto vale o critério do CadÚnico em 2027',
      image: {
        src: '/images/news/cadunico-2027-renda-de-ate-r-871-50-por-pessoa-gas-do-povo-e-tarifa-social-detalhe.jpg',
        alt: 'Detalhe da fachada de um CRAS com a placa de identificação e as janelas de madeira.',
        caption:
          'O atendimento para inscrever ou atualizar o cadastro é feito presencialmente, no município.',
        credit: 'Foto: Marcos Elias de Oliveira Júnior',
        license: 'CC0',
        sourceUrl:
          'https://commons.wikimedia.org/wiki/File:CRAS_-_Doutor_Severiano_(RN).JPG',
      },
      paragraphs: [
        'O Cadastro Único para Programas Sociais, o CadÚnico, recebe as famílias que vivem com renda mensal de até meio salário mínimo por pessoa, segundo o Ministério do Desenvolvimento e Assistência Social (MDS). O salário mínimo de 2027 foi fixado em R$ 1.743 pelo Decreto 13.219, em vigor desde 1º/1. Metade desse valor é R$ 871,50.',
        'Em 2026, com o mínimo em R$ 1.621, o limite por pessoa era de R$ 810,50. A alta de R$ 61 acompanha o reajuste do mínimo, e foi noticiada pela Folha de Pernambuco em 29/12/2026. A conta é simples e pode ser conferida: R$ 1.743 dividido por dois.',
        'A renda é somada e dividida pelo número de pessoas da família. Por isso, o que conta não é o salário de quem trabalha, e sim a renda total dividida por todos os moradores.',
      ],
    },
    {
      heading: 'Limite por tamanho de família, de 2026 para 2027',
      paragraphs: [
        'A tabela mostra até quanto a renda mensal total da família pode chegar em cada caso, multiplicando o limite por pessoa pelo número de moradores.',
        'Veja um exemplo. Uma família de três pessoas com renda de R$ 2.500 tem R$ 833,33 por pessoa. Em 2026, estava acima do limite de R$ 810,50. Em 2027, fica abaixo de R$ 871,50. Já uma família de quatro pessoas com renda de R$ 3.500 tem R$ 875 por pessoa e continua acima do limite de 2027 por R$ 3,50 por pessoa.',
      ],
      table: {
        caption: 'Renda mensal total máxima da família, por número de pessoas',
        columns: ['Pessoas na família', 'Limite em 2026', 'Limite em 2027'],
        rows: [
          ['1', 'R$ 810,50', 'R$ 871,50'],
          ['2', 'R$ 1.621', 'R$ 1.743'],
          ['3', 'R$ 2.431,50', 'R$ 2.614,50'],
          ['4', 'R$ 3.242', 'R$ 3.486'],
          ['5', 'R$ 4.052,50', 'R$ 4.357,50'],
        ],
      },
    },
    {
      heading: 'O que o novo limite muda no Gás do Povo',
      paragraphs: [
        'O Gás do Povo usa o mesmo critério. Segundo o MDS, a família precisa estar no CadÚnico com os dados atualizados nos últimos 24 meses, ter renda de até meio salário mínimo por pessoa e não ter pendências de verificação, como CPF irregular do responsável familiar na Receita Federal.',
        'A seleção é automática, a partir dos dados do cadastro, e não exige requerimento. O programa depende da disponibilidade de recursos para incluir famílias novas e dá prioridade às beneficiárias do Bolsa Família, com duas ou mais pessoas no mesmo código familiar.',
        'Isso significa que caber no limite de R$ 871,50 é condição, mas não garante o vale. O mesmo vale para os demais programas que consultam o cadastro: cada um define os próprios critérios.',
      ],
    },
    {
      heading: 'Como inscrever ou atualizar o cadastro',
      paragraphs: [
        'O atendimento é presencial, em um posto do município, como o CRAS ou um posto de cadastramento. São exigidos o CPF de todas as pessoas da família e um documento de identificação. O comprovante de residência, de preferência a conta de luz, deve ser levado quando houver.',
        'O cadastro precisa ser atualizado a cada 24 meses, mesmo que nada tenha mudado, e a família pode ser convocada a partir de 18 meses da última atualização. Quem mora sozinho também pode se cadastrar.',
        'Famílias com renda acima do limite também podem ser cadastradas quando o CadÚnico for exigido para algum programa ou serviço. O cadastro, por si só, não dá direito automático a nenhum benefício.',
      ],
    },
  ],
  faq: [
    {
      question: 'Qual é o limite de renda do CadÚnico em 2027?',
      answer:
        'Meio salário mínimo por pessoa. Com o mínimo de R$ 1.743, são R$ 871,50 por pessoa, contra R$ 810,50 em 2026.',
    },
    {
      question: 'Estar no CadÚnico garante receber benefício?',
      answer:
        'Não. Cada programa tem critérios próprios, e alguns dependem de disponibilidade de recursos, como o Gás do Povo.',
    },
    {
      question: 'Preciso atualizar o cadastro em 2027?',
      answer:
        'Sim, se os dados têm mais de 24 meses. A família pode ser chamada a partir de 18 meses da última atualização.',
    },
  ],
  sources: [
    {
      label: 'Presidência da República: Decreto 13.219, salário mínimo de 2027',
      url: 'https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/decreto/d13219.htm',
    },
    {
      label: 'MDS: Cadastro Único',
      url: 'https://www.gov.br/mds/pt-br/acoes-e-programas/cadastro-unico',
    },
    {
      label: 'MDS: Programa Gás do Povo',
      url: 'https://www.gov.br/mds/pt-br/acoes-e-programas/gas-do-povo',
    },
    {
      label:
        'Folha de Pernambuco: CadÚnico passa a considerar renda de até R$ 871,50 por pessoa em 2027',
      url: 'https://www.folhape.com.br/economia/cadunico-passa-a-considerar-renda-de-ate-r-87150-por-pessoa-em-2027/532098/',
    },
  ],
} as const satisfies NewsDocument;
