import type { NewsDocument } from '../../types';

export const newsMaioridadePenalParecerVista = {
  kind: 'news',
  slug: 'maioridade-penal-relator-propoe-16-anos-para-qualquer-crime-e-votacao-e-adiada',
  title:
    'Maioridade penal: relator propõe 16 anos para qualquer crime e votação é adiada',
  description:
    'Parecer lido em 2/12 na comissão especial da Câmara reduz a maioridade penal para 16 anos. Pedido de vista adiou a votação e nada muda por enquanto.',
  category: 'politica',
  coverImage: {
    src: '/images/news/maioridade-penal-relator-propoe-16-anos-para-qualquer-crime-e-votacao-e-adiada.jpg',
    alt: 'Documento do parecer sobre a PEC 32/2015, calendário de dezembro e celular em ilustração sobre a votação adiada.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'pedro-bueno-salvador',
  publishedAt: '2026-12-03',
  updatedAt: '2026-12-03',
  tags: ['camara', 'pec', 'maioridade-penal', 'congresso', 'comissao-especial'],
  featuredCalculators: ['contador-de-dias'],
  highlights: [
    {
      value: '16 anos',
      label: 'Idade proposta no parecer',
      note: 'Hoje a responsabilização começa aos 18.',
    },
    {
      value: '308',
      label: 'Votos por turno no plenário',
      note: 'Na Câmara, em dois turnos.',
    },
    {
      value: '180 dias',
      label: 'Prazo para lei complementar',
      note: 'Para detalhar punições, segundo o texto.',
    },
  ],
  sections: [
    {
      heading: 'O que mudou desde o adiamento anterior',
      paragraphs: [
        'A reunião da comissão especial da Câmara, que havia sido adiada para 2/12, aconteceu e o relator, deputado Mendonça Filho (PL-PE), leu o parecer sobre a redução da maioridade penal. Um pedido para retirar a proposta de pauta foi rejeitado, mas um pedido de vista coletiva, que dá mais tempo para os deputados analisarem o texto, adiou a votação.',
        'Segundo o jornal O Tempo, o relator previu a votação na comissão para a semana seguinte, sem data fixa. Ele disse considerar muito provável a aprovação, uma avaliação que é dele e não antecipa o resultado. Críticos da proposta argumentam, entre outros pontos, que a Constituição não permite a mudança e que não há prova de redução da violência.',
      ],
    },
    {
      heading: 'O que diz o parecer lido na comissão',
      image: {
        src: '/images/news/maioridade-penal-relator-propoe-16-anos-para-qualquer-crime-e-votacao-e-adiada-detalhe.jpg',
        alt: 'Detalhe do documento com a PEC 32/2015, idade de 16 anos proposta e votação adiada.',
        caption: 'Pontos do parecer apresentado em 2 de dezembro de 2026.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'O texto reúne a PEC 32/2015 e outras duas propostas apresentadas em 2026. Ele reduz a maioridade penal de 18 para 16 anos para qualquer crime, e não apenas para os mais graves. Trechos da versão original sobre maioridade civil e regras eleitorais já tinham sido retirados na Comissão de Constituição e Justiça.',
        'Na prática, se a mudança passar a valer, pessoas de 16 e 17 anos deixariam as regras do Estatuto da Criança e do Adolescente (ECA), que hoje limitam a internação a três anos, e passariam a responder criminalmente, com registro na ficha criminal. O parecer prevê presídios separados dos adultos e punições mais brandas, a serem detalhadas por lei em até 180 dias.',
        'A nova idade só valeria quando essa lei entrasse em vigor. Fatos praticados antes da mudança continuariam sujeitos às regras atuais. O relatório também prevê reforço ao Fundo Nacional de Segurança Pública e ao Fundo Penitenciário Nacional, com parte da arrecadação das loterias, de forma gradual entre 2027 e 2029.',
      ],
      table: {
        caption: 'Regra atual e proposta do parecer',
        columns: ['Ponto', 'Hoje', 'Parecer'],
        rows: [
          ['Idade penal', '18 anos', '16 anos'],
          ['Jovem de 16 ou 17 anos', 'Medidas do ECA', 'Pena criminal'],
          [
            'Onde cumpre',
            'Unidade de internação',
            'Presídio separado de adultos',
          ],
          ['Quando muda', 'Sem mudança', 'Após emenda e lei complementar'],
        ],
      },
    },
    {
      heading: 'Quais são os próximos passos',
      paragraphs: [
        'Primeiro, a comissão especial precisa votar o parecer. Se aprovado, o texto vai ao plenário da Câmara, onde exige 308 votos favoráveis em cada um dos dois turnos. Depois segue para o Senado, com análise na Comissão de Constituição e Justiça e mínimo de 49 votos em dois turnos. Alterações de mérito no Senado obrigam nova análise pelos deputados.',
        'Num exemplo, um placar de 300 votos favoráveis na Câmara não bastaria, mesmo sendo maioria entre os 513 deputados: faltariam 8 votos. Já no Senado, que tem 81 cadeiras, 49 votos equivalem a três quintos.',
        'Para as famílias, a informação principal é que nada mudou: a responsabilização penal continua a partir dos 18 anos, e adolescentes seguem sob o ECA. A pauta pode ser acompanhada no portal da Câmara, onde as reuniões da comissão são divulgadas com data e horário.',
      ],
    },
  ],
  faq: [
    {
      question: 'A maioridade penal já foi reduzida?',
      answer:
        'Não. Em 2/12 o parecer foi lido na comissão especial e a votação foi adiada por pedido de vista.',
    },
    {
      question: 'O parecer vale só para crimes hediondos?',
      answer:
        'Não. Segundo a cobertura de 2/12, o texto reduz a idade para 16 anos para qualquer crime.',
    },
    {
      question: 'Quantos votos a PEC precisa?',
      answer:
        'No plenário, 308 votos na Câmara e 49 no Senado, em dois turnos em cada Casa.',
    },
  ],
  sources: [
    {
      label:
        'Agência Brasil: relator apresenta parecer por redução da maioridade penal para 16 anos',
      url: 'https://agenciabrasil.ebc.com.br/politica/noticia/2026-12/relator-apresenta-parecer-por-reducao-da-maioridade-penal-para-16-anos',
    },
    {
      label:
        'O Tempo: Mendonça Filho prevê aprovação da redução da maioridade penal na Câmara',
      url: 'https://www.otempo.com.br/politica/2026/12/2/mendonca-filho-preve-aprovacao-da-reducao-da-maioridade-penal-na-camara-na-proxima-semana',
    },
    {
      label:
        'O Tempo: Câmara começa a votar relatório sobre a maioridade penal',
      url: 'https://www.otempo.com.br/politica/congresso/2026/12/2/camara-comeca-a-votar-relatorio-de-mendonca-filho-que-pode-reduzir-a-maioridade-penal-para-16-anos',
    },
  ],
} as const satisfies NewsDocument;
