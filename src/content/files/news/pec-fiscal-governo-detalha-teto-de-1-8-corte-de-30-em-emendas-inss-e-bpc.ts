import type { NewsDocument } from '../../types';

export const newsPecFiscalDetalhada7Dezembro = {
  kind: 'news',
  slug: 'pec-fiscal-governo-detalha-teto-de-1-8-corte-de-30-em-emendas-inss-e-bpc',
  title:
    'PEC fiscal é detalhada: gasto pode crescer até 1,8% e emendas podem ter corte de 30%',
  description:
    'Governo apresentou em 7/12 o pacote fiscal: freio nos gastos, corte condicionado em emendas e CSLL maior para bancos. INSS e BPC não mudam regras.',
  category: 'politica',
  coverImage: {
    src: '/images/news/pec-fiscal-governo-detalha-teto-de-1-8-corte-de-30-em-emendas-inss-e-bpc.jpg',
    alt: 'Documento com os pontos da PEC do ajuste fiscal, gráfico de gastos com crescimento contido, calculadora e moedas.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'pedro-bueno-salvador',
  publishedAt: '2026-12-07',
  updatedAt: '2026-12-07',
  tags: ['ajuste-fiscal', 'pec', 'senado', 'inss', 'bpc', 'lci-lca'],
  featuredCalculators: ['porcentagem', 'bpc', 'lci-lca'],
  highlights: [
    {
      value: '1,8%',
      label: 'Alta real máxima dos gastos',
      note: 'Vale quando a dívida estiver subindo.',
    },
    {
      value: '30%',
      label: 'Corte em emendas e fundos',
      note: 'Depende do acionamento do gatilho.',
    },
    {
      value: 'R$ 100 bi',
      label: 'Efeito estimado das novas medidas',
      note: 'Estimativa do próprio governo.',
    },
    {
      value: '25%',
      label: 'CSLL proposta para bancos',
      note: 'Hoje a alíquota é de 20%.',
    },
  ],
  sections: [
    {
      heading: 'O que o governo apresentou em 7/12',
      paragraphs: [
        'Os ministros da Fazenda, Dario Durigan, e do Planejamento, Bruno Moretti, apresentaram em 7 de dezembro a segunda etapa do ajuste das contas públicas. O pacote tem três instrumentos: uma proposta de emenda à Constituição (PEC), que começa a tramitar pelo Senado, um projeto de lei e decretos. Até o aval de 5/12, só havia relatos sobre o conteúdo. Agora os principais pontos estão divulgados.',
        'A estimativa oficial é de R$ 78,4 bilhões de economia em 2027, somados a cerca de R$ 22 bilhões em medidas de receita, o que dá em torno de R$ 100 bilhões. Junto com a primeira etapa, a Lei Complementar 239, sancionada em novembro, o governo calcula R$ 161,2 bilhões em 2027 e R$ 645,9 bilhões de 2027 a 2030.',
        'Nada disso vale ainda. A PEC e o projeto de lei dependem de votação no Congresso, e o texto pode mudar. O objetivo declarado é aprovar as propostas ainda em 2026.',
      ],
    },
    {
      heading: 'O freio nos gastos e o gatilho da dívida',
      image: {
        src: '/images/news/pec-fiscal-governo-detalha-teto-de-1-8-corte-de-30-em-emendas-inss-e-bpc-detalhe.jpg',
        alt: 'Detalhe do documento com alta real de até 1,8%, corte de 30%, CSLL de 25% e regras do INSS e BPC sem mudança.',
        caption: 'Resumo dos pontos anunciados pelo governo em 7 de dezembro.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'Pela proposta, quando a dívida pública estiver em alta em relação ao PIB, o crescimento das despesas acima da inflação fica limitado a menos de 1,8% ao ano, até a relação se estabilizar. Hoje o arcabouço fiscal permite alta real entre 0,6% e 2,5% ao ano. Para o Orçamento de 2027, a referência é o comportamento da dívida em 2025.',
        'Um exemplo ajuda a enxergar a diferença. Sobre cada R$ 100 bilhões de despesa, uma alta real de 2,5% acrescenta R$ 2,5 bilhões. Com 1,8%, o acréscimo é de no máximo R$ 1,8 bilhão, ou seja, R$ 700 milhões a menos, sem contar a correção pela inflação.',
        'O mesmo gatilho aciona um corte de 30% nas emendas parlamentares de todas as modalidades, nos fundos Eleitoral e Partidário e nas despesas de custeio administrativo do governo federal. Saúde e educação ficam fora desse corte de custeio. A primeira versão do Orçamento de 2027 reserva R$ 57,5 bilhões para emendas: se o corte de 30% incidisse sobre esse valor, seriam R$ 17,25 bilhões a menos.',
        'A PEC também proíbe, até 2030, criar novos pisos de despesa ou vincular receitas a gastos específicos, muda regras dos precatórios e prevê reduzir em 20% parte dos benefícios tributários de empresas quando o gatilho estiver ativo.',
      ],
      table: {
        caption: 'Principais pontos anunciados em 7/12/2026',
        columns: ['Tema', 'O que se propõe', 'Instrumento'],
        rows: [
          ['Despesas', 'Alta real abaixo de 1,8% com dívida em alta', 'PEC'],
          ['Emendas e fundos', 'Corte de 30% com o gatilho ativo', 'PEC'],
          ['CSLL de bancos', 'De 20% para 25%', 'Medida de receita'],
          [
            'Títulos incentivados',
            'IOF em novas operações, como LCI e LCA',
            'Decreto',
          ],
        ],
      },
    },
    {
      heading: 'INSS, BPC e Bolsa Família: o que muda para quem recebe',
      paragraphs: [
        'O governo afirma que não pretende alterar os critérios de concessão nem reduzir valores de benefícios do INSS e do BPC. Quem recebe o BPC continua com direito a um salário mínimo por mês, hoje R$ 1.621, desde que cumpra os requisitos.',
        'O que a proposta traz é um programa permanente de gestão dos benefícios da seguridade social, com atualização de cadastros e revisões periódicas para barrar fraudes e pagamentos indevidos. Na prática, vale manter o Cadastro Único e os dados no Meu INSS atualizados. Ninguém precisa fazer novo pedido por causa do anúncio.',
        'O material oficial sobre o plano não cita mudança no Bolsa Família nem na regra de reajuste do salário mínimo. Mensagens que falam em bloqueio de benefício por causa da PEC e pedem dados ou pagamento devem ser tratadas como golpe.',
      ],
    },
    {
      heading: 'Impostos: bancos, big techs, produtor rural e LCI e LCA',
      paragraphs: [
        'Na arrecadação, a proposta eleva a CSLL das instituições financeiras de 20% para 25%, cria uma Cide sobre grandes empresas de tecnologia, com expectativa de R$ 7 bilhões em 2027, e inclui a renda da atividade rural no imposto mínimo de 10% para quem ganha acima de R$ 600 mil por ano.',
        'Para quem investe, o ponto de atenção é o decreto que prevê cobrar IOF em novas operações com títulos incentivados, como LCI e LCA. O anúncio fala em operações novas e não informa a alíquota nem a data de início. Por isso, ainda não é possível calcular quanto o rendimento mudaria. Antes de aplicar ou resgatar por pressa, espere a publicação do decreto e compare o ganho líquido com outras opções.',
        'Os próximos passos são o protocolo e a relatoria da PEC no Senado, que deve ficar com o senador Camilo Santana (PT-CE). A aprovação exige 49 senadores e 308 deputados, em dois turnos em cada Casa. A votação do Orçamento de 2027 está prevista para 17/12.',
      ],
    },
  ],
  faq: [
    {
      question: 'A PEC fiscal já está valendo?',
      answer:
        'Não. O pacote foi apresentado em 7/12 e depende de votação no Congresso. O decreto sobre títulos incentivados também precisa ser publicado.',
    },
    {
      question: 'O corte de 30% nas emendas é automático?',
      answer:
        'Não. Se a PEC for aprovada, o corte vale quando o gatilho for acionado pelo aumento da dívida pública em relação ao PIB.',
    },
    {
      question: 'Aposentadoria e BPC serão reduzidos?',
      answer:
        'O governo diz que não pretende mudar regras de concessão nem reduzir valores. A proposta prevê revisões cadastrais contra pagamentos irregulares.',
    },
  ],
  sources: [
    {
      label:
        'Agência Gov: nova etapa do plano fiscal equilibra contas e amplia investimentos',
      url: 'https://agenciagov.ebc.com.br/noticias/202612/nova-etapa-de-plano-fiscal-equilibra-contas-e-amplia-investimentos-sem-cortar-direitos',
    },
    {
      label:
        'Agência Senado: Senado vai analisar PEC com novas medidas de ajuste fiscal',
      url: 'https://www12.senado.leg.br/noticias/materias/2026/12/07/senado-vai-analisar-pec-com-novas-medidas-de-ajuste-fiscal',
    },
    {
      label:
        'Agência Brasil: pacote fiscal prevê aperto em limite de gastos e tributos a bancos',
      url: 'https://agenciabrasil.ebc.com.br/economia/noticia/2026-12/pacote-fiscal-preve-aperto-em-limite-de-gastos-e-tributos-bancos',
    },
  ],
} as const satisfies NewsDocument;
