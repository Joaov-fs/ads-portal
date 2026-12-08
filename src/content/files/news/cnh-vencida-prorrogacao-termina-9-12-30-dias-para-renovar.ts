import type { NewsDocument } from '../../types';

export const newsCnhVencidaProrrogacaoTermina912 = {
  kind: 'news',
  slug: 'cnh-vencida-prorrogacao-termina-9-12-30-dias-para-renovar',
  title:
    'CNH vencida: prorrogação acaba em 9/12 e começa o prazo de 30 dias para renovar',
  description:
    'Habilitações vencidas entre 5/6 e 8/12 valem só até 9/12. Depois há 30 dias para renovar. Veja quem entra na regra e o valor da multa.',
  category: 'brasil',
  coverImage: {
    src: '/images/news/cnh-vencida-prorrogacao-termina-9-12-30-dias-para-renovar.jpg',
    alt: 'Carteira de habilitação genérica, calendário de dezembro com o dia 9 marcado, chaves e documento com os prazos da prorrogação.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'thales-xavier',
  publishedAt: '2026-12-08',
  updatedAt: '2026-12-08',
  tags: ['cnh', 'transito', 'detran', 'prazos', 'multa'],
  featuredCalculators: ['contador-de-dias'],
  highlights: [
    {
      value: '9/12',
      label: 'Fim da prorrogação da CNH',
      note: 'Vale para vencimentos de 5/6 a 8/12/2026.',
    },
    {
      value: '30 dias',
      label: 'Prazo para renovar depois',
      note: 'Tolerância prevista no Código de Trânsito.',
    },
    {
      value: 'R$ 293,47',
      label: 'Multa por CNH vencida há mais de 30 dias',
      note: 'Infração gravíssima, com 7 pontos.',
    },
  ],
  sections: [
    {
      heading: 'O que termina em 9 de dezembro',
      paragraphs: [
        'A validade extra concedida a motoristas com habilitação vencida chega ao fim na quarta-feira, 9 de dezembro de 2026. A Deliberação 279 do Conselho Nacional de Trânsito (Contran), de 9 de setembro, manteve válidas até essa data as habilitações com vencimento entre 5 de junho e 8 de dezembro de 2026.',
        'A regra alcança a Carteira Nacional de Habilitação (CNH) e a Autorização para Conduzir Ciclomotor (ACC). A extensão foi automática: ninguém precisou pedir, pagar taxa ou emitir um documento novo. O que conta é a data de validade impressa na habilitação.',
        'Ficam de fora os condutores com o direito de dirigir suspenso ou cassado. A prorrogação também não muda os prazos do exame toxicológico, segundo o Detran de Minas Gerais. Quem dirige nas categorias C, D ou E precisa conferir essa data separadamente.',
      ],
    },
    {
      heading: 'O que acontece depois de 9/12',
      image: {
        src: '/images/news/cnh-vencida-prorrogacao-termina-9-12-30-dias-para-renovar-detalhe.jpg',
        alt: 'Detalhe do documento com o intervalo de vencimentos alcançado e a data final de 9 de dezembro.',
        caption: 'A data impressa na habilitação mostra se a regra se aplica.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'O fim da prorrogação não gera multa no dia seguinte. A partir daí vale a tolerância de 30 dias que o Código de Trânsito Brasileiro dá para renovar a habilitação vencida. Contando 30 dias corridos depois de 9 de dezembro, o prazo vai até 8 de janeiro de 2027.',
        'Essa janela cai em um período com Natal, Ano Novo e férias, quando a agenda de clínicas e postos de atendimento pode ficar apertada. Quem pretende viajar de carro no fim do ano faz melhor em marcar o exame agora, sem deixar para a primeira semana de janeiro.',
        'Atenção a quem está fora do intervalo. Se a sua CNH venceu antes de 5 de junho de 2026, a prorrogação nunca se aplicou, e a tolerância de 30 dias já passou. Se ela vence de 9 de dezembro em diante, segue a regra comum: 30 dias contados da data de validade.',
      ],
      table: {
        caption: 'Qual é a sua situação',
        columns: ['Vencimento impresso', 'O que vale'],
        rows: [
          ['Antes de 5/6/2026', 'Sem prorrogação, renove antes de dirigir'],
          ['De 5/6 a 8/12/2026', 'Válida até 9/12, depois 30 dias'],
          ['A partir de 9/12/2026', 'Regra comum: 30 dias após o vencimento'],
        ],
      },
    },
    {
      heading: 'Quanto custa perder o prazo: a conta',
      paragraphs: [
        'Dirigir com a CNH vencida há mais de 30 dias é infração gravíssima, prevista no artigo 162, inciso V, do Código de Trânsito. A multa é de R$ 293,47, com 7 pontos na habilitação, e o veículo fica retido até aparecer um condutor habilitado.',
        'Um exemplo: um motorista que usa o carro para trabalhar, deixa o prazo passar e é parado em uma blitz em 12 de janeiro paga os R$ 293,47 e ainda precisa chamar alguém para levar o veículo. Se essa segunda pessoa gastar R$ 40 de transporte para chegar até o local, a conta já vai a R$ 333,47, antes de qualquer custo da própria renovação.',
        'O valor da renovação, com taxa e exames, muda de um estado para outro. Consulte a tabela do Detran do seu estado antes de pagar e desconfie de sites ou mensagens que oferecem renovação com desconto por Pix para uma pessoa física.',
      ],
    },
    {
      heading: 'Como renovar',
      paragraphs: [
        'O pedido é feito no Detran do estado de registro da habilitação, pelo site, aplicativo ou posto de atendimento. O motorista paga as taxas, agenda o exame de aptidão física e mental em clínica credenciada e acompanha a emissão. Quem exerce atividade remunerada ao volante também passa por avaliação psicológica.',
        'O prazo de validade da nova habilitação depende da idade: em regra, até 10 anos para quem tem menos de 50, até 5 anos dos 50 aos 69 e até 3 anos a partir dos 70. O médico pode reduzir esse período conforme a condição de saúde.',
        'Antes de sair de casa, abra o documento no aplicativo CNH do Brasil ou confira o cartão físico e anote a data de validade. Use o contador de dias do PortalFina para saber quanto falta para o fim da sua tolerância.',
      ],
    },
  ],
  faq: [
    {
      question:
        'Minha CNH venceu em agosto de 2026. Posso dirigir em dezembro?',
      answer:
        'Sim, se o direito de dirigir não estiver suspenso ou cassado. Ela vale até 9 de dezembro e, depois, há 30 dias para renovar, o que leva a 8 de janeiro de 2027 na contagem corrida.',
    },
    {
      question: 'Preciso pedir a prorrogação ou imprimir outro documento?',
      answer:
        'Não. A extensão da Deliberação 279 do Contran é automática e vale também na fiscalização.',
    },
    {
      question: 'A CNH que venceu em maio de 2026 entra na regra?',
      answer:
        'Não. A prorrogação alcança só vencimentos entre 5 de junho e 8 de dezembro de 2026.',
    },
  ],
  sources: [
    {
      label: 'Contran: Deliberação 279, de 9 de setembro de 2026',
      url: 'https://www.gov.br/transportes/pt-br/assuntos/transito/conteudo-contran/deliberacoes/deliberacao2792026.pdf',
    },
    {
      label:
        'Agência Brasil: CNH vencida entre junho e setembro tem validade extra até dezembro',
      url: 'https://agenciabrasil.ebc.com.br/geral/noticia/2026-09/cnh-vencida-entre-junho-e-setembro-tem-validade-extra-ate-dezembro',
    },
    {
      label:
        'Agência Minas: Detran-MG orienta motoristas sobre a prorrogação excepcional',
      url: 'https://www.agenciaminas.mg.gov.br/noticia/cnh-detran-mg-orienta-motoristas-sobre-prorrogacao-excepcional-da-validade',
    },
    {
      label: 'Planalto: Código de Trânsito Brasileiro (Lei 9.503/1997)',
      url: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm',
    },
  ],
} as const satisfies NewsDocument;
