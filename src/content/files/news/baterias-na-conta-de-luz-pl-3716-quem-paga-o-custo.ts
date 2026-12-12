import type { NewsDocument } from '../../types';

export const newsBateriasCustoContaDeLuz = {
  kind: 'news',
  slug: 'baterias-na-conta-de-luz-pl-3716-quem-paga-o-custo',
  title:
    'Baterias na conta de luz: projeto na Câmara pode dividir o custo com os consumidores',
  description:
    'PL 3.716/2026 espera votação no plenário da Câmara e pode passar aos consumidores o custo das baterias, que hoje a lei cobra só das geradoras.',
  category: 'economia',
  coverImage: {
    src: '/images/news/baterias-na-conta-de-luz-pl-3716-quem-paga-o-custo.jpg',
    alt: 'Ilustração com conta de luz, baterias, lâmpada e calendário de dezembro de 2026.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'sara-souza',
  publishedAt: '2026-12-12',
  updatedAt: '2026-12-12',
  tags: ['energia', 'conta-de-luz', 'aneel', 'camara', 'economia'],
  featuredCalculators: ['porcentagem'],
  highlights: [
    {
      value: 'PL 3.716',
      label: 'Projeto que muda quem paga',
      note: 'Em urgência no plenário da Câmara.',
    },
    {
      value: '2.997 MW',
      label: 'Baterias contratadas em leilão',
      note: 'Em 93 projetos, nos dias 2 e 4/12.',
    },
    {
      value: 'R$ 20,4 bi',
      label: 'Investimento previsto',
      note: 'Estimativa divulgada pela Aneel.',
    },
    {
      value: '1/8/2028',
      label: 'Início previsto do fornecimento',
      note: 'Contratos de 15 anos.',
    },
  ],
  sections: [
    {
      heading: 'O que pode mudar na cobrança',
      paragraphs: [
        'O plenário da Câmara dos Deputados tem na fila o Projeto de Lei 3.716/2026, que muda quem paga pelas grandes baterias ligadas ao sistema elétrico. Pela regra em vigor, criada pela Lei 15.269/2025, o custo de contratar esse armazenamento fica com as empresas geradoras de energia. O projeto revoga esse trecho.',
        'Sem ele, passa a valer a regra geral da chamada reserva de capacidade, cujo custo é rateado também entre os consumidores, tanto os atendidos por distribuidora quanto os do mercado livre e quem produz a própria energia para uso próprio. Na prática, uma parcela da despesa pode chegar à conta de luz.',
        'O texto é de autoria do deputado Arnaldo Jardim (Cidadania-SP) e tem como relator o deputado Danilo Forte (PP-CE). A urgência foi aprovada em 13/10, o que permite levar a proposta direto ao plenário. O projeto apareceu na pauta de várias sessões entre 2/12 e 11/12, mas a votação não aconteceu.',
        'Nada muda por enquanto. Para virar lei, o texto precisa passar pela Câmara e pelo Senado e depois ser sancionado. As fontes consultadas não trazem estimativa oficial de quanto a mudança pesaria na fatura de cada família.',
      ],
      table: {
        caption: 'Como é hoje e o que o projeto propõe',
        columns: ['Ponto', 'Regra em vigor', 'Com o projeto'],
        rows: [
          [
            'Quem paga as baterias',
            'Empresas geradoras',
            'Rateio que inclui consumidores',
          ],
          ['Base legal', 'Lei 15.269/2025', 'PL 3.716/2026'],
          ['Situação', 'Vale desde 2025', 'Aguarda voto na Câmara'],
        ],
      },
    },
    {
      heading: 'Os leilões que já aconteceram',
      image: {
        src: '/images/news/baterias-na-conta-de-luz-pl-3716-quem-paga-o-custo-detalhe.jpg',
        alt: 'Detalhe ilustrado de uma conta de luz com os itens do debate sobre as baterias.',
        caption:
          'A discussão é sobre como o custo do armazenamento será repartido.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'A Agência Nacional de Energia Elétrica (Aneel) fez os dois primeiros leilões de baterias em 2/12 e 4/12. Juntos, contrataram 2.997 megawatts em 93 projetos de dez estados, com investimento previsto de R$ 20,4 bilhões.',
        'Os preços ficaram, em média, 53,50% abaixo do teto. Segundo a agência, a disputa gera uma economia estimada de R$ 45 bilhões para os consumidores. O fornecimento está previsto para começar em 1º de agosto de 2028, em contratos de 15 anos, e o resultado ainda depende da habilitação das empresas.',
        'Uma conta de ordem de grandeza ajuda a entender o tamanho da despesa. No segundo leilão, o preço médio foi de R$ 738,17 mil por megawatt ao ano. Para 824 megawatts, a multiplicação dá cerca de R$ 608 milhões por ano. É um cálculo aproximado, feito a partir dos dados do leilão, e não representa o valor que vai aparecer na fatura de cada consumidor.',
        'As baterias guardam energia quando há sobra, como no meio do dia com muito sol, e devolvem em horários de maior consumo, como o começo da noite.',
      ],
    },
    {
      heading: 'O que mais está no parecer e o que dizem os lados',
      paragraphs: [
        'O parecer apresentado em 2/12 estende a nova divisão de custos também aos leilões já realizados ou com edital publicado antes da futura lei. Ele ainda amplia a compensação a usinas que são obrigadas a reduzir a geração por sobra de energia e altera regras do Redata, o regime de incentivo a centros de dados.',
        'O relator sustenta que o consumidor pagaria pelas baterias de qualquer forma, porque o custo seria embutido no preço da energia. Ele admitiu que a compensação às usinas pode aumentar encargos e disse estar aberto a negociar trechos do texto.',
        'A associação das geradoras eólicas apoia a mudança e foi à Justiça contra a cobrança exclusiva das geradoras. Associações de distribuidoras e de consumidores resistem ao rateio. O governo escalou um ministro para negociar o projeto com a presidência da Câmara.',
      ],
    },
    {
      heading: 'O que acompanhar e o que fazer agora',
      paragraphs: [
        'A Câmara tem sessões previstas de 14/12 a 17/12, na reta final antes do recesso, e o projeto pode voltar à pauta. Não há garantia de votação. O texto também pode mudar no plenário, por emendas e destaques.',
        'Para quem paga a conta, não há nenhuma providência a tomar: não existe cadastro, pedido ou prazo ligado a essa proposta. Vale desconfiar de mensagens que cobrem taxa de bateria ou ofereçam desconto em troca de dados pessoais.',
        'Se quiser reduzir a fatura desde já, compare o consumo em quilowatt-hora dos últimos meses e revise o uso de chuveiro elétrico, ar-condicionado e geladeira, que costumam pesar no total. Quem gasta R$ 300 por mês e corta 10% do consumo economiza cerca de R$ 30, considerando que impostos e taxas fixas podem alterar o resultado.',
      ],
    },
  ],
  faq: [
    {
      question: 'Minha conta de luz já vai subir por causa das baterias?',
      answer:
        'Não. O projeto ainda não foi votado, e o fornecimento contratado nos leilões só está previsto para começar em 1º de agosto de 2028.',
    },
    {
      question: 'Quem paga hoje pelas baterias?',
      answer:
        'Pela Lei 15.269/2025, o custo da contratação fica com as geradoras de energia. O PL 3.716/2026 propõe revogar essa regra.',
    },
    {
      question: 'Quanto o consumidor pagaria a mais?',
      answer:
        'Não há estimativa oficial nas fontes consultadas. O valor dependeria do texto aprovado e da forma de rateio.',
    },
  ],
  sources: [
    {
      label: 'Câmara dos Deputados: tramitação do PL 3.716/2026',
      url: 'https://www.camara.leg.br/proposicoesWeb/fichadetramitacao?idProposicao=2639692',
    },
    {
      label: 'Aneel: resultado do segundo leilão de baterias',
      url: 'https://www.gov.br/aneel/pt-br/assuntos/noticias/2026/leilao-de-baterias-realizado-hoje-contrata-824-mw-em-baterias-e-preve-r-5-51-bilhoes-em-investimentos',
    },
    {
      label: 'Agência iNFRA: parecer do projeto das baterias',
      url: 'https://agenciainfra.com/blog/parecer-do-pl-das-baterias-amplia-compensacao-por-curtailment-e-muda-redata/',
    },
    {
      label: 'Agência iNFRA: o que o relator diz sobre o texto',
      url: 'https://agenciainfra.com/blog/relator-do-pl-das-baterias-admite-que-pode-mudar-trecho-sobre-data-centers/',
    },
    {
      label: 'Canal Solar: votação do custeio das baterias e posições do setor',
      url: 'https://canalsolar.com.br/votacao-pl-custeio-baterias-ficar-proxima-semana/',
    },
  ],
} as const satisfies NewsDocument;
