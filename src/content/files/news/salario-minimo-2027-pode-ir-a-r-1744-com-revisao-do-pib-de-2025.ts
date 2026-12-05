import type { NewsDocument } from '../../types';

export const newsSalarioMinimo2027RevisaoPib = {
  kind: 'news',
  slug: 'salario-minimo-2027-pode-ir-a-r-1744-com-revisao-do-pib-de-2025',
  title:
    'Salário mínimo de 2027 pode ir a R$ 1.744 com revisão do PIB; valor depende do INPC de 11/12',
  description:
    'IBGE revisou o PIB de 2025 de 2,3% para 2,5%, e o mínimo de 2027 pode ir a R$ 1.744. Veja a conta, os cenários e o efeito em BPC, INSS e MEI.',
  category: 'beneficios',
  coverImage: {
    src: '/images/news/salario-minimo-2027-pode-ir-a-r-1744-com-revisao-do-pib-de-2025.jpg',
    alt: 'Documento com os números do salário mínimo de 2027, calendário de dezembro com o dia 11 marcado, calculadora e moedas.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'sara-souza',
  publishedAt: '2026-12-05',
  updatedAt: '2026-12-05',
  tags: ['salario-minimo', 'inss', 'bpc', 'mei', 'pib', 'beneficios'],
  featuredCalculators: ['inss-autonomo', 'bpc', 'seguro-desemprego'],
  highlights: [
    {
      value: 'R$ 1.744',
      label: 'Nova projeção para 2027',
      note: 'Ainda não é o valor oficial.',
    },
    {
      value: '2,5%',
      label: 'PIB de 2025 após a revisão',
      note: 'O número anterior era 2,3%.',
    },
    {
      value: '11/12',
      label: 'Divulgação do INPC de novembro',
      note: 'Índice que fecha a conta do reajuste.',
    },
    {
      value: '+ R$ 123',
      label: 'Alta possível sobre R$ 1.621',
      note: 'Equivale a cerca de 7,6%.',
    },
  ],
  sections: [
    {
      heading: 'O que mudou na conta do salário mínimo',
      paragraphs: [
        'Em 2 de dezembro, ao divulgar o resultado do terceiro trimestre, o IBGE revisou o crescimento da economia em 2025: o número passou de 2,3% para 2,5%. A revisão de dezembro é um procedimento habitual, porque o instituto incorpora fontes de dados que não estavam disponíveis na primeira divulgação, em março.',
        'Isso interessa a quem recebe o piso porque o PIB de 2025 é o que define o ganho acima da inflação no salário mínimo de 2027. A regra soma a inflação medida pelo INPC em 12 meses até novembro ao crescimento da economia de dois anos antes, com o ganho real limitado a 2,5% ao ano pelas regras fiscais.',
        'Com o PIB anterior, o ganho real seria de 2,3%. Com o revisado, chega a 2,5%, exatamente o limite. Pelas contas publicadas depois da revisão, a projeção sobe de R$ 1.741, valor que está na proposta de Orçamento enviada em agosto, para R$ 1.744.',
      ],
    },
    {
      heading: 'A conta passo a passo e os cenários do INPC',
      image: {
        src: '/images/news/salario-minimo-2027-pode-ir-a-r-1744-com-revisao-do-pib-de-2025-detalhe.jpg',
        alt: 'Detalhe do documento com o piso atual de R$ 1.621, o PIB revisado de 2,5% e a projeção de R$ 1.744.',
        caption:
          'A projeção considera INPC de 4,93%, a hipótese usada na proposta de Orçamento.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'O cálculo parte dos R$ 1.621 em vigor em 2026. Primeiro, aplica-se a inflação: com INPC de 4,93%, o valor vai a cerca de R$ 1.700,92. Depois entra o ganho real de 2,5%, que leva o resultado a aproximadamente R$ 1.743,44. Como os centavos são arredondados para o real inteiro seguinte, o piso ficaria em R$ 1.744.',
        'O INPC acumulado em 12 meses até outubro estava em 4,49%. O dado que falta é o de novembro, que o IBGE divulga em 11 de dezembro. A tabela mostra como o piso muda conforme o acumulado final.',
      ],
      table: {
        caption: 'Salário mínimo de 2027 com ganho real de 2,5%',
        columns: ['INPC em 12 meses até novembro', 'Salário mínimo'],
        rows: [
          ['4,49%', 'R$ 1.737'],
          ['4,69%', 'R$ 1.740'],
          ['4,79%', 'R$ 1.742'],
          ['4,95%', 'R$ 1.744'],
          ['5,34%', 'R$ 1.751'],
        ],
      },
    },
    {
      heading: 'O que muda no bolso se o piso for de R$ 1.744',
      paragraphs: [
        'Para quem recebe um salário mínimo, seriam R$ 123 a mais por mês em relação a 2026. Um aposentado ou pensionista no piso do INSS, que tem 13º, somaria R$ 1.599 a mais em 13 parcelas. No BPC, que não paga 13º, a diferença em 12 meses seria de R$ 1.476.',
        'O limite de renda do BPC também acompanha o mínimo. O critério de um quarto do salário mínimo por pessoa da família passaria de R$ 405,25 para R$ 436. O piso do seguro-desemprego seguiria o novo valor.',
        'Quem contribui sobre o mínimo paga mais. O autônomo no plano simplificado, de 11%, passaria de R$ 178,31 para R$ 191,84 por mês. No plano de 20%, a contribuição iria de R$ 324,20 para R$ 348,80. No MEI de comércio ou indústria, a parte do INSS de 5% somada a R$ 1 de ICMS daria R$ 88,20, ante R$ 82,05 hoje. No MEI de serviços, com R$ 5 de ISS, o boleto iria a R$ 92,20.',
      ],
      table: {
        caption: 'Comparação entre 2026 e a projeção de R$ 1.744',
        columns: ['Referência', '2026', 'Projeção 2027'],
        rows: [
          ['Salário mínimo, piso do INSS e BPC', 'R$ 1.621,00', 'R$ 1.744,00'],
          ['Renda por pessoa no BPC', 'R$ 405,25', 'R$ 436,00'],
          ['INSS autônomo, 11%', 'R$ 178,31', 'R$ 191,84'],
          ['INSS autônomo, 20%', 'R$ 324,20', 'R$ 348,80'],
          ['DAS do MEI, comércio e indústria', 'R$ 82,05', 'R$ 88,20'],
          ['DAS do MEI, serviços', 'R$ 86,05', 'R$ 92,20'],
        ],
      },
    },
    {
      heading: 'Quando sai o valor oficial',
      paragraphs: [
        'Os R$ 1.744 são uma projeção. Depois do INPC de 11 de dezembro, o governo precisa publicar o decreto com o novo piso no Diário Oficial da União. O valor vale a partir de 1º de janeiro de 2027 e aparece nos pagamentos referentes a esse mês.',
        'Quem recebe do INSS acima do salário mínimo segue outra conta: o reajuste é pela inflação do INPC de janeiro a dezembro de 2026, sem o ganho real do piso. O índice de dezembro tem divulgação prevista para 12 de janeiro de 2027.',
        'Não é preciso fazer pedido nem cadastro para ter o novo valor, que é aplicado automaticamente aos benefícios ligados ao piso. Desconfie de mensagens que cobrem taxa ou peçam senha para liberar o reajuste.',
      ],
    },
  ],
  faq: [
    {
      question: 'O salário mínimo de 2027 já é de R$ 1.744?',
      answer:
        'Não. É uma projeção feita após a revisão do PIB. O valor oficial depende do INPC de novembro e de decreto do governo.',
    },
    {
      question: 'O piso ainda pode ficar abaixo de R$ 1.741?',
      answer:
        'Pode. Se o INPC em 12 meses até novembro ficar bem abaixo dos 4,93% usados na projeção, o valor cai. Com 4,49%, por exemplo, a conta dá R$ 1.737.',
    },
    {
      question: 'Quanto vale o salário mínimo até o fim de 2026?',
      answer:
        'R$ 1.621 por mês. É esse valor que continua nos benefícios e nas contribuições deste ano.',
    },
  ],
  sources: [
    {
      label: 'Agência Brasil: IBGE revisa o PIB de 2025 de 2,3% para 2,5%',
      url: 'https://agenciabrasil.ebc.com.br/economia/noticia/2026-12/ibge-revisa-crescimento-da-economia-em-2025-de-23-para-25',
    },
    {
      label: 'Agência IBGE de Notícias: PIB do 3º trimestre de 2026',
      url: 'https://agenciadenoticias.ibge.gov.br/agencia-noticias/2012-agencia-de-noticias/noticias/48824-pib-recua-0-4-no-terceiro-trimestre-puxado-pela-queda-nos-servicos',
    },
    {
      label:
        'IstoÉ Dinheiro: cenários do salário mínimo de 2027 após a revisão',
      url: 'https://istoedinheiro.com.br/salario-minimo-2027-revisao-pib-1744',
    },
    {
      label: 'Lei 14.663/2023: política de valorização do salário mínimo',
      url: 'https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14663.htm',
    },
  ],
} as const satisfies NewsDocument;
