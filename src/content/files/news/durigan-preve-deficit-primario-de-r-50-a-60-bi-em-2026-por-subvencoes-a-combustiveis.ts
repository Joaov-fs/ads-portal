import type { NewsDocument } from '../../types';

export const newsDuriganDeficit2026 = {
  kind: 'news',
  slug: 'durigan-preve-deficit-primario-de-r-50-a-60-bi-em-2026-por-subvencoes-a-combustiveis',
  title:
    'Durigan prevê déficit primário de R$ 50 bi a R$ 60 bi em 2026, por subvenções a combustíveis',
  description:
    'Ministro da Fazenda projeta déficit primário de R$ 50 bi a R$ 60 bi em 2026, 0,4% do PIB, por causa de subvenções de R$ 60 bi aos combustíveis. Veja o que muda.',
  category: 'economia',
  coverImage: {
    src: '/images/news/durigan-preve-deficit-primario-de-r-50-a-60-bi-em-2026-por-subvencoes-a-combustiveis.jpg',
    alt: 'Ilustração com relatório das contas de 2026, gráfico de linha em queda, selo de 0,4% do PIB e cédulas com moedas.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'pedro-bueno-salvador',
  publishedAt: '2026-12-18',
  updatedAt: '2026-12-18',
  tags: [
    'deficit-primario',
    'contas-publicas',
    'fazenda',
    'combustiveis',
    'subvencoes',
  ],
  featuredCalculators: ['porcentagem'],
  highlights: [
    {
      value: 'R$ 50-60 bi',
      label: 'Déficit primário previsto em 2026',
      note: 'Equivale a 0,4% do PIB.',
    },
    {
      value: 'R$ 60 bi',
      label: 'Subvenções aos combustíveis',
      note: 'Valor aproximado, sem contar dezembro.',
    },
    {
      value: '1,8%',
      label: 'Alta real máxima da despesa',
      note: 'Acima da inflação, nos próximos quatro anos.',
    },
  ],
  sections: [
    {
      heading: 'O que o ministro disse em 17/12',
      paragraphs: [
        'O ministro da Fazenda, Dario Durigan, afirmou em 17/12, em café da manhã de fim de ano com jornalistas, que o governo deve fechar 2026 com déficit primário entre R$ 50 bilhões e R$ 60 bilhões. O valor equivale a 0,4% do Produto Interno Bruto, a soma de tudo o que o país produz em um ano.',
        'O resultado primário é a diferença entre o que o governo arrecada e o que gasta, sem contar os juros da dívida. Déficit significa que a despesa superou a receita. Os números são uma projeção do ministro, não o resultado fechado do ano, que será divulgado pelo Tesouro Nacional em 2027.',
      ],
    },
    {
      heading:
        'Por que o déficit saiu do previsto: subvenções aos combustíveis',
      image: {
        src: '/images/news/durigan-preve-deficit-primario-de-r-50-a-60-bi-em-2026-por-subvencoes-a-combustiveis-detalhe.jpg',
        alt: 'Detalhe do relatório com déficit primário, percentual do PIB, subvenções e meta.',
        caption: 'Projeção apresentada pelo ministro da Fazenda em 17/12/2026.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'Durigan atribuiu o resultado às subvenções aos combustíveis, que somaram cerca de R$ 60 bilhões ao longo do ano, sem contar dezembro. Segundo a Agência Brasil, elas serviram para amenizar a alta do diesel e de outros produtos, provocada pelo conflito entre Estados Unidos e Irã.',
        'Subvenção é o dinheiro público usado para segurar o preço pago pelo consumidor. Ela entra como despesa nas contas do governo. Por isso, sem esse gasto, o resultado de 2026 ficaria bem mais perto do equilíbrio. Nas palavras do ministro, quando se tira a guerra, o resultado estaria "muito mais próximo do zero, talvez positivo".',
        'O ministro lembrou ainda que o esforço fiscal desde 2023 superou 2% do PIB e que a meta do governo é voltar a ter resultados primários positivos a partir de 2027.',
      ],
    },
    {
      heading: 'O que isso significa na prática',
      paragraphs: [
        'As regras atuais permitem que as despesas cresçam, nos próximos quatro anos, até 1,8% acima da inflação. Numa conta hipotética com inflação de 4,5% ao ano, uma despesa de R$ 100 pode subir para R$ 106,38 em um ano, pois 1,045 multiplicado por 1,018 dá 1,0638. A conta é só um exemplo, e o limite real depende dos índices de cada ano.',
        'Para o cidadão, o déficit não muda imposto, salário nem benefício de uma hora para outra. O efeito vem por outros caminhos: uma conta pública mais pressionada costuma elevar a cobrança por juros maiores nos títulos do governo, o que pode chegar ao crédito. Por outro lado, a retirada gradual das subvenções, iniciada em junho segundo o Ministério da Fazenda, pode pesar no preço dos combustíveis.',
        'A porcentagem do PIB ajuda a entender a escala. A calculadora de porcentagem do portal permite testar quanto cada parcela representa de um total, como o peso das subvenções dentro do déficit projetado.',
      ],
    },
  ],
  faq: [
    {
      question: 'O déficit de 2026 já está fechado?',
      answer:
        'Não. Os R$ 50 bilhões a R$ 60 bilhões são uma projeção do ministro da Fazenda feita em 17/12. O resultado oficial do ano sai em 2027.',
    },
    {
      question: 'O que são subvenções aos combustíveis?',
      answer:
        'É dinheiro público usado para reduzir o impacto da alta do diesel e de outros produtos no preço final. Esse gasto entra como despesa nas contas do governo.',
    },
  ],
  sources: [
    {
      label:
        'Agência Brasil: Durigan prevê déficit de até R$ 60 bilhões nas contas de 2026',
      url: 'https://agenciabrasil.ebc.com.br/economia/noticia/2026-12/ministro-da-fazenda-preve-deficit-de-ate-r-60-bi-nas-contas-de-2026',
    },
    {
      label:
        'Ministério da Fazenda: governo inicia retirada gradual de subvenções aos combustíveis',
      url: 'https://www.gov.br/fazenda/pt-br/assuntos/noticias/2026/junho/governo-inicia-retirada-gradual-de-subvencoes-aos-combustiveis',
    },
  ],
} as const satisfies NewsDocument;
