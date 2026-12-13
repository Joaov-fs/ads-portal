import type { NewsDocument } from '../../types';

export const news13oSegundaParcelaRedutorIr = {
  kind: 'news',
  slug: '13o-segunda-parcela-ate-18-12-redutor-ir-salario-de-5-mil-a-7350',
  title:
    '13º até 18/12: redutor do IR deixa 2ª parcela quase igual de R$ 5 mil a R$ 7.350',
  description:
    'O redutor do Imposto de Renda também vale no 13º. Veja quanto cai na 2ª parcela até 18/12 para salários de R$ 5.000 a R$ 7.350.',
  category: 'trabalho',
  coverImage: {
    src: '/images/news/13o-segunda-parcela-ate-18-12-redutor-ir-salario-de-5-mil-a-7350.jpg',
    alt: 'Ilustração com demonstrativo da segunda parcela do 13º, calendário de dezembro com o dia 18 marcado, calculadora e notas.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'sara-souza',
  publishedAt: '2026-12-13',
  updatedAt: '2026-12-13',
  tags: [
    '13-salario',
    'decimo-terceiro',
    'irrf',
    'imposto-de-renda',
    'salario',
  ],
  featuredCalculators: ['decimo-salario', 'irrf', 'salario-liquido'],
  highlights: [
    {
      value: '18/12',
      label: 'Prazo da 2ª parcela',
      note: 'O dia 20/12 cai num domingo.',
    },
    {
      value: 'R$ 179,75',
      label: 'Redução do IR com salário de R$ 6.000',
      note: 'Desconto menor no 13º.',
    },
    {
      value: 'R$ 1.973,37',
      label: '2ª parcela de quem ganha R$ 6.000',
      note: 'Sem dependentes nem outros descontos.',
    },
  ],
  sections: [
    {
      heading: 'O que muda no IR do 13º de quem ganha até R$ 7.350',
      paragraphs: [
        'A segunda parcela do 13º de 2026 deve ser paga até sexta-feira, 18/12, porque o prazo legal de 20/12 cai num domingo. É nela que saem o INSS e o Imposto de Renda do benefício inteiro, por isso o valor costuma ser menor que o da primeira.',
        'Neste ano há uma diferença para quem ganha mais de R$ 5.000. A Lei 15.270/2025 criou uma redução do imposto, e a Receita Federal informa que ela também se aplica ao 13º, que é tributado separadamente do salário do mês. Até R$ 5.000, o imposto fica zerado. De R$ 5.000,01 a R$ 7.350, a redução é parcial e diminui conforme o salário sobe. Acima de R$ 7.350, vale a tabela progressiva sem desconto extra.',
        'A conta da redução parcial é R$ 978,62 menos 0,133145 multiplicado pelo rendimento. Para um 13º de R$ 6.000, o resultado é R$ 179,75. Esse valor é abatido do imposto calculado pela tabela, e não do salário.',
      ],
    },
    {
      heading: 'Quanto cai na 2ª parcela em cada salário',
      image: {
        src: '/images/news/13o-segunda-parcela-ate-18-12-redutor-ir-salario-de-5-mil-a-7350-detalhe.jpg',
        alt: 'Detalhe do demonstrativo com o valor da segunda parcela para cada salário.',
        caption:
          'Entre R$ 5.000 e R$ 7.350, o salário sobe mais de R$ 2.300 e a 2ª parcela quase não muda.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'A tabela abaixo considera quem trabalhou os 12 meses, não tem dependentes, não paga pensão e recebeu metade do salário bruto como primeira parcela. O INSS é calculado por faixas, com as alíquotas de 2026.',
        'O resultado chama atenção: a segunda parcela de quem ganha R$ 5.000 é de R$ 1.998,49, e a de quem ganha R$ 7.350 é de R$ 1.960,35. A diferença aparece na primeira parcela, que é de R$ 2.500 no primeiro caso e de R$ 3.675 no segundo. Somando as duas, o salário maior continua recebendo mais.',
      ],
      table: {
        caption: '13º integral sem dependentes: descontos e 2ª parcela',
        columns: ['Salário', '1ª parcela', 'INSS', 'IR', '2ª parcela'],
        rows: [
          ['R$ 5.000', 'R$ 2.500,00', 'R$ 501,51', 'R$ 0,00', 'R$ 1.998,49'],
          ['R$ 5.500', 'R$ 2.750,00', 'R$ 571,51', 'R$ 200,29', 'R$ 1.978,20'],
          ['R$ 6.000', 'R$ 3.000,00', 'R$ 641,51', 'R$ 385,11', 'R$ 1.973,37'],
          ['R$ 6.500', 'R$ 3.250,00', 'R$ 711,51', 'R$ 569,93', 'R$ 1.968,55'],
          ['R$ 7.000', 'R$ 3.500,00', 'R$ 781,51', 'R$ 754,76', 'R$ 1.963,73'],
          ['R$ 7.350', 'R$ 3.675,00', 'R$ 830,51', 'R$ 884,13', 'R$ 1.960,35'],
        ],
      },
    },
    {
      heading: 'Exemplo passo a passo com salário de R$ 6.000',
      paragraphs: [
        'Primeiro, o INSS do 13º de R$ 6.000 soma R$ 641,51. A base do Imposto de Renda, sem dependentes, fica em R$ 5.358,49. Pela tabela progressiva, a alíquota de 27,5% menos a parcela a deduzir de R$ 908,73 resulta em R$ 564,85.',
        'Depois entra a redução de R$ 179,75, e o imposto cai para R$ 385,11. Por fim, do 13º bruto de R$ 6.000 saem o INSS de R$ 641,51, o imposto de R$ 385,11 e os R$ 3.000 já pagos na primeira parcela. Sobram R$ 1.973,37 para 18/12.',
        'Sem a redução, a segunda parcela desse trabalhador seria de R$ 1.793,62. A diferença de R$ 179,75 fica no bolso.',
      ],
    },
    {
      heading: 'Como conferir o holerite e o que fazer se vier diferente',
      paragraphs: [
        'No demonstrativo, procure quatro linhas: 13º bruto, adiantamento já pago, INSS sobre o 13º e IR sobre o 13º. Os descontos do 13º aparecem separados dos descontos do salário de dezembro, e os dois rendimentos não se somam para calcular o imposto.',
        'O valor pode ser diferente da tabela por vários motivos: admissão durante o ano, que torna o benefício proporcional, médias de horas extras e comissões, dependentes, pensão alimentícia ou um reajuste entre as duas parcelas. Peça ao RH a memória de cálculo e compare com a calculadora de 13º do PortalFina.',
        'Se a segunda parcela não cair até 18/12, peça uma explicação por escrito à empresa. Persistindo o atraso, procure o sindicato da categoria ou o Ministério do Trabalho e Emprego.',
      ],
    },
  ],
  faq: [
    {
      question: 'Quem ganha até R$ 5.000 paga Imposto de Renda no 13º?',
      answer:
        'Não. Com 13º de até R$ 5.000, o redutor zera o imposto. O INSS continua sendo descontado.',
    },
    {
      question: 'O 13º soma com o salário de dezembro para calcular o IR?',
      answer:
        'Não. O 13º é tributado exclusivamente na fonte, separado do salário do mês.',
    },
    {
      question: 'Até quando a empresa deve pagar a 2ª parcela em 2026?',
      answer: 'Até 18/12, último dia útil antes de 20/12, que cai num domingo.',
    },
  ],
  sources: [
    {
      label:
        'Receita Federal: como calcular a redução do Imposto de Renda, inclusive no 13º',
      url: 'https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2025/dezembro/receita-federal-orienta-fontes-pagadoras-e-contribuintes-a-calcular-a-reducao-do-imposto-de-renda-a-partir-de-1o-de-janeiro-de-2026',
    },
    {
      label: 'Lei 15.270/2025: redução do Imposto de Renda',
      url: 'https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/lei/l15270.htm',
    },
    {
      label: 'INSS: tabela de contribuição mensal',
      url: 'https://www.gov.br/inss/pt-br/direitos-e-deveres/inscricao-e-contribuicao/tabela-de-contribuicao-mensal',
    },
    {
      label: 'Lei 4.749/1965: pagamento do 13º salário em duas parcelas',
      url: 'https://www.planalto.gov.br/ccivil_03/leis/l4749.htm',
    },
  ],
} as const satisfies NewsDocument;
