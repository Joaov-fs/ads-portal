import type { NewsDocument } from '../../types';

export const newsTesouroDireto1012Prefixado = {
  kind: 'news',
  slug: 'tesouro-direto-10-12-prefixado-paga-14-53-apos-copom',
  title:
    'Tesouro Direto paga até 14,53% ao ano no prefixado após o Copom manter a Selic',
  description:
    'Em 10/12, prefixados do Tesouro subiram e títulos de inflação recuaram. Veja as taxas e quanto rende R$ 7,7 mil até 2029.',
  category: 'mercado',
  coverImage: {
    src: '/images/news/tesouro-direto-10-12-prefixado-paga-14-53-apos-copom.jpg',
    alt: 'Gráfico de taxas do Tesouro Direto, calculadora, moedas e calendário de dezembro com o dia 10 marcado.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'pedro-bueno-salvador',
  publishedAt: '2026-12-10',
  updatedAt: '2026-12-10',
  tags: ['tesouro-direto', 'selic', 'investimentos', 'copom', 'renda-fixa'],
  featuredCalculators: ['tesouro-selic', 'cdb-liquido', 'lci-lca'],
  highlights: [
    {
      value: '14,53%',
      label: 'Maior taxa prefixada em 10/12',
      note: 'Título com juros semestrais, vencimento em 2037.',
    },
    {
      value: '13,86%',
      label: 'Prefixado 2029',
    },
    {
      value: 'IPCA + 7,53%',
      label: 'IPCA+ 2032',
    },
    {
      value: '13,75%',
      label: 'Selic mantida pelo Copom',
    },
  ],
  sections: [
    {
      heading: 'O que mudou nas taxas depois do Copom',
      paragraphs: [
        'Na manhã de 10/12, os títulos prefixados do Tesouro Direto abriram com taxas mais altas que as do fechamento de 9/12. Os papéis atrelados à inflação fizeram o caminho contrário e recuaram alguns centésimos. O Tesouro Selic ficou praticamente estável.',
        'As taxas importam porque definem quanto o investidor recebe por emprestar dinheiro ao governo. Uma diferença de poucos centésimos muda pouco no curto prazo, mas se acumula em prazos longos.',
        'A mudança veio depois que o Comitê de Política Monetária manteve a Selic em 13,75% ao ano, em decisão anunciada na noite de 9/12. Na mesma decisão, o Banco Central elevou de 3,5% para 3,6% a projeção de inflação para o segundo trimestre de 2028, acima da meta de 3%.',
        'No prefixado, a taxa é fixada na compra. Quando o mercado passa a cobrar mais para emprestar ao governo, quem compra naquele momento trava um retorno maior. Já quem tinha o título antes vê o preço dele cair no curto prazo.',
      ],
    },
    {
      heading: 'Quanto cada título está pagando',
      image: {
        src: '/images/news/tesouro-direto-10-12-prefixado-paga-14-53-apos-copom-detalhe.jpg',
        alt: 'Detalhe da ilustração: quadro com as taxas dos títulos do Tesouro em 10/12/2026.',
        caption: 'Taxas informadas pelo Tesouro Nacional na manhã de 10/12.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'A tabela reúne uma parte dos títulos oferecidos em 10/12, com a taxa anual e o valor mínimo de aplicação. As taxas mudam ao longo do dia e o que vale é a que aparece na tela no momento da compra.',
        'O Tesouro Selic acompanha os juros básicos e oscila pouco, por isso costuma ser usado para reserva de emergência. O IPCA+ paga a inflação mais uma taxa fixa. O prefixado paga a taxa combinada, desde que o título seja levado até o vencimento.',
      ],
      table: {
        caption: 'Taxas do Tesouro Direto em 10/12/2026',
        columns: ['Título', 'Taxa ao ano', 'Mínimo'],
        rows: [
          ['Tesouro Selic 2031', 'Selic + 0,1161%', 'R$ 203,91'],
          ['Prefixado 2029', '13,86%', 'R$ 7,67'],
          ['Prefixado 2032', '14,41%', 'R$ 5,08'],
          ['Prefixado com juros semestrais 2037', '14,53%', 'R$ 8,20'],
          ['IPCA+ 2032', 'IPCA + 7,53%', 'R$ 31,77'],
          ['IPCA+ 2050', 'IPCA + 7,19%', 'R$ 9,34'],
        ],
      },
    },
    {
      heading: 'Exemplo: quanto vira o dinheiro no prefixado 2029',
      paragraphs: [
        'Pelo preço de 10/12, um Tesouro Prefixado 2029 inteiro custava R$ 767,79 e paga R$ 1.000 no vencimento, em 1/1/2029. Dez títulos custariam R$ 7.677,90 e devolveriam R$ 10.000 na data final.',
        'O ganho bruto seria de R$ 2.322,10. Como o prazo passa de 720 dias, o Imposto de Renda sobre o rendimento é de 15%, ou R$ 348,32. Sobrariam R$ 9.651,68 líquidos, antes da taxa de custódia da B3, de 0,20% ao ano sobre o valor investido.',
        'A conta só vale para quem fica até o vencimento. Quem vende antes recebe o preço do dia, que pode ser maior ou menor que o valor pago. O preço de compra também muda, então confira o valor atualizado antes de investir.',
      ],
    },
    {
      heading: 'O que avaliar antes de aplicar',
      paragraphs: [
        'Comece pelo prazo. Se o dinheiro pode ser necessário a qualquer momento, um título que oscila muito é uma escolha arriscada. Se existe uma data certa para usar o valor, vale procurar um vencimento próximo dela.',
        'Pense também na reserva de emergência antes de travar dinheiro por anos. Para esse objetivo, o mais comum é usar o Tesouro Selic ou um produto com resgate a qualquer momento, porque o saldo quase não sofre com a variação das taxas.',
        'Compare o resultado líquido com outras opções. Um CDB paga Imposto de Renda pela mesma tabela regressiva, e as calculadoras do portal ajudam a ver quanto sobra em cada caso. Nada disso é recomendação de investimento: a escolha depende do seu objetivo e da sua tolerância a perdas.',
      ],
    },
  ],
  faq: [
    {
      question: 'O prefixado pode dar prejuízo?',
      answer:
        'Sim, se for vendido antes do vencimento em um momento de taxas mais altas que as da compra. No vencimento, o valor é o contratado.',
    },
    {
      question: 'Preciso de muito dinheiro para começar?',
      answer:
        'Não. Em 10/12 era possível aplicar a partir de poucos reais, como R$ 5,08 no Prefixado 2032.',
    },
  ],
  sources: [
    {
      label: 'InvestNews: taxas do Tesouro Direto em 10/12',
      url: 'https://investnews.com.br/investimentos/tesouro-direto-taxas-rendimento-hoje-prefixados-sobem-copom-10122026/',
    },
    {
      label: 'Tesouro Direto: dúvidas frequentes',
      url: 'https://www.tesourodireto.com.br/como-investir/duvidas-frequentes/todas-as-duvidas',
    },
    {
      label: 'Tesouro Nacional: taxa de custódia de 0,20%',
      url: 'https://www.gov.br/tesouronacional/pt-br/noticias/taxa-de-custodia-do-tesouro-direto-cai-para-0-20',
    },
    {
      label: 'Banco Central: Copom',
      url: 'https://www.bcb.gov.br/controleinflacao/copom',
    },
  ],
} as const satisfies NewsDocument;
