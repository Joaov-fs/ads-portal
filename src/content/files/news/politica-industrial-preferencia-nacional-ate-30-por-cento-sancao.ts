import type { NewsDocument } from '../../types';

export const newsPoliticaIndustrialPreferencia30 = {
  kind: 'news',
  slug: 'politica-industrial-preferencia-nacional-ate-30-por-cento-sancao',
  title:
    'Senado aprova política industrial: produto nacional pode ter preferência de até 30%',
  description:
    'PL 4.133/2023 vai à sanção e permite pagar mais por bens nacionais nas compras públicas. Veja a margem de 20% e 30% com exemplo em reais.',
  category: 'economia',
  coverImage: {
    src: '/images/news/politica-industrial-preferencia-nacional-ate-30-por-cento-sancao.jpg',
    alt: 'Ilustração com ficha do PL 4.133 mostrando margens de 20% e 30%, uma caixa, um edital e dinheiro.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'thales-xavier',
  publishedAt: '2026-12-16',
  updatedAt: '2026-12-16',
  tags: ['senado', 'industria', 'licitacoes', 'economia', 'pl-4133'],
  featuredCalculators: ['porcentagem'],
  highlights: [
    {
      value: 'até 30%',
      label: 'Margem de preferência',
      note: 'Para itens com tecnologia nacional ou sustentabilidade.',
    },
    {
      value: 'até 20%',
      label: 'Margem para bens e serviços nacionais',
      note: 'Regra geral de preferência.',
    },
    {
      value: '2 anos',
      label: 'Intervalo dos relatórios',
      note: 'Para avaliar a política.',
    },
  ],
  sections: [
    {
      heading: 'O que o Senado aprovou em 15/12',
      paragraphs: [
        'O plenário do Senado aprovou em 15/12 o Projeto de Lei 4.133/2023, que cria bases para a política industrial, de tecnologia, de inovação e de comércio exterior. O autor é o deputado Heitor Schuch (PSB-RS) e o relator no Senado, Flávio Arns (PSB-PR).',
        'O texto segue para sanção do presidente da República, que pode aprovar tudo ou vetar trechos. Portanto, as regras ainda não estão valendo. A matéria oficial do Senado não informa a data da sanção.',
        'A proposta muda a Lei de Licitações e as regras de concessões e parcerias público-privadas. O senador Rogerio Marinho (PL-RN) criticou o projeto no plenário e disse que ele repete fórmulas antigas.',
      ],
    },
    {
      heading: 'Como funciona a preferência nas compras públicas',
      image: {
        src: '/images/news/politica-industrial-preferencia-nacional-ate-30-por-cento-sancao-detalhe.jpg',
        alt: 'Detalhe da ficha ilustrada com as margens de até 20% e até 30% e o próximo passo, a sanção.',
        caption: 'As duas margens previstas no projeto.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'A margem de preferência permite que o poder público escolha uma proposta nacional mesmo com preço um pouco maior que o da estrangeira. O limite é de 20% para bens e serviços nacionais e de 30% para os que cumpram critérios de sustentabilidade ou de desenvolvimento tecnológico no país.',
        'Em um exemplo simplificado, se o melhor produto importado custa R$ 100, um nacional de até R$ 120 poderia ser escolhido com a margem de 20%. Com a margem de 30%, o preço poderia chegar a R$ 130. Em uma compra de R$ 1 milhão, a diferença máxima seria de R$ 200 mil ou R$ 300 mil.',
        'A margem é um teto, e não um acréscimo automático. A aplicação depende de ato do Poder Executivo. Em casos ligados a segurança nacional, ordem pública e setores estratégicos, editais podem exigir bens nacionais ou restringir a disputa a empresas brasileiras de capital nacional.',
      ],
      table: {
        caption: 'Preço máximo do item nacional frente a um importado',
        columns: ['Preço do importado', 'Margem de 20%', 'Margem de 30%'],
        rows: [
          ['R$ 100', 'R$ 120', 'R$ 130'],
          ['R$ 5.000', 'R$ 6.000', 'R$ 6.500'],
          ['R$ 1.000.000', 'R$ 1.200.000', 'R$ 1.300.000'],
        ],
      },
    },
    {
      heading: 'O que muda para empresas',
      paragraphs: [
        'Quem receber incentivos da política terá de cumprir contrapartidas e prestar contas pelo menos uma vez por ano. O descumprimento pode impedir o acesso a novos incentivos por um a três anos.',
        'Fornecedores que vendem ao governo devem acompanhar a regulamentação, porque ela vai indicar quais produtos e setores terão a margem. Guardar documentos que comprovem a origem da produção e o desenvolvimento no país pode ser útil para futuras disputas.',
        'O projeto também prevê respostas a medidas unilaterais de outros países, com restrições comerciais, financeiras ou tributárias, e análise prévia de operações de comércio exterior suspeitas de irregularidade.',
      ],
    },
    {
      heading: 'Como a política será acompanhada',
      paragraphs: [
        'A política industrial deverá ser apresentada no primeiro ano de cada governo e avaliada por relatórios a cada dois anos. Essa avaliação permite verificar se os incentivos geraram o resultado esperado.',
        'Para o cidadão, o efeito é indireto. Comprar de fabricantes nacionais pode estimular produção e emprego, mas também pode custar mais ao orçamento público quando a margem é usada. O resultado dependerá de quais itens forem escolhidos e da execução das regras.',
        'Os próximos passos são a sanção, com possíveis vetos, e a publicação dos atos do Executivo. Até lá, licitações seguem a legislação atual.',
      ],
    },
  ],
  faq: [
    {
      question: 'A preferência de 30% já está valendo?',
      answer:
        'Não. O projeto aguarda sanção e a aplicação das margens depende de ato do Poder Executivo.',
    },
    {
      question:
        'O governo terá de pagar sempre mais caro pelo produto nacional?',
      answer:
        'Não. Os percentuais são limites de preferência, e não um aumento obrigatório de preço.',
    },
  ],
  sources: [
    {
      label:
        'Agência Senado: medidas de apoio à indústria nacional seguem para sanção',
      url: 'https://www12.senado.leg.br/noticias/materias/2026/12/15/medidas-de-apoio-a-industria-nacional-seguem-para-sancao',
    },
    {
      label: 'Senado Federal: tramitação do PL 4.133/2023',
      url: 'https://www25.senado.leg.br/web/atividade/materias/-/materia/175231',
    },
  ],
} as const satisfies NewsDocument;
