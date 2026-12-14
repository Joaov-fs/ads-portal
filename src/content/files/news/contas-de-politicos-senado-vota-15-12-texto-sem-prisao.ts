import type { NewsDocument } from '../../types';

export const newsContasPoliticos15DezembroSemPrisao = {
  kind: 'news',
  slug: 'contas-de-politicos-senado-vota-15-12-texto-sem-prisao',
  title:
    'Conta para políticos: Senado vota em 15/12 texto sem prisão e com multa de R$ 10 mil por dia',
  description:
    'Novo texto do PL 2.720/2023 retira a pena de prisão, dá 5 dias úteis para o banco justificar a recusa e prevê multa diária de R$ 10 mil.',
  category: 'politica',
  coverImage: {
    src: '/images/news/contas-de-politicos-senado-vota-15-12-texto-sem-prisao.jpg',
    alt: 'Ilustração com projeto de lei, calendário com o dia 15/12 marcado, cartões bancários e caneta.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'sara-souza',
  publishedAt: '2026-12-14',
  updatedAt: '2026-12-14',
  tags: ['senado', 'bancos', 'credito', 'projeto-de-lei', 'politica'],
  featuredCalculators: ['contador-de-dias', 'porcentagem'],
  highlights: [
    {
      value: '15/12',
      label: 'Votação no plenário do Senado',
      note: 'Sessão a partir das 14h.',
    },
    {
      value: 'R$ 10 mil',
      label: 'Multa diária possível ao banco',
      note: 'Por descumprimento dos prazos.',
    },
    {
      value: '5 dias úteis',
      label: 'Prazo para justificar a recusa',
    },
  ],
  sections: [
    {
      heading: 'O que mudou no texto desde a última data',
      paragraphs: [
        'O plenário do Senado tem na pauta de 15/12, a partir das 14h, o Projeto de Lei 2.720/2023, da deputada Dani Cunha (União-RJ), já aprovado pela Câmara. O item estava previsto para 8/12, mas a votação foi adiada a pedido de senadores que discordavam de partes do texto.',
        'O relator, senador Cid Gomes (PSB-CE), apresentou um novo parecer, na forma de substitutivo. A principal mudança é a retirada do crime e da pena de prisão para representantes de bancos. Ficam apenas punições administrativas às instituições. A versão anterior noticiada pelo portal previa de 2 a 4 anos de reclusão.',
        'O substitutivo também deixa de fora da proteção as pessoas investigadas ou que respondem a processo judicial sem condenação definitiva. Passam a ser alcançados as pessoas politicamente expostas, seus familiares, colaboradores próximos e as empresas que controlam.',
      ],
    },
    {
      heading: 'Quais são os prazos e a multa',
      image: {
        src: '/images/news/contas-de-politicos-senado-vota-15-12-texto-sem-prisao-detalhe.jpg',
        alt: 'Detalhe da ilustração com o projeto de lei e os prazos previstos.',
        caption: 'Prazos previstos no substitutivo em votação.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'A regra central impede o banco de negar abertura ou manutenção de conta, ou concessão de crédito, apenas porque o cliente é uma pessoa politicamente exposta. A expressão reúne ocupantes de cargos e funções públicas de destaque, como políticos e autoridades dos três Poderes.',
        'Em caso de recusa, a instituição teria até 5 dias úteis para entregar uma justificativa por escrito, técnica e objetiva. O cliente poderia recorrer em 30 dias úteis, e outra instância do banco teria 15 dias úteis para analisar o recurso. O descumprimento dos prazos poderá resultar em multa diária de R$ 10 mil.',
        'Como exemplo, um atraso de 4 dias na entrega da justificativa, com a multa aplicada em todos eles, somaria R$ 40 mil. Em 10 dias, seriam R$ 100 mil. A conta apenas ilustra o valor diário, e a aplicação dependeria das regras de fiscalização.',
      ],
      table: {
        caption: 'Prazos do substitutivo',
        columns: ['Etapa', 'Quem cumpre', 'Prazo'],
        rows: [
          ['Justificar a recusa por escrito', 'Banco', '5 dias úteis'],
          ['Apresentar recurso', 'Cliente', '30 dias úteis'],
          ['Analisar o recurso', 'Outra instância do banco', '15 dias úteis'],
        ],
      },
    },
    {
      heading: 'O banco ainda poderia recusar',
      paragraphs: [
        'Sim. O texto diz que não é discriminação a recusa baseada em uma avaliação individual de risco. Também não é discriminação adotar monitoramento e diligência reforçada exigidos pelas regras de combate à lavagem de dinheiro e ao financiamento do terrorismo.',
        'Na prática, o que o projeto proíbe é a negativa automática, ligada somente ao cargo ou ao parentesco. A instituição continuaria podendo analisar renda, histórico e risco de cada pedido, desde que consiga explicar a decisão.',
        'Para o cliente comum, que não se enquadra como pessoa politicamente exposta nem como familiar ou colaborador próximo, o projeto não cria novos prazos de justificativa ou de recurso. Quem tiver crédito negado continua com os direitos previstos nas regras de defesa do consumidor.',
      ],
    },
    {
      heading: 'O que acontece depois da votação',
      paragraphs: [
        'Nada muda antes de o projeto virar lei. Como o projeto veio da Câmara, mudanças feitas pelo Senado precisam voltar para nova análise dos deputados. Só depois o texto pode seguir para sanção ou veto do presidente da República.',
        'A votação também pode ser adiada outra vez, e os senadores ainda podem apresentar mudanças em plenário. O mais seguro é acompanhar o resultado da sessão antes de considerar qualquer ponto como aprovado.',
        'A mesma sessão tem outros itens na pauta, entre eles um projeto sobre as infraestruturas do sistema de pagamentos, o PL 2.926/2023, e um que trata de preferência para produtos nacionais em compras públicas, o PL 4.133/2023.',
      ],
    },
  ],
  faq: [
    {
      question: 'O banco vai ser obrigado a dar crédito a políticos?',
      answer:
        'Não. O texto permite a recusa baseada em análise individual de risco. O que ele proíbe é negar apenas pelo fato de a pessoa ser politicamente exposta.',
    },
    {
      question: 'A regra já está valendo?',
      answer:
        'Não. É um projeto de lei que ainda precisa ser votado no Senado e, com as mudanças, voltar à Câmara.',
    },
  ],
  sources: [
    {
      label:
        'Agência Senado: plenário vota sanção a bancos que recusarem contas de políticos',
      url: 'https://www12.senado.leg.br/noticias/materias/2026/12/14/plenario-vota-na-terca-sancao-a-bancos-que-recusarem-contas-de-politicos',
    },
    {
      label: 'Constituição Federal, artigo 65: tramitação entre as duas Casas',
      url: 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm',
    },
  ],
} as const satisfies NewsDocument;
