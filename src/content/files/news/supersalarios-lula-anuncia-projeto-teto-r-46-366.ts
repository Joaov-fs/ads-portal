import type { NewsDocument } from '../../types';

export const newsSupersalariosAnuncioProjeto = {
  kind: 'news',
  slug: 'supersalarios-lula-anuncia-projeto-teto-r-46-366',
  title:
    'Supersalários: Lula anuncia projeto sobre pagamentos acima do teto de R$ 46.366',
  description:
    'Presidente disse em 10/12 que enviará ao Congresso proposta sobre salários acima do teto. O texto ainda não foi apresentado. Veja o que já se sabe.',
  category: 'politica',
  coverImage: {
    src: '/images/news/supersalarios-lula-anuncia-projeto-teto-r-46-366.jpg',
    alt: 'Ficha sobre supersalários com o teto de R$ 46.366,19, contracheque, calculadora, moedas e lupa.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'pedro-bueno-salvador',
  publishedAt: '2026-12-11',
  updatedAt: '2026-12-11',
  tags: ['supersalarios', 'congresso', 'servidor-publico', 'ajuste-fiscal'],
  featuredCalculators: ['porcentagem', 'irrf'],
  highlights: [
    {
      value: 'R$ 46.366,19',
      label: 'Teto mensal do funcionalismo',
      note: 'Equivale ao salário de ministro do STF.',
    },
    {
      value: '10/12',
      label: 'Data do anúncio',
      note: 'Após a diplomação no TSE.',
    },
    {
      value: '120 dias',
      label: 'Prazo citado pela Agência Gov',
      note: 'Para o Congresso deliberar sobre o tema.',
    },
  ],
  sections: [
    {
      heading: 'O que foi anunciado em 10/12',
      paragraphs: [
        'O presidente Luiz Inácio Lula da Silva afirmou em 10/12 que vai enviar ao Congresso um projeto para tratar dos chamados supersalários, os pagamentos no serviço público que ultrapassam o teto constitucional. O anúncio foi feito no discurso após a cerimônia de diplomação no Tribunal Superior Eleitoral, em Brasília.',
        'Segundo o presidente, a intenção é aproveitar a pauta intensa da Câmara e do Senado e mandar a proposta ainda naquela semana, antes do recesso. Até o fim de 10/12, o texto não havia sido apresentado, nem estavam detalhadas as categorias atingidas ou o impacto nas contas públicas.',
        'Portanto, nada muda de imediato no pagamento de servidores. Um projeto precisa ser protocolado, analisado e aprovado pelos deputados e senadores antes de virar regra.',
      ],
    },
    {
      heading: 'Como funciona o teto e onde entram os penduricalhos',
      image: {
        src: '/images/news/supersalarios-lula-anuncia-projeto-teto-r-46-366-detalhe.jpg',
        alt: 'Detalhe da ficha com o teto mensal e a referência no salário de ministro do STF, ao lado de um contracheque.',
        caption:
          'O teto vale como limite de remuneração, mas verbas extras podem ficar fora dele.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'O teto do funcionalismo é de R$ 46.366,19 por mês, o subsídio de um ministro do Supremo Tribunal Federal. Ele equivale a cerca de 28 salários mínimos de R$ 1.621.',
        'O que leva um contracheque a passar desse valor são, em geral, as verbas chamadas de indenizatórias, pagas a título de ressarcimento ou benefício e conhecidas como penduricalhos. É sobre essas verbas que a discussão no Congresso se concentra.',
        'Um exemplo hipotético: um agente público que receba o teto e mais R$ 15.000 em verbas extras teria R$ 61.366,19 no mês, valor 32,35% acima do limite. O número serve apenas para mostrar o efeito, e não descreve um cargo específico.',
      ],
    },
    {
      heading: 'O prazo criado pela lei do ajuste fiscal',
      paragraphs: [
        'O anúncio tem relação com a Lei Complementar 239, do pacote fiscal, sancionada em 24 de novembro. Segundo a Agência Gov, ela estabelece prazo de 120 dias para o Congresso apreciar e deliberar sobre uma proposta que limite as verbas indenizatórias acima do teto.',
        'Há divergência sobre o número: outras publicações citam 60 dias. A informação deste texto segue o canal oficial do governo, e vale conferir a lei quando o projeto for protocolado.',
        'O prazo é para o Congresso analisar o tema. Ele não significa que os pagamentos acima do teto serão cortados automaticamente ao fim do período.',
      ],
    },
    {
      heading: 'Já existe outro projeto no Senado',
      paragraphs: [
        'Em 4/12, o senador Alessandro Vieira (MDB-SE) apresentou o PL 6.099/2026 sobre o mesmo assunto. Ele não é o projeto anunciado pelo presidente, e os números dele não podem ser atribuídos à proposta do governo.',
        'Segundo o Times Brasil, esse texto limita o conjunto de certos benefícios, como alimentação, transporte, moradia e reembolso de plano de saúde, a 10% do salário de ministro do STF, o que dá R$ 4.636,62 por mês. Também prevê que os órgãos publiquem os pagamentos de forma individualizada.',
        'Para o contribuinte, o ponto a acompanhar é qual texto o Congresso vai adotar como base, quais verbas ficarão dentro do teto e quando as novas regras começariam a valer. Nenhuma dessas respostas está definida para o projeto do governo.',
      ],
    },
  ],
  faq: [
    {
      question: 'Os supersalários já foram cortados?',
      answer:
        'Não. Houve o anúncio de que um projeto será enviado. Ele ainda precisa ser apresentado e aprovado pelo Congresso.',
    },
    {
      question: 'Qual é o teto do serviço público?',
      answer:
        'R$ 46.366,19 por mês, o mesmo valor do subsídio de um ministro do Supremo Tribunal Federal.',
    },
    {
      question:
        'A proposta muda o salário de trabalhadores da iniciativa privada?',
      answer:
        'Não. O teto constitucional se aplica à remuneração no serviço público.',
    },
  ],
  sources: [
    {
      label:
        'Agência Brasil: Lula diz que enviará projeto para regular supersalários de servidores',
      url: 'https://agenciabrasil.ebc.com.br/politica/noticia/2026-12/lula-diz-que-enviara-projeto-para-regular-supersalarios-de-servidores',
    },
    {
      label:
        'Agência Gov: governo sanciona lei que combate privilégios tributários e fortalece o equilíbrio das contas públicas',
      url: 'https://agenciagov.ebc.com.br/noticias/202611/governo-lula-sanciona-lei-que-combate-privilegios-tributarios-e-fortalece-o-equilibrio-das-contas-publicas',
    },
    {
      label:
        'Times Brasil: projeto limita benefícios acima do teto e exige divulgação de pagamentos',
      url: 'https://timesbrasil.com.br/brasil/supersalarios-projeto-limita-beneficios-acima-do-teto-e-exige-divulgacao-de-pagamentos/',
    },
  ],
} as const satisfies NewsDocument;
