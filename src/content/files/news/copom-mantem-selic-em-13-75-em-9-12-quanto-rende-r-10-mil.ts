import type { NewsDocument } from '../../types';

export const newsCopomSelic9Dezembro2026 = {
  kind: 'news',
  slug: 'copom-mantem-selic-em-13-75-em-9-12-quanto-rende-r-10-mil',
  title:
    'Copom mantém Selic em 13,75% na última reunião de 2026: veja quanto rendem R$ 10 mil',
  description:
    'É a segunda manutenção seguida dos juros. Veja o efeito em CDB, Tesouro Selic, poupança e dívidas, e quando o Copom volta a se reunir.',
  category: 'mercado',
  coverImage: {
    src: '/images/news/copom-mantem-selic-em-13-75-em-9-12-quanto-rende-r-10-mil.jpg',
    alt: 'Ilustração com o registro da decisão do Copom, calendário de dezembro com o dia 9 marcado, calculadora mostrando 13,75 e moedas.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'pedro-bueno-salvador',
  publishedAt: '2026-12-09',
  updatedAt: '2026-12-09',
  tags: ['copom', 'selic', 'juros', 'investimentos', 'poupanca'],
  featuredCalculators: ['cdb-x-poupanca', 'tesouro-selic', 'cdb-liquido'],
  highlights: [
    {
      value: '13,75%',
      label: 'Selic mantida em 9/12',
      note: 'Taxa ao ano.',
    },
    {
      value: '2ª vez',
      label: 'Manutenção seguida dos juros',
      note: 'Depois de cinco cortes.',
    },
    {
      value: 'R$ 1.126,12',
      label: 'Ganho líquido de R$ 10 mil em 1 ano',
      note: 'CDB a 100% do CDI de 13,65%.',
    },
    {
      value: '26 e 27/1',
      label: 'Próxima reunião do Copom',
      note: 'Primeira de 2027.',
    },
  ],
  sections: [
    {
      heading: 'O que o Copom decidiu em 9 de dezembro',
      paragraphs: [
        'O Comitê de Política Monetária do Banco Central (Copom) manteve a taxa Selic em 13,75% ao ano em 9 de dezembro, na última reunião de 2026. A decisão era esperada pelo mercado.',
        'É a segunda manutenção seguida. Antes da pausa, iniciada em 4 de novembro, houve cinco cortes de 0,25 ponto percentual, que levaram a taxa de 15% em janeiro para 13,75% em setembro.',
        'O pano de fundo é de expectativas de inflação acima da meta, ao mesmo tempo em que a economia perde fôlego: o PIB recuou 0,4% no terceiro trimestre. O detalhamento da decisão sai na ata, prevista para 15 de dezembro, e o IPCA de novembro será divulgado em 11 de dezembro.',
      ],
    },
    {
      heading: 'Quanto rendem R$ 10 mil com a Selic parada',
      image: {
        src: '/images/news/copom-mantem-selic-em-13-75-em-9-12-quanto-rende-r-10-mil-detalhe.jpg',
        alt: 'Detalhe do resumo da decisão do Copom: Selic em 13,75%, mantida pela segunda vez, próxima reunião em 26 e 27 de janeiro.',
        caption:
          'Os pontos da decisão do Copom de 9 de dezembro de 2026, em ilustração do PortalFina.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'As aplicações atreladas à Selic ou ao CDI continuam rendendo no mesmo ritmo. Considere um CDB que paga 100% do CDI, com o CDI a 13,65% ao ano, um pouco abaixo da Selic, e que essa taxa não mude durante 12 meses.',
        'R$ 10.000 rendem R$ 1.365,00 brutos. Como o prazo passa de 360 dias, o Imposto de Renda é de 17,5% sobre o ganho, ou R$ 238,88. Sobram R$ 1.126,12. Na poupança, que com juros nesse nível paga 0,5% ao mês mais TR, os mesmos R$ 10.000 rendem R$ 616,78 em 12 meses, sem contar a TR, e sem Imposto de Renda.',
        'A conta é uma simulação: se o Copom cortar os juros ao longo de 2027, o rendimento das aplicações pós-fixadas diminui. No Tesouro Selic, há ainda possíveis custos da B3 e da instituição, que podem reduzir um pouco o resultado.',
        'O prazo também muda o resultado. O Imposto de Renda do CDB e do Tesouro Selic é de 22,5% sobre o ganho em aplicações de até 180 dias, de 20% entre 181 e 360 dias, de 17,5% entre 361 e 720 dias e de 15% acima disso. Dinheiro de reserva de emergência pede resgate diário, mesmo que o imposto seja maior no curto prazo. Já uma quantia sem uso previsto pode ficar mais tempo aplicada e pagar uma alíquota menor.',
      ],
      table: {
        caption: 'R$ 10.000 aplicados por 12 meses, com taxas constantes',
        columns: ['Aplicação', 'Ganho bruto', 'Imposto', 'Ganho líquido'],
        rows: [
          ['CDB a 100% do CDI', 'R$ 1.365,00', 'R$ 238,88', 'R$ 1.126,12'],
          ['Poupança (sem TR)', 'R$ 616,78', 'Isenta', 'R$ 616,78'],
        ],
      },
    },
    {
      heading: 'E para quem tem dívida ou vai pedir crédito',
      paragraphs: [
        'Para quem toma crédito, a manutenção não traz alívio imediato. A Selic serve de piso para o custo do dinheiro, mas as taxas de empréstimo, cartão e financiamento são bem maiores e variam entre instituições.',
        'Antes de assinar um contrato, compare o Custo Efetivo Total (CET), que soma juros, tarifas, seguros e impostos. Quem está no rotativo do cartão ou no cheque especial tende a economizar ao trocar a dívida por uma linha mais barata, como o consignado, quando tiver acesso a ela.',
        'Contratos já assinados com parcela fixa não mudam por causa desta decisão. Já financiamentos indexados a algum índice seguem a variação do indexador previsto no contrato.',
      ],
    },
    {
      heading: 'O que observar a partir de agora',
      paragraphs: [
        'Também em 9 de dezembro, o banco central dos Estados Unidos elevou seus juros para a faixa de 4% a 4,25% e passou a prever mais altas em 2027. Com isso, a diferença entre a Selic e o teto americano caiu para 9,5 pontos percentuais, um fator que pode pesar no câmbio.',
        'A próxima reunião do Copom está marcada para 26 e 27 de janeiro de 2027. Até lá, os dados de inflação, o andamento do pacote fiscal no Congresso e o dólar ajudam a definir se os cortes voltam a ser discutidos.',
      ],
    },
  ],
  faq: [
    {
      question: 'Quanto está a Selic em dezembro de 2026?',
      answer:
        'Em 13,75% ao ano, mantida pelo Copom em 9 de dezembro pela segunda reunião seguida.',
    },
    {
      question: 'Quando o Copom se reúne de novo?',
      answer: 'Em 26 e 27 de janeiro de 2027.',
    },
    {
      question: 'A poupança muda com essa decisão?',
      answer:
        'Não. Com a Selic acima de 8,5% ao ano, ela segue rendendo 0,5% ao mês mais a Taxa Referencial (TR).',
    },
  ],
  sources: [
    {
      label:
        'Money Times: Copom mantém Selic em 13,75% na última reunião do ano',
      url: 'https://www.moneytimes.com.br/copom-mantem-taxa-selic-em-1375-na-ultima-reuniao-do-ano-mlim/',
    },
    {
      label: 'Metrópoles: Banco Central mantém taxa Selic em 13,75% ao ano',
      url: 'https://www.metropoles.com/brasil/juros-copom-mantem-selic-em-1375-ao-ano',
    },
    {
      label:
        'Agência Brasil: Copom mantém juros em 13,75% pela segunda vez seguida',
      url: 'https://agenciabrasil.ebc.com.br/economia/noticia/2026-12/copom-mantem-juros-basicos-em-1375-ao-ano-por-segunda-vez-seguida',
    },
    {
      label: 'Banco Central: Comitê de Política Monetária (Copom)',
      url: 'https://www.bcb.gov.br/controleinflacao/copom',
    },
  ],
} as const satisfies NewsDocument;
