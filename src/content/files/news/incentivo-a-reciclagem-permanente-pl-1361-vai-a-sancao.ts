import type { NewsDocument } from '../../types';

export const newsIncentivoReciclagemPermanente = {
  kind: 'news',
  slug: 'incentivo-a-reciclagem-permanente-pl-1361-vai-a-sancao',
  title:
    'Incentivo à reciclagem pode virar permanente e empresas abater até 4% do IR',
  description:
    'Aprovado no Senado, PL 1.361/2025 acaba com o prazo do incentivo à reciclagem e eleva de 1% para 4% o limite de dedução das empresas.',
  category: 'economia',
  coverImage: {
    src: '/images/news/incentivo-a-reciclagem-permanente-pl-1361-vai-a-sancao.jpg',
    alt: 'Documento do projeto de reciclagem ao lado de caixas de material, pote de moedas e cédula.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'sara-souza',
  publishedAt: '2026-12-16',
  updatedAt: '2026-12-16',
  tags: ['impostos', 'imposto-de-renda', 'empresas', 'meio-ambiente'],
  featuredCalculators: ['porcentagem'],
  highlights: [
    {
      value: '4%',
      label: 'Novo teto de dedução para empresas',
      note: 'Hoje o limite é de 1% do imposto devido.',
    },
    {
      value: '6%',
      label: 'Teto para pessoa física',
      note: 'Não muda e é dividido com outros incentivos.',
    },
    {
      value: '2026',
      label: 'Último ano pela regra atual',
      note: 'O projeto retira o prazo de validade.',
    },
  ],
  sections: [
    {
      heading: 'O que o Senado aprovou',
      paragraphs: [
        'O plenário do Senado aprovou na terça-feira, 15/12, o PL 1.361/2025, que torna permanente o incentivo fiscal criado pela Lei 14.260/2021, a Lei de Incentivo à Reciclagem. O texto segue para sanção presidencial.',
        'Pela regra em vigor, o benefício valeria por cinco anos e terminaria depois de 2026. O projeto retira esse fim de vigência, tanto para pessoas físicas quanto para empresas.',
        'A segunda mudança aumenta o espaço para as empresas tributadas pelo lucro real: o limite de dedução passa de 1% para 4% do Imposto de Renda devido em cada período de apuração, trimestral ou anual. Para as pessoas físicas, o limite continua o mesmo.',
      ],
    },
    {
      heading: 'Quanto dá para deduzir, na prática',
      image: {
        src: '/images/news/incentivo-a-reciclagem-permanente-pl-1361-vai-a-sancao-detalhe.jpg',
        alt: 'Detalhe da ilustração com o quadro dos limites de dedução.',
        caption: 'Com o projeto, o teto das empresas quadruplica.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'O incentivo não é dinheiro extra: é uma parte do Imposto de Renda que, em vez de ir para o Tesouro, apoia um projeto de reciclagem aprovado pelo Ministério do Meio Ambiente.',
        'Imagine uma empresa do lucro real com R$ 1.000.000 de imposto devido no período. Hoje ela pode destinar até R$ 10.000. Com o novo teto, o valor sobe para até R$ 40.000, ou seja, R$ 30.000 a mais para projetos.',
        'No caso de uma pessoa física com R$ 10.000 de imposto devido na declaração, o limite é de até R$ 600, somado a outras destinações que dividem o mesmo teto de 6%. Quem escolhe o desconto simplificado não aproveita esse tipo de dedução.',
      ],
      table: {
        caption: 'Limites de dedução do incentivo à reciclagem',
        columns: ['Quem', 'Hoje', 'Com o projeto'],
        rows: [
          ['Empresa no lucro real', 'Até 1%', 'Até 4%'],
          ['Empresa com R$ 1 milhão de IR', 'Até R$ 10 mil', 'Até R$ 40 mil'],
          ['Pessoa física', 'Até 6%', 'Até 6%'],
          ['Validade', 'Até o fim de 2026', 'Sem prazo'],
        ],
      },
    },
    {
      heading: 'Que projetos podem receber o dinheiro',
      paragraphs: [
        'A lei permite apoiar iniciativas de capacitação e assessoria, incubação de pequenos negócios e cooperativas, pesquisas, infraestrutura e equipamentos para coleta seletiva, redes de comercialização, participação de catadores e novas tecnologias.',
        'Segundo dados do Ministério do Meio Ambiente citados na votação, as cooperativas concentraram 71% dos recursos captados em 2025 e apresentaram 54% das propostas. Na prática, o incentivo tem chegado a quem trabalha na separação de materiais.',
        'Os projetos precisam ser aprovados pelo ministério antes de receber apoio. Doar direto a uma cooperativa sem projeto aprovado não gera a dedução.',
      ],
    },
    {
      heading: 'Atenção antes de planejar',
      paragraphs: [
        'O projeto ainda não é lei. Ele depende de sanção e publicação, e o novo teto de 4% não deve ser usado em cálculos antes disso. Até lá, vale o que está na Lei 14.260/2021.',
        'Para a empresa, o valor destinado não pode ser lançado como despesa para reduzir o lucro real nem a base da Contribuição Social sobre o Lucro Líquido. Antes de decidir, o ideal é conferir o imposto devido no período e guardar o recibo do apoio.',
        'Quem não paga pelo lucro real, como as empresas do Simples Nacional ou do lucro presumido, fica fora do incentivo para pessoas jurídicas.',
      ],
    },
  ],
  faq: [
    {
      question: 'A pessoa física passa a deduzir mais?',
      answer:
        'Não. O limite para pessoa física não muda. A diferença é que o incentivo deixa de ter data para acabar, se o projeto for sancionado.',
    },
    {
      question: 'Empresa do Simples Nacional pode usar?',
      answer:
        'Não. A dedução para empresas vale para as tributadas com base no lucro real.',
    },
  ],
  sources: [
    {
      label:
        'Agência Senado: Senado torna permanente incentivo à indústria da reciclagem',
      url: 'https://www12.senado.leg.br/noticias/materias/2026/12/15/senado-torna-permanente-incentivo-fiscal-a-industria-da-reciclagem',
    },
    {
      label: 'Lei 14.260/2021: Lei de Incentivo à Reciclagem',
      url: 'https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2021/lei/l14260.htm',
    },
  ],
} as const satisfies NewsDocument;
