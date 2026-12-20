import type { NewsDocument } from '../../types';

export const newsMarcoLegalIaVotacao2112 = {
  kind: 'news',
  slug: 'marco-legal-da-ia-camara-pode-votar-em-21-12-o-que-o-texto-preve',
  title:
    'Câmara pode votar o marco legal da IA em 21/12: o que o texto prevê e o que muda para o usuário',
  description:
    'PL 2338/2023 tem votação prevista para segunda-feira (21/12), antes do recesso. Veja multa de até 2% do faturamento, regras para chatbots e prazos de vigência.',
  category: 'politica',
  coverImage: {
    src: '/images/news/marco-legal-da-ia-camara-pode-votar-em-21-12-o-que-o-texto-preve.jpg',
    alt: 'Documento com os dados do marco legal da inteligência artificial, etiqueta com a data 21/12 e carimbo em pauta.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'thales-xavier',
  publishedAt: '2026-12-20',
  updatedAt: '2026-12-20',
  tags: [
    'inteligencia-artificial',
    'camara',
    'pl-2338',
    'congresso',
    'chatbots',
  ],
  featuredCalculators: ['porcentagem'],
  highlights: [
    {
      value: '21/12',
      label: 'Votação prevista na Câmara',
      note: 'Segunda-feira, antes do recesso que começa em 23/12.',
    },
    {
      value: 'até 2%',
      label: 'Multa sobre o faturamento',
      note: 'Do grupo econômico, no último exercício.',
    },
    {
      value: '12 meses',
      label: 'Vigência da maior parte',
      note: 'Direitos autorais valem 6 meses após a publicação.',
    },
  ],
  sections: [
    {
      heading: 'O que está marcado para segunda-feira (21/12)',
      paragraphs: [
        'A Câmara dos Deputados pode votar na segunda-feira (21/12) o projeto que regulamenta a inteligência artificial no Brasil, o PL 2338/2023. A previsão foi dada pelo presidente da Mesa do Congresso, senador Davi Alcolumbre, depois que a votação, que estava na pauta de quinta-feira (17/12), foi adiada por falta de acordo, segundo a Agência Câmara.',
        'O projeto nasceu no Senado, que aprovou o texto em dezembro de 2024. Na Câmara, o relator é o deputado Aguinaldo Ribeiro (PP-PB), que apresentou um substitutivo, isto é, uma versão com mudanças. Se a Câmara aprovar essa versão, o projeto volta ao Senado, que decide se aceita ou não as alterações. Só depois vai à sanção presidencial.',
        'A Câmara já aprovou o regime de urgência para o tema na quarta-feira (16/12). O recesso parlamentar começa em 23/12, e a reportagem da CNN publicada pela Itatiaia registra que, sem acordo, a análise pode ficar para 2027.',
      ],
    },
    {
      heading: 'O que o substitutivo prevê, segundo a imprensa',
      image: {
        src: '/images/news/marco-legal-da-ia-camara-pode-votar-em-21-12-o-que-o-texto-preve-detalhe.jpg',
        alt: 'Detalhe do documento com projeto, votação prevista, multa máxima e vigência.',
        caption: 'Principais pontos do substitutivo ao PL 2338/2023.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'Parlamentares reclamaram que o texto integral do relator não estava disponível antes da votação. Por isso, os pontos abaixo seguem o que foi publicado pela CNN e pela Itatiaia em 18/12 e podem mudar até o plenário votar.',
        'Sobre as regras de risco, o texto reúne os sistemas em três grupos: práticas vedadas, hipóteses de alto risco e demais aplicações. Entre os sistemas de alto risco estariam os que simulam relações sociais e vínculos emocionais, os de aconselhamento psicológico e os que ameacem a integridade das eleições. A proibição de reconhecimento biométrico remoto em tempo real em espaços públicos continua, com exceções de segurança pública previstas em lei.',
        'Sobre a governança, o substitutivo cria o Conselho Brasileiro para Inteligência Artificial (CBIA), presidido pela Casa Civil, com representantes de sete ministérios. A ANPD, autoridade de proteção de dados, passa a ser a secretaria-executiva. A fiscalização continua com autoridades setoriais, como Anatel e Anvisa.',
      ],
      table: {
        caption: 'Pontos do substitutivo, segundo as reportagens de 18/12',
        columns: ['Tema', 'Texto do Senado (2024)', 'Substitutivo na Câmara'],
        rows: [
          [
            'Multa máxima',
            'Até R$ 50 milhões por infração',
            'Até 2% do faturamento bruto global do grupo',
          ],
          [
            'Sem faturamento',
            'Não informado',
            'De R$ 10 a R$ 1 mil por pessoa impactada',
          ],
          [
            'Direitos autorais',
            'Remuneração aos titulares de obras usadas no treino',
            'Obrigação restrita à IA generativa ou a práticas predatórias',
          ],
          [
            'Alto risco',
            'Lista fechada na lei',
            'Hipóteses gerais, atualizáveis pelo CBIA',
          ],
        ],
      },
    },
    {
      heading: 'O que muda para quem usa chatbots e redes',
      paragraphs: [
        'Para o usuário comum, o ponto mais direto é a proteção de crianças e adolescentes. Segundo a reportagem, chatbots e assistentes que interagem com menores teriam de avisar, no início e a cada três horas, que o interlocutor é uma IA, oferecer lembretes de pausa e bloquear conteúdo sexualmente explícito ou que incentive automutilação e suicídio. Também haveria protocolo de encaminhamento a apoio psicológico em situações de risco.',
        'O texto também proíbe sistemas que gerem imagens, vídeos ou áudios de abuso sexual infantil ou representações sexualmente sugestivas de crianças e adolescentes. Quanto aos direitos autorais, os desenvolvedores de IA generativa teriam de publicar um resumo dos conteúdos protegidos usados no treinamento, preservados os segredos comerciais.',
        'Quanto aos prazos, as práticas vedadas e as medidas de fomento valeriam a partir da publicação da lei. As regras de direitos autorais entrariam em vigor seis meses depois, e o restante, 12 meses depois.',
      ],
    },
    {
      heading: 'Quanto pode custar a multa: um exemplo',
      paragraphs: [
        'O limite de 2% é um teto, e a sanção deve considerar a gravidade da infração. Para entender a escala, imagine um grupo econômico com faturamento bruto global de R$ 1 bilhão no último exercício: 2% de R$ 1.000.000.000 dá R$ 20 milhões. No texto de 2024, o teto era fixo, de R$ 50 milhões por infração, independentemente do tamanho da empresa.',
        'Quando a empresa não tem faturamento a declarar, a multa seria calculada por pessoa impactada. Se 500 pessoas forem afetadas, a conta vai de R$ 5.000 (500 x R$ 10) a R$ 500.000 (500 x R$ 1.000).',
      ],
    },
    {
      heading: 'Quem pede mais tempo e o que pode acontecer',
      paragraphs: [
        'Segundo a Agência Câmara, partidos ameaçaram obstruir a pauta, e deputados criticaram a dificuldade de saber as alterações propostas ao texto. O Mobile Time registra que o Google se manifestou contra a pressa e que o Movimento Brasil Competitivo pediu tempo para analisar os efeitos das regras sobre indústria, saúde e agronegócio. Do outro lado, a CNN informa que o presidente Lula e a ministra da Gestão e da Inovação, Esther Dweck, pressionam pela aprovação.',
        'Por enquanto, nada muda para o usuário: o projeto ainda não foi votado, e uma aprovação na Câmara não encerra o processo, porque o texto ainda precisa voltar ao Senado e passar pela sanção. Vale conferir o resultado da sessão de 21/12 nos canais oficiais da Câmara antes de tratar qualquer regra como vigente.',
      ],
    },
  ],
  faq: [
    {
      question: 'O marco legal da IA já vale?',
      answer:
        'Não. O PL 2338/2023 ainda não foi votado pela Câmara. Se for aprovado com mudanças, volta ao Senado e depois segue para a sanção presidencial.',
    },
    {
      question: 'Quando a Câmara deve votar?',
      answer:
        'A previsão é segunda-feira (21/12), antes do recesso parlamentar que começa em 23/12. Sem acordo, a votação pode ficar para 2027.',
    },
    {
      question: 'Qual seria a multa para quem descumprir?',
      answer:
        'Segundo as reportagens, até 2% do faturamento bruto global do grupo econômico no último exercício. Sem faturamento, de R$ 10 a R$ 1 mil por pessoa impactada.',
    },
  ],
  sources: [
    {
      label:
        'Agência Câmara: Câmara pode votar na segunda-feira projeto que regulamenta a inteligência artificial (17/12/2026)',
      url: 'https://camara.leg.br/noticias/1331185-camara-pode-votar-na-segunda-feira-projeto-que-regulamenta-a-inteligencia-artificial',
    },
    {
      label: 'Câmara dos Deputados: ficha de tramitação do PL 2338/2023',
      url: 'https://www.camara.leg.br/proposicoesWeb/fichadetramitacao?idProposicao=2487262',
    },
    {
      label:
        'Itatiaia/CNN: marco legal da IA e Orçamento 2027 no Congresso (18/12/2026)',
      url: 'https://www.itatiaia.com.br/politica/marco-legal-inteligencia-artificial-congresso-orcamento-2027/',
    },
    {
      label:
        'Convergência Digital: sem consenso, Congresso tenta votar PL da IA na segunda (21/12)',
      url: 'https://convergenciadigital.com.br/governo/sem-consenso-congresso-tenta-votar-pl-de-inteligencia-artificial-na-segunda-21-de-dezembro/',
    },
    {
      label: 'Mobile Time: marco legal de IA adia (18/12/2026)',
      url: 'https://mobiletime.com.br/noticias/18/12/2026/marco-legal-de-ia-adia',
    },
  ],
} as const satisfies NewsDocument;
