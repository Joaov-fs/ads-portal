import type { NewsDocument } from '../../types';

export const newsIpva2027RioGrandeDoSul = {
  kind: 'news',
  slug: 'ipva-2027-rio-grande-do-sul-desconto-ate-26-21',
  title:
    'IPVA 2027 no RS: pagamento começa em 16/12, com desconto de até 26,21%',
  description:
    'Quem paga o IPVA 2027 gaúcho até 30/12 pode ter o maior desconto. Cota única vence em 30/4/2027 e há parcelamento em seis vezes.',
  category: 'financas',
  coverImage: {
    src: '/images/news/ipva-2027-rio-grande-do-sul-desconto-ate-26-21.jpg',
    alt: 'Ilustração com tabela de descontos do IPVA 2027 do Rio Grande do Sul, calendário de dezembro com os dias 16 e 30 marcados, calculadora e chave.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'sara-souza',
  publishedAt: '2026-12-14',
  updatedAt: '2026-12-14',
  tags: ['ipva', 'veiculos', 'impostos', 'rio-grande-do-sul', 'desconto'],
  featuredCalculators: ['ipva', 'porcentagem'],
  highlights: [
    {
      value: '26,21%',
      label: 'Desconto máximo estimado',
      note: 'Para pagamento até 30/12, com todos os benefícios.',
    },
    {
      value: '16/12',
      label: 'Início do pagamento',
      note: 'Valores já podem ser consultados.',
    },
    {
      value: '30/4/2027',
      label: 'Vencimento da cota única',
      note: 'Mesma data para qualquer placa.',
    },
    {
      value: '6x',
      label: 'Parcelamento',
      note: 'Primeira parcela até 29/01/2027.',
    },
  ],
  sections: [
    {
      heading: 'Quando pagar e quanto cai o imposto',
      paragraphs: [
        'O Rio Grande do Sul abriu em 14/12 a consulta dos valores do IPVA 2027, o imposto anual sobre veículos, e o pagamento começa em 16/12. A cota única vence em 30/4/2027 para todos os donos de veículos, sem escala por final de placa.',
        'Quem antecipa paga menos. O desconto máximo, estimado em 26,21%, vale até 30/12 e só alcança quem tem os benefícios de bom motorista e de bom cidadão nas faixas mais altas. Depois dessa data o percentual cai, como mostra a tabela.',
        'Atrasar o vencimento final tem custo duplo: há multa e juros, e o contribuinte perde os descontos de bom motorista e de bom cidadão.',
      ],
      table: {
        caption: 'Desconto máximo na cota única, com todos os benefícios',
        columns: ['Pagamento até', 'Desconto máximo'],
        rows: [
          ['30/12/2026', '26,21% (estimado)'],
          ['29/01/2027', '22,40%'],
          ['26/02/2027', '21,60%'],
          ['31/03/2027', '20,80%'],
          ['30/04/2027', '20%'],
        ],
      },
    },
    {
      heading: 'Quem tem direito a cada desconto',
      image: {
        src: '/images/news/ipva-2027-rio-grande-do-sul-desconto-ate-26-21-detalhe.jpg',
        alt: 'Detalhe da tabela de descontos do IPVA 2027 gaúcho e do calendário de dezembro.',
        caption: 'O maior abatimento vale para pagamentos até 30/12.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'O bom motorista é quem não teve infração de trânsito e tem habilitação registrada no estado. O desconto é de 5% para um ano sem infrações (1/11/2025 a 31/10/2026), 10% para dois anos (desde 1/11/2024) e 15% para três anos (desde 1/11/2023).',
        'O bom cidadão depende das notas fiscais com CPF no programa Nota Fiscal Gaúcha, registradas entre 1/11/2025 e 31/10/2026. São 1% para 50 a 99 notas, 3% para 100 a 149 e 5% a partir de 150. Era preciso estar inscrito no programa até 31/10/2026.',
        'Além desses dois, há o desconto por antecipação: 3% para pagamento até janeiro, 2% em fevereiro e 1% em março. Quem paga até 30/12 também escapa da atualização pela UPF de 2027, a unidade usada pelo estado para corrigir valores. Somados, os 3% e essa atualização representam economia estimada de 7,77%.',
      ],
    },
    {
      heading: 'Exemplo com um IPVA de R$ 2.000',
      paragraphs: [
        'Pense em um imposto de R$ 2.000 já corrigido para 2027. Um motorista com três anos sem infração e 150 notas ou mais pagaria cerca de R$ 1.475,80 até 30/12, R$ 1.552 até 29/01 e R$ 1.600 até 30/04. Entre a primeira e a última data a diferença é de R$ 124,20.',
        'Sem nenhum dos dois benefícios, o mesmo IPVA sairia por cerca de R$ 1.844,60 até 30/12, R$ 1.940 até 29/01 e R$ 2.000 em abril. A conta é uma estimativa: o valor exato de cada veículo aparece na consulta oficial.',
        'Para ter uma ideia do imposto cheio, a alíquota de carros e caminhonetes continua em 3%. Um carro avaliado em R$ 60 mil gera IPVA de R$ 1.800. Motos pagam 2%, e caminhões, ônibus, micro-ônibus e veículos de locação, 1%. Na média, o imposto de 2027 ficou 2% maior, depois de três anos de queda, e nos carros o aumento médio é de 1,56%.',
      ],
    },
    {
      heading: 'Parcelamento, taxa de licenciamento e como pagar',
      paragraphs: [
        'O parcelamento é em seis vezes, com vencimentos em 29/01, 26/02, 31/03, 30/04, 31/05 e 30/06 de 2027. Para aderir, é preciso pagar a primeira entre 31/12/2026 e 29/01/2027. As três primeiras parcelas têm 3%, 2% e 1% de desconto. No exemplo de R$ 2.000 sem benefícios, o total das seis fica em R$ 1.980.',
        'A taxa de licenciamento, de R$ 114,09 para pagamentos até 31/01/2027, volta a ser cobrada porque uma decisão provisória do Tribunal de Justiça suspendeu, em 4/12, a lei que a extinguia. A Assembleia Legislativa recorreu, então vale conferir a situação antes de pagar. O documento do veículo de 2026 vale até 31/07/2027.',
        'O pagamento pode ser feito por Pix ou nos bancos credenciados, com placa e Renavam, como Banrisul, Banco do Brasil, Sicredi, Sicoob e lotéricas. O estado não envia boleto ou link por WhatsApp, SMS ou e-mail. Antes de confirmar um Pix do IPVA, confira se o recebedor é a Secretaria da Fazenda do RS, CNPJ 87.958.674/0001-81.',
      ],
    },
  ],
  faq: [
    {
      question: 'Até quando vale o maior desconto do IPVA 2027 no RS?',
      answer:
        'Até 30/12/2026. O percentual estimado de 26,21% vale para quem tem as faixas máximas de bom motorista e bom cidadão.',
    },
    {
      question: 'O vencimento depende do final da placa?',
      answer:
        'Não. A cota única vence em 30/4/2027 para qualquer placa, e o parcelamento tem datas iguais para todos.',
    },
    {
      question: 'Onde consultar o valor do meu veículo?',
      answer:
        'No portal IPVA RS da Receita Estadual, no site do DetranRS ou no aplicativo IPVA RS, informando placa e Renavam.',
    },
  ],
  sources: [
    {
      label: 'Governo do RS: apresentação do calendário do IPVA 2027 em 14/12',
      url: 'https://estado.rs.gov.br/governo-do-estado-divulga-calendario-do-ipva-2027-na-segunda-feira-14',
    },
    {
      label: 'Grupo A Hora: IPVA 2027 começa a ser pago em 16/12 no RS',
      url: 'https://grupoahora.net.br/conteudos/2026/12/14/ipva-2027-comeca-a-ser-pago-nesta-quarta-feira-no-rs/',
    },
    {
      label: 'Leouve: descontos de até 26,21% no IPVA 2027',
      url: 'https://leouve.com.br/geral/ipva-2027-pagamento-comeca-nesta-quarta-feira-16-no-rs-com-descontos-de-ate-2621/',
    },
    {
      label: 'NC News: calendário, descontos e taxa de licenciamento',
      url: 'https://ncnews.com.br/2026/12/14/ipva-2027-rs-aumento-descontos-volta-taxa/',
    },
  ],
} as const satisfies NewsDocument;
