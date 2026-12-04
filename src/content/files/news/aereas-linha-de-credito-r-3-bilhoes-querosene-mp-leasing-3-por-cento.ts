import type { NewsDocument } from '../../types';

export const newsAereasCredito3Bilhoes = {
  kind: 'news',
  slug: 'aereas-linha-de-credito-r-3-bilhoes-querosene-mp-leasing-3-por-cento',
  title:
    'Aéreas terão crédito de até R$ 3 bilhões e imposto menor sobre aluguel de aviões em 2027',
  description:
    'Pacote anunciado em 3/12 prevê crédito de até R$ 3 bilhões, adia tarifas de navegação aérea e mantém em 3% o imposto sobre leasing de aviões.',
  category: 'economia',
  coverImage: {
    src: '/images/news/aereas-linha-de-credito-r-3-bilhoes-querosene-mp-leasing-3-por-cento.jpg',
    alt: 'Documento com as medidas para o setor aéreo, cartão de embarque, avião em miniatura, lupa e cédulas sobre fundo azul.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'thales-xavier',
  publishedAt: '2026-12-03',
  updatedAt: '2026-12-03',
  tags: ['aviacao', 'passagens-aereas', 'combustiveis', 'credito', 'economia'],
  featuredCalculators: ['porcentagem', 'simulador-de-emprestimo'],
  highlights: [
    {
      value: 'R$ 3 bi',
      label: 'Limite da linha de crédito',
      note: 'Capital de giro pelo Banco do Brasil.',
    },
    {
      value: '3%',
      label: 'Imposto sobre leasing em 2027',
      note: 'Sem a medida, iria a 15% em janeiro.',
    },
    {
      value: '28/12',
      label: 'Novo prazo de tarifas adiadas',
      note: 'Cobranças de setembro a novembro.',
    },
  ],
  sections: [
    {
      heading: 'O que o governo anunciou em 3/12',
      paragraphs: [
        'O governo federal anunciou em 3/12 um pacote para aliviar o caixa das companhias aéreas, pressionado pelo preço do querosene de aviação. As medidas constam de uma medida provisória assinada pelo presidente Lula e foram apresentadas pelo vice-presidente Geraldo Alckmin e pelos ministros da Fazenda e de Portos e Aeroportos.',
        'São três frentes: uma linha de crédito de até R$ 3 bilhões para capital de giro, o adiamento da cobrança de tarifas de navegação aérea e a manutenção de um imposto menor sobre o aluguel de aeronaves e motores contratado no exterior.',
        'O objetivo declarado pelo governo é evitar que o aumento de custos seja repassado ao passageiro e preservar a oferta de voos. O anúncio, porém, não traz promessa de redução no preço das passagens nem regra que obrigue as empresas a baixar tarifas.',
      ],
    },
    {
      heading: 'Como vai funcionar o crédito de até R$ 3 bilhões',
      image: {
        src: '/images/news/aereas-linha-de-credito-r-3-bilhoes-querosene-mp-leasing-3-por-cento-detalhe.jpg',
        alt: 'Close do documento com o limite do crédito, o banco operador, o imposto sobre leasing e o prazo das tarifas.',
        caption:
          'Os principais números do pacote anunciado em 3 de dezembro de 2026.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'A linha será operada pelo Banco do Brasil, com garantia da União. É dinheiro para capital de giro, ou seja, para despesas do dia a dia da operação, e se trata de empréstimo: as empresas terão de pagar de volta.',
        'Para ter acesso, a companhia precisará atender a critérios e apresentar declarações. Entre eles estão não ter impedimento para contratar, demonstrar o impacto da alta dos combustíveis e os efeitos sobre a capacidade de operação, e mostrar que o fluxo de caixa previsto comporta as obrigações assumidas. O Ministério da Fazenda também citou contrapartidas de transparência e regularidade fiscal.',
        'As condições dos empréstimos ainda serão definidas pelo Conselho Monetário Nacional. Até 3/12, não havia informação divulgada sobre taxa de juros, prazo de pagamento ou data para a contratação começar.',
      ],
    },
    {
      heading: 'Imposto sobre aluguel de aviões e tarifas adiadas',
      paragraphs: [
        'Grande parte das aeronaves e dos motores usados no país é arrendada de empresas estrangeiras. Sobre os pagamentos enviados ao exterior incide Imposto de Renda na fonte, hoje em 3%. A alíquota subiria para 15% em janeiro de 2027, e a medida provisória mantém os 3% durante 2027. Segundo dados do setor, esses contratos respondem por cerca de 12% a 15% dos custos operacionais.',
        'Um exemplo ilustrativo mostra o tamanho da diferença: sobre uma remessa de R$ 1 milhão, o imposto de 3% é de R$ 30 mil. Com 15%, seriam R$ 150 mil, ou R$ 120 mil a mais na mesma operação. A conta é simplificada, aplica a alíquota direto sobre o valor enviado e não considera cláusulas de cada contrato.',
        'No caso das tarifas de navegação aérea, o pagamento das cobranças de setembro a novembro de 2026 foi adiado para 28 de dezembro de 2026. Já as cobranças do primeiro trimestre de 2027 poderão ser pagas apenas em dezembro de 2027. Adiar não é perdoar: o valor continua devido.',
      ],
      table: {
        caption: 'O pacote para o setor aéreo',
        columns: ['Medida', 'O que prevê'],
        rows: [
          [
            'Crédito',
            'Até R$ 3 bilhões pelo Banco do Brasil, com garantia da União',
          ],
          ['Leasing', 'Imposto na fonte segue em 3% em 2027, em vez de 15%'],
          ['Tarifas de set. a nov./2026', 'Pagamento até 28/12/2026'],
          ['Tarifas do 1º tri/2027', 'Pagamento em dezembro de 2027'],
        ],
      },
    },
    {
      heading: 'A passagem vai ficar mais barata?',
      paragraphs: [
        'Não há garantia disso. O pacote atua sobre o caixa e os custos das empresas, e o preço do bilhete continua sendo definido por cada companhia, conforme rota, data, procura e antecedência da compra. A associação das aéreas informou que o peso do combustível nos custos passou de 30% para 46%. Na prática, de cada R$ 100 de custo, a fatia do combustível teria ido de R$ 30 para R$ 46.',
        'O Ministério de Portos e Aeroportos informou que a tarifa média de outubro ficou 8% abaixo da registrada em outubro de 2023. É uma média nacional: o preço de um trecho específico pode ter se comportado de forma bem diferente.',
        'Para quem vai viajar nas férias, vale comparar datas e aeroportos próximos, conferir o preço final com bagagem e marcação de assento e guardar o comprovante da oferta. Se uma passagem sair de R$ 800 para R$ 920 entre duas pesquisas, a alta é de 15%, conta que pode ser feita na calculadora de porcentagem do portal.',
        'Como foi editada por medida provisória, a mudança precisa passar pelo Congresso Nacional para virar lei em definitivo. Parlamentares podem aprovar, alterar ou rejeitar o texto.',
      ],
    },
  ],
  faq: [
    {
      question: 'O dinheiro da linha de crédito é doação às empresas?',
      answer:
        'Não. É empréstimo para capital de giro, operado pelo Banco do Brasil com garantia da União. As condições ainda serão definidas pelo Conselho Monetário Nacional.',
    },
    {
      question: 'As passagens vão cair de preço?',
      answer:
        'O anúncio não garante queda. O governo afirma que o objetivo é evitar repasse de custos e preservar a oferta de voos.',
    },
    {
      question: 'O que acontece com o imposto sobre leasing?',
      answer:
        'A medida provisória mantém a alíquota de 3% em 2027. Sem ela, o percentual passaria a 15% em janeiro.',
    },
  ],
  sources: [
    {
      label:
        'Agência Brasil: Governo anuncia auxílio ao setor aéreo com crédito de R$ 3 bilhões',
      url: 'https://agenciabrasil.ebc.com.br/economia/noticia/2026-12/governo-anuncia-auxilio-ao-setor-aereo-com-credito-de-r-3-bilhoes',
    },
    {
      label:
        'Radioagência Nacional: Companhias aéreas terão linha de crédito de até R$ 3 bilhões',
      url: 'https://agenciabrasil.ebc.com.br/radioagencia-nacional/economia/audio/2026-12/companhias-aereas-terao-linha-de-credito-de-ate-r-3-bilhoes',
    },
  ],
} as const satisfies NewsDocument;
