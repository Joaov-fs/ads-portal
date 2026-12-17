import type { NewsDocument } from '../../types';

export const newsOrcamento2027Votacao17 = {
  kind: 'news',
  slug: 'orcamento-2027-votacao-17-12-salario-minimo-r-1-743',
  title:
    'Orçamento de 2027 vai a voto em 17/12; salário mínimo de R$ 1.743 aguarda decreto',
  description:
    'Congresso marcou para 17/12 a votação da LDO e do Orçamento de 2027. Piso de R$ 1.743 ainda depende de decreto, esperado para 23/12.',
  category: 'beneficios',
  coverImage: {
    src: '/images/news/orcamento-2027-votacao-17-12-salario-minimo-r-1-743.jpg',
    alt: 'Ilustração com a pauta do Orçamento de 2027, calendário de dezembro com os dias 17 e 23 marcados, calculadora e dinheiro.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'thales-xavier',
  publishedAt: '2026-12-17',
  updatedAt: '2026-12-17',
  tags: ['salario-minimo', 'orcamento', 'inss', 'bpc', 'beneficios'],
  featuredCalculators: ['inss-autonomo', 'bpc', 'seguro-desemprego'],
  highlights: [
    {
      value: 'R$ 1.743',
      label: 'Salário mínimo esperado em 2027',
      note: 'Depende de decreto.',
    },
    { value: '17/12', label: 'Sessão do Congresso, a partir das 12h' },
    { value: '23/12', label: 'Data esperada para o decreto' },
    {
      value: '+ R$ 122',
      label: 'Alta sobre o piso de 2026',
      note: 'De R$ 1.621 para R$ 1.743.',
    },
  ],
  sections: [
    {
      heading: 'O que o Congresso marcou para 17/12',
      paragraphs: [
        'O Congresso Nacional marcou para 17/12, a partir das 12h, uma sessão conjunta com a Lei de Diretrizes Orçamentárias de 2027 (PLN 2/2026), a Lei Orçamentária Anual de 2027 (PLN 24/2026), vetos presidenciais e projetos de crédito. A votação do Orçamento depende de a Comissão Mista de Orçamento ter aprovado antes o parecer do relator-geral, senador Eduardo Braga (MDB-AM).',
        'Esta reportagem traz a situação antes do resultado da sessão. Os números do Orçamento ainda podem mudar no parecer final e em plenário, por isso vale conferir o texto aprovado antes de tratar qualquer valor como definitivo.',
        'A LDO define as metas e regras para montar o Orçamento. Na comissão, a meta aprovada foi de superávit primário de R$ 73,22 bilhões, o equivalente a 0,5% do PIB, com margem de tolerância de R$ 36,61 bilhões para mais ou para menos. A LOA é a lei que distribui o dinheiro entre as áreas.',
      ],
    },
    {
      heading: 'Salário mínimo: o que já está definido e o que falta',
      image: {
        src: '/images/news/orcamento-2027-votacao-17-12-salario-minimo-r-1-743-detalhe.jpg',
        alt: 'Detalhe da pauta do Orçamento de 2027 com o piso de R$ 1.743 e o calendário de dezembro.',
        caption:
          'Votação do Orçamento e decreto do piso são etapas diferentes.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'O piso é corrigido pela inflação medida pelo INPC em 12 meses até novembro, que ficou em 4,89%, mais um ganho real ligado ao crescimento do PIB de dois anos antes, limitado a 2,5%. O PIB de 2025 foi revisado para 2,5%. Com isso, a conta aponta R$ 1.743, R$ 2 acima dos R$ 1.741 previstos na proposta de Orçamento enviada em agosto.',
        'O valor oficial é fixado por decreto. A expectativa informada pelo Ministério do Planejamento e Orçamento ao jornal Valor é de publicação em 23/12, sem data obrigada em lei. O novo piso vale a partir de 1º de janeiro de 2027.',
        'Na prática, a votação de 17/12 e o decreto são etapas diferentes: aprovar o Orçamento não substitui a publicação do decreto no Diário Oficial da União.',
      ],
      table: {
        caption: 'Exemplos com o piso de R$ 1.743',
        columns: ['Referência', '2026', '2027 pela regra'],
        rows: [
          ['Salário mínimo, piso do INSS e BPC', 'R$ 1.621,00', 'R$ 1.743,00'],
          ['Renda por pessoa no BPC (1/4)', 'R$ 405,25', 'R$ 435,75'],
          ['INSS autônomo, 11%', 'R$ 178,31', 'R$ 191,73'],
          ['INSS autônomo, 20%', 'R$ 324,20', 'R$ 348,60'],
        ],
      },
    },
    {
      heading: 'Quanto muda no ano para quem recebe o piso',
      paragraphs: [
        'A diferença mensal é de R$ 122. Para quem recebe o mínimo e tem 13º, como aposentados e pensionistas do INSS, são 13 parcelas: R$ 1.586 a mais no ano. No BPC, que não paga 13º, são R$ 1.464 em 12 meses.',
        'Para uma família de quatro pessoas, o limite de um quarto do mínimo por pessoa passaria a representar renda total de R$ 1.743 por mês. A renda é um dos requisitos do BPC, e o benefício só é concedido a quem cumpre os demais critérios.',
        'Quem paga INSS por conta própria também sente a mudança. No plano de 11%, a contribuição sobre o mínimo sobe R$ 13,42 por mês. No plano de 20%, sobe R$ 24,40. Os novos valores valem a partir da competência de janeiro, paga em fevereiro.',
        'Quem ganha acima do piso no INSS segue outra regra: o reajuste usa o INPC do ano fechado, divulgado em janeiro.',
      ],
    },
    {
      heading: 'O que mais está no Orçamento',
      paragraphs: [
        'O relatório preliminar aprovado pela comissão em 26/11 indicava receitas e despesas de quase R$ 7,5 trilhões, com R$ 272,18 bilhões para a saúde e R$ 246,3 bilhões para a educação. Havia também recursos para manter o Bolsa Família com os valores reajustados em outubro de 2026.',
        'Esses números são do parecer preliminar e servem como referência, não como valor final. Depois da votação, o texto segue para sanção do presidente, que pode vetar partes dele.',
        'Para o leitor, os pontos a acompanhar são três: se o Congresso concluiu a votação, o decreto do salário mínimo e a sanção das leis no Diário Oficial da União. Quem tem contas ligadas ao piso já pode simular o orçamento de janeiro com R$ 1.743, lembrando que o pagamento de quem tem carteira assinada referente a janeiro chega, em regra, no começo de fevereiro.',
        'Um exemplo de planejamento: um casal em que os dois recebem o piso teria R$ 244 a mais por mês em 2027, passando de R$ 3.242 para R$ 3.486. Parte dessa alta só repõe a inflação, então compare o ganho com o aumento de aluguel, contas e alimentação antes de assumir uma parcela nova.',
      ],
    },
  ],
  faq: [
    {
      question: 'O salário mínimo de R$ 1.743 já é oficial?',
      answer:
        'O valor resulta da regra de reajuste, mas o decreto ainda precisa ser publicado. A expectativa é 23/12.',
    },
    {
      question: 'Quando o novo piso começa a valer?',
      answer: 'A partir de 1º de janeiro de 2027.',
    },
  ],
  sources: [
    {
      label:
        'Agência Câmara: Congresso pode votar Orçamento de 2027 e vetos presidenciais',
      url: 'https://www.camara.leg.br/noticias/1330191-congresso-pode-votar-orcamento-de-2027-e-vetos-presidenciais-nesta-quinta-feira',
    },
    {
      label:
        'Agência Senado: relatório do Orçamento de 2027 mantém aumento para saúde e educação',
      url: 'https://www12.senado.leg.br/noticias/materias/2026/11/26/relatorio-do-orcamento-de-2027-mantem-aumento-de-recursos-a-saude-e-educacao',
    },
    {
      label: 'InfoMoney: governo confirma salário mínimo de R$ 1.743 em 2027',
      url: 'https://www.infomoney.com.br/brasil/governo-confirma-salario-minimo-de-r-1-743-em-2027-veja-o-que-muda-com-o-novo-piso/',
    },
    {
      label: 'Valor, reproduzido: decreto do piso deve sair em 23 de dezembro',
      url: 'https://news.symplexia.com/pt-br/2026/12/noticias/destaques/salario-minimo-vai-a-r-1-743-em-2027-governo-diz-que-decreto-deve-sair-em-23-de-dezembro/',
    },
  ],
} as const satisfies NewsDocument;
