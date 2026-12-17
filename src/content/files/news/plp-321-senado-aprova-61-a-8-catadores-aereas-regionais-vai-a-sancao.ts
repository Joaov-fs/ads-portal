import type { NewsDocument } from '../../types';

export const newsPlp321SenadoSancao = {
  kind: 'news',
  slug: 'plp-321-senado-aprova-61-a-8-catadores-aereas-regionais-vai-a-sancao',
  title:
    'PLP 321: Senado aprova por 61 a 8 benefício a catadores e aéreas regionais; vai à sanção',
  description:
    'Texto aprovado em 16/12 amplia créditos na compra de recicláveis, reduz em 40% alíquotas de aéreas regionais e segue para sanção.',
  category: 'economia',
  coverImage: {
    src: '/images/news/plp-321-senado-aprova-61-a-8-catadores-aereas-regionais-vai-a-sancao.jpg',
    alt: 'Ilustração com o placar do Senado no PLP 321, fardos de recicláveis e avião.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'pedro-bueno-salvador',
  publishedAt: '2026-12-17',
  updatedAt: '2026-12-17',
  tags: [
    'reforma-tributaria',
    'cbs',
    'ibs',
    'reciclagem',
    'aviacao',
    'cultura',
  ],
  featuredCalculators: ['porcentagem'],
  highlights: [
    {
      value: '61 a 8',
      label: 'Placar no Senado em 16/12',
      note: 'O texto segue para sanção.',
    },
    {
      value: '40%',
      label: 'Redução para aéreas regionais',
      note: 'Sobre as alíquotas de IBS e CBS.',
    },
    {
      value: '30,76%',
      label: 'Alta no crédito ligado a catadores',
      note: 'Sobre o crédito presumido atual.',
    },
  ],
  sections: [
    {
      heading: 'O que mudou desde a votação na Câmara',
      paragraphs: [
        'O Senado aprovou em 16/12, por 61 votos a 8, o Projeto de Lei Complementar 321/2026. O relator em Plenário, senador Randolfe Rodrigues (PT-AP), rejeitou duas emendas, e o texto vai agora à sanção presidencial. Na notícia anterior do PortalFina, a proposta tinha acabado de passar pela Câmara e ainda dependia dos senadores.',
        'O autor é o deputado Nilto Tatto (PT-SP). A maior parte do projeto ajusta regras da reforma tributária sobre a Contribuição sobre Bens e Serviços (CBS) e o Imposto sobre Bens e Serviços (IBS).',
        'As mudanças ainda não valem. Elas dependem da sanção, que pode trazer vetos. No Plenário, parlamentares criticaram a inclusão de temas sem relação com a proposta original, enquanto outros defenderam o conjunto.',
      ],
    },
    {
      heading: 'Catadores e reciclagem',
      image: {
        src: '/images/news/plp-321-senado-aprova-61-a-8-catadores-aereas-regionais-vai-a-sancao-detalhe.jpg',
        alt: 'Detalhe da ilustração com placar de 61 a 8 e redução de 40%.',
        caption: 'O placar no Senado e os principais pontos do texto.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'O projeto aumenta os créditos presumidos de IBS e CBS nas compras de resíduos sólidos feitas de catadores, associações e cooperativas. Crédito presumido é um valor que a empresa compradora abate do próprio imposto. Quanto maior ele for, mais interessante tende a ser comprar desses fornecedores. Segundo a Agência Câmara, a alta é de 30,76%.',
        'Na conta: uma compra que hoje geraria R$ 100 de crédito passaria a gerar R$ 130,76. Em um volume mensal de R$ 5.000 em crédito, o valor iria a R$ 6.538. O exemplo mostra o efeito do percentual e não o preço pago ao catador.',
        'O recolhimento dos tributos também fica adiado nessas operações, incluindo serviços de coleta, triagem, transporte e logística reversa.',
      ],
      table: {
        caption: 'Efeito da alta de 30,76% sobre o crédito presumido',
        columns: ['Crédito hoje', 'Com o projeto'],
        rows: [
          ['R$ 100,00', 'R$ 130,76'],
          ['R$ 1.000,00', 'R$ 1.307,60'],
          ['R$ 5.000,00', 'R$ 6.538,00'],
        ],
      },
    },
    {
      heading: 'Passagens aéreas e voos regionais',
      paragraphs: [
        'A alíquota de IBS e CBS sobre a passagem passa a ser a que estiver em vigor na data de confirmação da emissão do bilhete, mesmo que o voo ocorra depois ou o pagamento seja parcelado. O conceito de aviação regional é ampliado, com rotas que tenham origem ou destino no Nordeste, e essas empresas terão redução de 40% nas alíquotas.',
        'Exemplo ilustrativo: se a tributação cheia desses dois tributos sobre um bilhete somasse R$ 100, a redução levaria a parcela a R$ 60. Isso não garante passagem mais barata, já que o preço depende também da empresa, da rota e da procura.',
      ],
    },
    {
      heading: 'Cultura, esporte, saúde e Copa de 2027',
      paragraphs: [
        'O texto retira cultura e esporte do corte de 10% em incentivos previsto na Lei Complementar 224/2025. Recursos recebidos por projetos culturais deixam de ser contados como receita bruta.',
        'Para a Copa do Mundo Feminina de 2027, há ressarcimento da CBS paga em atividades ligadas aos eventos oficiais, em modelo semelhante ao da Copa masculina de 2014. Na saúde, empresas que participam de Parcerias para o Desenvolvimento Produtivo no SUS poderão excluir certas receitas não operacionais da base do IRPJ e da CSLL.',
        'Para o cidadão, os efeitos possíveis passam por preço de passagens, mais mercado para material reciclável e financiamento de projetos culturais e esportivos. Nenhum deles é automático, e é preciso acompanhar a sanção e a regulamentação.',
        'Empresas que compram material reciclável devem aguardar a sanção antes de recalcular créditos. Cooperativas e associações podem aproveitar o período para organizar notas, cadastro e registro das operações, que serão necessários para os compradores comprovarem a origem.',
        'Outro ponto a observar é o calendário da reforma tributária, que começa a mudar a cobrança sobre o consumo a partir de 2027. As novas regras do projeto se encaixam nesse sistema, e detalhes práticos ainda podem depender de regulamentos.',
      ],
    },
  ],
  faq: [
    {
      question: 'O PLP 321 já é lei?',
      answer:
        'Ainda não. Ele foi aprovado pelas duas Casas e aguarda sanção presidencial.',
    },
    {
      question: 'A passagem vai ficar 40% mais barata?',
      answer:
        'Não. A redução é sobre as alíquotas de IBS e CBS das companhias regionais, e não sobre o preço do bilhete.',
    },
  ],
  sources: [
    {
      label:
        'Agência Senado: Senado estende incentivo tributário a reciclagem e Copa 2027',
      url: 'https://www12.senado.leg.br/noticias/materias/2026/12/16/senado-estende-incentivo-tributario-a-reciclagem-copa-2027-e-outros-setores',
    },
    {
      label:
        'Agência Câmara: incentivos para recicláveis, cultura, saúde e transporte aéreo',
      url: 'https://www.camara.leg.br/noticias/1329982-camara-aprova-incentivos-para-compra-de-reciclaveis-e-para-setores-como-cultura-saude-e-transporte-aereo',
    },
  ],
} as const satisfies NewsDocument;
