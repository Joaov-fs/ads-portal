import type { NewsDocument } from '../../types';

export const newsIndicacaoStf2027 = {
  kind: 'news',
  slug: 'indicacao-ao-stf-fica-para-2027-vaga-de-barroso-segue-aberta',
  title:
    'Indicação ao STF fica para 2027: vaga aberta por Barroso segue sem ocupante',
  description:
    'Davi Alcolumbre informou que acertou com Lula deixar para 2027 a indicação ao STF. A vaga está aberta desde outubro de 2025. Veja as próximas etapas.',
  category: 'politica',
  coverImage: {
    src: '/images/news/indicacao-ao-stf-fica-para-2027-vaga-de-barroso-segue-aberta.jpg',
    alt: 'Documento com dados sobre a vaga no STF, calendário de janeiro de 2027, exemplar da Constituição e caneta.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'sara-souza',
  publishedAt: '2026-12-03',
  updatedAt: '2026-12-03',
  tags: ['stf', 'senado', 'indicacao', 'politica', 'judiciario'],
  featuredCalculators: ['contador-de-dias'],
  highlights: [
    {
      value: '2027',
      label: 'Quando a indicação deve ser tratada',
      note: 'Acerto informado pelo presidente do Senado.',
    },
    {
      value: '41',
      label: 'Votos mínimos no plenário',
      note: 'De um total de 81 senadores.',
    },
    {
      value: '42 a 34',
      label: 'Placar da rejeição em abril',
      note: 'Nome rejeitado em 29/4/2026.',
    },
  ],
  sections: [
    {
      heading: 'O que ficou acertado',
      paragraphs: [
        'O presidente do Senado, Davi Alcolumbre (União-AP), informou em 2 de dezembro que pediu ao presidente Lula que a indicação de um nome para o Supremo Tribunal Federal fique para 2027. Segundo Alcolumbre, o presidente concordou.',
        'A justificativa é o calendário. Nas palavras do senador: "Está muito curto o espaço de tempo para marcarmos uma sessão presencial". O rito exige a presença dos senadores tanto na Comissão de Constituição e Justiça (CCJ) quanto no plenário. Alcolumbre citou ainda a fila de matérias importantes até o fim do ano, como projetos ligados ao Orçamento e à questão fiscal.',
        'Pelas informações publicadas pela Agência Senado, não há cronograma para 2027 nem novo nome anunciado.',
      ],
    },
    {
      heading: 'Qual vaga está aberta e o que aconteceu antes',
      image: {
        src: '/images/news/indicacao-ao-stf-fica-para-2027-vaga-de-barroso-segue-aberta-detalhe.jpg',
        alt: 'Detalhe do documento sobre a vaga no STF, com o ano de 2027, as etapas no Senado e o mínimo de 41 votos, ao lado de um calendário.',
        caption: 'Os dados centrais sobre a vaga aberta no Supremo.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'A vaga está aberta desde a aposentadoria antecipada do ministro Luís Roberto Barroso, que deixou o tribunal em outubro de 2025.',
        'O primeiro nome indicado para a cadeira foi o do advogado-geral da União, Jorge Messias. Em 29 de abril de 2026, a CCJ aprovou a indicação por 16 votos a 11, mas o plenário a rejeitou no mesmo dia, por 42 votos contrários e 34 favoráveis. Eram necessários pelo menos 41 votos a favor. Segundo a Agência Brasil, foi a primeira rejeição de um indicado ao Supremo em mais de 130 anos.',
      ],
      table: {
        caption: 'Linha do tempo da vaga no Supremo',
        columns: ['Data', 'O que aconteceu'],
        rows: [
          ['Outubro de 2025', 'Barroso deixa o tribunal'],
          ['Abril de 2026', 'Mensagem com o nome de Messias chega ao Senado'],
          ['29/4/2026', 'CCJ aprova por 16 a 11; plenário rejeita por 42 a 34'],
          ['2/12/2026', 'Alcolumbre informa que indicação fica para 2027'],
        ],
      },
    },
    {
      heading: 'Como um ministro do STF é escolhido',
      paragraphs: [
        'O Supremo tem 11 cadeiras. Quem escolhe o nome é o presidente da República, que envia uma mensagem ao Senado. O indicado passa por uma sabatina na CCJ, quando responde a perguntas dos senadores, e a comissão vota um parecer.',
        'Depois, a decisão vai ao plenário. A aprovação depende da maioria absoluta, ou seja, pelo menos 41 dos 81 senadores. Só então o presidente pode nomear o novo ministro, que toma posse no tribunal. Se o nome não alcançar o mínimo, a cadeira continua vaga e é preciso uma nova indicação.',
        'Uma conta simples mostra por que a presença importa. Se 76 dos 81 senadores votassem, o indicado ainda precisaria de 41 votos favoráveis, cerca de 54% dos presentes. Quem falta ou se abstém não reduz o mínimo exigido.',
      ],
    },
    {
      heading: 'O que muda para o cidadão',
      paragraphs: [
        'Enquanto a vaga não é preenchida, o tribunal funciona com um ministro a menos, ou seja, no máximo 10 integrantes. Em julgamentos no plenário com número par de votantes, existe a possibilidade de empate, e o resultado nesses casos depende das regras do regimento para cada tipo de ação.',
        'Processos que tratam de impostos, benefícios do INSS, direitos trabalhistas e consumo continuam a ser julgados normalmente. Quem acompanha uma ação com repercussão no próprio bolso deve olhar a pauta e o placar de cada julgamento nos canais oficiais do Supremo.',
        'Na prática, nada muda agora em prazos, documentos ou pagamentos do cidadão. O que muda é o calendário da escolha: a sabatina e a votação ficam fora das últimas semanas de trabalho do Congresso em 2026. Até lá, qualquer lista de possíveis nomes deve ser tratada como especulação, porque a indicação só existe quando a mensagem do presidente da República chega oficialmente ao Senado.',
        'Para saber há quanto tempo a cadeira está vaga ou contar os dias até uma data da pauta, o contador de dias do portal faz o cálculo.',
      ],
    },
  ],
  faq: [
    {
      question: 'Quando o novo ministro do STF será escolhido?',
      answer:
        'Segundo o presidente do Senado, a indicação fica para 2027. Não há data marcada nem novo nome anunciado.',
    },
    {
      question: 'Quantos votos o indicado precisa no Senado?',
      answer:
        'Pelo menos 41 votos favoráveis no plenário, de um total de 81 senadores, depois da sabatina e da votação na CCJ.',
    },
  ],
  sources: [
    {
      label:
        'Agência Senado: Davi diz que indicação para o STF fica para 2027, 2/12/2026',
      url: 'https://www12.senado.leg.br/noticias/materias/2026/12/02/davi-indicacao-para-o-stf-fica-para-2027',
    },
    {
      label:
        'Agência Senado: vídeo sobre a indicação ao STF em 2027, publicado em 3/12',
      url: 'https://www12.senado.leg.br/noticias/videos/2026/12/indicacao-para-ministro-do-stf-ficara-para-2027-anuncia-davi',
    },
    {
      label:
        'Agência Brasil: Senado rejeita indicação de Messias para o STF, 29/4/2026',
      url: 'https://agenciabrasil.ebc.com.br/politica/noticia/2026-04/senado-rejeita-indicacao-de-messias-para-stf',
    },
  ],
} as const satisfies NewsDocument;
