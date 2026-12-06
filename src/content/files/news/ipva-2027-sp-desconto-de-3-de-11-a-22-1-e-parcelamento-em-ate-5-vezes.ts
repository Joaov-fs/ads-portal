import type { NewsDocument } from '../../types';

export const newsIpva2027SpCalendario = {
  kind: 'news',
  slug: 'ipva-2027-sp-desconto-de-3-de-11-a-22-1-e-parcelamento-em-ate-5-vezes',
  title:
    'IPVA 2027 em SP: desconto de 3% de 11 a 22/01 e parcelamento em até 5 vezes',
  description:
    'Governo de SP fixou o calendário do IPVA 2027: 3% de desconto à vista em janeiro, por final de placa, ou parcelas de janeiro a maio. Veja as datas e a conta.',
  category: 'financas',
  coverImage: {
    src: '/images/news/ipva-2027-sp-desconto-de-3-de-11-a-22-1-e-parcelamento-em-ate-5-vezes.jpg',
    alt: 'Ilustração com calendário de janeiro de 2027 com os dias 11 e 22 marcados, folha com as regras do IPVA e chaves de carro.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'thales-xavier',
  publishedAt: '2026-12-06',
  updatedAt: '2026-12-06',
  tags: ['ipva', 'veiculos', 'impostos', 'sao-paulo', 'desconto'],
  featuredCalculators: ['ipva', 'porcentagem'],
  highlights: [
    {
      value: '3%',
      label: 'Desconto à vista em janeiro',
      note: 'Vale até o vencimento do final da placa.',
    },
    {
      value: '11 a 22/01',
      label: 'Vencimentos por final de placa',
      note: 'Final 1 no dia 11 e final 0 no dia 22.',
    },
    {
      value: 'até 5',
      label: 'Parcelas, de janeiro a maio',
      note: 'Sem desconto e conforme o valor do imposto.',
    },
  ],
  sections: [
    {
      heading: 'O que o governo de São Paulo definiu para o IPVA 2027',
      paragraphs: [
        'O Governo do Estado de São Paulo divulgou em 9 de novembro de 2026 o calendário do IPVA de 2027, com base no Decreto nº 70.960, de 6 de novembro de 2026, segundo a Agência SP. A regra central é simples: quem pagar o valor integral em janeiro, até o vencimento do final da placa, tem 3% de desconto.',
        'Para quem não paga à vista em janeiro, há duas saídas. A primeira é quitar o valor integral em fevereiro, sem desconto, nos mesmos dias indicados para o final da placa. A segunda é parcelar em 3, 4 ou 5 vezes, também sem desconto, com a primeira parcela vencendo nas datas de janeiro.',
        'O calendário vale para veículos usados registrados em São Paulo. O desconto de 3% não se aplica a veículos que têm direito à redução de alíquota prevista no art. 9º, § 1º, da Lei estadual nº 13.296/2008, conforme a Agência SP. Como o imposto é estadual, outros estados têm calendário, descontos e regras próprias.',
      ],
    },
    {
      heading: 'Datas por final de placa',
      image: {
        src: '/images/news/ipva-2027-sp-desconto-de-3-de-11-a-22-1-e-parcelamento-em-ate-5-vezes-detalhe.jpg',
        alt: 'Detalhe da ilustração: folha com desconto de 3% e vencimentos de 11/01 e 22/01 ao lado do calendário de janeiro.',
        caption:
          'Os vencimentos de janeiro vão de 11/01 (final 1) a 22/01 (final 0).',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'O vencimento depende do último número da placa. Os dias abaixo valem para a cota única com desconto em janeiro e para a primeira parcela. Segundo a Agência SP, os mesmos dias valem para quem optar pelo pagamento integral em fevereiro, sem desconto, e as demais parcelas vencem no mesmo dia dos meses seguintes.',
        'Quando a data cair em dia sem expediente bancário no município de registro do veículo, o prazo passa para o primeiro dia útil seguinte. Confira o dia do seu final de placa antes de agendar o pagamento no aplicativo do banco.',
      ],
      table: {
        caption: 'Vencimento do IPVA 2027 em SP por final de placa (janeiro)',
        columns: ['Final da placa', 'Dia de janeiro'],
        rows: [
          ['1', '11/01'],
          ['2', '12/01'],
          ['3', '13/01'],
          ['4', '14/01'],
          ['5', '15/01'],
          ['6', '18/01'],
          ['7', '19/01'],
          ['8', '20/01'],
          ['9', '21/01'],
          ['0', '22/01'],
        ],
      },
    },
    {
      heading: 'Parcelamento: quantas vezes depende do valor',
      paragraphs: [
        'O número de parcelas é definido pelo valor total do imposto, medido em UFESP, a unidade fiscal do estado. Quanto maior o IPVA, mais parcelas. Cada parcela precisa ter, no mínimo, 2 UFESPs, e os limites usam o valor da UFESP vigente no mês de pagamento da primeira parcela.',
        'Atraso ou pagamento incompleto de uma parcela interrompe o parcelamento, com multa e juros sobre o saldo devedor. Por isso, vale conferir se o orçamento de fevereiro a maio comporta o valor, já que a escolha por parcelar abre mão dos 3% de desconto.',
      ],
      table: {
        caption: 'Parcelas permitidas conforme o valor do imposto',
        columns: ['Valor do IPVA', 'Parcelas', 'Meses'],
        rows: [
          ['10 UFESPs ou mais', '5', 'Janeiro a maio'],
          ['De 8 a menos de 10 UFESPs', '4', 'Janeiro a abril'],
          ['De 6 a menos de 8 UFESPs', '3', 'Janeiro a março'],
        ],
      },
    },
    {
      heading: 'A conta: quanto o desconto de 3% rende',
      paragraphs: [
        'Exemplo com um IPVA hipotético de R$ 2.000, apenas para a conta. Pagando à vista em janeiro, o desconto de 3% é de R$ 60 e o valor cai para R$ 1.940. Em fevereiro, sem desconto, o pagamento integral continua em R$ 2.000.',
        'No parcelamento em 5 vezes, o mesmo imposto fica em 5 parcelas de R$ 400, somando R$ 2.000. Ou seja, parcelar custa R$ 60 a mais do que pagar à vista em janeiro, sem juros quando as parcelas são pagas em dia. A diferença só compensa se o dinheiro à vista for ficar rendendo mais do que R$ 60 até maio, o que raramente acontece num valor desse tamanho.',
        'Quem pretende usar o 13º salário para quitar o imposto tem um caminho natural: reservar o valor de dezembro e pagar em janeiro. Para estimar o seu caso, a calculadora de IPVA do portal ajuda com o valor, e a calculadora de porcentagem mostra o desconto de 3% sobre o valor da sua guia.',
      ],
      table: {
        caption: 'IPVA hipotético de R$ 2.000',
        columns: ['Forma de pagamento', 'Total pago'],
        rows: [
          ['À vista em janeiro, com 3%', 'R$ 1.940'],
          ['À vista em fevereiro, sem desconto', 'R$ 2.000'],
          ['5 parcelas de R$ 400', 'R$ 2.000'],
        ],
      },
    },
    {
      heading: 'Caminhões e veículos novos têm regras próprias',
      paragraphs: [
        'Para caminhões e caminhões-tratores usados, o desconto de 3% segue o calendário de janeiro por final de placa. Sem desconto, o pagamento integral vai até 22 de abril. No parcelamento, os vencimentos caem sempre no dia 22: em 5 parcelas, março, maio, julho, agosto e setembro; em 4 parcelas, março, maio, julho e agosto; em 3 parcelas, março, maio e julho.',
        'Para veículos novos, o desconto de 3% vale se o pagamento integral for feito até o quinto dia útil após a emissão da nota fiscal de aquisição. O parcelamento é em até 5 vezes, sem desconto, com a primeira parcela em até 30 dias da emissão da nota fiscal. Em todos os casos, confira a guia e o valor no canal oficial da Secretaria da Fazenda e Planejamento antes de pagar, e desconfie de QR Code ou link recebido por mensagem.',
      ],
    },
  ],
  faq: [
    {
      question: 'Quem paga o IPVA em janeiro tem desconto em São Paulo?',
      answer:
        'Sim. O pagamento integral em janeiro, até o vencimento do final da placa, tem 3% de desconto, segundo o calendário divulgado pelo governo paulista.',
    },
    {
      question: 'Posso parcelar o IPVA e ainda ter o desconto de 3%?',
      answer:
        'Não. O desconto vale só para o pagamento integral em janeiro. O parcelamento em 3, 4 ou 5 vezes é sem desconto.',
    },
    {
      question: 'Quando vence o IPVA de placa final 5 em 2027?',
      answer:
        'Em 15 de janeiro, na cota única com desconto e na primeira parcela. Se a data cair em dia sem expediente bancário, vai para o primeiro dia útil seguinte.',
    },
  ],
  sources: [
    {
      label:
        'Agência SP: IPVA 2027, SP divulga calendário com desconto de 3% em janeiro e pagamento em até cinco parcelas',
      url: 'https://www.agenciasp.sp.gov.br/desenvolvimento/ipva-2027-sp-divulga-calendario-com-desconto-de-3-em-janeiro-e-pagamento-em-ate-cinco-parcelas/',
    },
    {
      label: 'Secretaria da Fazenda e Planejamento de SP: calendário do IPVA',
      url: 'https://www.sfp.sp.gov.br/sefaz/noticias/calendarioipva',
    },
    {
      label: 'Secretaria da Fazenda de SP: serviços de IPVA',
      url: 'https://portal.fazenda.sp.gov.br/servicos/ipva',
    },
  ],
} as const satisfies NewsDocument;
