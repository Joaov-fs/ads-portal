import type { NewsDocument } from '../../types';

export const newsBombasCombustiveisConmetro = {
  kind: 'news',
  slug: 'bombas-combustiveis-conmetro-novas-regras-inmetro-prazo-2031',
  title:
    'Novas regras para bombas de combustível: 96% terão de ser modernizadas até 2031',
  description:
    'Conmetro aprovou em 18/12 e o DOU publicou em 21/12 regras para bombas de combustível: cerca de 96% das 130 mil terão de ser modernizadas até 2031.',
  category: 'brasil',
  coverImage: {
    src: '/images/news/bombas-combustiveis-conmetro-novas-regras-inmetro-prazo-2031-foto.jpg',
    alt: 'Frentista abastece um carro em posto de combustível em Brasília.',
    caption:
      'Abastecimento em posto de Brasília. As novas regras valem para as bombas medidoras.',
    credit: 'Foto: Edilson Rodrigues/Agência Senado',
    license: 'CC BY 2.0',
    sourceUrl: 'https://www.flickr.com/photos/agenciasenado/52294108517/',
  },
  authorId: 'pedro-bueno-salvador',
  publishedAt: '2026-12-22',
  updatedAt: '2026-12-22',
  tags: ['combustiveis', 'inmetro', 'consumidor', 'postos', 'anp'],
  featuredCalculators: ['porcentagem'],
  inOneMinute: {
    whatHappened:
      'O Conmetro aprovou e o Diário Oficial publicou regras que obrigam os postos a trocar bombas antigas por modelos com proteção contra fraude na medição.',
    whatChangesForYou:
      'Nada muda de imediato no abastecimento nem no preço do litro. A troca é gradual, e o objetivo é você receber todo o combustível que pagou.',
    whatComesNext:
      'Postos novos seguem a regra em 180 dias, e as fábricas só fazem modelos adequados a partir de dezembro de 2027. Suspeita de bomba fraudada vai à Ouvidoria do Inmetro.',
  },
  highlights: [
    {
      value: '130 mil',
      label: 'Bombas medidoras no país',
      note: 'Cerca de 45 mil postos revendedores.',
    },
    {
      value: '5,2 mil',
      label: 'Bombas que já atendem à regra',
    },
    {
      value: 'R$ 899 mi',
      label: 'Perdas com fraude em 2020',
      note: 'Estimativa da FGV Energia para o ICL.',
    },
  ],
  sections: [
    {
      heading: 'O que o governo aprovou para as bombas dos postos',
      paragraphs: [
        'O Conselho Nacional de Metrologia, Normalização e Qualidade Industrial (Conmetro) aprovou em 18/12 uma proposta para modernizar as bombas medidoras de combustível. Segundo o Ministério do Desenvolvimento, Indústria, Comércio e Serviços (MDIC), as novas regras foram publicadas no Diário Oficial da União em 21/12. A medida envolve o MDIC, o Inmetro, o Ministério de Minas e Energia e a ANP.',
        'O objetivo é garantir que o consumidor receba a quantidade de combustível que pagou e dificultar fraudes na medição. Para isso, as bombas passam a precisar de requisitos de segurança criptográfica, previstos na Portaria Inmetro nº 227/2022, que foi atualizada. A medida também conversa com a Resolução CNPE nº 10, de 14 de julho de 2026.',
        'O governo cita cerca de 45 mil postos revendedores e cerca de 130 mil bombas medidoras no país. Aproximadamente 96% dessas bombas ainda precisam ser modernizadas, e só cerca de 5,2 mil já atendem à Portaria 227/2022.',
      ],
    },
    {
      heading: 'Prazos: quando a troca começa e quando termina',
      image: {
        src: '/images/news/bombas-combustiveis-conmetro-novas-regras-inmetro-prazo-2031-detalhe.jpg',
        alt: 'Painel de preços de gasolina, etanol e diesel na entrada de um posto em Brasília.',
        caption: 'Painel de preços em posto de combustível de Brasília.',
        credit: 'Foto: Edilson Rodrigues/Agência Senado',
        license: 'CC BY 2.0',
        sourceUrl: 'https://www.flickr.com/photos/agenciasenado/52295579540/',
      },
      paragraphs: [
        'A troca não é imediata. Postos que iniciarem atividades a partir de 180 dias da publicação da portaria devem instalar equipamentos que atendam integralmente aos padrões. Para as bombas já instaladas, a substituição será gradual, com prazo final em 2031.',
        'Na fabricação, a partir de dezembro de 2027 só podem ser produzidos modelos novos que atendam aos requisitos de segurança criptográfica da Portaria 227/2022. Se uma bomba tiver fraude comprovada, a substituição do equipamento não afasta a aplicação de outras sanções.',
        'Por isso, quem abastece agora não deve notar mudança na bomba do dia para a noite. O efeito para o consumidor virá aos poucos, conforme os postos trocarem os equipamentos.',
      ],
      table: {
        caption: 'Resumo dos prazos informados pelo governo',
        columns: ['Situação', 'Prazo'],
        rows: [
          ['Postos novos', 'A partir de 180 dias da publicação da portaria'],
          ['Bombas já instaladas', 'Troca gradual, prazo final em 2031'],
          [
            'Fabricação de modelos novos',
            'Só modelos que atendam à regra, a partir de dezembro de 2027',
          ],
        ],
      },
    },
    {
      heading: 'Quanto pode pesar no bolso: uma conta de exemplo',
      paragraphs: [
        'O governo não informou quanto um consumidor perde com bombas adulteradas, e a conta abaixo é só uma hipótese para mostrar o tamanho do problema. Imagine uma bomba que entregue 1% a menos do que o marcado. Num abastecimento de 40 litros, faltariam 0,4 litro.',
        'Com a gasolina a R$ 6,45 por litro, média da pesquisa da ANP de 13 a 19/12, esses 0,4 litro valem R$ 2,58. Quem abastece 40 litros por semana, 52 vezes no ano, perderia R$ 134,16 por ano. Em milhões de abastecimentos, o valor se multiplica, o que explica a preocupação com fraudes de quantidade.',
        'Estudo da FGV Energia, feito a pedido do Instituto Combustível Legal (ICL), estimou perdas de R$ 970 milhões em 2019 e R$ 899 milhões em 2020 por fraudes de quantidade. O ICL também calcula em cerca de R$ 14 bilhões por ano a sonegação e inadimplência tributária no setor.',
      ],
    },
    {
      heading: 'Quem fiscaliza e como denunciar',
      paragraphs: [
        'O Inmetro cuida da metrologia legal e verifica o volume fornecido pelas bombas. A ANP fiscaliza a qualidade e a quantidade fornecida pelos bicos, com uso de tecnologia e análise de risco, conforme a resolução do CNPE.',
        'O consumidor que desconfiar da quantidade abastecida pode procurar a Ouvidoria do Inmetro, pelo site gov.br/inmetro/ouvidoria ou pelo telefone 0800 285 1818, de segunda a sexta-feira, das 8h às 16h30. Guardar o comprovante do abastecimento ajuda na denúncia.',
        'Vale lembrar que o preço do litro é outro assunto: ele segue o levantamento semanal da ANP. As novas regras tratam da medição, não do valor cobrado.',
      ],
    },
  ],
  faq: [
    {
      question: 'As novas bombas já valem nos postos?',
      answer:
        'Não de imediato. Para as bombas já instaladas, a troca é gradual e o prazo final é 2031. Postos novos seguem a regra a partir de 180 dias da publicação da portaria.',
    },
    {
      question: 'O preço da gasolina muda com a medida?',
      answer:
        'Não. A regra trata da medição do combustível, para o consumidor receber o volume que pagou. O preço continua acompanhado pela ANP.',
    },
    {
      question: 'Onde denunciar suspeita de bomba que entrega menos?',
      answer:
        'Na Ouvidoria do Inmetro, em gov.br/inmetro/ouvidoria ou pelo telefone 0800 285 1818, de segunda a sexta, das 8h às 16h30.',
    },
  ],
  sources: [
    {
      label:
        'Agência Gov: Modernização das bombas de combustíveis vai ampliar a segurança dos consumidores e dificultar fraudes',
      url: 'https://agenciagov.ebc.com.br/noticias/202612/modernizacao-das-bombas-de-combustiveis-vai-ampliar-a-seguranca-dos-consumidores-e-dificultar-fraudes',
    },
    {
      label: 'MDIC: modernização das bombas de combustíveis',
      url: 'https://www.gov.br/mdic/pt-br/assuntos/noticias/2026/dezembro/modernizacao-das-bombas-de-combustiveis-vai-ampliar-a-seguranca-dos-consumidores-e-dificultar-fraudes',
    },
    {
      label: 'Inmetro: página oficial',
      url: 'https://www.gov.br/inmetro/pt-br',
    },
  ],
} as const satisfies NewsDocument;
