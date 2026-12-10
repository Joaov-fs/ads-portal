import type { NewsDocument } from '../../types';

export const newsSenadoPl6155VoltaCamara = {
  kind: 'news',
  slug: 'senado-aprova-big-techs-lci-lca-pl-6155-volta-a-camara',
  title:
    'Senado aprova taxa de big techs e IR de 5% em LCI e LCA, com mudanças; texto volta à Câmara',
  description:
    'Senado aprovou o PL 6.155 por 47 a 25 em 10/12. Veja o que mudou nas big techs, o IR em LCI e LCA, a CSLL dos bancos e por que ainda não é lei.',
  category: 'economia',
  coverImage: {
    src: '/images/news/senado-aprova-big-techs-lci-lca-pl-6155-volta-a-camara.jpg',
    alt: 'Documento do PL 6.155 com o placar de 47 a 25 no Senado, celular, cédula e calculadora.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'sara-souza',
  publishedAt: '2026-12-10',
  updatedAt: '2026-12-10',
  tags: ['pacote-fiscal', 'impostos', 'lci-lca', 'bancos', 'senado'],
  featuredCalculators: ['lci-lca', 'cdb-liquido', 'porcentagem'],
  highlights: [
    {
      value: '47 a 25',
      label: 'Placar no Senado em 10/12',
      note: 'Votação do texto principal.',
    },
    {
      value: '5%',
      label: 'IR sobre LCI, LCA, CRI e CRA',
      note: 'Para pessoas físicas, se virar lei.',
    },
    {
      value: 'R$ 18 bi',
      label: 'Arrecadação esperada em 2027',
      note: 'Estimativa do governo.',
    },
  ],
  sections: [
    {
      heading: 'O que o Senado aprovou em 10/12',
      paragraphs: [
        'O Senado aprovou em 10 de dezembro, por 47 votos a 25, o texto principal do PL 6.155/2026, projeto do pacote fiscal do governo que a Câmara dos Deputados havia aprovado na noite anterior.',
        'O relator, senador Renan Filho (MDB-AL), fez mudanças no conteúdo. Por isso, o projeto não segue direto para a sanção presidencial: ele volta para a Câmara, que precisa analisar o que os senadores alteraram. Também houve pedidos para votar trechos em separado, como pontos sobre o Sistema S.',
        'Enquanto os deputados não concluírem a análise e o presidente não sancionar o texto, nenhuma alíquota muda. No mesmo dia, o Senado aprovou ainda a proposta de emenda à Constituição com regras para os gastos públicos, que é um texto separado deste projeto.',
      ],
      table: {
        caption: 'Principais pontos do texto aprovado no Senado',
        columns: ['Tema', 'O que prevê'],
        rows: [
          ['LCI, CRI, LCA e CRA', 'IR de 5% para pessoas físicas'],
          ['Grandes plataformas digitais', 'Cide-Digital de 5%'],
          ['Lucro dos bancos', 'CSLL sobe de 20% para 25%'],
          ['Sistema S', 'Retenção da Receita passa de 3,5% para 7%'],
        ],
      },
    },
    {
      heading: 'LCI e LCA: quanto o imposto tira do rendimento',
      image: {
        src: '/images/news/senado-aprova-big-techs-lci-lca-pl-6155-volta-a-camara-detalhe.jpg',
        alt: 'Detalhe do documento com o placar no Senado, o IR de 5% e a CSLL de 25% para bancos.',
        caption:
          'Pontos do texto aprovado pelo Senado, em ilustração do PortalFina. A Câmara ainda vai analisar as mudanças.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'Letras de crédito imobiliário e do agronegócio (LCI e LCA) e certificados de recebíveis (CRI e CRA) são hoje isentos de Imposto de Renda para pessoas físicas. Pelo projeto, passam a ter alíquota de 5% sobre o rendimento.',
        'Os papéis antigos ficam protegidos, inclusive se forem negociados depois no mercado secundário. Sobre a data de corte há uma diferença nas informações publicadas: o resumo da página do Senado fala em títulos emitidos até o fim de 2026, e a Agência Brasil descreve a isenção para os emitidos até a publicação da lei. Antes de contar com a isenção em uma compra nova, vale conferir o texto final.',
        'Veja a conta em um exemplo, com rendimento escolhido só para a simulação. Se uma LCA nova render R$ 3.000, o imposto de 5% é de R$ 150 e o investidor fica com R$ 2.850. Um CDB com o mesmo ganho de R$ 3.000, resgatado depois de mais de dois anos, paga 15%, ou R$ 450, e deixa R$ 2.550. A comparação real depende da taxa oferecida por cada banco.',
      ],
      table: {
        caption: 'Ganho bruto de R$ 3.000, se o projeto virar lei',
        columns: ['Aplicação', 'Imposto', 'Ganho líquido'],
        rows: [
          ['LCI ou LCA antiga, protegida', 'Isenta', 'R$ 3.000'],
          ['LCI ou LCA nova', 'R$ 150', 'R$ 2.850'],
          ['CDB com mais de 2 anos', 'R$ 450', 'R$ 2.550'],
        ],
      },
    },
    {
      heading: 'O que mudou para big techs, aplicativos e bancos',
      paragraphs: [
        'A Cide-Digital é uma contribuição de 5% sobre a receita no Brasil de grandes empresas de serviços digitais, com faturamento global bilionário. Em marketplaces, a cobrança recai apenas sobre a remuneração da plataforma, e não sobre o dinheiro repassado ao vendedor ou prestador de serviço.',
        'Há desconto que pode reduzir a alíquota para 1,25% em atividades que empregam muita gente. A mudança feita no Senado permite usar também a essencialidade do serviço como critério, independentemente de haver emprego formal, o que pode alcançar aplicativos de entrega e de transporte. A definição do que é essencial fica para um regulamento do governo.',
        'Para os bancos, a Contribuição Social sobre o Lucro Líquido (CSLL) sobe de 20% para 25%. No texto votado pela Câmara, a nova alíquota e a Cide-Digital começam em abril de 2027. Em uma conta simples, cada R$ 1 milhão de base de cálculo passaria a recolher R$ 250 mil de CSLL, R$ 50 mil a mais.',
        'O projeto também incorpora as regras do Imposto Seletivo, cobrado sobre produtos como cigarros e bebidas, com aplicação a partir de 2 de fevereiro de 2027. A liberação dos cigarros eletrônicos ficou fora do texto.',
      ],
    },
    {
      heading: 'O que o leitor deve fazer agora',
      paragraphs: [
        'Salário, poupança e conta corrente não passam a pagar nada diretamente por causa do projeto, e a tabela mensal do Imposto de Renda não muda. O efeito mais próximo do bolso é para quem aplica em LCI, LCA e papéis parecidos.',
        'Quem pensa em comprar esses títulos antes do fim do ano deve comparar a taxa, o prazo de carência e a possibilidade de o dinheiro ficar parado. Reserva de emergência não deve ficar presa em um papel sem resgate. A isenção, sozinha, não compensa uma taxa baixa.',
        'Empresas de aplicativo podem repassar custos a preços ou taxas, mas o projeto não define nenhum reajuste. O próximo passo a acompanhar é a votação das mudanças na Câmara.',
      ],
    },
  ],
  faq: [
    {
      question: 'O IR de 5% em LCI e LCA já está valendo?',
      answer:
        'Não. O Senado mudou o projeto, que volta para a Câmara e depois depende de sanção.',
    },
    {
      question: 'Quem já tem LCI ou LCA vai passar a pagar imposto?',
      answer:
        'Pelo texto, os títulos já emitidos continuam isentos, mesmo se forem negociados depois.',
    },
    {
      question: 'A isenção do Imposto de Renda para salários muda?',
      answer: 'Não. O projeto não altera a tabela mensal do Imposto de Renda.',
    },
  ],
  sources: [
    {
      label:
        'Agência Brasil: Senado muda PL que taxa plataformas digitais e texto volta à Câmara',
      url: 'https://agenciabrasil.ebc.com.br/politica/noticia/2026-12/senado-muda-pl-que-taxa-plataformas-digitais-e-texto-voltara-camara',
    },
    {
      label: 'Senado Federal: tramitação do PL 6.155/2026',
      url: 'https://www25.senado.leg.br/web/atividade/materias/-/materia/176914',
    },
    {
      label:
        'Agência Senado: aprovado na Câmara, projeto com medidas fiscais chega ao Senado',
      url: 'https://www12.senado.leg.br/noticias/materias/2026/12/10/aprovado-na-camara-projeto-com-medidas-fiscais-chega-ao-senado',
    },
  ],
} as const satisfies NewsDocument;
