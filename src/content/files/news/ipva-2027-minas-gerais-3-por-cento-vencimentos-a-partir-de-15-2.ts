import type { NewsDocument } from '../../types';

export const newsIpva2027MinasGerais = {
  kind: 'news',
  slug: 'ipva-2027-minas-gerais-3-por-cento-vencimentos-a-partir-de-15-2',
  title:
    'IPVA 2027 em Minas: 3% de desconto à vista e vencimentos a partir de 15/02',
  description:
    'Minas divulgou o calendário do IPVA 2027: cota única com 3% de desconto ou três parcelas, de 15/02 a 20/04. Veículos com 20 anos ou mais ficam isentos.',
  category: 'financas',
  coverImage: {
    src: '/images/news/ipva-2027-minas-gerais-3-por-cento-vencimentos-a-partir-de-15-2-foto.jpg',
    alt: 'Carros e um caminhão em uma avenida movimentada, com placas de sinalização ao fundo.',
    caption: 'Trânsito de veículos em Brasília, em 31/8/2018. Foto de arquivo.',
    credit: 'Foto: Geraldo Magela/Agência Senado',
    license: 'CC BY 2.0',
    sourceUrl: 'https://www.flickr.com/photos/agenciasenado/30525240038/',
  },
  authorId: 'thales-xavier',
  publishedAt: '2026-12-29',
  updatedAt: '2026-12-29',
  tags: ['ipva', 'veiculos', 'impostos', 'minas-gerais', 'desconto'],
  featuredCalculators: ['ipva', 'porcentagem'],
  inOneMinute: {
    whatHappened:
      'A Secretaria de Estado de Fazenda de Minas Gerais publicou, em 15/12, a Resolução 6.097 com as datas, as alíquotas e os descontos do IPVA 2027 no estado.',
    whatChangesForYou:
      'Quem tem veículo registrado em Minas escolhe entre a cota única com 3% de desconto e três parcelas sem desconto. Carros e motos com 20 anos ou mais de fabricação não pagam o imposto.',
    whatComesNext:
      'Os bancos já aceitam pagamentos desde 4/1/2027, mas os vencimentos começam em 15/02, conforme o final da placa. A guia é gerada no site da Fazenda mineira, com o número do Renavam.',
  },
  highlights: [
    {
      value: '4,66 mi',
      label: 'Veículos isentos em 2027',
      note: 'Têm 20 anos ou mais de fabricação.',
    },
    {
      value: 'R$ 13,22 bi',
      label: 'Arrecadação prevista do IPVA',
      note: 'Alta de 9,58% sobre a previsão de 2026.',
    },
    {
      value: 'R$ 36,09',
      label: 'Taxa de licenciamento (TRLAV)',
      note: 'Vence em 31/03 e também vale para veículo isento.',
    },
  ],
  sections: [
    {
      heading: 'O que Minas definiu para o IPVA 2027',
      paragraphs: [
        'A Secretaria de Estado de Fazenda de Minas Gerais divulgou na terça-feira, 15/12, o calendário do IPVA 2027, o imposto anual sobre a propriedade de veículos. As regras constam da Resolução 6.097, publicada no Diário Oficial do estado.',
        'O contribuinte pode pagar de duas formas: em cota única, com 3% de desconto, ou em três parcelas, sem desconto. A cota única vence na mesma data da primeira parcela, de modo que perder o dia significa perder o abatimento.',
        'O IPVA é estadual. As datas e os percentuais desta notícia valem só para veículos emplacados em Minas Gerais. Em outros estados, como São Paulo, Paraná e Rio Grande do Sul, o calendário e o desconto são diferentes.',
      ],
    },
    {
      heading: 'Datas de vencimento por final de placa',
      image: {
        src: '/images/news/ipva-2027-minas-gerais-3-por-cento-vencimentos-a-partir-de-15-2-detalhe.jpg',
        alt: 'Pórtico verde de sinalização na divisa entre o Distrito Federal e Goiás, com a distância até Belo Horizonte, e um caminhão em movimento.',
        caption:
          'Sinalização na divisa entre o DF e Goiás, em 22/8/2014. Foto de arquivo.',
        credit: 'Foto: Pedro França/Agência Senado',
        license: 'CC BY 2.0',
        sourceUrl: 'https://www.flickr.com/photos/agenciasenado/14978880876/',
      },
      paragraphs: [
        'O vencimento depende do último número da placa. Os finais 1 e 2 abrem o calendário em 15/02, e os finais 9 e 0 fecham a primeira data em 19/02. A segunda e a terceira parcelas seguem a mesma ordem em março e abril.',
        'Todas as datas da tabela são de 2027. Os bancos já recebem o pagamento desde 4/1/2027, para quem quiser antecipar.',
      ],
      table: {
        caption: 'Vencimentos do IPVA 2027 em Minas Gerais',
        columns: [
          'Final da placa',
          'Cota única ou 1ª',
          '2ª parcela',
          '3ª parcela',
        ],
        rows: [
          ['1 e 2', '15/02', '15/03', '14/04'],
          ['3 e 4', '16/02', '16/03', '15/04'],
          ['5 e 6', '17/02', '17/03', '16/04'],
          ['7 e 8', '18/02', '18/03', '19/04'],
          ['9 e 0', '19/02', '19/03', '20/04'],
        ],
      },
    },
    {
      heading: 'A conta: quanto custa o IPVA e quanto o desconto poupa',
      paragraphs: [
        'A alíquota é de 4% sobre o valor venal para automóveis, veículos de uso misto, utilitários, caminhonetes de cabine dupla ou estendida e motor-casas. Picapes de carga de cabine simples e furgões pagam 3%. Motocicletas pagam 2%. Ônibus, micro-ônibus, caminhões e caminhões-tratores pagam 1%, assim como veículos de locadora (pessoa jurídica).',
        'Para um automóvel de valor venal de R$ 60 mil, o IPVA cheio é de R$ 2.400. Na cota única, o desconto de 3% é de R$ 72 e o valor cai para R$ 2.328. Em três parcelas, cada uma é de R$ 800, somando os mesmos R$ 2.400.',
        'Em uma moto de R$ 12 mil, o imposto é de R$ 240. À vista, o desconto é de R$ 7,20 e o total fica em R$ 232,80. Quem tem o dinheiro separado, por exemplo de parte do 13º salário, costuma preferir a cota única. Quem precisa de fôlego no orçamento de fevereiro pode dividir, desde que pague cada parcela no dia certo.',
        'O valor exato do seu veículo depende da base de cálculo definida pelo estado e é consultado com o número do Renavam, no site da Fazenda de Minas, no aplicativo MG App ou pelo telefone 155.',
      ],
      table: {
        caption: 'Exemplos de cálculo do IPVA 2027 em Minas',
        columns: ['Veículo', 'IPVA cheio', 'Cota única com 3%', '3 parcelas'],
        rows: [
          ['Automóvel de R$ 60.000 (4%)', 'R$ 2.400', 'R$ 2.328', 'R$ 800'],
          ['Moto de R$ 12.000 (2%)', 'R$ 240', 'R$ 232,80', 'R$ 80'],
        ],
      },
    },
    {
      heading: 'Isenção, Bom Pagador, multa e como evitar golpe',
      paragraphs: [
        'Em 2027, veículos com 20 anos ou mais de fabricação ficam isentos do IPVA: são 4.662.463 veículos, com renúncia de R$ 1,32 bilhão. A isenção vale para carros de passeio, motos, picapes e veículos de uso misto, é aplicada automaticamente e não alcança ônibus, micro-ônibus nem veículos de carga. Quem está isento ainda paga a Taxa de Renovação do Licenciamento Anual (TRLAV), de R$ 36,09, com vencimento em 31/03.',
        'Há também o desconto Bom Pagador, de 3% extras, aplicado automaticamente aos veículos com os débitos de 2025 e 2026 pagos em dia. O texto oficial trata o benefício como um desconto adicional.',
        'Quem atrasar paga multa de 0,3% ao dia até o 30º dia e de 20% depois disso, mais juros pela Selic. Quem discordar do valor tem 15 dias úteis, contados da publicação da resolução, para pedir revisão na repartição fazendária do município de registro do veículo.',
        'A Fazenda de Minas avisa que não envia boleto pelos Correios, por e-mail, por aplicativo de mensagem nem por link em redes sociais. A guia de Pix ou DAE deve ser gerada apenas no site oficial ou no MG App, e o favorecido do Pix é sempre o Estado de Minas Gerais.',
      ],
    },
  ],
  faq: [
    {
      question: 'Quem parcela o IPVA 2027 em Minas tem desconto?',
      answer:
        'Não. Os 3% de desconto valem só para a cota única paga até a data de vencimento do final da placa.',
    },
    {
      question: 'Veículo com 20 anos precisa pagar o IPVA em Minas?',
      answer:
        'Não. Em 2027 os veículos de passeio, motos, picapes e de uso misto com 20 anos ou mais de fabricação são isentos, mas ainda pagam a TRLAV de R$ 36,09.',
    },
    {
      question: 'Onde consulto o valor do meu IPVA 2027?',
      answer:
        'No site da Secretaria de Fazenda de Minas, no MG App ou no telefone 155, informando o número do Renavam.',
    },
  ],
  sources: [
    {
      label: 'Secretaria de Estado de Fazenda de Minas Gerais: IPVA 2027',
      url: 'https://www.fazenda.mg.gov.br/noticias/2026/2026.12.15_IPVA_2027/',
    },
    {
      label:
        'Agência Minas: Governo de Minas divulga valores e datas de vencimento do IPVA 2027',
      url: 'https://www.agenciaminas.mg.gov.br/noticia/ipva-2027-governo-de-minas-divulga-valores-e-datas-de-vencimento-do-imposto',
    },
  ],
} as const satisfies NewsDocument;
