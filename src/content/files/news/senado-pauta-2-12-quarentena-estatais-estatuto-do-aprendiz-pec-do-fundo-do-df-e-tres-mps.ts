import type { NewsDocument } from '../../types';

export const newsSenadoPauta2Dez = {
  kind: 'news',
  slug: 'senado-pauta-2-12-quarentena-estatais-estatuto-do-aprendiz-pec-do-fundo-do-df-e-tres-mps',
  title:
    'Senado pode votar em 2/12 a quarentena das estatais, o Estatuto do Aprendiz, a PEC do Fundo do DF e três MPs',
  description:
    'A Agência Senado indica que o Plenário pode votar na quarta-feira, 2/12, sete itens, entre eles o PL 2.896/2022 e MPs que somam R$ 7,785 bilhões.',
  category: 'politica',
  coverImage: {
    src: '/images/news/senado-pauta-2-12-quarentena-estatais-estatuto-do-aprendiz-pec-do-fundo-do-df-e-tres-mps.jpg',
    alt: 'Documento com a pauta do Plenário do Senado, calendário de dezembro de 2026 com o dia 2 marcado e um relógio.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'thales-xavier',
  publishedAt: '2026-12-01',
  updatedAt: '2026-12-01',
  tags: ['senado', 'plenario', 'estatais', 'estatuto-do-aprendiz', 'congresso'],
  featuredCalculators: ['porcentagem'],
  highlights: [
    {
      value: '2/12',
      label: 'Sessão com os itens em pauta',
      note: 'Quarta-feira. A Agência Senado diz que o Plenário "pode votar".',
    },
    {
      value: '30 dias',
      label: 'Quarentena no PL 2.896/2022',
      note: 'Hoje são 36 meses para dirigentes partidários e coordenadores de campanha.',
    },
    {
      value: 'R$ 7,785 bi',
      label: 'Soma das três MPs de crédito',
      note: 'R$ 360 milhões, R$ 925 milhões e R$ 6,5 bilhões.',
    },
  ],
  sections: [
    {
      heading: 'O que está na pauta de quarta-feira, 2/12',
      image: {
        src: '/images/news/senado-pauta-2-12-quarentena-estatais-estatuto-do-aprendiz-pec-do-fundo-do-df-e-tres-mps-detalhe.jpg',
        alt: 'Detalhe do documento com a sessão de 2/12, a quarentena de 36 meses para 30 dias, a soma das MPs e o número de itens.',
        caption:
          'Itens citados pela Agência Senado em 30/11 e atualizados em 1º/12.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'A Agência Senado informa que o Plenário pode votar na quarta-feira, 2/12, sete itens: a PEC 1/2025, o Estatuto do Aprendiz (PL 6.461/2019), a mudança na Lei das Estatais (PL 2.896/2022), a inclusão da equoterapia no SUS (PL 3.446/2019) e três medidas provisórias de crédito extraordinário. A matéria foi publicada em 30/11 e atualizada em 1º/12.',
        'Em relação à notícia anterior do PortalFina, que apontava o PL 2.896/2022 para a sessão de 1º/12, a pauta agora aparece na quarta-feira. Os textos ainda não foram votados, e a ordem pode mudar durante a sessão.',
      ],
    },
    {
      heading: 'Quarentena de estatais cai de 36 meses para 30 dias',
      paragraphs: [
        'O PL 2.896/2022 altera a Lei de Responsabilidade das Estatais. Pelo texto, a quarentena de dirigentes partidários e de quem atuou em campanhas eleitorais, antes de assumir cargos de direção em estatais e agências reguladoras, passa de 36 meses para 30 dias. A relatora é a senadora Eliziane Gama (PSD-MA), e a autoria original é da então deputada Celina Leão.',
        'Quarentena é o período em que a pessoa precisa ficar afastada dessas atividades antes de ser indicada. Quem defende a mudança costuma citar a ampliação do número de nomes disponíveis. Quem se opõe costuma apontar o risco de maior influência partidária nas empresas. A decisão cabe aos senadores.',
      ],
    },
    {
      heading: 'Estatuto do Aprendiz e equoterapia no SUS',
      paragraphs: [
        'O Estatuto do Aprendiz (PL 6.461/2019), com relatoria do senador Veneziano Vital do Rêgo (MDB-PB), reorganiza as regras da aprendizagem profissional. A aprendizagem é um contrato de trabalho voltado à formação técnico-profissional, com aulas teóricas e práticas. O texto trata de contrato, direitos, deveres e cotas, com prioridade para pessoas em situação de vulnerabilidade ou risco social.',
        'O PL 3.446/2019 inclui a equoterapia na Política Nacional de Práticas Integrativas e Complementares do SUS. A Agência Senado não detalha, na matéria, como ficaria o acesso ao serviço.',
      ],
    },
    {
      heading: 'Três MPs somam R$ 7,785 bilhões em crédito',
      paragraphs: [
        'A pauta traz três medidas provisórias que já passaram pela Câmara. A MP 1.383/2026 destina R$ 360 milhões à proteção e defesa civil em desastres naturais. A MP 1.384/2026 destina R$ 925 milhões aos impactos do El Niño em 2026 e 2027, incluindo estoques públicos de alimentos e distribuição a quem está em insegurança alimentar. A MP 1.397/2026 abre crédito extraordinário de R$ 6,5 bilhões para o Fundo de Garantia à Exportação.',
        'A conta: R$ 360 milhões mais R$ 925 milhões mais R$ 6.500 milhões dão R$ 7.785 milhões, ou R$ 7,785 bilhões. Para ter a escala, os R$ 925 milhões do El Niño equivalem a cerca de 11,9% desse total. Medida provisória de crédito extraordinário só libera recursos no Orçamento, e a execução depende dos órgãos responsáveis.',
      ],
      table: {
        caption: 'Medidas provisórias citadas para a sessão de 2/12',
        columns: ['MP', 'Valor', 'Destino'],
        rows: [
          ['1.383/2026', 'R$ 360 milhões', 'Proteção e defesa civil'],
          [
            '1.384/2026',
            'R$ 925 milhões',
            'El Niño e distribuição de alimentos',
          ],
          ['1.397/2026', 'R$ 6,5 bilhões', 'Fundo de Garantia à Exportação'],
        ],
      },
    },
    {
      heading: 'PEC 1/2025 e o que muda para o cidadão',
      paragraphs: [
        'A PEC 1/2025, primeira assinada pelo senador Izalci Lucas (PL-DF), trata do Fundo Constitucional do Distrito Federal, que custeia polícias e Corpo de Bombeiros do DF. Em 25/11, o Plenário aprovou um calendário especial para a tramitação. Por ser proposta de emenda à Constituição, precisa de votações em dois turnos para ser aprovada no Senado.',
        'Para o leitor, o efeito direto depende do que for aprovado: crédito para defesa civil e alimentos, regras de aprendizagem para jovens e critérios de indicação em empresas públicas. Nada vale antes de a votação terminar e, nos projetos de lei, do restante da tramitação.',
      ],
    },
  ],
  faq: [
    {
      question: 'O Senado já aprovou esses itens?',
      answer:
        'Não. Até a atualização da Agência Senado, em 1º/12, os itens apenas constavam como possíveis para a sessão de 2/12.',
    },
    {
      question: 'Qual é a mudança proposta na quarentena das estatais?',
      answer:
        'O PL 2.896/2022 reduz de 36 meses para 30 dias o período exigido de dirigentes partidários e de quem atuou em campanhas antes de assumir cargos em estatais e agências reguladoras.',
    },
    {
      question: 'As MPs de crédito já valem?',
      answer:
        'Medidas provisórias têm força de lei desde a publicação, mas precisam ser votadas pelo Congresso. Na pauta, elas aparecem como já aprovadas pela Câmara e aguardando o Senado.',
    },
  ],
  sources: [
    {
      label:
        'Agência Senado: PEC do Fundo Constitucional do DF está na pauta do Plenário de quarta (30/11/2026, atualizada em 1º/12)',
      url: 'https://www12.senado.leg.br/noticias/materias/2026/11/30/pec-do-fundo-constitucional-do-df-esta-na-pauta-do-plenario-de-quarta',
    },
    {
      label:
        'Senado Notícias: Lei das Estatais e segurança pública são destaques do Plenário (1º/12/2026)',
      url: 'https://www12.senado.leg.br/noticias/videos/2026/12/lei-das-estatais-e-seguranca-publica-sao-destaques-do-plenario',
    },
    {
      label:
        'Rádio Senado: quarentena para assumir cargos e maior punição pelo uso de celulares em presídios estão na pauta do Plenário (30/11/2026)',
      url: 'https://www12.senado.leg.br/radio/1/noticia/2026/11/30/quarentena-para-assumir-cargos-e-maior-punicao-pelo-uso-de-celulares-em-presidios-estao-na-pauta-do-plenario',
    },
  ],
} as const satisfies NewsDocument;
