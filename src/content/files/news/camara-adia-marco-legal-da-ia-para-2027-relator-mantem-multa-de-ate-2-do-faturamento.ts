import type { NewsDocument } from '../../types';

export const newsCamaraAdiaMarcoLegalIa2027 = {
  kind: 'news',
  slug: 'camara-adia-marco-legal-da-ia-para-2027-relator-mantem-multa-de-ate-2-do-faturamento',
  title:
    'Câmara adia o marco legal da IA para 2027: o que fica valendo e o que ainda pode mudar',
  description:
    'A votação do PL 2338/2023 não ocorreu em 21/12 e fica para 2027. Veja o que muda para o usuário, a multa de até 2% do faturamento e os pontos em disputa.',
  category: 'politica',
  coverImage: {
    src: '/images/news/camara-adia-marco-legal-da-ia-para-2027-relator-mantem-multa-de-ate-2-do-faturamento.jpg',
    alt: 'Documento com os números do marco legal da IA, celular, relógio e etiqueta com a frase Fica para 2027.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'pedro-bueno-salvador',
  publishedAt: '2026-12-21',
  updatedAt: '2026-12-21',
  tags: [
    'inteligencia-artificial',
    'camara',
    'pl-2338',
    'congresso',
    'adiamento',
  ],
  featuredCalculators: ['porcentagem'],
  highlights: [
    {
      value: '2027',
      label: 'Nova data da votação',
      note: 'Compromisso de votar no início da próxima legislatura.',
    },
    {
      value: '298 a 154',
      label: 'Urgência aprovada em 16/12',
      note: 'Só a urgência foi votada, não o mérito.',
    },
    {
      value: '82',
      label: 'Emendas de plenário',
      note: 'Mais 12 pedidos de destaque, 8 deles ativos.',
    },
  ],
  sections: [
    {
      heading: 'O que mudou desde a notícia de 20/12',
      paragraphs: [
        'Na notícia de 20/12, o PortalFina informou que a Câmara dos Deputados podia votar o marco legal da inteligência artificial, o PL 2338/2023, na segunda-feira (21/12). A votação do mérito não aconteceu: segundo o Convergência Digital, o adiamento para 2027 foi confirmado nesta segunda.',
        'O relator, deputado Aguinaldo Ribeiro (PP-PB), disse que o presidente da Câmara, Hugo Motta (Republicanos-PB), assumiu o compromisso com lideranças partidárias e setores econômicos de votar a proposta no início da próxima legislatura. Não há data marcada.',
        'Até aqui, a Câmara aprovou apenas o regime de urgência, em 16/12, por 298 votos a 154, com 2 abstenções. A urgência permite levar o texto direto ao plenário, sem passar por comissão especial, mas não define o conteúdo final.',
      ],
    },
    {
      heading: 'O que ficou em aberto no texto',
      image: {
        src: '/images/news/camara-adia-marco-legal-da-ia-para-2027-relator-mantem-multa-de-ate-2-do-faturamento-detalhe.jpg',
        alt: 'Detalhe do documento com urgência de 298 a 154, 82 emendas, 12 destaques e votação em 2027.',
        caption: 'Números do projeto na Câmara até 21/12/2026.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'O projeto recebeu 82 emendas de plenário e 12 pedidos de destaque, que são votações separadas de trechos do texto. Desses, 8 seguem ativos, 3 foram retirados e 1 foi considerado prejudicado. Quatro dos destaques ativos são do PL, dois de um bloco que reúne União Brasil, PP, PSD, Republicanos, MDB, PSDB-Cidadania e Podemos, um do Novo e um da federação PT, PCdoB e PV.',
        'O principal ponto de disputa é a governança. O parecer do relator mantém o Conselho Brasileiro para Inteligência Artificial (CBIA), presidido pela Casa Civil, com sete ministérios e a ANPD. Segundo o Convergência Digital, nesse desenho a ANPD, autoridade de proteção de dados, perderia espaço, e o ponto é questionado por diferentes setores.',
        'O relator também deixou aberta a possibilidade de mudar as regras de direitos autorais e se comprometeu a negociar o parecer durante o recesso. Segundo o veículo, ficou combinado que o novo relatório será apresentado uma semana antes da votação.',
      ],
      table: {
        caption: 'Situação do PL 2338/2023 em 21/12/2026',
        columns: ['Etapa', 'Situação'],
        rows: [
          ['Aprovado no Senado', 'Dezembro de 2024'],
          ['Urgência na Câmara', 'Aprovada em 16/12, por 298 a 154'],
          ['Votação do mérito', 'Adiada para 2027'],
          [
            'Se a Câmara alterar o texto',
            'Volta ao Senado antes da sanção presidencial',
          ],
        ],
      },
    },
    {
      heading: 'O que vale hoje para quem usa IA',
      paragraphs: [
        'Enquanto o projeto não for votado e sancionado, nenhuma das regras discutidas vale: nem a multa de até 2% do faturamento bruto global do grupo econômico, nem os avisos a menores em chatbots, nem os prazos de vigência de 12 meses previstos no parecer. O texto aprovado pelo Senado em 2024 previa teto de R$ 50 milhões por infração.',
        'Na prática, o adiamento também empurra o calendário de adaptação das empresas. Se o parecer atual for aprovado sem mudanças de prazo, a maior parte das obrigações começaria 12 meses após a publicação da lei, e as regras de direitos autorais, 6 meses depois. Portanto, uma lei publicada no meio de 2027 só teria a maior parte das regras vigentes em meados de 2028.',
      ],
    },
    {
      heading: 'Quanto pesa a diferença na multa: um exemplo',
      paragraphs: [
        'Para uma empresa com faturamento bruto global de R$ 5 bilhões no último exercício, o teto de 2% do parecer equivale a R$ 100 milhões (R$ 5.000.000.000 x 0,02). No texto do Senado, o limite era de R$ 50 milhões por infração, ou seja, metade desse valor, e independia do tamanho da empresa.',
        'Já para uma empresa com faturamento de R$ 100 milhões, o teto de 2% seria de R$ 2 milhões, abaixo dos R$ 50 milhões do texto antigo. O limite de 2% é um teto, e a sanção deve considerar a gravidade da infração.',
      ],
    },
  ],
  faq: [
    {
      question: 'O marco legal da IA foi aprovado?',
      answer:
        'Não. A Câmara aprovou apenas a urgência em 16/12. A votação do mérito ficou para 2027.',
    },
    {
      question: 'Quando a Câmara deve votar o projeto?',
      answer:
        'No início da próxima legislatura, segundo o relator, Aguinaldo Ribeiro. Não há data definida.',
    },
    {
      question: 'Alguma regra do projeto já vale?',
      answer:
        'Não. Multas, avisos em chatbots e prazos só valem depois que a Câmara votar, o Senado analisar eventuais mudanças e a lei for sancionada.',
    },
  ],
  sources: [
    {
      label:
        'Convergência Digital: Câmara adia votação do PL de IA para 2027 (21/12/2026)',
      url: 'https://convergenciadigital.com.br/governo/camara-adia-votacao-do-pl-de-ia-para-2027-relator-insiste-na-criacao-de-conselho-de-ia-e-esvazia-a-anpd/',
    },
    {
      label:
        'Convergência Digital: sem texto divulgado, Câmara vai votar PL de inteligência artificial (16/12/2026)',
      url: 'https://convergenciadigital.com.br/governo/sem-texto-divulgado-camara-vai-votar-pl-de-inteligencia-artificial/',
    },
    {
      label:
        'Central do Varejo: substitutivo prevê multa de até 2% do faturamento global (18/12/2026)',
      url: 'https://centraldovarejo.com.br/marco-legal-da-inteligencia-artificial-substitutivo-preve-multa-de-ate-2-do-faturamento-global-e-elimina-teto-de-r-50-milhoes/',
    },
    {
      label: 'Câmara dos Deputados: ficha de tramitação do PL 2338/2023',
      url: 'https://www.camara.leg.br/proposicoesWeb/fichadetramitacao?idProposicao=2487262',
    },
  ],
} as const satisfies NewsDocument;
