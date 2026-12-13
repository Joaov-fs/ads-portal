import type { NewsDocument } from '../../types';

export const newsIpva2027MatoGrossoDoSul = {
  kind: 'news',
  slug: 'ipva-2027-mato-grosso-do-sul-15-por-cento-ate-28-12',
  title:
    'IPVA 2027 em Mato Grosso do Sul: 15% de desconto para quem pagar à vista até 28/12',
  description:
    'Boleto já pode ser emitido. Cota única com 15% de desconto vence em 28/12/2026; quem parcela paga em até cinco vezes a partir de 29/01.',
  category: 'economia',
  coverImage: {
    src: '/images/news/ipva-2027-mato-grosso-do-sul-15-por-cento-ate-28-12.jpg',
    alt: 'Ilustração com folha de vencimentos do IPVA 2027 de Mato Grosso do Sul, calendário de dezembro com o dia 28 marcado, chaves e cédula.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'pedro-bueno-salvador',
  publishedAt: '2026-12-13',
  updatedAt: '2026-12-13',
  tags: ['ipva', 'veiculos', 'impostos', 'mato-grosso-do-sul', 'desconto'],
  featuredCalculators: ['ipva', 'porcentagem'],
  highlights: [
    {
      value: '15%',
      label: 'Desconto na cota única',
      note: 'Só até o vencimento de dezembro.',
    },
    {
      value: '28/12',
      label: 'Prazo para pagar com desconto',
      note: 'Ainda em 2026.',
    },
    {
      value: 'até 5',
      label: 'Parcelas sem desconto',
      note: 'De 29/01 a 31/05/2027.',
    },
    {
      value: 'R$ 55',
      label: 'Parcela mínima para carros',
      note: 'Para motos, R$ 30.',
    },
  ],
  sections: [
    {
      heading: 'Desconto vence antes da virada do ano',
      paragraphs: [
        'Os donos de veículos registrados em Mato Grosso do Sul já podem emitir a guia do IPVA 2027, o imposto anual sobre a propriedade de veículos. O desconto é de 15% para quem pagar o valor inteiro até 28/12/2026.',
        'O ponto de atenção é a data. O abatimento vence ainda em dezembro, quando em muitos estados a cota única só vence em janeiro. Quem deixar para 2027 ainda pode pagar tudo de uma vez até 29/01, mas pelo valor cheio.',
        'As regras valem apenas para Mato Grosso do Sul. Cada estado define alíquota, desconto e calendário do próprio IPVA, e metade do que é arrecadado vai para o município.',
      ],
    },
    {
      heading: 'Calendário de pagamento',
      image: {
        src: '/images/news/ipva-2027-mato-grosso-do-sul-15-por-cento-ate-28-12-detalhe.jpg',
        alt: 'Detalhe da ilustração: vencimentos do IPVA 2027 em Mato Grosso do Sul e o dia 28 de dezembro no calendário.',
        caption: 'O desconto de 15% só vale na cota única de dezembro.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'São três caminhos: cota única com desconto em 28/12/2026, cota única sem desconto em 29/01/2027 ou parcelamento em até cinco vezes, também sem abatimento. A primeira parcela não dá direito aos 15%.',
        'Existe valor mínimo por parcela: R$ 30 para motocicletas e R$ 55 para os demais veículos. Um imposto baixo, portanto, pode não ser divisível em cinco vezes.',
      ],
      table: {
        caption: 'Vencimentos do IPVA 2027 em Mato Grosso do Sul',
        columns: ['Opção', 'Vencimento', 'Desconto'],
        rows: [
          ['Cota única antecipada', '28/12/2026', '15%'],
          ['Cota única', '29/01/2027', 'não há'],
          ['1ª parcela', '29/01/2027', 'não há'],
          ['2ª parcela', '26/02/2027', 'não há'],
          ['3ª parcela', '31/03/2027', 'não há'],
          ['4ª parcela', '30/04/2027', 'não há'],
          ['5ª parcela', '31/05/2027', 'não há'],
        ],
      },
    },
    {
      heading: 'A conta: quanto os 15% representam',
      paragraphs: [
        'No exemplo divulgado pelo governo estadual, um carro de R$ 80 mil com alíquota de 3% tem IPVA de R$ 2.400. Pagando até 28/12, o valor cai para R$ 2.040, uma economia de R$ 360. Parcelado em cinco vezes, cada cota é de R$ 480 e o total continua em R$ 2.400.',
        'Para um carro de R$ 50 mil com a mesma alíquota, o imposto é de R$ 1.500. À vista em dezembro, sai por R$ 1.275, ou R$ 225 a menos. A alíquota muda conforme o tipo de veículo, então o número certo é o que aparece na sua guia.',
        'Vale a pena antecipar? Se o dinheiro está reservado, como parte do 13º salário, 15% é um abatimento alto para pagar cerca de um mês antes. Se for preciso entrar no cheque especial ou no rotativo do cartão, os juros podem comer a economia, e o parcelamento sem acréscimo fica mais seguro.',
      ],
      table: {
        caption: 'Exemplos com alíquota de 3%',
        columns: ['Valor do veículo', 'IPVA cheio', 'Até 28/12', '5 parcelas'],
        rows: [
          ['R$ 50.000', 'R$ 1.500', 'R$ 1.275', 'R$ 300'],
          ['R$ 80.000', 'R$ 2.400', 'R$ 2.040', 'R$ 480'],
        ],
      },
    },
    {
      heading: 'Como emitir a guia',
      paragraphs: [
        'O caminho é o portal da Secretaria de Fazenda de Mato Grosso do Sul, na opção "Pague aqui". A consulta é feita com placa e Renavam ou pelo e-Fazenda, com login gov.br. Depois, escolha o serviço "IPVA - Cidadão", o exercício 2027 e a cota única, e emita o documento de arrecadação.',
        'O pagamento pode ser feito por código de barras ou Pix. Para quem parcelar, as cotas seguintes são emitidas no mesmo serviço do e-Fazenda.',
        'Antes de confirmar um Pix, confira o nome do recebedor na tela do banco. Não use link ou boleto recebido por mensagem: entre sempre pelo canal oficial da Fazenda estadual. Guarde o comprovante, que serve para contestar uma cobrança caso o pagamento não apareça no sistema. Quem comprou ou vendeu o veículo há pouco tempo deve conferir, antes de pagar, se a placa e o Renavam consultados são os certos.',
      ],
    },
  ],
  faq: [
    {
      question: 'Quem parcela o IPVA 2027 em Mato Grosso do Sul tem desconto?',
      answer: 'Não. Os 15% valem só para a cota única paga até 28/12/2026.',
    },
    {
      question: 'Perdi o prazo de 28/12. Ainda posso pagar à vista?',
      answer:
        'Sim, a cota única sem desconto vence em 29/01/2027, mesma data da primeira parcela.',
    },
  ],
  sources: [
    {
      label:
        'Agência de Notícias de MS: boleto do IPVA 2027 com 15% de desconto à vista',
      url: 'https://agenciadenoticias.ms.gov.br/boleto-do-ipva-2027-esta-disponivel-desconto-e-de-15-no-pagamento-a-vista/',
    },
    {
      label:
        'Agência de Notícias de MS: como gerar a guia do IPVA 2027 à vista ou parcelada',
      url: 'https://agenciadenoticias.ms.gov.br/saiba-como-gerar-guia-para-pagamento-a-vista-ou-parcelado-do-ipva-2027/',
    },
  ],
} as const satisfies NewsDocument;
