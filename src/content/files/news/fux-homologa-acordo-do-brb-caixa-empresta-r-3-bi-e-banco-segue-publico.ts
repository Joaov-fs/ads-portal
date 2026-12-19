import type { NewsDocument } from '../../types';

export const newsFuxHomologaAcordoBrb = {
  kind: 'news',
  slug: 'fux-homologa-acordo-do-brb-caixa-empresta-r-3-bi-e-banco-segue-publico',
  title:
    'Fux homologa acordo do BRB: Caixa empresta R$ 3 bi e o banco segue público',
  description:
    'O ministro Luiz Fux homologou em 18/12 o acordo entre GDF e União para reestruturar o BRB. Caixa dá R$ 3 bilhões e estatal assume R$ 24 bi em obrigações.',
  category: 'politica',
  coverImage: {
    src: '/images/news/fux-homologa-acordo-do-brb-caixa-empresta-r-3-bi-e-banco-segue-publico.jpg',
    alt: 'Documento do acordo com o empréstimo de R$ 3 bilhões, prazo e juros, ao lado da folha da decisão, cédula e moedas.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'pedro-bueno-salvador',
  publishedAt: '2026-12-19',
  updatedAt: '2026-12-19',
  tags: ['brb', 'stf', 'caixa', 'distrito-federal', 'bancos'],
  featuredCalculators: ['porcentagem', 'cdi'],
  highlights: [
    {
      value: 'R$ 3 bi',
      label: 'Empréstimo da Caixa ao BRB',
      note: 'Prazo de 10 anos.',
    },
    {
      value: '100% do CDI',
      label: 'Teto dos juros',
      note: 'Taxa limitada no empréstimo.',
    },
    {
      value: 'R$ 24 bi',
      label: 'Obrigações para nova estatal',
      note: 'Depósitos judiciais, precatórios e fianças.',
    },
  ],
  sections: [
    {
      heading: 'O que o ministro decidiu em 18/12',
      paragraphs: [
        'O ministro Luiz Fux, do Supremo Tribunal Federal, homologou em 18/12 o acordo entre o Governo do Distrito Federal (GDF) e a União para reestruturar financeiramente o Banco de Brasília (BRB). Com a homologação, o BRB permanece público e sob controle do governo distrital, e a federalização do banco fica afastada neste momento.',
        'Esta é uma continuação das notícias anteriores do portal sobre o plano do BRB, que separava R$ 24 bilhões em obrigações, e sobre a decisão de que a Caixa não compraria o banco. O que mudou é que o acordo agora tem homologação do STF.',
        'Segundo o Ministério da Fazenda, o rombo é de cerca de R$ 30 bilhões. A Polícia Federal aponta que, dos R$ 16,7 bilhões movimentados em operações ligadas ao Banco Master, ao menos R$ 12,2 bilhões têm indícios de irregularidades.',
      ],
    },
    {
      heading: 'Como o acordo funciona',
      image: {
        src: '/images/news/fux-homologa-acordo-do-brb-caixa-empresta-r-3-bi-e-banco-segue-publico-detalhe.jpg',
        alt: 'Detalhe da ilustração: quadro com empréstimo da Caixa, prazo, juros e obrigações.',
        caption:
          'O empréstimo da Caixa tem prazo de 10 anos e juros de até 100% do CDI.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'A Caixa empresta R$ 3 bilhões diretamente ao BRB, com prazo de 10 anos e juros limitados a 100% do CDI. O pagamento será feito por cessão de direitos creditórios ou de outros ativos financeiros do governo distrital.',
        'Um fundo de reserva, formado pelo aumento nominal anual do Fundo Constitucional do DF, servirá para honrar depósitos judiciais de tribunais estaduais mantidos no BRB. Se o fundo não bastar, haverá uma segunda linha de crédito ao GDF, de valor ainda não definido e sem garantias do Tesouro Nacional. O GDF daria à Caixa garantias com parcelas dos Fundos de Participação dos Estados e dos Municípios.',
        'Uma nova estatal não financeira do GDF assumirá as obrigações ligadas a R$ 24 bilhões, entre depósitos judiciais e administrativos, precatórios, requisições de pequeno valor e fianças. A Caixa administra os pagamentos, e um comitê gestor terá representantes do CNJ, da Caixa e do governo distrital.',
        'Na conta simples, R$ 3 bilhões cobrem 12,5% de R$ 24 bilhões. O restante depende do fundo de reserva, da segunda linha de crédito e dos pagamentos feitos ao longo do tempo.',
      ],
    },
    {
      heading: 'O que ainda falta e o que muda para o cliente',
      paragraphs: [
        'O acordo ainda depende da adesão integral de cinco tribunais de Justiça: Distrito Federal, Alagoas, Bahia, Maranhão e Paraíba. Os novos contratos com a Caixa terão prazo mínimo de 15 anos e remuneração limitada a 75% da Selic. Alagoas, Maranhão e Paraíba já tinham manifestado concordância, a Bahia pediu mais prazo e o TJDFT ainda não havia respondido.',
        'A governadora Celina Leão (PP) afirmou, na quinta-feira (17), que o acordo garante a continuidade da parte saudável do BRB como banco público.',
        'Para quem é cliente, a notícia não traz mudança imediata de conta, cartão ou depósito. O acordo trata da reestruturação financeira do banco e das obrigações judiciais. Dúvidas sobre a conta devem ser tiradas nos canais do próprio BRB.',
      ],
    },
  ],
  faq: [
    {
      question: 'O BRB deixa de ser um banco público?',
      answer:
        'Não. Com o acordo homologado, o BRB continua público e sob controle do governo distrital, e a federalização fica afastada neste momento.',
    },
    {
      question: 'O que a Caixa vai fazer no acordo?',
      answer:
        'Emprestar R$ 3 bilhões ao BRB, em 10 anos, com juros de até 100% do CDI, e administrar os pagamentos das obrigações assumidas pela nova estatal.',
    },
  ],
  sources: [
    {
      label:
        'Agência Brasil: Fux homologa acordo para salvar o BRB e manter banco público',
      url: 'https://agenciabrasil.ebc.com.br/justica/noticia/2026-12/fux-homologa-acordo-para-salvar-o-brb-e-manter-banco-publico',
    },
    {
      label: 'Supremo Tribunal Federal: notícias',
      url: 'https://portal.stf.jus.br/noticias/',
    },
  ],
} as const satisfies NewsDocument;
