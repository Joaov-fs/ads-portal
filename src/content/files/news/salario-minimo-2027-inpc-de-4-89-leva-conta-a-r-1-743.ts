import type { NewsDocument } from '../../types';

export const newsSalarioMinimo2027Inpc489 = {
  kind: 'news',
  slug: 'salario-minimo-2027-inpc-de-4-89-leva-conta-a-r-1-743',
  title:
    'Salário mínimo de 2027: INPC de 4,89% leva a conta a R$ 1.743, alta de R$ 122',
  description:
    'Com o INPC de novembro, a regra aponta piso de R$ 1.743 em 2027, ainda sem decreto. Veja o efeito no INSS, no BPC, no MEI e no autônomo.',
  category: 'beneficios',
  coverImage: {
    src: '/images/news/salario-minimo-2027-inpc-de-4-89-leva-conta-a-r-1-743.jpg',
    alt: 'Documento com a conta do salário mínimo de 2027, calculadora marcando 1.743, calendário de janeiro de 2027 e cédulas.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'thales-xavier',
  publishedAt: '2026-12-11',
  updatedAt: '2026-12-11',
  tags: ['salario-minimo', 'inpc', 'inss', 'bpc', 'mei', 'beneficios'],
  featuredCalculators: ['inss-autonomo', 'bpc', 'seguro-desemprego'],
  highlights: [
    {
      value: 'R$ 1.743',
      label: 'Piso de 2027 pela regra',
      note: 'O valor oficial depende de decreto.',
    },
    {
      value: '4,89%',
      label: 'INPC em 12 meses até novembro',
    },
    {
      value: '+ R$ 122',
      label: 'Alta sobre R$ 1.621',
      note: 'Equivale a cerca de 7,5%.',
    },
    {
      value: '1/1/2027',
      label: 'Início da vigência',
    },
  ],
  sections: [
    {
      heading: 'O número que faltava saiu',
      paragraphs: [
        'O IBGE divulgou em 11 de dezembro o INPC de novembro: alta de 0,41% no mês e de 4,89% em 12 meses. Esse acumulado era a peça que faltava para a conta do salário mínimo de 2027.',
        'Pela regra em vigor, o piso é corrigido pelo INPC de 12 meses até novembro e recebe um ganho real baseado no crescimento da economia de dois anos antes, limitado a 2,5%. O PIB de 2025, revisado pelo IBGE no início de dezembro, ficou justamente em 2,5%.',
        'Aplicada a regra, o resultado é de R$ 1.743. A projeção anterior, de R$ 1.744, supunha um INPC um pouco maior, de 4,93%. Em relação aos R$ 1.741 da proposta de Orçamento enviada em agosto, são R$ 2 a mais. O governo ainda precisa publicar o decreto com o valor no Diário Oficial da União, e as fontes consultadas não informam a data.',
      ],
    },
    {
      heading: 'A conta passo a passo',
      image: {
        src: '/images/news/salario-minimo-2027-inpc-de-4-89-leva-conta-a-r-1-743-detalhe.jpg',
        alt: 'Detalhe da ilustração: piso de R$ 1.621, INPC de 4,89%, ganho real de 2,5% e resultado de R$ 1.743.',
        caption: 'A inflação e o ganho real aplicados sobre o piso de 2026.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'Primeiro entra a inflação: R$ 1.621 mais 4,89% dá cerca de R$ 1.700,26. Depois vem o ganho real de 2,5% sobre esse resultado, que leva a aproximadamente R$ 1.742,76. Como os centavos são arredondados para o real inteiro seguinte, o piso fica em R$ 1.743.',
        'A diferença mensal é de R$ 122. Para quem recebe o mínimo como trabalhador, aposentado ou pensionista e tem 13º, são 13 parcelas, ou R$ 1.586 a mais no ano. No BPC, que não paga 13º, são R$ 1.464 em 12 meses.',
      ],
      table: {
        caption: 'O que muda com o piso de R$ 1.743',
        columns: ['Referência', '2026', '2027 pela regra'],
        rows: [
          ['Salário mínimo, piso do INSS e BPC', 'R$ 1.621,00', 'R$ 1.743,00'],
          ['Renda por pessoa no BPC (1/4)', 'R$ 405,25', 'R$ 435,75'],
          ['INSS autônomo, 11%', 'R$ 178,31', 'R$ 191,73'],
          ['INSS autônomo, 20%', 'R$ 324,20', 'R$ 348,60'],
          ['DAS do MEI, comércio e indústria', 'R$ 82,05', 'R$ 88,15'],
          ['DAS do MEI, serviços', 'R$ 86,05', 'R$ 92,15'],
        ],
      },
    },
    {
      heading: 'Quem sente a mudança no bolso',
      paragraphs: [
        'O valor vale a partir de 1º de janeiro de 2027 e aparece nos pagamentos referentes a janeiro. No INSS, o calendário dessa competência começa em 25 de janeiro e vai até 5 de fevereiro. Quem trabalha com carteira recebe o novo piso, em regra, no pagamento feito no começo de fevereiro.',
        'O piso do seguro-desemprego acompanha o salário mínimo, assim como o valor do abono salarial pago a quem trabalhou o ano inteiro. No BPC, o limite de renda por pessoa da família sobe para R$ 435,75, o que pode incluir famílias que hoje ficam um pouco acima do corte, desde que cumpram os demais requisitos.',
        'Para quem contribui, o boleto fica mais caro. O MEI de comércio ou indústria passa a recolher 5% do mínimo, ou R$ 87,15, mais R$ 1 de ICMS. No de serviços, a soma leva R$ 5 de ISS. Os novos valores valem a partir da competência de janeiro, paga em fevereiro.',
      ],
    },
    {
      heading: 'Quem ganha acima do piso segue outra conta',
      paragraphs: [
        'Aposentados e pensionistas do INSS que recebem mais de um salário mínimo não têm o ganho real. O reajuste deles acompanha o INPC de janeiro a dezembro de 2026. Até novembro, o acumulado é de 4,67%, e o número final sai em 12 de janeiro de 2027.',
        'Só como referência, 4,67% sobre um benefício de R$ 3.000 daria R$ 140,10 a mais, antes de somar a inflação de dezembro.',
        'Ninguém precisa fazer pedido ou cadastro para receber o novo valor, que é aplicado automaticamente. Desconfie de mensagens que cobrem taxa, peçam senha ou prometam liberar o reajuste antes da data.',
      ],
    },
  ],
  faq: [
    {
      question: 'O salário mínimo de R$ 1.743 já é oficial?',
      answer:
        'Ainda não. É o resultado da regra com o INPC divulgado em 11 de dezembro. O governo precisa publicar o decreto com o novo valor.',
    },
    {
      question: 'Quando o novo salário mínimo começa a ser pago?',
      answer:
        'Ele vale a partir de 1º de janeiro de 2027 e aparece nos pagamentos referentes a janeiro, feitos no fim de janeiro e em fevereiro.',
    },
  ],
  sources: [
    {
      label: 'IBGE: IPCA e INPC de novembro de 2026',
      url: 'https://agenciadenoticias.ibge.gov.br/agencia-noticias/2012-agencia-de-noticias/noticias/49020-com-alta-em-alimentacao-e-bebidas-inflacao-acelera-para-0-36-em-novembro',
    },
    {
      label:
        'A Crítica: inflação de novembro leva o cálculo do mínimo a R$ 1.743',
      url: 'https://acritica.net/economia/salario-minimo-2027-calculo-inpc-novembro-aposentados-inss/',
    },
    {
      label: 'Agência Brasil: IBGE revisa o PIB de 2025 de 2,3% para 2,5%',
      url: 'https://agenciabrasil.ebc.com.br/economia/noticia/2026-12/ibge-revisa-crescimento-da-economia-em-2025-de-23-para-25',
    },
    {
      label: 'Lei 14.663/2023: política de valorização do salário mínimo',
      url: 'https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14663.htm',
    },
  ],
} as const satisfies NewsDocument;
