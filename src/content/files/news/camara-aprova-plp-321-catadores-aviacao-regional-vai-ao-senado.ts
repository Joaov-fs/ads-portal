import type { NewsDocument } from '../../types';

export const newsCamaraPlp321Senado = {
  kind: 'news',
  slug: 'camara-aprova-plp-321-catadores-aviacao-regional-vai-ao-senado',
  title: 'Câmara aprova crédito maior para catadores e alívio a voo regional',
  description:
    'PLP 321/26 eleva em 30,76% o crédito de CBS e IBS de catadores, reduz 40% das alíquotas de aéreas regionais e segue para o Senado.',
  category: 'politica',
  coverImage: {
    src: '/images/news/camara-aprova-plp-321-catadores-aviacao-regional-vai-ao-senado.jpg',
    alt: 'Documento do PLP 321 ao lado de um avião, uma caixa, moedas e cédula.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'pedro-bueno-salvador',
  publishedAt: '2026-12-16',
  updatedAt: '2026-12-16',
  tags: ['reforma-tributaria', 'impostos', 'reciclagem', 'cultura', 'camara'],
  featuredCalculators: ['porcentagem'],
  highlights: [
    {
      value: '30,76%',
      label: 'Alta no crédito para catadores',
      note: 'Sobre o crédito presumido atual.',
    },
    {
      value: '40%',
      label: 'Redução para aéreas regionais',
      note: 'Vale para a malha doméstica da empresa.',
    },
    {
      value: 'R$ 700 mi',
      label: 'Estimativa para a Lei Rouanet',
      note: 'Incentivo que volta a ficar sem o corte.',
    },
    {
      value: '15/12',
      label: 'Aprovação na Câmara',
      note: 'O texto ainda passa pelo Senado.',
    },
  ],
  sections: [
    {
      heading: 'O que a Câmara aprovou',
      paragraphs: [
        'A Câmara dos Deputados aprovou na noite de terça-feira, 15/12, o Projeto de Lei Complementar 321/26, do deputado Nilto Tatto (PT-SP). O plenário aprovou o texto substitutivo do relator, deputado Arnaldo Jardim (Cidadania-SP). Agora a proposta segue para análise do Senado.',
        'O projeto mexe principalmente em regras da reforma tributária, que cria a Contribuição sobre Bens e Serviços (CBS) e o Imposto sobre Bens e Serviços (IBS). Há mudanças para catadores de recicláveis, companhias aéreas, cultura, esporte, parcerias da saúde e para a Copa do Mundo Feminina de 2027.',
        'Nada muda de imediato. Para virar lei, o texto precisa ser aprovado pelos senadores e, depois, passar pela sanção presidencial. Se o Senado alterar o conteúdo, a proposta volta para nova votação na Câmara.',
      ],
    },
    {
      heading: 'Catadores: crédito presumido maior',
      image: {
        src: '/images/news/camara-aprova-plp-321-catadores-aviacao-regional-vai-ao-senado-detalhe.jpg',
        alt: 'Detalhe da ilustração com o resumo do projeto aprovado pela Câmara.',
        caption: 'Os principais pontos do texto que segue para o Senado.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'O projeto aumenta em 30,76% o crédito presumido de CBS e IBS ligado aos catadores e separadores de material reciclável, sejam pessoas físicas, associações ou cooperativas. O crédito presumido é um valor que a empresa compradora abate do próprio imposto, mesmo que o vendedor não tenha recolhido o tributo na etapa anterior. Quanto maior o crédito, mais vantajoso tende a ser comprar desse fornecedor.',
        'Na conta: se uma compra hoje gera R$ 100 de crédito, com o reajuste passaria a gerar R$ 130,76. Em um volume que hoje dá R$ 5.000 de crédito no mês, o valor iria a R$ 6.538. O exemplo mostra só o efeito do percentual, sem estimar o preço pago ao catador.',
        'O texto também adia o pagamento do imposto nas operações feitas pelos coletores: a cobrança passa para a etapa seguinte da cadeia, como a empresa que compra o material.',
      ],
      table: {
        caption: 'Efeito do aumento de 30,76% sobre o crédito presumido',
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
        'Para o transporte aéreo, o projeto define que a alíquota de CBS e IBS será a que estiver em vigor na data de emissão da passagem. No transporte internacional de passageiros, vale a reciprocidade, ou seja, o tratamento considera o que o outro país dá às empresas brasileiras.',
        'A companhia classificada como aérea regional terá redução de 40% nas alíquotas em toda a sua malha doméstica, inclusive nas rotas que não são regionais. O Nordeste entra na definição de regional. A lista das empresas será fixada em ato conjunto e um nome não pode ser retirado antes de dois anos.',
        'Para ter uma ideia do tamanho do desconto: em uma passagem na qual a tributação cheia desses dois tributos somasse R$ 100, a redução levaria a parcela a R$ 60. Isso não garante passagem mais barata, porque o preço depende também da empresa, da rota e da procura. O texto ainda permite que as aéreas aproveitem créditos sobre hospedagem de tripulantes e passageiros.',
      ],
    },
    {
      heading: 'Cultura, esporte, saúde e Copa',
      paragraphs: [
        'O projeto retira cultura e esporte do corte de 10% nos incentivos fiscais previsto na Lei Complementar 224/25. As estimativas citadas na votação são de cerca de R$ 240 milhões para o esporte, R$ 700 milhões para a Lei Rouanet e R$ 100 milhões para a Lei do Audiovisual, algo perto de R$ 1,04 bilhão somados. Também ficam fora da receita bruta, para fins de Imposto de Renda e CSLL, projetos bancados por leis de incentivo à cultura, sem alcançar o pagamento do próprio agente.',
        'Na saúde, empresas parceiras de acordos de desenvolvimento produtivo do SUS poderão deduzir receitas não operacionais da base do IRPJ e da CSLL, com renúncia estimada em cerca de R$ 500 milhões. O texto muda ainda a forma de antecipar recursos do Fundo Social do pré-sal. Há também regras sobre o uso de créditos de CBS por parceiros da FIFA no Mundial feminino de 2027.',
        'Durante o debate, a oposição e alguns deputados criticaram a inclusão de temas sem relação com o projeto original.',
      ],
    },
  ],
  faq: [
    {
      question: 'O projeto já está valendo?',
      answer:
        'Não. Ele foi aprovado pela Câmara em 15/12 e ainda depende do Senado e da sanção presidencial.',
    },
    {
      question: 'A passagem aérea vai ficar 40% mais barata?',
      answer:
        'Não. A redução é sobre as alíquotas de CBS e IBS das companhias regionais, e não sobre o preço total do bilhete.',
    },
  ],
  sources: [
    {
      label:
        'Agência Câmara: Câmara aprova incentivos para compra de recicláveis e para cultura, saúde e transporte aéreo',
      url: 'https://www.camara.leg.br/noticias/1329982-camara-aprova-incentivos-para-compra-de-reciclaveis-e-para-setores-como-cultura-saude-e-transporte-aereo',
    },
    {
      label: 'Câmara dos Deputados: tramitação do PLP 321/26',
      url: 'https://www.camara.leg.br/proposicoesWeb/fichadetramitacao?idProposicao=2660024',
    },
  ],
} as const satisfies NewsDocument;
