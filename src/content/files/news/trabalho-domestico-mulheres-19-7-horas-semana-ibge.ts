import type { NewsDocument } from '../../types';

export const newsTrabalhoDomesticoPnad2025 = {
  kind: 'news',
  slug: 'trabalho-domestico-mulheres-19-7-horas-semana-ibge',
  title:
    'Mulheres dedicam 19,7 horas por semana à casa, quase o dobro dos homens',
  description:
    'IBGE mostra que mulheres gastaram 19,7 horas semanais em afazeres domésticos em 2025 e os homens, 10,9. Veja quanto essa diferença vale.',
  category: 'trabalho',
  coverImage: {
    src: '/images/news/trabalho-domestico-mulheres-19-7-horas-semana-ibge.jpg',
    alt: 'Documento da PNAD ao lado de relógio, casa, café, calculadora e chaves.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'pedro-bueno-salvador',
  publishedAt: '2026-12-16',
  updatedAt: '2026-12-16',
  tags: ['trabalho', 'ibge', 'mulheres', 'emprego-domestico'],
  featuredCalculators: ['salario-por-hora', 'custo-funcionario-clt'],
  highlights: [
    {
      value: '19,7 h',
      label: 'Afazeres das mulheres por semana',
      note: 'Homens dedicaram 10,9 horas.',
    },
    {
      value: '79,5%',
      label: 'Fizeram tarefas domésticas',
      note: '138,4 milhões de pessoas de 14 anos ou mais.',
    },
    {
      value: '8,4%',
      label: 'Domicílios que pagam ajuda',
      note: '6,7 milhões de lares.',
    },
    {
      value: '38,7 mi',
      label: 'Cuidaram de moradores ou parentes',
      note: '22,2% das pessoas de 14 anos ou mais.',
    },
  ],
  sections: [
    {
      heading: 'O que o IBGE divulgou',
      paragraphs: [
        'O IBGE divulgou em 16/12 a PNAD Contínua: Outras Formas de Trabalho, com dados de 2025 sobre pessoas de 14 anos ou mais. A pesquisa mede o trabalho que não aparece no holerite: tarefas da própria casa, cuidado de moradores e parentes e voluntariado.',
        'Segundo o levantamento, 138,4 milhões de pessoas fizeram afazeres domésticos, o que equivale a 79,5% desse público. Entre as mulheres, a taxa foi de 87,8%. Entre os homens, de 70,6%.',
        'A diferença aparece também no tempo gasto. Mulheres dedicaram em média 19,7 horas por semana a essas tarefas, contra 10,9 horas dos homens. São 8,8 horas a mais a cada semana.',
      ],
    },
    {
      heading: 'Quanto valem essas 8,8 horas',
      image: {
        src: '/images/news/trabalho-domestico-mulheres-19-7-horas-semana-ibge-detalhe.jpg',
        alt: 'Detalhe da ilustração com as horas semanais de mulheres e homens.',
        caption:
          'A diferença entre mulheres e homens é de 8,8 horas por semana.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'A pesquisa mede tempo, não dinheiro. Para dar uma noção, é possível usar o salário mínimo de 2026, de R$ 1.621, e o divisor de 210 horas mensais da jornada de 42 horas. A hora fica em cerca de R$ 7,72.',
        'Com essa referência, as 8,8 horas a mais de trabalho em casa equivalem a cerca de R$ 68 por semana. Em 52 semanas, são 457,6 horas, ou perto de R$ 3.532. O cálculo é apenas ilustrativo: não considera encargos, o valor de mercado de um serviço doméstico nem cria qualquer direito a pagamento.',
        'Quem quiser refazer a conta com o próprio salário pode usar a calculadora de salário por hora do portal e multiplicar o resultado pelas horas gastas em casa.',
      ],
      table: {
        caption: 'Horas semanais em afazeres domésticos em 2025',
        columns: ['Grupo', 'Horas por semana'],
        rows: [
          ['Todas as pessoas', '15,9'],
          ['Mulheres', '19,7'],
          ['Homens', '10,9'],
          ['Mulheres ocupadas', '18,4'],
          ['Homens ocupados', '10,8'],
        ],
      },
    },
    {
      heading: 'Emprego fora de casa não elimina a diferença',
      paragraphs: [
        'Entre quem tinha trabalho remunerado, 90,9% das mulheres e 74,8% dos homens também fizeram tarefas domésticas. As mulheres ocupadas dedicaram 18,4 horas semanais, e as não ocupadas, 21 horas. Entre os homens, o número quase não muda: 10,8 horas para ocupados e 11,3 para não ocupados.',
        'Na idade de 25 a 49 anos, 92,2% das mulheres e 74,6% dos homens fizeram afazeres. No recorte por cor ou raça, a maior taxa é a das mulheres pretas, com 90,2%, seguida das pardas, com 88,6%, e das brancas, com 86,4%. A menor é a dos homens pardos, com 68,7%.',
        'A escolaridade reduz a distância na participação: entre pessoas com ensino superior completo, a diferença entre os sexos é de 9,6 pontos percentuais, a menor do levantamento.',
      ],
    },
    {
      heading: 'Cuidado de pessoas e ajuda paga',
      paragraphs: [
        'O cuidado de moradores ou de parentes que não moram na casa envolveu 38,7 milhões de pessoas, ou 22,2% do total. A taxa foi de 29% entre as mulheres e de 14,9% entre os homens. A faixa de 25 a 49 anos teve o maior índice, de 32,6%. Somando afazeres e cuidados, as mulheres chegam a 25 horas semanais, e os homens, a 12,9.',
        'Só 6,7 milhões de domicílios, 8,4% de 79,5 milhões, pagaram trabalhadora doméstica, faxineira, babá ou cuidador. Nas casas que contratam, as mulheres gastam 18 horas por semana com afazeres. Nas que não contratam, são 22,5 horas. Para os homens, a média é de 10,1 horas com ajuda paga e 9,2 sem.',
        'Quem contrata precisa observar as regras do emprego doméstico quando há vínculo, com registro, jornada e recolhimentos pelo eSocial Doméstico.',
        'A pesquisa também contou o trabalho voluntário. Em um período de 30 dias, 8,5 milhões de pessoas participaram, o equivalente a 4,9% da população de 14 anos ou mais. As mulheres eram 59,3% dos voluntários, e a média foi de 8,8 horas no período. Entre os voluntários, 40,8% atuavam todo dia ou toda semana, 24,1% em outra frequência e 35,1% sem frequência definida. A maior participação apareceu entre pessoas com ensino superior completo, com 9%.',
      ],
    },
  ],
  faq: [
    {
      question: 'A pesquisa garante algum pagamento a quem cuida da casa?',
      answer:
        'Não. O levantamento é estatístico. Quem não tem renda pode avaliar a contribuição ao INSS como segurado facultativo, se cumprir os requisitos.',
    },
    {
      question: 'De que ano são os dados?',
      answer: 'São de 2025 e foram divulgados pelo IBGE em 16/12/2026.',
    },
  ],
  sources: [
    {
      label:
        'Agência Brasil: Mulher preta é a que mais faz trabalho doméstico não remunerado',
      url: 'https://agenciabrasil.ebc.com.br/geral/noticia/2026-12/mulher-preta-e-a-que-mais-faz-trabalho-domestico-nao-remunerado',
    },
    {
      label: 'IBGE: agenda de divulgações de 14 a 18 de dezembro',
      url: 'https://agenciadenoticias.ibge.gov.br/en/agencia-news/2184-news-agency/news/49065-ibge-disponibiliza-agenda-semanal-com-programacoes-para-os-dias-14-a-18-de-dezembro-2',
    },
  ],
} as const satisfies NewsDocument;
