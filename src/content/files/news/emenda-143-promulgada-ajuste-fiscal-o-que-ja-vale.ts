import type { NewsDocument } from '../../types';

export const newsEmenda143Promulgada = {
  kind: 'news',
  slug: 'emenda-143-promulgada-ajuste-fiscal-o-que-ja-vale',
  title:
    'Emenda 143 é promulgada: veja o que o ajuste fiscal muda e o que ainda depende de lei',
  description:
    'O Congresso promulgou em 11/12 a emenda do ajuste fiscal, com teto de 1,8% e cortes quando a dívida sobe. Veja o que ainda precisa de lei.',
  category: 'politica',
  coverImage: {
    src: '/images/news/emenda-143-promulgada-ajuste-fiscal-o-que-ja-vale.jpg',
    alt: 'Documento da Emenda Constitucional 143 ao lado de calendário de dezembro com o dia 11 marcado, carimbo e calculadora.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'sara-souza',
  publishedAt: '2026-12-12',
  updatedAt: '2026-12-12',
  tags: [
    'congresso',
    'ajuste-fiscal',
    'emenda-143',
    'orcamento',
    'precatorios',
  ],
  featuredCalculators: ['porcentagem'],
  highlights: [
    {
      value: 'EC 143',
      label: 'Número da emenda',
      note: 'Promulgada em 11/12/2026.',
    },
    {
      value: '1,8%',
      label: 'Teto de alta real da despesa',
      note: 'Quando a dívida cresce em relação ao PIB.',
    },
    {
      value: 'R$ 1 tri',
      label: 'Economia estimada em 10 anos',
      note: 'Estimativa do relator na Câmara.',
    },
  ],
  sections: [
    {
      heading: 'O que mudou desde a votação na Câmara',
      paragraphs: [
        'O Congresso Nacional promulgou em 11 de dezembro a Emenda Constitucional nº 143, de 2026, resultado da PEC 26/2026. Com isso, o texto deixou de ser proposta e passou a fazer parte da Constituição. Emendas não passam por sanção nem veto do presidente.',
        'Na notícia anterior, o PortalFina informou que a Câmara havia concluído o segundo turno e que a promulgação ainda não tinha data. Ela ocorreu no mesmo dia. O Senado havia aprovado o texto em 10/12, e os deputados retiraram três trechos vindos do Senado, entre eles o limite aos repasses da União aos fundos de estados e municípios e à complementação do Fundeb, o fundo da educação básica.',
        'O relator na Câmara, deputado Mauro Benevides Filho, estima impacto de até R$ 1 trilhão em dez anos. É uma projeção, que depende do comportamento das contas e das leis que ainda serão aprovadas.',
      ],
    },
    {
      heading: 'O que acontece quando a dívida sobe',
      image: {
        src: '/images/news/emenda-143-promulgada-ajuste-fiscal-o-que-ja-vale-detalhe.jpg',
        alt: 'Detalhe do documento da emenda com o teto de 1,8% e os percentuais de corte.',
        caption: 'Os principais percentuais da Emenda Constitucional 143.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'A emenda cria um gatilho: quando a dívida pública cresce em relação ao PIB, a soma do que o país produz, a despesa primária federal só pode crescer menos de 1,8% acima da inflação ao ano. Nessa situação também entram cortes em gastos específicos, calculados sobre o Orçamento de 2026 corrigido pela inflação.',
        'Um exemplo hipotético: se uma despesa de custeio administrativo tivesse R$ 100 milhões no Orçamento de 2026 e a correção pela inflação fosse de 5%, a base seria de R$ 105 milhões. Com o corte de 30%, o valor ficaria em R$ 73,5 milhões. Saúde e educação não entram nesse corte.',
      ],
      table: {
        caption: 'Cortes previstos quando o gatilho está ativo',
        columns: ['Despesa', 'Corte'],
        rows: [
          ['Custeio administrativo (fora saúde e educação)', '30%'],
          ['Fundo Eleitoral', '30%'],
          ['Benefícios tributários (há exceções constitucionais)', '20%'],
          ['Emendas parlamentares', '10%'],
        ],
      },
    },
    {
      heading: 'O que ainda depende de lei ou vem depois',
      paragraphs: [
        'Parte da emenda precisa de regulamentação. A Cide sobre grandes empresas de serviços digitais tem a alíquota definida depois, por lei, e não depende do gatilho da dívida. As doações de empresas a campanhas eleitorais, proibidas por decisão do Supremo Tribunal Federal em 2015, voltam a ser permitidas, mas as condições ainda serão fixadas por lei específica.',
        'Outras medidas têm data própria. A partir de 2027, pelo menos 8% dos recursos do Fundeb vão para a ampliação de matrículas em tempo integral. A cobrança do IPI continua até o Imposto Seletivo entrar em vigor. A emenda também limita novas vinculações de receita e pisos de gasto até 2030 e cria um programa contra fraudes em benefícios sociais e previdenciários.',
        'Nos precatórios, que são dívidas do poder público reconhecidas pela Justiça, o texto prevê revisão antes da inclusão no orçamento, no âmbito do Conselho Nacional de Justiça, e uma câmara de conciliação para os de alto valor, com possibilidade de desconto.',
      ],
    },
    {
      heading: 'E para o seu bolso',
      paragraphs: [
        'A emenda não fixa o valor de aposentadoria, benefício social, salário mínimo ou de qualquer tributo que o trabalhador pague direto. Ela limita o total das despesas, e o efeito sobre cada programa aparece nas leis e no Orçamento de cada ano.',
        'Quem tem precatório a receber deve acompanhar a regulamentação da conciliação: aceitar desconto é uma decisão que merece conta, comparando o valor oferecido com o total e o prazo previsto de pagamento. Servidores e pessoas que dependem de obras ou serviços federais devem acompanhar o Orçamento de 2027, ainda em análise no Congresso.',
      ],
    },
  ],
  faq: [
    {
      question: 'A emenda do ajuste fiscal já está valendo?',
      answer:
        'Sim, ela foi promulgada em 11/12/2026. Algumas partes dependem de leis posteriores ou começam em data própria, como a regra do Fundeb em 2027.',
    },
    {
      question: 'O salário mínimo muda por causa da emenda?',
      answer:
        'O texto promulgado não define o valor do salário mínimo nem de aposentadorias.',
    },
    {
      question: 'Saúde e educação sofrem o corte de 30%?',
      answer:
        'Não. O corte de 30% no custeio administrativo poupa essas duas áreas.',
    },
  ],
  sources: [
    {
      label:
        'Agência Senado: Congresso promulga emenda do ajuste, que pode render R$ 1 trilhão em 10 anos',
      url: 'https://www12.senado.leg.br/noticias/materias/2026/12/11/congresso-promulga-emenda-do-ajuste-que-pode-poupar-r-1-trilhao-em-10-anos',
    },
    {
      label:
        'Secretaria de Relações Institucionais: Congresso promulga a Emenda Constitucional 143',
      url: 'https://www.gov.br/sri/pt-br/noticias/congresso-nacional-promulga-emenda-constitucional-143-e-fortalece-a-governanca-fiscal-e-o-equilibrio-das-contas-publicas',
    },
    {
      label:
        'Câmara dos Deputados: PEC do ajuste fiscal aprovada em dois turnos é promulgada',
      url: 'https://www.camara.leg.br/noticias/1328732-camara-aprova-pec-do-ajuste-fiscal-em-dois-turnos-texto-foi-promulgado-nesta-sexta-feira',
    },
  ],
} as const satisfies NewsDocument;
