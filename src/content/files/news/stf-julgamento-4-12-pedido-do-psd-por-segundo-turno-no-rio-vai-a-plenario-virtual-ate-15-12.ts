import type { NewsDocument } from '../../types';

export const newsStfEleicaoRioPlenarioVirtual2026 = {
  kind: 'news',
  slug: 'stf-julgamento-4-12-pedido-do-psd-por-segundo-turno-no-rio-vai-a-plenario-virtual-ate-15-12',
  title:
    'STF julga a partir de 4/12 novo pedido do PSD por segundo turno no Rio; votação virtual vai até 15/12',
  description:
    'Relator é Zanin. O PSD quer suspender a decisão do TSE que anulou os votos de Garotinho e deu a vitória no 1º turno a Douglas Ruas. Veja o que está em jogo.',
  category: 'politica',
  coverImage: {
    src: '/images/news/stf-julgamento-4-12-pedido-do-psd-por-segundo-turno-no-rio-vai-a-plenario-virtual-ate-15-12.jpg',
    alt: 'Documento com os dados do julgamento, calendário de dezembro com os dias 4 e 15 marcados e celular com a pergunta sobre segundo turno no Rio.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'sara-souza',
  publishedAt: '2026-11-30',
  updatedAt: '2026-11-30',
  tags: ['stf', 'eleicoes', 'rio-de-janeiro', 'tse', 'zanin'],
  featuredCalculators: ['contador-de-dias'],
  highlights: [
    {
      value: '4/12',
      label: 'Início do julgamento virtual',
      note: 'Os ministros podem votar até 15/12.',
    },
    {
      value: '274 mil',
      label: 'Votos anulados pelo TSE',
      note: 'Votos de Anthony Garotinho no 1º turno.',
    },
  ],
  sections: [
    {
      heading: 'O que o STF vai julgar a partir de 4/12',
      image: {
        src: '/images/news/stf-julgamento-4-12-pedido-do-psd-por-segundo-turno-no-rio-vai-a-plenario-virtual-ate-15-12-detalhe.jpg',
        alt: 'Detalhe do documento com ação do PSD, relator Zanin, sessão virtual a partir de 4/12 e votação até 15/12.',
        caption:
          'Ilustração com as datas informadas pela Agência Brasil; o calendário do STF pode mudar.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'O Supremo Tribunal Federal pautou para 4 de dezembro, em sessão do plenário virtual, o julgamento de uma nova ação do PSD, partido do candidato ao governo do Rio de Janeiro Eduardo Paes. O relator é o ministro Cristiano Zanin, e os ministros poderão votar virtualmente até 15 de dezembro, segundo a Agência Brasil.',
        'O partido pede a suspensão da decisão do TSE que anulou os votos de Anthony Garotinho (Republicanos) e mandou refazer a totalização dos votos para governador. Com esse resultado, Douglas Ruas (PL) foi declarado eleito já no primeiro turno. O PSD defende que a existência de segundo turno deve depender exclusivamente dos votos dos eleitores.',
      ],
    },
    {
      heading: 'O que já foi decidido no STF sobre o caso',
      paragraphs: [
        'Em 8/10, Zanin negou um pedido de tutela cautelar antecedente (TPA 81) feito pela coligação de Paes contra a decisão do TSE. Em 12/11, o ministro também indeferiu a liminar na ADPF 1362, proposta pelo PSD, por questões processuais: segundo a nota do STF, a ação foi usada em substituição a recurso, e os embargos de declaração ainda estavam pendentes no TSE.',
        'Na ADPF 1362, o PSD sustenta que os cerca de 274 mil votos de Garotinho, que concorreu sub judice, deveriam compor a base de cálculo da maioria absoluta que define se há segundo turno. A Agência Brasil relata que, em outubro, Zanin já havia rejeitado um primeiro pedido do partido. Este texto não afirma que a ação pautada para 4/12 seja a mesma ADPF 1362: as matérias consultadas não trazem o número da nova ação.',
      ],
    },
    {
      heading: 'O que muda para o eleitor e como acompanhar',
      paragraphs: [
        'Para o eleitor do Rio, o julgamento define se o resultado atual, com Douglas Ruas declarado eleito no primeiro turno, se mantém ou se a discussão sobre um segundo turno volta à mesa. O plenário virtual tem prazo definido: a sessão começa em 4/12 e a votação vai até 15/12, ou seja, 11 dias corridos.',
        'Como o julgamento é virtual, os votos são registrados no sistema do tribunal ao longo desses dias, e um ministro pode pedir vista ou destaque, o que levaria o caso a outro ritmo. O andamento aparece no portal do STF, na página de pauta do plenário virtual.',
      ],
    },
  ],
  faq: [
    {
      question: 'Quem é o relator do caso?',
      answer:
        'O ministro Cristiano Zanin, segundo a Agência Brasil e a nota do STF sobre as decisões anteriores.',
    },
    {
      question: 'Até quando os ministros podem votar?',
      answer:
        'A sessão virtual está pautada para começar em 4/12, e a votação pode ir até 15/12.',
    },
    {
      question: 'Douglas Ruas já foi declarado eleito?',
      answer:
        'Sim, após a decisão do TSE que anulou os votos de Garotinho e determinou a retotalização, conforme a Agência Brasil. O PSD pede ao STF a suspensão dessa decisão.',
    },
  ],
  sources: [
    {
      label:
        'Agência Brasil: STF marca julgamento sobre eleições no Rio para 4 de dezembro',
      url: 'https://agenciabrasil.ebc.com.br/justica/noticia/2026-11/stf-marca-julgamento-sobre-eleicoes-no-rio-para-4-de-dezembro',
    },
    {
      label:
        'STF: relator nega pedido do PSD para realizar segundo turno das eleições no RJ',
      url: 'https://noticias.stf.jus.br/postsnoticias/por-questoes-processuais-relator-nega-pedido-do-psd-para-realizar-segundo-turno-das-eleicoes-no-rj/',
    },
  ],
} as const satisfies NewsDocument;
