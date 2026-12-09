import type { NewsDocument } from '../../types';

export const newsPacoteFiscalPl6155Urgencia = {
  kind: 'news',
  slug: 'pacote-fiscal-pl-6155-camara-aprova-urgencia-bancos-big-techs',
  title:
    'Pacote fiscal: Câmara aprova urgência para taxar mais bancos e big techs, com voto previsto para 9/12',
  description:
    'Urgência do PL 6.155/2026 passou por 318 a 153. Texto eleva a CSLL dos bancos a 25%, cria Cide de 5% para big techs e muda o IR mínimo.',
  category: 'economia',
  coverImage: {
    src: '/images/news/pacote-fiscal-pl-6155-camara-aprova-urgencia-bancos-big-techs.jpg',
    alt: 'Ilustração com o resumo do PL 6.155/2026: CSLL de 25% para bancos, Cide de 5% e IR mínimo.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'thales-xavier',
  publishedAt: '2026-12-08',
  updatedAt: '2026-12-08',
  tags: ['pacote-fiscal', 'impostos', 'bancos', 'imposto-de-renda', 'camara'],
  featuredCalculators: ['irrf', 'porcentagem'],
  highlights: [
    {
      value: '318 a 153',
      label: 'Placar da urgência na Câmara',
      note: 'Votação em 8/12, ainda sem o mérito.',
    },
    {
      value: '25%',
      label: 'CSLL proposta para os bancos',
      note: 'Hoje a alíquota é de 20%.',
    },
    {
      value: '5%',
      label: 'Cide proposta para big techs',
      note: 'Sobre a receita bruta obtida no Brasil.',
    },
    {
      value: 'R$ 18 bi',
      label: 'Receita nova estimada para 2027',
      note: 'Estimativa do governo para o projeto.',
    },
  ],
  sections: [
    {
      heading: 'O que a Câmara aprovou em 8/12',
      paragraphs: [
        'A Câmara dos Deputados aprovou em 8/12 o pedido de urgência para o PL 6.155/2026, parte do novo pacote fiscal do governo. O placar foi de 318 votos a 153. Com a urgência, o projeto pode ser votado direto no plenário, sem passar pelas comissões.',
        'O conteúdo ainda não foi aprovado. O presidente da Câmara, Hugo Motta, informou que a votação do projeto está prevista para 9/12. Depois disso, o texto precisa passar pelo Senado e pela sanção presidencial para virar lei.',
        'O autor é o líder do governo, deputado Paulo Pimenta (PT-RS), e o relator é o deputado Claudio Cajado (PP-BA). O relator pode apresentar mudanças no texto, por isso os percentuais abaixo são os da proposta e podem ser alterados.',
        'Desde a notícia anterior sobre o pacote, de 7/12, a novidade é que a parte de arrecadação ganhou número de projeto e rito acelerado. A proposta de emenda à Constituição com os limites de gastos é um texto separado, que começa pelo Senado.',
      ],
    },
    {
      heading: 'Quem paga mais se o texto passar',
      image: {
        src: '/images/news/pacote-fiscal-pl-6155-camara-aprova-urgencia-bancos-big-techs-detalhe.jpg',
        alt: 'Detalhe da ilustração com as medidas de arrecadação do PL 6.155/2026.',
        caption:
          'Medidas da proposta em 8/12/2026, em ilustração do PortalFina. O texto ainda pode mudar.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'A primeira medida aumenta de 20% para 25% a Contribuição Social sobre o Lucro Líquido (CSLL) cobrada dos bancos. Em uma conta simples, sobre cada R$ 1 milhão de base de cálculo, a contribuição passaria de R$ 200 mil para R$ 250 mil, uma diferença de R$ 50 mil.',
        'A segunda cria uma Contribuição de Intervenção no Domínio Econômico, chamada de Cide Digital, de 5% sobre a receita bruta obtida no Brasil por grandes empresas de tecnologia. O alvo são grupos com receita global de pelo menos R$ 3 bilhões. Sobre R$ 100 milhões de receita no país, 5% equivalem a R$ 5 milhões.',
        'A terceira coloca a parcela isenta da atividade rural na base do Imposto de Renda mínimo de pessoas físicas com rendimentos acima de R$ 600 mil por ano. O texto também permite que bancos transformem perdas com calotes ainda não deduzidas em créditos para abater tributos.',
      ],
      table: {
        caption: 'Principais pontos do PL 6.155/2026 como proposto',
        columns: ['Medida', 'Como é hoje', 'Como ficaria'],
        rows: [
          ['CSLL dos bancos', '20%', '25%'],
          ['Big techs', 'Sem essa Cide', 'Cide de 5% no Brasil'],
          [
            'Renda rural isenta',
            'Fora do IR mínimo',
            'Entra na base acima de R$ 600 mil',
          ],
          ['Situação', 'Urgência aprovada', 'Falta votar o mérito'],
        ],
      },
    },
    {
      heading: 'Muda o imposto de quem ganha salário?',
      paragraphs: [
        'O projeto não altera a tabela mensal do Imposto de Renda nem a faixa de isenção de quem recebe salário. O trecho sobre pessoa física atinge apenas quem passa de R$ 600 mil por ano, o que equivale a uma média de R$ 50 mil por mês.',
        'Pela regra do IR mínimo criada pela Lei 15.270/2025, a alíquota mínima sobe de zero, em R$ 600 mil por ano, até 10%, a partir de R$ 1,2 milhão. O imposto já pago é descontado dessa conta.',
        'Exemplo: uma pessoa com R$ 300 mil de rendimentos já considerados e R$ 600 mil de parcela rural isenta passaria a somar R$ 900 mil. Nesse patamar a alíquota mínima é de 5%, o que dá R$ 45 mil. Se ela já tiver recolhido R$ 25 mil de IR que a lei permite descontar, o complemento seria de R$ 20 mil.',
        'O líder do governo afirmou em 8/12 que não há um imposto novo sobre o agro, e sim IR sobre rendimentos elevados de qualquer origem. A frente parlamentar do setor agropecuário e a oposição criticam a proposta.',
      ],
    },
    {
      heading: 'O que acompanhar nos próximos dias',
      paragraphs: [
        'A votação do mérito está prevista para 9/12. Os pontos a observar são a alíquota dos bancos, a manutenção da Cide para big techs e a regra para a renda rural. O líder do governo declarou que admite ajustes, desde que o resultado fiscal seja mantido.',
        'Para contribuições como a CSLL, a Constituição exige um intervalo de 90 dias entre a publicação da lei e a cobrança da alíquota maior. Isso significa que, mesmo aprovado em dezembro, o aumento não seria cobrado imediatamente.',
        'Quem tem conta em banco ou usa serviços digitais não passa a pagar nenhum tributo direto por causa do projeto: os contribuintes da CSLL e da Cide são as empresas. Vale conferir a versão final antes de fazer planos, especialmente no caso de produtores rurais de renda alta.',
      ],
    },
  ],
  faq: [
    {
      question: 'O PL 6.155/2026 já foi aprovado?',
      answer:
        'Não. Em 8/12 a Câmara aprovou só a urgência. O mérito ainda precisa ser votado pelos deputados, depois pelo Senado e sancionado.',
    },
    {
      question: 'A isenção do IR para salários muda?',
      answer:
        'Não. A proposta não mexe na tabela mensal. O trecho de pessoa física vale para rendimentos acima de R$ 600 mil por ano.',
    },
    {
      question: 'Quanto o governo espera arrecadar?',
      answer:
        'A estimativa do governo para o projeto é de R$ 18 bilhões em novas receitas em 2027.',
    },
  ],
  sources: [
    {
      label:
        'Agência Câmara: deputados aprovam urgência para projeto do segundo pacote fiscal',
      url: 'https://www.camara.leg.br/noticias/1327439-deputados-aprovam-urgencia-para-projeto-do-segundo-pacote-fiscal-do-governo',
    },
    {
      label:
        'Agência Câmara: projeto de lei do novo pacote fiscal começa a tramitar',
      url: 'https://www.camara.leg.br/noticias/1327171-projeto-de-lei-do-novo-pacote-fiscal-do-governo-comeca-a-tramitar-na-camara',
    },
    {
      label: 'InfoMoney: urgência do PL do ajuste fiscal por 318 votos a 153',
      url: 'https://www.infomoney.com.br/politica/camara-aprova-urgencia-para-pl-do-ajuste-fiscal-por-318-votos-a-153/',
    },
    {
      label: 'Planalto: Lei 15.270/2025, Imposto de Renda mínimo',
      url: 'https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/lei/l15270.htm',
    },
  ],
} as const satisfies NewsDocument;
