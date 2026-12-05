import type { NewsDocument } from '../../types';

export const newsQueimadasNorteReforcoFederal = {
  kind: 'news',
  slug: 'queimadas-no-norte-governo-envia-2-038-brigadistas-e-aeronaves',
  title:
    'Queimadas no Norte: governo viabiliza 2.038 brigadistas, envia aeronaves e aciona a PF no Amapá',
  description:
    'Reforço contra queimadas no Pará, Amazonas e Amapá inclui 2.038 brigadistas, aeronaves, cestas de alimentos e saúde indígena. Veja como se proteger.',
  category: 'brasil',
  coverImage: {
    src: '/images/news/queimadas-no-norte-governo-envia-2-038-brigadistas-e-aeronaves.jpg',
    alt: 'Documento sobre o reforço contra queimadas com 2.038 brigadistas, avião de combate ao fogo, máscara de proteção e calendário de dezembro.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'pedro-bueno-salvador',
  publishedAt: '2026-12-04',
  updatedAt: '2026-12-04',
  tags: ['queimadas', 'amazonia', 'amapa', 'para', 'saude'],
  featuredCalculators: ['porcentagem', 'contador-de-dias'],
  highlights: [
    {
      value: '2.038',
      label: 'Brigadistas temporários',
      note: 'Para Pará, Amazonas e Amapá.',
    },
    {
      value: '2.335',
      label: 'Kits de proteção individual',
      note: 'Equipamentos para as equipes de campo.',
    },
    {
      value: 'R$ 93,8 mi',
      label: 'Fundo Amazônia para o ICMBio',
      note: 'Projeto de 30 meses, anunciado em 1º/12.',
    },
  ],
  sections: [
    {
      heading: 'O que entrou no reforço',
      paragraphs: [
        'O governo federal informou em 4/12 que ampliou o combate ao fogo e a assistência às populações atingidas na região Norte. Pela Defesa Civil Nacional, foram viabilizados 2.038 brigadistas temporários e 2.335 kits de equipamentos de proteção individual para Pará, Amazonas e Amapá.',
        'No Amapá, o reforço aéreo para a área de Laranjal do Jari tem um helicóptero e dois aviões Air Tractor, usados no combate a incêndios. No Pará, atuam duas aeronaves KC-390 da Força Aérea Brasileira e um helicóptero do Exército.',
        'O Ministério da Justiça pediu o envio da Força Nacional de Segurança Pública, e o governo solicitou à Polícia Federal no Amapá que investigue a origem criminosa das queimadas no sul do estado. É um passo além dos números de novembro, quando a Amazônia teve o maior volume de focos para o mês em 22 anos.',
      ],
      table: {
        caption: 'Principais medidas informadas pelo governo',
        columns: ['Frente', 'Medida'],
        rows: [
          ['Brigadas', '2.038 brigadistas temporários e 2.335 kits'],
          ['Amapá', '1 helicóptero e 2 aviões Air Tractor'],
          ['Pará', '2 aeronaves KC-390 e 1 helicóptero do Exército'],
          ['Alimentos em Santarém', '2,5 mil cestas e nova remessa em 10/12'],
          ['Segurança', 'Força Nacional pedida e PF acionada no Amapá'],
        ],
      },
    },
    {
      heading: 'Saúde, aldeias e alimentos',
      image: {
        src: '/images/news/queimadas-no-norte-governo-envia-2-038-brigadistas-e-aeronaves-detalhe.jpg',
        alt: 'Detalhe do documento com os números do reforço federal contra as queimadas.',
        caption: 'Os principais números do reforço no Pará, Amazonas e Amapá.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'Na saúde indígena, o Polo Base de Santarém atende 86 aldeias e 9.961 pessoas em Santarém, Belterra e Óbidos. Dessas, 3.928, em 28 aldeias, estão em risco de ficar sem assistência, o que representa cerca de 39% do total. A missão com a Força Nacional do SUS prevê etapas de 7 a 21/12 e de 5/1 a 19/1/2027.',
        'Em Santarém, o governo entregou 2,5 mil cestas de alimentos por meio da Conab, com nova remessa prevista para 10/12. Na quinta-feira, 3/12, a cidade também ganhou a unidade básica de saúde Ipanema/Cambuquira, com investimento federal de R$ 1,9 milhão.',
        'Em Manaus, foi inaugurada no mesmo dia uma fábrica de oxigênio medicinal com capacidade para 36 mil metros cúbicos por dia. O consumo médio diário do Amazonas é de cerca de 20 mil metros cúbicos, ou seja, a nova capacidade supera essa demanda em 80%.',
      ],
    },
    {
      heading: 'Dinheiro para prevenir os próximos incêndios',
      paragraphs: [
        'O Fundo Amazônia vai destinar R$ 93,8 milhões ao ICMBio para prevenir e combater incêndios em 154 unidades de conservação federais da Amazônia Legal. O projeto dura 30 meses, alcança 68 milhões de hectares, prevê a capacitação de 1.500 brigadistas e de 150 servidores e parceiros e o apoio a 25 bases operacionais.',
        'Em uma média simples, o valor equivale a cerca de R$ 3,1 milhões por mês durante os 30 meses. A conta serve apenas para dar a dimensão: o desembolso não precisa ser igual em cada período. Esse dinheiro é de um projeto de médio prazo e não se confunde com as ações de emergência.',
        'Na segurança pública, o governo informa cerca de R$ 2,4 bilhões em apoio federal aos nove estados da Amazônia Legal entre 2023 e 2026, entre repasses, operações integradas e doação de bens. De janeiro a novembro de 2026, a Força Nacional registrou sete operações na Amazônia Legal e no Pantanal. Para o morador, o efeito prático das medidas de emergência depende de onde estão os focos: acompanhe os avisos da Defesa Civil do seu município antes de viajar ou fazer atividades ao ar livre.',
      ],
    },
    {
      heading: 'Como se proteger da fumaça',
      paragraphs: [
        'A orientação para quem está em área com muita fumaça é permanecer em ambientes fechados sempre que possível. Quando for preciso se expor, máscaras do tipo N95, PFF2 ou P100, bem ajustadas ao rosto, ajudam a filtrar as partículas.',
        'Crianças, idosos, gestantes e pessoas com doenças respiratórias ou do coração precisam de atenção redobrada. Falta de ar, chiado ou dor no peito, tontura e confusão mental pedem atendimento sem demora. O Samu atende pelo 192 e o Corpo de Bombeiros, pelo 193.',
      ],
    },
  ],
  faq: [
    {
      question: 'Quais estados recebem os brigadistas?',
      answer:
        'Os 2.038 brigadistas temporários viabilizados pela Defesa Civil Nacional são para Pará, Amazonas e Amapá.',
    },
    {
      question: 'Qual máscara protege contra a fumaça de queimadas?',
      answer:
        'A orientação cita os modelos N95, PFF2 ou P100 bem ajustados. Ficar em ambiente fechado continua sendo a principal medida.',
    },
  ],
  sources: [
    {
      label:
        'Agência Gov: Governo reforça combate ao fogo e a assistência na região Norte',
      url: 'https://agenciagov.ebc.com.br/noticias/202612/governo-federal-reforca-acoes-de-assistencia-em-areas-de-mata-atingidas-por-incendios-na-regiao-norte-do-pais',
    },
    {
      label:
        'Ministério da Justiça: Fundo Amazônia anuncia R$ 93,8 milhões contra incêndios',
      url: 'https://www.gov.br/mj/pt-br/assuntos/fundo-amazonia-anuncia-r-93-8-milhoes-para-ampliar-combate-a-incendios-florestais-na-amazonia',
    },
    {
      label:
        'Agência Brasil: Em meio a queimadas, Saúde entrega fábrica de oxigênio em Manaus',
      url: 'https://agenciabrasil.ebc.com.br/saude/noticia/2026-12/em-meio-queimadas-saude-entrega-fabrica-de-oxigenio-em-manaus',
    },
  ],
} as const satisfies NewsDocument;
