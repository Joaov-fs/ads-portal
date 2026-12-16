import type { NewsDocument } from '../../types';

export const newsCbsIbsPrazosPagamento2027 = {
  kind: 'news',
  slug: 'cbs-ibs-2027-novos-prazos-de-pagamento',
  title:
    'CBS e IBS ganham mais prazo em 2027: empresa paga valor estimado e acerta o saldo depois',
  description:
    'Ato da Receita e do Comitê Gestor vale para apurações de janeiro a outubro de 2027: estimativa no mês seguinte e saldo depois. Veja as datas.',
  category: 'economia',
  coverImage: {
    src: '/images/news/cbs-ibs-2027-novos-prazos-de-pagamento.jpg',
    alt: 'Ilustração com ficha sobre CBS e IBS, calendário de abril de 2027, calculadora, guia de pagamento e cédula.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'pedro-bueno-salvador',
  publishedAt: '2026-12-16',
  updatedAt: '2026-12-16',
  tags: ['reforma-tributaria', 'cbs', 'ibs', 'impostos', 'empresas'],
  featuredCalculators: ['porcentagem', 'contador-de-dias'],
  highlights: [
    {
      value: '10 meses',
      label: 'Apurações de janeiro a outubro',
      note: 'O regime é transitório e vale só para 2027.',
    },
    {
      value: '30/04/2027',
      label: 'IBS de janeiro a março',
      note: 'Pagamento único, sem valor estimado.',
    },
    {
      value: 'dia 15',
      label: 'Saldo de junho a outubro',
      note: 'No segundo mês depois da apuração.',
    },
  ],
  sections: [
    {
      heading: 'O que mudou no pagamento da CBS e do IBS',
      paragraphs: [
        'A Receita Federal e o Comitê Gestor do IBS criaram um regime transitório para o pagamento dos dois novos tributos sobre o consumo em 2027. O Ato Conjunto RFB/CGIBS 15, divulgado em 16/12, vale para as apurações de janeiro a outubro e dá mais tempo para quitar o saldo definitivo.',
        'No lugar de fechar e pagar tudo de uma vez no mês seguinte, a empresa recolhe primeiro um valor estimado e acerta o que faltar depois. A estimativa é a diferença positiva entre débitos e créditos do período, sem contar os débitos já quitados, por exemplo, por pagamento do próprio comprador.',
        'O ato muda prazos e procedimentos de pagamento. Alíquotas e regras de cálculo continuam as mesmas, e a CBS e o IBS cobrados na importação de mercadorias ficam fora do regime.',
      ],
    },
    {
      heading: 'Quais são as datas',
      image: {
        src: '/images/news/cbs-ibs-2027-novos-prazos-de-pagamento-detalhe.jpg',
        alt: 'Detalhe da ficha ilustrada com os prazos do valor estimado e do saldo da CBS e do IBS em 2027.',
        caption: 'O resumo dos novos prazos de 2027.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'O valor estimado vence no último dia útil do mês seguinte ao da apuração. Para a CBS de janeiro a maio, e para o IBS de abril e maio, o saldo definitivo vence no último dia útil do segundo mês seguinte. De junho a outubro, o saldo dos dois tributos vence no dia 15 do segundo mês seguinte, ou no dia útil anterior quando a data não for útil.',
        'O IBS de janeiro a março não tem valor estimado: o pagamento é feito de uma vez, até 30/04/2027. Feriados estaduais e municipais da sede da empresa podem antecipar algum vencimento, por isso confira o calendário local.',
      ],
      table: {
        caption: 'Vencimentos em 2027, considerando feriados nacionais',
        columns: ['Apuração', 'Valor estimado', 'Saldo definitivo'],
        rows: [
          ['CBS de janeiro', '26/02', '31/03'],
          ['CBS de fevereiro', '31/03', '30/04'],
          ['CBS de março', '30/04', '31/05'],
          ['CBS e IBS de abril', '31/05', '30/06'],
          ['CBS e IBS de maio', '30/06', '30/07'],
          ['CBS e IBS de junho', '30/07', '13/08'],
          ['CBS e IBS de julho', '31/08', '15/09'],
          ['CBS e IBS de agosto', '30/09', '15/10'],
          ['CBS e IBS de setembro', '29/10', '12/11'],
          ['CBS e IBS de outubro', '30/11', '15/12'],
        ],
      },
    },
    {
      heading: 'Exemplo em reais',
      paragraphs: [
        'Imagine uma empresa com R$ 50.000,00 de débitos de CBS em março de 2027 e R$ 30.000,00 de créditos, sem nenhum débito já quitado. O valor estimado é de R$ 20.000,00, com vencimento em 30/04. Se a apuração definitiva apontar R$ 21.500,00, os R$ 1.500,00 que faltam podem ser pagos até 31/05. Os números são hipotéticos.',
        'Quem quitar todo o saldo daquele tributo e daquele mês já no primeiro prazo fica dispensado de calcular e pagar a estimativa. No exemplo, bastaria pagar o valor definitivo até 30/04.',
        'Os créditos registrados em um mês também podem abater débitos do mesmo tributo de período anterior que ainda não tenha vencido. Se a Receita ou o Comitê Gestor oferecerem o cálculo assistido da estimativa, o uso passa a ser obrigatório.',
      ],
    },
    {
      heading: 'O que a empresa deve fazer agora',
      paragraphs: [
        'Vale anotar os dois vencimentos de cada mês no fluxo de caixa, porque o regime não reduz o imposto: ele apenas divide o pagamento no tempo. Converse com o contador sobre o sistema de emissão de notas e o controle dos créditos, já que a estimativa depende desses dados.',
        'Para o consumidor, não há mudança direta: preços e alíquotas não são tratados pelo ato. O regime é de transição, e os vencimentos das apurações a partir de novembro de 2027 não estão nele.',
      ],
    },
  ],
  faq: [
    {
      question: 'O novo prazo reduz o valor da CBS ou do IBS?',
      answer:
        'Não. O ato trata de datas e procedimentos de pagamento. Alíquotas e regras de cálculo não mudam.',
    },
    {
      question: 'Preciso pagar a estimativa se quitar tudo no primeiro prazo?',
      answer:
        'Não. Quem paga o saldo integral do tributo e do período até o primeiro vencimento fica dispensado da estimativa.',
    },
  ],
  sources: [
    {
      label:
        'Receita Federal: prazo ampliado para pagar CBS e IBS de janeiro a outubro de 2027',
      url: 'https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/dezembro/receita-federal-e-comite-gestor-ampliam-prazo-para-pagar-cbs-e-ibs-de-janeiro-a-outubro-de-2027',
    },
    {
      label: 'TV Sim: o que muda no pagamento da CBS e do IBS',
      url: 'https://tvsimbrasil.com.br/brasil/economia/noticia/2026/12/16/o-que-muda-pagamento-cbs-ibs-janeiro',
    },
    {
      label: 'MRS Advogados: Ato Conjunto RFB/CGIBS 15/2026',
      url: 'https://mrsadvogados.com/ato-conjunto-rfb-cgibs-no-15-2026-institui-regime-transitorio-de-recolhimento-da-cbs-e-do-ibs-em-2027',
    },
  ],
} as const satisfies NewsDocument;
