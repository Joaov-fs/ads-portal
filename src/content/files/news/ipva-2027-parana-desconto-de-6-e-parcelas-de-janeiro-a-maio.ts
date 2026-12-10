import type { NewsDocument } from '../../types';

export const newsIpva2027ParanaCalendario = {
  kind: 'news',
  slug: 'ipva-2027-parana-desconto-de-6-e-parcelas-de-janeiro-a-maio',
  title:
    'IPVA 2027 no Paraná: 6% de desconto à vista e vencimentos a partir de 12/01',
  description:
    'Cota única com 6% de desconto vence de 12 a 18/01, conforme a placa, ou parcele em até 5 vezes. Veja as datas, a alíquota e a conta.',
  category: 'financas',
  coverImage: {
    src: '/images/news/ipva-2027-parana-desconto-de-6-e-parcelas-de-janeiro-a-maio.jpg',
    alt: 'Ilustração com folha do IPVA 2027 do Paraná, calendário de janeiro de 2027, chaves de carro, calculadora e moedas.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'sara-souza',
  publishedAt: '2026-12-10',
  updatedAt: '2026-12-10',
  tags: ['ipva', 'veiculos', 'impostos', 'parana', 'desconto'],
  featuredCalculators: ['ipva', 'porcentagem'],
  highlights: [
    {
      value: '6%',
      label: 'Desconto na cota única',
      note: 'Não vale para quem parcela.',
    },
    {
      value: '12 a 18/01',
      label: 'Vencimento à vista em 2027',
      note: 'O dia depende do final da placa.',
    },
    {
      value: '1,9%',
      label: 'Alíquota sobre o valor venal',
      note: 'Há casos com alíquota de 1%.',
    },
    {
      value: 'até 5',
      label: 'Parcelas de janeiro a maio',
      note: 'Sem desconto.',
    },
  ],
  sections: [
    {
      heading: 'O que o Paraná definiu para o IPVA 2027',
      paragraphs: [
        'A Secretaria da Fazenda do Paraná divulgou em 7/12 o calendário do IPVA 2027, o imposto anual sobre a propriedade de veículos. Há duas formas de pagar: à vista em janeiro, com 6% de desconto, ou em até cinco parcelas entre janeiro e maio, sem desconto.',
        'A alíquota geral continua em 1,9% sobre o valor venal, que é o valor de mercado usado como base do imposto. Ônibus, micro-ônibus, caminhões, veículos de aluguel, veículos movidos a gás natural (GNV) e veículos de locadoras pagam 1%. Motocicletas de até 170 cilindradas seguem isentas.',
        'O imposto é estadual. Por isso, as datas e os percentuais abaixo valem só para veículos registrados no Paraná. Em São Paulo, por exemplo, o calendário e o desconto são outros.',
      ],
    },
    {
      heading: 'Datas por final de placa',
      image: {
        src: '/images/news/ipva-2027-parana-desconto-de-6-e-parcelas-de-janeiro-a-maio-detalhe.jpg',
        alt: 'Detalhe da ilustração: folha com alíquota de 1,9%, desconto de 6% e vencimentos de 12 a 18 de janeiro.',
        caption: 'A cota única e a primeira parcela vencem no mesmo dia.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'O vencimento depende do último número da placa. A data da cota única com desconto é a mesma da primeira parcela para quem decide dividir. Quem tem placa final 1 ou 2 é o primeiro a pagar, em 12/01. Finais 9 e 0 fecham o calendário de janeiro, em 18/01.',
        'Todas as datas da tabela são de 2027. Anote a do seu final de placa, porque perder o dia da cota única significa perder o desconto.',
      ],
      table: {
        caption: 'Vencimentos do IPVA 2027 no Paraná',
        columns: ['Final da placa', '1ª ou única', '2ª', '3ª', '4ª', '5ª'],
        rows: [
          ['1 e 2', '12/01', '12/02', '12/03', '12/04', '12/05'],
          ['3 e 4', '13/01', '15/02', '15/03', '13/04', '13/05'],
          ['5 e 6', '14/01', '16/02', '16/03', '14/04', '14/05'],
          ['7 e 8', '15/01', '17/02', '17/03', '15/04', '17/05'],
          ['9 e 0', '18/01', '18/02', '18/03', '16/04', '18/05'],
        ],
      },
    },
    {
      heading: 'A conta: quanto o desconto de 6% representa',
      paragraphs: [
        'Pegue um automóvel com valor venal de R$ 50 mil. Com alíquota de 1,9%, o IPVA é de R$ 950. Pagando à vista em janeiro, o desconto de 6% é de R$ 57 e o valor cai para R$ 893. No parcelamento em cinco vezes, são cinco parcelas de R$ 190, somando os mesmos R$ 950.',
        'Em um carro de R$ 80 mil, o imposto é de R$ 1.520. À vista, o abatimento é de R$ 91,20 e o total fica em R$ 1.428,80. Parcelado, cada uma das cinco cotas é de R$ 304.',
        'Antes de escolher, vale olhar o orçamento do começo do ano, que costuma juntar matrícula, material escolar e contas de dezembro. Se pagar tudo em janeiro for deixar você no cheque especial ou no rotativo do cartão, o parcelamento sem juros nas datas certas tende a sair mais barato que o crédito caro. Quem tem o dinheiro reservado, por exemplo de parte do 13º salário, aproveita o desconto.',
      ],
      table: {
        caption: 'Exemplos com alíquota de 1,9%',
        columns: [
          'Valor do veículo',
          'IPVA cheio',
          'À vista com 6%',
          '5 parcelas',
        ],
        rows: [
          ['R$ 50.000', 'R$ 950', 'R$ 893', 'R$ 190'],
          ['R$ 80.000', 'R$ 1.520', 'R$ 1.428,80', 'R$ 304'],
        ],
      },
    },
    {
      heading: 'Como pagar e como evitar golpe',
      paragraphs: [
        'As guias não são mais enviadas pelos Correios e ficam disponíveis a partir de janeiro de 2027. Dá para gerar o documento no Portal do IPVA da Fazenda do Paraná, com opção de pagamento por Pix, ou pelo aplicativo Serviços Rápidos, da Receita Estadual, para Android e iOS. Também é possível pagar em agências, caixas eletrônicos ou internet banking dos bancos credenciados, informando o número do Renavam. O Banco do Brasil não está na lista.',
        'Golpes com boleto e Pix falsos costumam crescer na época do IPVA. Antes de confirmar o pagamento, confira se o destinatário é o Governo do Paraná, Secretaria de Estado da Fazenda. Não clique em links recebidos por e-mail ou mensagem: entre sempre pelos canais oficiais.',
        'Segundo a Receita Estadual, 36,6% da frota quitou o IPVA de 2026 já em janeiro, quase 10 pontos percentuais a mais do que no ano anterior.',
      ],
    },
  ],
  faq: [
    {
      question: 'Quem parcela o IPVA 2027 no Paraná tem desconto?',
      answer:
        'Não. Os 6% de desconto valem só para a cota única paga até o vencimento de janeiro.',
    },
    {
      question: 'A guia do IPVA chega pelos Correios?',
      answer:
        'Não. A guia deve ser gerada nos canais oficiais a partir de janeiro de 2027, ou paga no banco credenciado com o número do Renavam.',
    },
  ],
  sources: [
    {
      label:
        'Secretaria da Fazenda do Paraná: calendário de vencimentos do IPVA 2027',
      url: 'https://www.fazenda.pr.gov.br/Noticia/Estado-divulga-calendario-de-vencimentos-do-IPVA-2027-confira-datas',
    },
    {
      label: 'Bem Paraná: IPVA 2027, sai calendário com alíquota de 1,9%',
      url: 'https://www.bemparana.com.br/noticias/parana/ipva-2027-calendario-parana/',
    },
  ],
} as const satisfies NewsDocument;
