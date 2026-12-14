import type { NewsDocument } from '../../types';

export const newsEnergiaSolarEncargoEcr2027 = {
  kind: 'news',
  slug: 'energia-solar-encargo-ecr-2027-quem-paga-aneel',
  title:
    'Energia solar terá novo encargo na conta de luz em 2027: veja quem paga',
  description:
    'A Aneel fechou as regras do ECR, que reduz o benefício de parte de quem gera a própria energia. A previsão de 52,4% ainda depende de aprovação.',
  category: 'economia',
  coverImage: {
    src: '/images/news/energia-solar-encargo-ecr-2027-quem-paga-aneel.jpg',
    alt: 'Ilustração de telhado com painéis solares, sol, calculadora e um documento com os dados do novo encargo de 2027.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'thales-xavier',
  publishedAt: '2026-12-14',
  updatedAt: '2026-12-14',
  tags: [
    'energia-solar',
    'conta-de-luz',
    'aneel',
    'cde',
    'geracao-distribuida',
  ],
  featuredCalculators: ['porcentagem'],
  highlights: [
    {
      value: '52,4%',
      label: 'Fator previsto para 2027',
      note: 'Projeção que ainda precisa ser aprovada.',
    },
    {
      value: 'jan/2027',
      label: 'Começo da cobrança',
      note: 'Há transição na fatura até junho.',
    },
    {
      value: 'R$ 48,7 bi',
      label: 'Teto da CDE em 2027',
      note: 'O que passar dele vai para o encargo.',
    },
    {
      value: '700 GWh',
      label: 'Corte que afeta a GD I',
      note: 'Mercado anual da distribuidora.',
    },
  ],
  sections: [
    {
      heading: 'O que a Aneel decidiu',
      paragraphs: [
        'A Agência Nacional de Energia Elétrica (Aneel) fechou as regras de um novo encargo que começa em janeiro de 2027 e atinge parte dos consumidores com geração própria, principalmente de painéis solares. O nome é Encargo de Complemento de Recursos, ou ECR.',
        'A decisão saiu em duas etapas. A Resolução Normativa 1.176, de 17/11, publicada em 23/11, trata de como a cobrança aparece na fatura. A Resolução Normativa 1.190, aprovada em 8/12 e publicada em 11/12, define como calcular o limite de gastos da Conta de Desenvolvimento Energético (CDE), o fundo que paga os subsídios do setor elétrico.',
        'A Lei 15.269/2025 criou um teto para parte desses subsídios. Quando a despesa passa do limite, o excedente deixa de ser rateado entre os consumidores em geral e passa a ser cobrado de quem recebe o benefício. Para 2027, o teto da CDE é de R$ 48,7 bilhões.',
      ],
    },
    {
      heading: 'Quem paga e quem fica de fora',
      image: {
        src: '/images/news/energia-solar-encargo-ecr-2027-quem-paga-aneel-detalhe.jpg',
        alt: 'Detalhe do documento ilustrado com o nome do encargo, o início, a previsão e o teto da CDE.',
        caption:
          'O percentual de 52,4% é uma previsão e ainda depende de aprovação.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'A conta depende do grupo em que o sistema está. A chamada GD I reúne, em regra, quem já tinha o sistema ou pediu a conexão dentro do prazo de 12 meses aberto pela Lei 14.300, de janeiro de 2022. GD II e GD III são os grupos que entraram nas regras novas dessa lei.',
        'Consumidores de GD II e GD III pagam o ECR. Quem é GD I e é atendido por uma distribuidora com mercado anual igual ou maior que 700 GWh não paga. Já o GD I atendido por distribuidora pequena, abaixo desse volume, também entra na cobrança.',
        'Se você não sabe em qual grupo está, consulte o contrato e os documentos do pedido de conexão ou pergunte à distribuidora. A data do pedido costuma ser mais importante que a data em que as placas foram instaladas.',
      ],
      table: {
        caption: 'Quem entra na cobrança do ECR',
        columns: ['Situação', 'Paga o ECR?'],
        rows: [
          ['GD II ou GD III', 'Sim'],
          ['GD I em distribuidora abaixo de 700 GWh por ano', 'Sim'],
          ['GD I em distribuidora de 700 GWh ou mais', 'Não'],
        ],
      },
    },
    {
      heading: 'Quanto pode custar: exemplo em reais',
      paragraphs: [
        'O ECR é um percentual aplicado sobre o valor do benefício, e não sobre a conta de luz inteira. A área técnica da Aneel calculou um fator preliminar de 52,4% para a geração distribuída em 2027. A projeção parte de R$ 8,46 bilhões em subsídios para um limite estimado em R$ 4,03 bilhões.',
        'Com esse percentual, quem hoje tem um benefício de R$ 100 por mês pagaria R$ 52,40 de encargo e ficaria com R$ 47,60 de vantagem. Se o benefício for de R$ 300 por mês, o encargo seria de R$ 157,20 e restariam R$ 142,80. Em 12 meses com os mesmos valores, o encargo somaria R$ 1.886,40.',
        'Os números são uma simulação. O fator só vale depois de aprovado no orçamento da CDE de 2027, e o benefício de cada casa depende do consumo, da energia compensada e da tarifa da distribuidora. Para refazer a conta com o seu valor, use a calculadora de porcentagem.',
      ],
      table: {
        caption: 'Simulação mensal com o fator preliminar de 52,4%',
        columns: ['Benefício atual', 'ECR estimado', 'Benefício que resta'],
        rows: [
          ['R$ 100,00', 'R$ 52,40', 'R$ 47,60'],
          ['R$ 200,00', 'R$ 104,80', 'R$ 95,20'],
          ['R$ 300,00', 'R$ 157,20', 'R$ 142,80'],
          ['R$ 500,00', 'R$ 262,00', 'R$ 238,00'],
        ],
      },
    },
    {
      heading: 'Como vai aparecer na fatura',
      paragraphs: [
        'De janeiro a junho de 2027 há um período de transição, de seis ciclos de faturamento. Nele, a distribuidora pode aplicar o ECR diminuindo o percentual de desconto, com um aviso na conta. A partir de julho de 2027, a fatura deve mostrar separadamente o benefício bruto, o fator aplicado e o encargo.',
        'O ECR não pode ser abatido com créditos de energia. Ele é pago além do custo de disponibilidade, que é o valor mínimo cobrado de quem está ligado à rede. Ou seja, mesmo quem gera mais do que consome pode ter esse item na conta.',
        'A memória de cálculo e o histórico dos fatores deverão estar disponíveis nos canais digitais da distribuidora. Guarde as faturas do fim de 2026 para comparar com as de 2027.',
      ],
    },
    {
      heading: 'O percentual pode mudar durante o ano',
      paragraphs: [
        'O fator é definido no orçamento anual da CDE, mas a Aneel vai acompanhar os gastos todo mês e pode revisá-lo. Entre uma mudança e outra deve haver pelo menos três meses, com aviso de 15 dias, e não há cobrança retroativa. Se a despesa ficar abaixo do limite, o encargo é zero. Ele também não pode ser maior que o próprio benefício.',
        'Para quem já tem placas, o passo é confirmar o grupo e reservar no orçamento uma conta mais alta a partir de 2027. Para quem pensa em instalar, peça ao fornecedor uma simulação do retorno do investimento com o encargo incluído. Uma proposta que considera o desconto cheio pode prometer um prazo de retorno menor do que o real.',
      ],
    },
  ],
  faq: [
    {
      question: 'Quando o ECR começa a ser cobrado?',
      answer:
        'A partir de janeiro de 2027, com transição na forma de mostrar o valor na fatura até junho.',
    },
    {
      question: 'O percentual de 52,4% já está definido?',
      answer:
        'Não. É uma previsão preliminar e depende da aprovação do orçamento da CDE de 2027.',
    },
    {
      question: 'Quem instalou placas antes das regras novas paga?',
      answer:
        'Depende da distribuidora. O GD I não paga se a distribuidora tiver mercado anual de 700 GWh ou mais. Abaixo disso, paga.',
    },
  ],
  sources: [
    {
      label: 'Lei 14.300/2022: marco legal da geração distribuída (Planalto)',
      url: 'https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2022/lei/l14300.htm',
    },
    {
      label: 'Canal Solar: Aneel publica regras do ECR (Resolução 1.176/2026)',
      url: 'https://canalsolar.com.br/aneel-ecr-reduzir-beneficios-geracao-distribuida/',
    },
    {
      label: 'ProcTracker: Resolução Normativa 1.190/2026 e o limite da CDE',
      url: 'https://proctracker.app/blog/aneel-resolucao-normativa-1190-2026-submodulo-5-2-proret-limite-cde-encargo-complementar-ecr',
    },
    {
      label:
        'Canal Solar: regulamentação do ECR e o que muda para o consumidor',
      url: 'https://canalsolar.com.br/ecr-o-que-muda-para-o-consumidor/',
    },
    {
      label: 'Canal Solar: Aneel aprova o teto de despesas da CDE',
      url: 'https://canalsolar.com.br/aneel-criacao-do-ecr-sem-discutir-valoracao-gd/',
    },
  ],
} as const satisfies NewsDocument;
