import type { NewsDocument } from '../../types';

export const newsPacoteFiscalCamaraAprova = {
  kind: 'news',
  slug: 'camara-aprova-pacote-fiscal-ir-5-lci-lca-big-techs-vai-ao-senado',
  title:
    'Câmara aprova pacote fiscal com IR de 5% em LCI e LCA e taxa sobre big techs; texto vai ao Senado',
  description:
    'PL 6.155 passou na Câmara em 9/12: LCI e LCA novas pagam 5% de IR, bancos têm CSLL de 25% e big techs ganham contribuição de 5%.',
  category: 'economia',
  coverImage: {
    src: '/images/news/camara-aprova-pacote-fiscal-ir-5-lci-lca-big-techs-vai-ao-senado.jpg',
    alt: 'Ilustração com o resumo do projeto aprovado: IR de 5% em LCI e LCA, 5% para big techs e CSLL de 25% para bancos.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'sara-souza',
  publishedAt: '2026-12-10',
  updatedAt: '2026-12-10',
  tags: ['pacote-fiscal', 'impostos', 'lci-lca', 'bancos', 'camara'],
  featuredCalculators: ['lci-lca', 'cdb-liquido', 'porcentagem'],
  highlights: [
    {
      value: '361 a 122',
      label: 'Placar na Câmara em 9/12',
      note: 'Texto-base, com 2 abstenções.',
    },
    {
      value: '5%',
      label: 'IR sobre LCI e LCA novas',
      note: 'Para pessoas físicas, se virar lei.',
    },
    {
      value: '25%',
      label: 'CSLL dos bancos',
      note: 'Hoje é de 20%. Começa em abril de 2027.',
    },
    {
      value: '31/12/2026',
      label: 'Corte da isenção',
      note: 'Títulos emitidos até lá seguem isentos.',
    },
  ],
  sections: [
    {
      heading: 'O que a Câmara aprovou na noite de 9/12',
      paragraphs: [
        'A Câmara dos Deputados aprovou em 9 de dezembro o PL 6.155/2026, parte do segundo pacote fiscal do governo. O texto-base recebeu 361 votos favoráveis e 122 contrários, com 2 abstenções. O projeto é do deputado Paulo Pimenta (PT-RS), líder do governo, e passou na versão do relator, deputado Claudio Cajado (PP-BA).',
        'A aprovação na Câmara não encerra o processo. O texto seguiu para o Senado, que pode confirmar, alterar ou rejeitar os pontos. Só depois vêm a sanção presidencial e a publicação da lei. Até lá, nenhuma alíquota muda.',
        'Desde o parecer apresentado ao longo de 9 de dezembro, a mudança mais visível no plenário foi a retirada do trecho que liberava a venda de cigarros eletrônicos, derrubado por um destaque. O destaque que tentava acabar com o imposto sobre LCI e LCA foi rejeitado.',
      ],
    },
    {
      heading: 'LCI e LCA: quem passa a pagar Imposto de Renda',
      image: {
        src: '/images/news/camara-aprova-pacote-fiscal-ir-5-lci-lca-big-techs-vai-ao-senado-detalhe.jpg',
        alt: 'Detalhe do resumo do PL 6.155: IR de 5% em LCI e LCA, big techs, CSLL dos bancos e Senado como próxima etapa.',
        caption:
          'Pontos aprovados pela Câmara em 9 de dezembro de 2026, em ilustração do PortalFina. O Senado ainda pode mudar o texto.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'Pelo texto aprovado, pessoas físicas passam a pagar 5% de Imposto de Renda, retido na fonte, sobre os rendimentos de letras imobiliárias e do agronegócio que hoje são isentas, como LCI, LCA e LIG.',
        'Há um corte de data importante: os títulos emitidos e integralizados até 31 de dezembro de 2026 continuam isentos, mesmo que sejam vendidos depois a outro investidor no mercado secundário. A cobrança atinge as emissões novas.',
        'Faça a conta com um exemplo, com rendimento escolhido só para a simulação. Uma LCA nova que renda R$ 4.000 no período teria R$ 200 de imposto, e o investidor ficaria com R$ 3.800. Um CDB com o mesmo ganho de R$ 4.000, resgatado entre 361 e 720 dias, paga 17,5%, ou R$ 700, e deixa R$ 3.300. A comparação real depende da taxa que cada banco oferece.',
      ],
      table: {
        caption:
          'Ganho bruto de R$ 4.000 em uma aplicação de mais de um ano, se o projeto virar lei',
        columns: ['Aplicação', 'Imposto', 'Ganho líquido'],
        rows: [
          ['LCI ou LCA emitida até 31/12/2026', 'Isenta', 'R$ 4.000'],
          ['LCI ou LCA nova', 'R$ 200', 'R$ 3.800'],
          ['CDB (alíquota de 17,5%)', 'R$ 700', 'R$ 3.300'],
        ],
      },
    },
    {
      heading: 'Big techs, bancos e Sistema S',
      paragraphs: [
        'O projeto cria a Cide-Digital, contribuição de 5% sobre a receita bruta de grandes empresas de tecnologia no país. Segundo a Agência Câmara, a cobrança começa em abril de 2027 e alcança grupos com receita global de pelo menos 750 milhões de euros e receita de ao menos R$ 100 milhões no Brasil. A Receita Federal vai divulgar a lista de quem se enquadra.',
        'Para os bancos, a Contribuição Social sobre o Lucro Líquido (CSLL) sobe de 20% para 25%, também a partir de abril de 2027. Em uma conta simples, cada R$ 1 milhão de base de cálculo passaria a recolher R$ 250 mil, R$ 50 mil a mais.',
        'Outra mudança aumenta de 3,5% para 7% a parcela que a Receita retém para arrecadar as contribuições do Sistema S, que reúne entidades como Sesi, Senai e Sesc. O relator também incorporou ao projeto a MP 1.399/2026, que trata do Imposto Seletivo.',
        'Ficou de fora a cobrança do imposto mínimo de 10% sobre a renda de produtores rurais que ganham mais de R$ 600 mil por ano, retirada pelo próprio relator antes da votação.',
      ],
    },
    {
      heading: 'O que o leitor deve fazer agora',
      paragraphs: [
        'Quem tem salário, poupança ou conta corrente não passa a pagar nada direto por causa do projeto. A tabela mensal do Imposto de Renda não foi alterada. O efeito mais próximo do bolso é para quem investe em LCI, LCA e papéis parecidos.',
        'Quem pensa em comprar esses títulos antes do fim do ano deve olhar três pontos: a taxa oferecida, o prazo de carência e se o dinheiro pode mesmo ficar parado. Reserva de emergência não deve ficar presa em papel sem resgate. A isenção sozinha não compensa uma taxa baixa.',
        'O próximo passo é a votação no Senado. Vale acompanhar se os senadores mantêm a data de corte de 31 de dezembro e as alíquotas, porque qualquer mudança no mérito pode fazer o texto voltar à Câmara. A proposta de emenda à Constituição com limites para os gastos é um texto separado, que tramita no Senado.',
      ],
    },
  ],
  faq: [
    {
      question: 'O IR de 5% em LCI e LCA já está valendo?',
      answer:
        'Não. A Câmara aprovou o projeto, mas ele ainda precisa passar pelo Senado e ser sancionado.',
    },
    {
      question: 'Quem já tem LCI ou LCA vai pagar imposto?',
      answer:
        'Pelo texto aprovado, não. Títulos emitidos e integralizados até 31 de dezembro de 2026 continuam isentos.',
    },
    {
      question: 'A isenção do Imposto de Renda para salários muda?',
      answer: 'Não. O projeto não mexe na tabela mensal do Imposto de Renda.',
    },
  ],
  sources: [
    {
      label:
        'Agência Câmara: Câmara aprova projeto do ajuste fiscal que taxa big techs',
      url: 'https://www.camara.leg.br/noticias/1328054-camara-aprova-projeto-do-ajuste-fiscal-que-taxa-big-techs-e-rejeita-liberacao-de-cigarros-eletronicos',
    },
    {
      label:
        'Agência Senado: aprovado na Câmara, projeto com medidas fiscais chega ao Senado',
      url: 'https://www12.senado.leg.br/noticias/materias/2026/12/10/aprovado-na-camara-projeto-com-medidas-fiscais-chega-ao-senado',
    },
    {
      label:
        'Agência Brasil: Câmara aprova projeto de pacote fiscal do governo',
      url: 'https://agenciabrasil.ebc.com.br/politica/noticia/2026-12/camara-aprova-projeto-de-pacote-fiscal-do-governo',
    },
  ],
} as const satisfies NewsDocument;
