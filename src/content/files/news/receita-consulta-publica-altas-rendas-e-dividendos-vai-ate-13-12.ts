import type { NewsDocument } from '../../types';

export const newsReceitaConsultaAltasRendas = {
  kind: 'news',
  slug: 'receita-consulta-publica-altas-rendas-e-dividendos-vai-ate-13-12',
  title:
    'Receita prorroga até 13/12 a consulta sobre IR de altas rendas e dividendos',
  description:
    'A Receita estendeu de 9/12 para 13/12 a consulta pública sobre a regra do Imposto de Renda mínimo para quem ganha mais de R$ 600 mil por ano e a de dividendos.',
  category: 'economia',
  coverImage: {
    src: '/images/news/receita-consulta-publica-altas-rendas-e-dividendos-vai-ate-13-12.jpg',
    alt: 'Documento de minuta de instrução normativa ao lado de um calendário de dezembro com o dia 13 marcado e um celular da consulta pública.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'sara-souza',
  publishedAt: '2026-12-09',
  updatedAt: '2026-12-09',
  tags: ['receita-federal', 'imposto-de-renda', 'dividendos', 'altas-rendas'],
  featuredCalculators: ['irrf'],
  highlights: [
    {
      value: '13/12',
      label: 'Novo prazo da consulta',
      note: 'Antes era 9/12. O dia 13 é um domingo.',
    },
    {
      value: 'R$ 600 mil',
      label: 'Renda anual da tributação mínima',
      note: 'Soma dos rendimentos do ano, após exclusões legais.',
    },
    {
      value: '10%',
      label: 'Alíquota a partir de R$ 1,2 mi',
      note: 'Base de cálculo igual ou superior a R$ 1,2 milhão.',
    },
  ],
  sections: [
    {
      heading: 'O que a Receita prorrogou',
      paragraphs: [
        'A Receita Federal prorrogou até 13 de dezembro de 2026, um domingo, o prazo da consulta pública sobre a regulamentação da tributação mínima do Imposto de Renda das altas rendas e da tributação de lucros e dividendos. O prazo anterior terminava em 9 de dezembro. A consulta foi aberta em 27 de novembro.',
        'O órgão diz que a prorrogação serve para ampliar as oportunidades de participação da sociedade. Pode participar qualquer interessado, como pessoas físicas e jurídicas, entidades de setores econômicos, profissionais contábeis, jurídicos e tributários, investidores e a comunidade acadêmica.',
        'A consulta trata de uma minuta de Instrução Normativa. É um texto em discussão, não uma regra já em vigor. Depois da consulta, a Receita analisa as contribuições e define o texto final.',
      ],
    },
    {
      heading: 'O que a minuta regulamenta',
      image: {
        src: '/images/news/receita-consulta-publica-altas-rendas-e-dividendos-vai-ate-13-12-detalhe.jpg',
        alt: 'Detalhe da ilustração: minuta de instrução normativa com o novo prazo de 13/12 e o prazo anterior de 9/12.',
        caption: 'O novo prazo da consulta é 13/12, e o anterior era 9/12.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'A base legal é a Lei 15.270, de 26 de novembro de 2025. A minuta detalha como aplicar a lei em dois pontos: a tributação mínima do IRPF e a tributação de lucros e dividendos distribuídos a beneficiários no país e no exterior.',
        'A tributação mínima se aplica a pessoas físicas residentes no Brasil cuja soma de rendimentos no ano, após as exclusões legais, passa de R$ 600 mil. As alíquotas são progressivas e chegam a 10% quando a base de cálculo é igual ou superior a R$ 1,2 milhão. A apuração acontece na Declaração de Ajuste Anual.',
        'Sobre dividendos, a minuta trata da retenção na fonte quando o valor passa do limite mensal previsto em lei, para quem mora no país e para quem mora no exterior. Também define um redutor da tributação mínima e um crédito para beneficiários no exterior, para limitar a soma dos impostos.',
      ],
    },
    {
      heading: 'Quem é afetado e como participar',
      paragraphs: [
        'A tributação mínima atinge quem tem rendimentos anuais acima de R$ 600 mil. Uma pessoa com renda de R$ 500 mil no ano não entra nessa regra. Já quem recebe dividendos de empresas pode ser afetado pela retenção na fonte, conforme o valor mensal.',
        'Para participar, leia a minuta e os anexos no portal Brasil Participativo e envie as sugestões até 13 de dezembro, pelos canais indicados pela Receita. A orientação é apontar o dispositivo da minuta, a redação sugerida e a justificativa.',
        'Quem quer entender o desconto na fonte do salário pode usar a calculadora de IRRF do portal. Ela não calcula a tributação mínima das altas rendas, que depende do texto final da Receita.',
      ],
    },
  ],
  faq: [
    {
      question: 'Até quando vai a consulta pública da Receita?',
      answer:
        'Até 13 de dezembro de 2026, um domingo. O prazo anterior era 9 de dezembro.',
    },
    {
      question: 'Essa regra já vale?',
      answer:
        'A Lei 15.270/2025 já existe, mas a consulta é sobre a minuta da Instrução Normativa que a regulamenta. O texto final ainda será definido pela Receita.',
    },
    {
      question: 'Quem fica sujeito à tributação mínima?',
      answer:
        'Pessoas físicas residentes no Brasil cuja soma de rendimentos no ano, após as exclusões legais, passa de R$ 600 mil.',
    },
  ],
  sources: [
    {
      label:
        'Receita Federal: prorroga prazo da consulta pública sobre altas rendas e dividendos',
      url: 'https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/dezembro/receita-federal-prorroga-prazo-da-consulta-publica-sobre-a-regulamentacao-da-tributacao-das-altas-rendas-e-dos-lucros-e-dividendos',
    },
    {
      label:
        'Receita Federal: abre consulta pública sobre tributação mínima e dividendos',
      url: 'https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/novembro/receita-federal-abre-consulta-publica-sobre-regulamentacao-da-tributacao-minima-das-altas-rendas-e-da-tributacao-dos-lucros-e-dividendos-distribuidos',
    },
  ],
} as const satisfies NewsDocument;
