import type { NewsDocument } from '../../types';

export const newsIgpDiNovembro2026 = {
  kind: 'news',
  slug: 'igp-di-novembro-1-70-alimentos-sobem-e-indice-chega-a-6-80-em-12-meses',
  title:
    'IGP-DI sobe 1,70% em novembro com alimentos mais caros e chega a 6,80% em 12 meses',
  description:
    'O índice da FGV subiu 1,70% em novembro e acumula 6,80% em 12 meses. A alimentação ao consumidor subiu 1,70%. Veja o efeito no bolso e no aluguel.',
  category: 'economia',
  coverImage: {
    src: '/images/news/igp-di-novembro-1-70-alimentos-sobem-e-indice-chega-a-6-80-em-12-meses.jpg',
    alt: 'Boletim do IGP-DI de novembro com alta de 1,70% e 6,80% em 12 meses, ao lado de gráfico de barras e uma casa.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'thales-xavier',
  publishedAt: '2026-12-07',
  updatedAt: '2026-12-07',
  tags: ['igp-di', 'inflacao', 'alimentos', 'fgv', 'aluguel'],
  featuredCalculators: ['reajuste-aluguel', 'porcentagem'],
  highlights: [
    {
      value: '1,70%',
      label: 'IGP-DI de novembro',
      note: 'Em outubro, a alta foi de 1,15%.',
    },
    {
      value: '6,80%',
      label: 'Acumulado em 12 meses',
      note: 'No ano, o índice soma 6,70%.',
    },
    {
      value: '1,70%',
      label: 'Alimentação ao consumidor',
      note: 'Mais que os 0,85% de outubro.',
    },
  ],
  sections: [
    {
      heading: 'O que a FGV divulgou em 7/12',
      paragraphs: [
        'A Fundação Getulio Vargas (FGV) divulgou em 7 de dezembro o Índice Geral de Preços, Disponibilidade Interna (IGP-DI), de novembro: alta de 1,70%, acima do 1,15% de outubro. O resultado também superou a expectativa de 1,50% dos analistas ouvidos pela agência Reuters.',
        'Com o novo dado, o índice acumula 6,70% de janeiro a novembro e 6,80% em 12 meses. Em novembro de 2025, o IGP-DI tinha subido apenas 0,01% e acumulava queda de 0,44% em 12 meses. Em um ano, portanto, o indicador saiu de uma leve deflação acumulada para uma alta perto de 7%.',
        'A coleta de preços do IGP-DI vai do primeiro ao último dia do mês de referência. Isso o diferencia do IGP-M, o índice mais conhecido nos contratos de aluguel, que usa um período de coleta antecipado e saiu em 27/11 com alta de 1,24% e 6,26% em 12 meses.',
      ],
    },
    {
      heading: 'Produtor puxou a alta: matérias-primas sobem 4,24%',
      paragraphs: [
        'O Índice de Preços ao Produtor Amplo (IPA), que tem o maior peso no IGP-DI, passou de 1,52% em outubro para 2,28% em novembro. A principal pressão veio das matérias-primas brutas, que aceleraram de 2,49% para 4,24%. Os bens intermediários subiram 0,97% e os bens finais, 0,73%.',
        'O Índice de Preços ao Consumidor (IPC) foi de 0,32% para 0,48%. Já o Índice Nacional de Custo da Construção (INCC) desacelerou de 0,37% para 0,19%, com alta menor em materiais, serviços e mão de obra.',
        'Segundo o economista Matheus Dias, do FGV Ibre, a agropecuária continua pressionando os preços tanto no atacado quanto no varejo, e o quadro reforça a perspectiva de mais gastos com alimentação nos próximos meses.',
      ],
      table: {
        caption: 'IGP-DI e componentes em outubro e novembro de 2026',
        columns: ['Índice', 'Outubro', 'Novembro'],
        rows: [
          ['IGP-DI', '1,15%', '1,70%'],
          ['IPA (produtor)', '1,52%', '2,28%'],
          ['IPC (consumidor)', '0,32%', '0,48%'],
          ['INCC (construção)', '0,37%', '0,19%'],
        ],
      },
      image: {
        src: '/images/news/igp-di-novembro-1-70-alimentos-sobem-e-indice-chega-a-6-80-em-12-meses-detalhe.jpg',
        alt: 'Detalhe do boletim: IGP-DI de 1,70%, preços ao produtor de 2,28%, consumidor de 0,48% e construção de 0,19%.',
        caption: 'Os componentes do IGP-DI de novembro de 2026.',
        credit: 'Ilustração: PortalFina',
      },
    },
    {
      heading: 'Alimentação é o que mais pesa no bolso agora',
      paragraphs: [
        'No consumidor, a alimentação dobrou de ritmo: de 0,85% em outubro para 1,70% em novembro. O grupo de hortaliças e legumes chegou a subir 16% no mês. Vestuário também acelerou, de 0,13% para 0,54%, e habitação foi de 0,16% para 0,23%.',
        'Para ter uma ideia da conta: uma família que gastava R$ 800,00 por mês com alimentação e comprou os mesmos itens a preços 1,70% mais altos passou a desembolsar R$ 813,60. Nos legumes e verduras, uma feira de R$ 60,00 reajustada em 16% sairia por R$ 69,60. São médias da pesquisa, e o preço de cada produto varia por cidade e por loja.',
        'Houve alívio em três das oito classes do IPC. Educação, leitura e recreação caiu de 1,05% para 0,38%, transportes de 0,19% para 0,13% e saúde e cuidados pessoais de 0,27% para 0,22%. Nesses casos, os preços continuaram subindo, só que mais devagar. O núcleo do IPC, que retira os itens de variação mais extrema, ficou em 0,27%, abaixo dos 0,32% de outubro.',
        'Na prática, vale comparar preços entre feiras e mercados, priorizar legumes e frutas da safra e substituir temporariamente o item que disparou por outro de preço mais estável.',
      ],
    },
    {
      heading: 'Contrato com IGP-DI: quanto fica o reajuste',
      paragraphs: [
        'Alguns contratos de aluguel e de prestação de serviços usam o IGP-DI como índice de reajuste. Se o contrato manda aplicar o acumulado de 12 meses até novembro, o percentual é de 6,80%. Num aluguel de R$ 2.000,00, o aumento é de R$ 136,00 e o novo valor vai a R$ 2.136,00. Em um ano, a diferença soma R$ 1.632,00.',
        'Pelo IGP-M do mesmo período, de 6,26%, o aluguel iria a R$ 2.125,20, uma diferença de R$ 10,80 por mês. O que vale é o índice escrito no contrato: não é possível trocar de índice por conta própria, e as partes podem negociar um percentual menor.',
        'Antes de aceitar o novo valor, confira o mês de aniversário do contrato, o índice citado na cláusula e o mês de referência. O IBGE ainda vai divulgar o IPCA de novembro, em 11/12, que é a medida oficial de inflação do país e pode apontar um número bem diferente do IGP-DI.',
      ],
      table: {
        caption: 'Reajuste pelo IGP-DI de 12 meses (6,80%)',
        columns: ['Valor atual', 'Aumento', 'Valor novo'],
        rows: [
          ['R$ 1.000,00', 'R$ 68,00', 'R$ 1.068,00'],
          ['R$ 1.500,00', 'R$ 102,00', 'R$ 1.602,00'],
          ['R$ 2.000,00', 'R$ 136,00', 'R$ 2.136,00'],
          ['R$ 3.000,00', 'R$ 204,00', 'R$ 3.204,00'],
        ],
      },
    },
  ],
  faq: [
    {
      question: 'IGP-DI é a inflação oficial do Brasil?',
      answer:
        'Não. A inflação oficial é o IPCA, do IBGE. O IGP-DI é calculado pela FGV e dá grande peso aos preços no atacado.',
    },
    {
      question: 'Meu aluguel usa o IGP-M. O IGP-DI muda alguma coisa?',
      answer:
        'Não muda o reajuste. Vale o índice previsto no contrato. O IGP-DI só se aplica a contratos que o citam.',
    },
  ],
  sources: [
    {
      label: 'FGV Ibre: IGP-DI sobe 1,70% em novembro',
      url: 'https://portalibre.fgv.br/noticias/igp-di-sobe-170-em-novembro',
    },
    {
      label: 'SAFRAS & Mercado: IGP-DI tem inflação de 1,70% em novembro',
      url: 'https://safras.com.br/igp-di-tem-inflacao-de-170-em-novembro-fgv/',
    },
    {
      label: 'IstoÉ Dinheiro: IGP-DI sobe 1,70% em novembro',
      url: 'https://istoedinheiro.com.br/igp-di-novembro-2026-inflacao-alimentos-fgv',
    },
  ],
} as const satisfies NewsDocument;
