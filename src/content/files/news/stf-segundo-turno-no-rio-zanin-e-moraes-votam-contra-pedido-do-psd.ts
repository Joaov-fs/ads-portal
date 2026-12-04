import type { NewsDocument } from '../../types';

export const newsStfRioZaninMoraesVotos = {
  kind: 'news',
  slug: 'stf-segundo-turno-no-rio-zanin-e-moraes-votam-contra-pedido-do-psd',
  title:
    'Segundo turno no Rio: Zanin e Moraes votam no STF para encerrar ação do PSD; placar é 2 a 0',
  description:
    'Relator e Moraes votaram em 4/12 para extinguir, sem julgar o mérito, a ação do PSD que pede 2º turno para o governo do Rio. Sessão vai a 15/12.',
  category: 'politica',
  coverImage: {
    src: '/images/news/stf-segundo-turno-no-rio-zanin-e-moraes-votam-contra-pedido-do-psd.jpg',
    alt: 'Documento com o placar de 2 a 0 no STF sobre a eleição do Rio, calendário de dezembro de 2026 e uma urna de papel.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'sara-souza',
  publishedAt: '2026-12-04',
  updatedAt: '2026-12-04',
  tags: ['stf', 'eleicoes', 'rio-de-janeiro', 'tse', 'zanin'],
  featuredCalculators: ['contador-de-dias', 'porcentagem'],
  highlights: [
    {
      value: '2 a 0',
      label: 'Placar para encerrar a ação do PSD',
      note: 'Votos de Zanin, relator, e Moraes.',
    },
    {
      value: '50,88%',
      label: 'Ruas nos votos válidos',
      note: 'Após a anulação dos votos de Garotinho.',
    },
    {
      value: '15/12',
      label: 'Fim previsto da sessão virtual',
      note: 'Os demais ministros ainda podem votar.',
    },
  ],
  sections: [
    {
      heading: 'O que aconteceu em 4/12',
      paragraphs: [
        'Os ministros Cristiano Zanin, relator, e Alexandre de Moraes votaram em 4 de dezembro para extinguir, sem análise do mérito, a ação do PSD que pede segundo turno na eleição para o governo do Rio de Janeiro. O julgamento ocorre no plenário virtual do Supremo Tribunal Federal e os demais ministros podem votar até 15/12.',
        'Desde a notícia do PortalFina sobre o agendamento da sessão, o fato novo são esses votos. Para o relator, o partido usou um tipo de ação, a arguição de descumprimento de preceito fundamental (ADPF 1362), como substituto de recurso, enquanto ainda há embargos pendentes no Tribunal Superior Eleitoral (TSE).',
        'O voto não decide se deveria ou não haver segundo turno: ele considera que a ação não é o caminho adequado para discutir o tema agora.',
      ],
    },
    {
      heading: 'A conta que está no centro da disputa',
      image: {
        src: '/images/news/stf-segundo-turno-no-rio-zanin-e-moraes-votam-contra-pedido-do-psd-detalhe.jpg',
        alt: 'Detalhe do documento com o placar parcial e os percentuais do primeiro turno no Rio.',
        caption: 'Placar parcial na tarde de 4/12/2026.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'O TSE anulou os cerca de 274 mil votos de Anthony Garotinho (Republicanos), cujo registro de candidatura foi indeferido. Com a nova totalização, Douglas Ruas (PL) passou de 49,27% para 50,88% dos votos válidos e foi declarado eleito no primeiro turno. Eduardo Paes é o candidato do PSD.',
        'Para vencer no primeiro turno é preciso ter mais da metade dos votos válidos. O PSD sustenta que os votos anulados deveriam continuar na base desse cálculo, o que deixaria Ruas abaixo de 50%.',
        'Um exemplo com números inventados mostra o efeito. Em 100 votos válidos, um candidato com 49 não vence no primeiro turno. Se 3 votos de um concorrente são retirados da conta, a base cai para 97 e os mesmos 49 votos passam a representar cerca de 50,5%.',
      ],
      table: {
        caption: 'Percentual de Douglas Ruas nos votos válidos',
        columns: ['Situação', 'Percentual'],
        rows: [
          ['Com os votos de Garotinho na conta', '49,27%'],
          ['Após a anulação pelo TSE', '50,88%'],
        ],
      },
    },
    {
      heading: 'O que muda para o eleitor do Rio',
      paragraphs: [
        'Por ora, nada muda: continua válido o resultado proclamado pela Justiça Eleitoral, com Douglas Ruas eleito. Segundo as coberturas do julgamento, a diplomação está marcada para 18/12 e a posse para 6 de janeiro de 2027.',
        'Com dois votos, o resultado no STF ainda não está definido. Enquanto a sessão estiver aberta, um ministro pode pedir vista ou destaque, e os votos registrados podem ser revistos.',
        'De 4/12 a 15/12 são 11 dias corridos. A calculadora de contagem de dias do portal ajuda a acompanhar o prazo, e a de porcentagem permite refazer contas como a do exemplo.',
      ],
    },
  ],
  faq: [
    {
      question: 'Vai ter segundo turno para governador do Rio?',
      answer:
        'Não há decisão nesse sentido. Na tarde de 4/12/2026 o placar no STF era de 2 a 0 para encerrar a ação do PSD, e a sessão vai até 15/12.',
    },
    {
      question: 'O STF julgou se os votos anulados entram na conta?',
      answer:
        'Os dois votos registrados não analisaram o mérito: consideraram que a ação usada pelo partido não é adequada para o caso.',
    },
  ],
  sources: [
    {
      label: 'ConJur: Zanin vota para rejeitar pedido de segundo turno no Rio',
      url: 'https://conjur.com.br/2026-dez-04/zanin-vota-para-rejeitar-pedido-de-segundo-turno-no-rio-de-janeiro/',
    },
    {
      label:
        'Agenda do Poder: STF tem 2 votos contra ação por segundo turno no Rio',
      url: 'https://agendadopoder.com.br/stf-tem-2-votos-contra-acao-de-paes-por-2o-turno-no-rio/',
    },
    {
      label:
        'Agência Brasil: STF marca julgamento sobre eleições no Rio para 4 de dezembro',
      url: 'https://agenciabrasil.ebc.com.br/justica/noticia/2026-11/stf-marca-julgamento-sobre-eleicoes-no-rio-para-4-de-dezembro',
    },
  ],
} as const satisfies NewsDocument;
