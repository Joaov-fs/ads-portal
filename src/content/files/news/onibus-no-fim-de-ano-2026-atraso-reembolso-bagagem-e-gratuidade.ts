import type { NewsDocument } from '../../types';

export const newsOnibusFimDeAno2026 = {
  kind: 'news',
  slug: 'onibus-no-fim-de-ano-2026-atraso-reembolso-bagagem-e-gratuidade',
  title:
    'Ônibus no fim de ano: atraso de mais de 1 hora dá direito a reembolso imediato',
  description:
    'Antes de viajar de ônibus nas férias, veja os direitos em caso de atraso, reembolso, bagagem de até 30 kg e passagem grátis para idosos.',
  category: 'brasil',
  coverImage: {
    src: '/images/news/onibus-no-fim-de-ano-2026-atraso-reembolso-bagagem-e-gratuidade.jpg',
    alt: 'Ilustração com ônibus, mala de viagem e lista de regras da passagem.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'thales-xavier',
  publishedAt: '2026-12-12',
  updatedAt: '2026-12-12',
  tags: ['transporte', 'viagem', 'direitos-do-consumidor', 'antt', 'ferias'],
  featuredCalculators: ['porcentagem'],
  highlights: [
    {
      value: '1 hora',
      label: 'Atraso que abre direito à troca',
      note: 'Outra empresa ou dinheiro de volta.',
    },
    {
      value: '1 ano',
      label: 'Validade da passagem',
      note: 'Contada da data de emissão.',
    },
    {
      value: '30 kg',
      label: 'Bagagem no bagageiro sem custo',
      note: 'Mais 5 kg no porta-embrulhos.',
    },
    {
      value: '166',
      label: 'Telefone da ANTT',
      note: 'Para reclamar sobre viagens interestaduais.',
    },
  ],
  sections: [
    {
      heading: 'Atraso ou viagem interrompida: o que a empresa deve fazer',
      paragraphs: [
        'A Lei 11.975/2009 trata das passagens de ônibus em linhas regulares. Se a partida atrasar mais de 1 hora, no ponto de origem ou em uma parada prevista, a empresa deve providenciar o embarque em outra transportadora com serviço equivalente para o mesmo destino, se houver. O passageiro também pode optar por receber de imediato o valor do bilhete.',
        'Se uma pane ou outro problema de responsabilidade da empresa interromper ou atrasar a viagem, ela tem no máximo 3 horas para garantir a continuidade. Quando isso não é possível, o passageiro tem direito à devolução do valor. Durante a interrupção ou o atraso, a alimentação e, quando for o caso, a hospedagem ficam por conta da transportadora.',
        'Exemplo: em uma passagem de R$ 200 com partida atrasada em 1 hora e 20 minutos, você pode pedir o embarque em outra empresa, quando existir, ou receber os R$ 200 de volta. Guarde o bilhete e anote o horário real de saída.',
      ],
    },
    {
      heading: 'Desistência, remarcação e bagagem',
      image: {
        src: '/images/news/onibus-no-fim-de-ano-2026-atraso-reembolso-bagagem-e-gratuidade-detalhe.jpg',
        alt: 'Detalhe da ilustração de um ônibus azul com faixa amarela.',
        caption: 'Regras valem para a passagem comprada em linhas regulares.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'A passagem vale por 1 ano a partir da emissão, mesmo quando tem data e horário marcados, e pode ser remarcada dentro desse prazo. Quem desistir antes do embarque tem direito ao reembolso, e a empresa tem até 30 dias, contados do pedido, para devolver o dinheiro. A lei prevê o desconto da comissão de venda.',
        'Não deixe para a última hora: a orientação da Agência Nacional de Transportes Terrestres (ANTT) é avisar a empresa com pelo menos 3 horas de antecedência. Quem comprou a prazo só recebe o reembolso depois de quitar a compra.',
        'Na bagagem, a ANTT informa franquia de 30 kg no bagageiro e mais 5 kg no porta-embrulhos, sem custo extra. Em caso de extravio ou dano, registre a reclamação assim que a viagem terminar, para pedir a indenização.',
      ],
      table: {
        caption: 'Resumo dos direitos na viagem de ônibus',
        columns: ['Situação', 'O que vale'],
        rows: [
          [
            'Atraso de mais de 1 hora',
            'Outra empresa ou dinheiro de volta na hora',
          ],
          ['Viagem interrompida', 'Continuidade em até 3 horas ou reembolso'],
          ['Desistência antes do embarque', 'Reembolso em até 30 dias'],
          ['Validade do bilhete', '1 ano da emissão'],
          ['Bagagem', '30 kg no bagageiro e 5 kg no porta-embrulhos'],
        ],
      },
    },
    {
      heading: 'Gratuidade e desconto para idosos e jovens',
      paragraphs: [
        'Nas viagens interestaduais, pessoas com 60 anos ou mais e renda de até dois salários mínimos, o que hoje dá R$ 3.242, têm direito a passagem gratuita nos assentos reservados e, quando eles estiverem ocupados, a desconto de pelo menos 50%. Em uma passagem de R$ 180, o desconto mínimo reduz o preço para R$ 90.',
        'O pedido da gratuidade deve ser feito com pelo menos 3 horas de antecedência em relação à saída no ponto inicial da linha, com documento oficial com foto e comprovante de renda. Jovens de 15 a 29 anos de baixa renda, inscritos no CadÚnico, também têm vagas gratuitas e com desconto por meio da ID Jovem.',
        'Crianças e adolescentes precisam de documento na viagem, e menores de 16 anos desacompanhados dependem de autorização. Chegue ao terminal pelo menos 30 minutos antes da partida.',
      ],
    },
    {
      heading: 'Estradas mais fiscalizadas e onde reclamar',
      paragraphs: [
        'A Polícia Rodoviária Federal começou em 11/12 a Operação Rodovida, que reforça a segurança nas rodovias federais durante o Natal, o Ano Novo, as férias escolares e o Carnaval de 2027. Quem vai de carro deve revisar o veículo, descansar antes de pegar a estrada e não usar o celular ao volante.',
        'Se algo der errado no ônibus, procure primeiro o atendimento da empresa ou registre a queixa no Consumidor.gov.br. Sem solução, ligue para a ANTT no 166, gratuito, ou use a ouvidoria da agência. As regras da ANTT se aplicam às viagens entre estados; em linhas dentro do mesmo estado, consulte o órgão estadual de transporte ou o Procon.',
      ],
    },
  ],
  faq: [
    {
      question: 'Posso pedir o dinheiro de volta se o ônibus atrasar?',
      answer:
        'Sim, se o atraso for de mais de 1 hora. Você escolhe entre embarcar em outra empresa com serviço equivalente, quando houver, ou receber o valor do bilhete.',
    },
    {
      question: 'Perdi a viagem marcada. A passagem vale depois?',
      answer:
        'O bilhete vale por 1 ano a partir da emissão e pode ser remarcado nesse prazo. Fale com a empresa o quanto antes para saber as condições.',
    },
    {
      question: 'Qual é o limite de bagagem sem pagar?',
      answer:
        '30 kg no bagageiro e 5 kg no porta-embrulhos, segundo a ANTT, nas viagens interestaduais.',
    },
  ],
  sources: [
    {
      label: 'Lei 11.975/2009: passagens de transporte rodoviário',
      url: 'http://www.planalto.gov.br/ccivil_03/_ato2007-2010/2009/lei/L11975.htm',
    },
    {
      label: 'ANTT: direitos de quem viaja de ônibus',
      url: 'https://www.gov.br/antt/pt-br/assuntos/ultimas-noticias/vai-viajar-de-onibus-conheca-seus-direitos-garantidos-por-lei',
    },
    {
      label: 'ANTT: cartilha do idoso no transporte interestadual',
      url: 'https://www.gov.br/antt/pt-br/assuntos/passageiros/viajantes/cartilhas/cartilha-do-idoso.pdf',
    },
    {
      label: 'Agência Gov: Operação Rodovida da Polícia Rodoviária Federal',
      url: 'https://agenciagov.ebc.com.br/noticias/202612/policia-rodoviaria-federal-reforca-fiscalizacao-nas-rodovias-para-periodo-de-ferias-e-festas-de-fim-de-ano',
    },
  ],
} as const satisfies NewsDocument;
