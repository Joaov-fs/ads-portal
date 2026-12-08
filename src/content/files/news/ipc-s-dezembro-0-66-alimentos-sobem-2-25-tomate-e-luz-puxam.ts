import type { NewsDocument } from '../../types';

export const newsIpcSPrimeiraPreviaDezembro2026 = {
  kind: 'news',
  slug: 'ipc-s-dezembro-0-66-alimentos-sobem-2-25-tomate-e-luz-puxam',
  title:
    'Inflação da FGV acelera para 0,66% no início de dezembro; alimentos sobem 2,25%',
  description:
    'IPC-S passa de 0,48% para 0,66% na primeira leitura de dezembro. Tomate, cebola e conta de luz puxam a alta, enquanto a gasolina recua.',
  category: 'economia',
  coverImage: {
    src: '/images/news/ipc-s-dezembro-0-66-alimentos-sobem-2-25-tomate-e-luz-puxam.jpg',
    alt: 'Sacola de feira com tomates e cebolas, conta de luz, nota de compras e moedas.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'sara-souza',
  publishedAt: '2026-12-08',
  updatedAt: '2026-12-08',
  tags: ['inflacao', 'ipc-s', 'fgv', 'alimentos', 'energia-eletrica'],
  featuredCalculators: ['porcentagem', 'reajuste-aluguel'],
  highlights: [
    {
      value: '0,66%',
      label: 'IPC-S na primeira leitura',
      note: 'Havia fechado novembro em 0,48%.',
    },
    {
      value: '2,25%',
      label: 'Alta da alimentação',
      note: 'Na leitura anterior, 1,70%.',
    },
    {
      value: '42,48%',
      label: 'Alta do tomate',
      note: 'Item que mais pressionou o índice.',
    },
    {
      value: '4,74%',
      label: 'IPC-S em 12 meses',
      note: 'Acumulado divulgado pela FGV.',
    },
  ],
  sections: [
    {
      heading: 'O que mostrou a primeira leitura de dezembro',
      paragraphs: [
        'O Índice de Preços ao Consumidor Semanal (IPC-S), calculado pela Fundação Getulio Vargas (FGV), subiu 0,66% na primeira quadrissemana de dezembro. O dado foi divulgado em 8/12 e mostra aceleração em relação ao fechamento de novembro, quando a alta foi de 0,48%. Em 12 meses, o índice acumula 4,74%.',
        'Quadrissemana é uma janela de quatro semanas que avança a cada nova apuração. Por isso, a leitura do começo de dezembro ainda carrega preços coletados no fim de novembro. Ela funciona como um termômetro rápido da direção dos preços, e não como o resultado fechado do mês.',
        'Das oito classes de despesa pesquisadas, quatro aceleraram ou caíram menos e quatro perderam força. A maior pressão veio da alimentação, que passou de 1,70% para 2,25%. Habitação foi de 0,23% para 0,47%, e Educação, Leitura e Recreação, de 0,38% para 0,60%.',
      ],
    },
    {
      heading: 'Tomate, cebola, luz e passagem aérea puxam a alta',
      image: {
        src: '/images/news/ipc-s-dezembro-0-66-alimentos-sobem-2-25-tomate-e-luz-puxam-detalhe.jpg',
        alt: 'Detalhe da ilustração com a nota de compras e os produtos da feira.',
        caption: 'Alimentos foram a classe que mais pesou na leitura.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'O tomate teve a maior influência de alta, com avanço de 42,48%. A cebola subiu 19,82%. Nos serviços, a tarifa de eletricidade residencial passou de 1,82% para 3,23%, e a passagem aérea, de 0,50% para 3,75%.',
        'No sentido contrário, a gasolina caiu 0,71%, após recuo de 0,50% na leitura anterior. Também ajudaram a segurar o índice o condomínio residencial, com queda de 0,78%, a tarifa de ônibus urbano, com 1,81% de baixa, o perfume, com 3,60%, e os protetores para a pele, com 4,37%.',
        'O vestuário mudou de direção: saiu de alta de 0,54% para queda de 0,02%. Transportes seguiram no campo negativo, mas com recuo menor, de 0,13% para 0,05%.',
      ],
      table: {
        caption: 'IPC-S por classe de despesa',
        columns: ['Classe', 'Fim de novembro', '1ª de dezembro'],
        rows: [
          ['Alimentação', '1,70%', '2,25%'],
          ['Educação, leitura e recreação', '0,38%', '0,60%'],
          ['Habitação', '0,23%', '0,47%'],
          ['Saúde e cuidados pessoais', '0,22%', '0,14%'],
          ['Despesas diversas', '0,08%', '0,06%'],
          ['Comunicação', '0,04%', '0,02%'],
          ['Vestuário', '0,54%', '-0,02%'],
          ['Transportes', '-0,13%', '-0,05%'],
        ],
      },
    },
    {
      heading: 'Quanto isso pesa no orçamento: um exemplo',
      paragraphs: [
        'Imagine uma família que gasta R$ 1.500 por mês com alimentação. Se a cesta dela subisse os mesmos 2,25% da classe, a conta iria a R$ 1.533,75, ou R$ 33,75 a mais. Em uma conta de luz de R$ 200, a variação de 3,23% da tarifa equivaleria a cerca de R$ 6,46.',
        'No tomate, o salto é bem maior. Um quilo que custava R$ 8 e acompanhasse a alta de 42,48% passaria para perto de R$ 11,40. Os valores de R$ 1.500, R$ 200 e R$ 8 são hipóteses para mostrar a conta. O gasto de cada casa depende da cidade, da loja e do que vai no carrinho.',
        'Produtos de feira costumam oscilar muito de uma semana para outra. Trocar o item que disparou por outro da época, comparar preços entre mercado, atacarejo e feira livre e evitar comprar mais do que dá para consumir são formas simples de reduzir o impacto, especialmente na compra das festas de fim de ano.',
      ],
    },
    {
      heading: 'O que vem pela frente',
      paragraphs: [
        'O IPC-S não é o índice oficial de inflação do país. A meta do Banco Central é medida pelo IPCA, do IBGE, e o resultado de novembro está previsto para 11/12. Também não é o IPC-S que costuma reajustar o aluguel, que em muitos contratos segue o IGP-M ou o IPCA: vale conferir a cláusula do documento.',
        'A divulgação chega às vésperas da decisão do Comitê de Política Monetária sobre a taxa Selic, marcada para 9/12. A prévia semanal ajuda a acompanhar a temperatura dos preços, mas não permite prever sozinha o que o comitê vai fazer.',
        'Para o consumidor, a leitura prática é de atenção ao orçamento de dezembro, mês em que entram o 13º salário e as despesas de festas. Separar primeiro o dinheiro das contas fixas, entre elas a de energia, evita que a renda extra desapareça antes de janeiro, quando chegam impostos e material escolar.',
      ],
    },
  ],
  faq: [
    {
      question: 'IPC-S e IPCA são a mesma coisa?',
      answer:
        'Não. O IPC-S é calculado pela FGV com janelas semanais de quatro semanas. O IPCA é o índice oficial do IBGE, usado na meta de inflação.',
    },
    {
      question: 'Quais itens mais subiram?',
      answer:
        'Entre as maiores influências de alta estão tomate (42,48%), cebola (19,82%), passagem aérea (3,75%) e energia elétrica residencial (3,23%).',
    },
    {
      question: 'O índice de 0,66% é o resultado de dezembro?',
      answer:
        'Não. É a primeira leitura do mês. O número muda a cada nova apuração até o fechamento.',
    },
  ],
  sources: [
    {
      label:
        'Canal Rural: IPC-S sobe 0,66% na primeira quadrissemana de dezembro',
      url: 'https://www.canalrural.com.br/economia/ipc-s-sobe-066-na-primeira-quadrissemana-de-dezembro/',
    },
    {
      label: 'O Povo: IPC-S sobe 0,66% após alta de 0,48% em novembro',
      url: 'https://www.opovo.com.br/noticias/economia/2026/12/08/fgv-ipc-s-sobe-066-na-1-quadrissemana-de-dezembro-apos-alta-de-048-em-novembro.html',
    },
    {
      label: 'FGV IBRE: índices de preços',
      url: 'https://portalibre.fgv.br/',
    },
  ],
} as const satisfies NewsDocument;
