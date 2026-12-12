import type { NewsDocument } from '../../types';

export const newsCestaBasicaNovembro2026 = {
  kind: 'news',
  slug: 'cesta-basica-novembro-2026-sobe-nas-27-capitais-sp-r-1-018',
  title:
    'Cesta básica sobe nas 27 capitais em novembro e passa de R$ 1.018 em São Paulo',
  description:
    'Cesta básica subiu nas 27 capitais em novembro, chegou a R$ 1.018,49 em São Paulo e teve o tomate como principal alta. Veja a sua capital.',
  category: 'economia',
  coverImage: {
    src: '/images/news/cesta-basica-novembro-2026-sobe-nas-27-capitais-sp-r-1-018.jpg',
    alt: 'Ilustração com sacola de cesta básica, tomates, calculadora e lista com o preço da cesta em capitais.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'pedro-bueno-salvador',
  publishedAt: '2026-12-12',
  updatedAt: '2026-12-12',
  tags: ['cesta-basica', 'inflacao', 'alimentos', 'salario-minimo', 'dieese'],
  featuredCalculators: ['porcentagem', 'salario-liquido'],
  highlights: [
    {
      value: 'R$ 1.018,49',
      label: 'Cesta mais cara: São Paulo',
      note: 'Alta de 7,06% em um mês.',
    },
    {
      value: 'R$ 682,73',
      label: 'Cesta mais barata: Aracaju',
      note: 'Mesmo assim subiu 10,37% no mês.',
    },
    {
      value: '27',
      label: 'Capitais com alta em novembro',
      note: 'Todas as pesquisadas.',
    },
    {
      value: 'R$ 8.556,34',
      label: 'Salário mínimo necessário',
      note: 'Estimativa para família de quatro pessoas.',
    },
  ],
  sections: [
    {
      heading: 'O que a pesquisa de novembro mostrou',
      paragraphs: [
        'O custo da cesta básica subiu nas 27 capitais entre outubro e novembro, segundo a pesquisa feita pela Companhia Nacional de Abastecimento (Conab) em parceria com o Dieese, divulgada em 9/12. Foi uma alta generalizada: nenhuma capital teve queda.',
        'São Paulo tem a cesta mais cara do país, de R$ 1.018,49, seguida por Rio de Janeiro (R$ 1.003,66), Florianópolis (R$ 998,47) e Cuiabá (R$ 997,55). Na outra ponta, Aracaju registrou o menor valor, de R$ 682,73. A diferença entre a capital mais cara e a mais barata chega a R$ 335,76.',
        'As maiores altas do mês não foram nas capitais mais caras. Manaus subiu 18,05%, Porto Velho 13,59%, Palmas 12,79% e Boa Vista 12,52%. Em 12 meses, todas as capitais também acumulam aumento, de 17,99% em Boa Vista a 31,15% em Fortaleza.',
      ],
    },
    {
      heading: 'Quanto custa a cesta nas capitais',
      image: {
        src: '/images/news/cesta-basica-novembro-2026-sobe-nas-27-capitais-sp-r-1-018-detalhe.jpg',
        alt: 'Detalhe da lista com o valor da cesta básica em São Paulo, Rio de Janeiro, Florianópolis e Aracaju.',
        caption: 'Valores de novembro de 2026, em ilustração do PortalFina.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'A tabela mostra o valor em novembro, a variação sobre outubro e a variação em 12 meses para as capitais com cesta mais cara, algumas das maiores altas e as mais baratas. A cesta considerada é a de alimentação de um adulto, com quantidades definidas por região, por isso os valores não representam a compra inteira de uma família.',
        'Para comparar com o seu orçamento, o peso no salário mínimo ajuda. A cesta de São Paulo equivale a 67,93% do mínimo líquido, já descontada a contribuição de 7,5% para a Previdência. Na média das 27 capitais, o trabalhador que ganha o piso de R$ 1.621 precisou de 115 horas e 17 minutos de trabalho para comprar a cesta, contra 105 horas e 51 minutos em outubro.',
      ],
      table: {
        caption: 'Cesta básica em novembro de 2026, capitais selecionadas',
        columns: ['Capital', 'Valor', 'No mês', 'Em 12 meses'],
        rows: [
          ['São Paulo', 'R$ 1.018,49', '7,06%', '21,07%'],
          ['Rio de Janeiro', 'R$ 1.003,66', '6,84%', '28,02%'],
          ['Florianópolis', 'R$ 998,47', '7,61%', '24,70%'],
          ['Cuiabá', 'R$ 997,55', '7,86%', '26,28%'],
          ['Porto Alegre', 'R$ 970,48', '5,51%', '22,88%'],
          ['Curitiba', 'R$ 921,49', '6,29%', '23,59%'],
          ['Belo Horizonte', 'R$ 898,12', '10,78%', '26,14%'],
          ['Fortaleza', 'R$ 879,55', '6,91%', '31,15%'],
          ['Brasília', 'R$ 875,75', '8,07%', '24,50%'],
          ['Manaus', 'R$ 811,57', '18,05%', '28,95%'],
          ['Recife', 'R$ 758,02', '7,37%', '26,60%'],
          ['Salvador', 'R$ 745,62', '10,01%', '24,65%'],
          ['Natal', 'R$ 718,11', '5,91%', '21,43%'],
          ['Aracaju', 'R$ 682,73', '10,37%', '26,88%'],
        ],
      },
    },
    {
      heading: 'Tomate, carne e óleo puxaram a alta',
      paragraphs: [
        'O tomate subiu em todas as 27 capitais, com altas de 28,29% em Vitória a 98,82% em Manaus. A pesquisa atribui o movimento ao excesso de chuva e calor, que reduziu a oferta, a pragas que destruíram parte da colheita e ao custo de fertilizantes e defensivos.',
        'A carne bovina de primeira encareceu em 26 capitais, com pouca oferta de animais prontos para o abate e demanda forte dentro e fora do país. O óleo de soja também subiu em 26, o arroz agulhinha em 25, o açúcar em 22 e o pão francês em 20. O café em pó foi na direção contrária e caiu em 20 capitais.',
      ],
    },
    {
      heading: 'Como usar o número no seu orçamento',
      paragraphs: [
        'Vale um exemplo hipotético. Quem gastou R$ 900 com alimentos em outubro e viu os preços da sua lista subirem 7,06%, o mesmo ritmo da cesta de São Paulo, passaria a pagar R$ 963,54 pela mesma compra, ou R$ 63,54 a mais no mês. A sua alta real depende do que você compra e de onde compra, então compare as notas fiscais.',
        'Para reduzir o efeito, troque temporariamente os itens que mais subiram, como o tomate, por hortaliças da época, compare o preço por quilo em mais de um mercado e evite comprar perecíveis além do que será consumido.',
        'A pesquisa também estima quanto deveria ser o salário mínimo para sustentar uma família de quatro pessoas, com base na cesta mais cara. Em novembro, o valor seria de R$ 8.556,34, o equivalente a 5,28 vezes o piso atual de R$ 1.621. Em outubro, a estimativa era de R$ 7.992,47. Esse número é um indicador de poder de compra e não altera o salário mínimo oficial.',
      ],
    },
  ],
  faq: [
    {
      question: 'Qual capital tem a cesta básica mais cara em novembro?',
      answer:
        'São Paulo, com R$ 1.018,49. Rio de Janeiro, Florianópolis e Cuiabá vêm em seguida, com valores entre R$ 997 e R$ 1.004.',
    },
    {
      question: 'Alguma capital teve queda no preço?',
      answer:
        'Não. Entre outubro e novembro o custo da cesta subiu nas 27 capitais pesquisadas.',
    },
    {
      question: 'O salário mínimo necessário muda o salário pago?',
      answer:
        'Não. É uma estimativa do Dieese sobre quanto uma família precisaria ganhar. O mínimo em vigor continua sendo de R$ 1.621.',
    },
  ],
  sources: [
    {
      label:
        'Conab e Dieese: pesquisa nacional da cesta básica de novembro de 2026 (cópia publicada pelo Corecon-PR)',
      url: 'https://www.coreconpr.gov.br/wp-content/uploads/2026/12/nacional.pdf',
    },
    {
      label: 'Corecon-PR: divulgação da pesquisa de novembro de 2026',
      url: 'https://www.coreconpr.gov.br/noticias/confira-a-pesquisa-nacional-da-cesta-basica-realizada-pela-conab-em-parceria-com-o-dieese-em-novembro-de-2026/',
    },
    {
      label:
        'Monitor Mercantil: tomate e carne elevam custo da cesta em todas as capitais',
      url: 'https://monitormercantil.com.br/tomate-e-carne-de-primeira-elevam-custo-da-cesta-em-todas-as-capitais/',
    },
  ],
} as const satisfies NewsDocument;
