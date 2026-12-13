import type { NewsDocument } from '../../types';

export const newsDasMeiNovembroVence2112 = {
  kind: 'news',
  slug: 'das-mei-novembro-2026-vence-21-12-valores-e-multa',
  title:
    'DAS do MEI de novembro vence em 21/12: veja o valor e quanto custa pagar com atraso',
  description:
    'Como o dia 20 cai num domingo, o MEI tem até 21/12 para pagar a guia de novembro, de R$ 82,05 a R$ 87,05. Veja a multa por atraso.',
  category: 'financas',
  coverImage: {
    src: '/images/news/das-mei-novembro-2026-vence-21-12-valores-e-multa.jpg',
    alt: 'Documento com os valores do DAS do MEI, calendário de dezembro com o dia 21 marcado, celular e guia de pagamento.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'sara-souza',
  publishedAt: '2026-12-13',
  updatedAt: '2026-12-13',
  tags: ['mei', 'das-mei', 'imposto', 'inss', 'negocios', 'divida'],
  featuredCalculators: ['das-mei-atraso', 'das-limite-mei'],
  highlights: [
    {
      value: '21/12',
      label: 'Vencimento do DAS de novembro',
      note: 'O dia 20 cai num domingo.',
    },
    {
      value: 'R$ 86,05',
      label: 'Guia de quem presta serviços',
      note: 'INSS de R$ 81,05 mais R$ 5 de ISS.',
    },
    {
      value: '0,33% ao dia',
      label: 'Multa por atraso',
      note: 'Limitada a 20% do valor da guia.',
    },
  ],
  sections: [
    {
      heading: 'Por que o vencimento passa para 21/12',
      paragraphs: [
        'A guia mensal do microempreendedor individual, chamada DAS, vence no dia 20 do mês seguinte ao período de apuração. O manual do sistema de emissão da Receita Federal, o PGMEI, informa que, quando não há expediente bancário no dia 20, o pagamento pode ser feito até o dia útil imediatamente posterior.',
        'Em dezembro de 2026, o dia 20 é um domingo. Por isso, a guia referente a novembro pode ser paga até segunda-feira, 21/12, sem multa. A agenda tributária da Receita também lista para essa data o DAS do Simples Nacional referente a novembro.',
        'O prazo vale mesmo para quem não teve faturamento no mês. O valor do DAS-MEI é fixo e não depende das vendas, então a guia continua sendo devida enquanto o registro como MEI estiver ativo.',
      ],
    },
    {
      heading: 'Quanto pagar em novembro e como emitir a guia',
      image: {
        src: '/images/news/das-mei-novembro-2026-vence-21-12-valores-e-multa-detalhe.jpg',
        alt: 'Detalhe da lista de valores do DAS do MEI e do calendário com o dia 21 de dezembro marcado.',
        caption:
          'A guia de novembro pode ser paga sem multa até segunda-feira, 21/12.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'Em 2026, a parte do INSS no DAS é de R$ 81,05, o equivalente a 5% do salário mínimo de R$ 1.621. A esse valor se somam R$ 1 de ICMS para comércio e indústria, R$ 5 de ISS para serviços ou os dois, para quem exerce as duas atividades. O MEI Caminhoneiro tem valor próprio, maior que os da tabela.',
        'A guia pode ser gerada no PGMEI, no Portal do Empreendedor ou no aplicativo MEI. O Portal do Empreendedor informa que o pagamento pode ser feito por boleto, pelo banco, inclusive com Pix, ou por débito automático.',
        'Atenção ao débito automático: segundo o portal, a opção precisa ser incluída até o dia 10 para que a guia do mês anterior seja debitada. Quem não fez isso até 10/12 deve pagar a guia de novembro por outro meio e pode ativar o débito para os meses seguintes.',
      ],
      table: {
        caption: 'DAS-MEI de novembro de 2026',
        columns: ['Atividade', 'Composição', 'Valor'],
        rows: [
          ['Comércio ou indústria', 'R$ 81,05 + R$ 1,00', 'R$ 82,05'],
          ['Serviços', 'R$ 81,05 + R$ 5,00', 'R$ 86,05'],
          ['Comércio e serviços', 'R$ 81,05 + R$ 6,00', 'R$ 87,05'],
        ],
      },
    },
    {
      heading: 'Quanto custa pagar depois do dia 21',
      paragraphs: [
        'Depois do vencimento, é preciso emitir uma guia nova. A multa é de 0,33% por dia de atraso, limitada a 20%. Os juros seguem a taxa Selic acumulada a partir do mês seguinte ao vencimento, mais 1% no mês do pagamento.',
        'Exemplo para uma prestadora de serviços, com guia de R$ 86,05. Se ela pagar em 30/12, serão 9 dias de atraso: a multa é de 2,97%, ou R$ 2,56, e o total fica em R$ 88,61, ainda sem juros porque o pagamento ocorre no mesmo mês do vencimento.',
        'Se o pagamento ficar para 11/01/2027, serão 21 dias de atraso. A multa sobe para 6,93%, ou R$ 5,96, e entra 1% de juros, ou R$ 0,86. O total estimado é de R$ 92,87. O valor oficial é o que aparece na guia atualizada e pode variar em centavos.',
      ],
      table: {
        caption: 'Estimativa do DAS de novembro pago com atraso',
        columns: ['Atividade', 'Até 21/12', 'Em 30/12', 'Em 11/01/2027'],
        rows: [
          ['Comércio ou indústria', 'R$ 82,05', 'R$ 84,49', 'R$ 88,56'],
          ['Serviços', 'R$ 86,05', 'R$ 88,61', 'R$ 92,87'],
          ['Comércio e serviços', 'R$ 87,05', 'R$ 89,64', 'R$ 93,95'],
        ],
      },
    },
    {
      heading: 'O perdão de dívidas não inclui essa guia',
      paragraphs: [
        'O perdão de dívidas do MEI criado pela Lei Complementar 238/2026 alcança a parte do INSS com vencimento até 13/10/2026. A guia de novembro vence depois dessa data e, portanto, continua sendo cobrada normalmente.',
        'A Receita Federal também informou que, para manter o perdão, quem continuar como MEI precisa pagar em dia o DAS de janeiro a junho de 2027. Deixar as contas organizadas agora ajuda a não perder o benefício no começo do ano.',
        'Quem tem guias atrasadas posteriores ao corte pode calcular o valor atualizado de cada uma na calculadora de DAS em atraso e conferir o resultado no sistema oficial antes de pagar.',
      ],
    },
  ],
  faq: [
    {
      question: 'Posso pagar o DAS de novembro em 21/12 sem multa?',
      answer:
        'Sim. Como o dia 20/12 é um domingo, o prazo vai até o primeiro dia útil seguinte, segunda-feira, 21/12.',
    },
    {
      question: 'Não faturei em novembro. Preciso pagar?',
      answer:
        'Sim. O DAS do MEI é um valor fixo mensal, devido mesmo sem faturamento enquanto o registro estiver ativo.',
    },
    {
      question: 'A guia vencida pode ser paga com o mesmo boleto?',
      answer:
        'Não. Depois do vencimento, emita um novo DAS no PGMEI ou no aplicativo MEI, já com multa e juros.',
    },
  ],
  sources: [
    {
      label: 'Receita Federal: Manual do PGMEI (vencimento, multa e juros)',
      url: 'https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2025/setembro/cartao-de-credito-e-uma-nova-opcao-de-pagamento-do-das-para-o-mei/manual_pgmei_2018.pdf',
    },
    {
      label: 'Receita Federal: agenda tributária de 21/12/2026',
      url: 'https://www.gov.br/receitafederal/pt-br/assuntos/agenda-tributaria/2026/Dezembro/dia-21-12-2026',
    },
    {
      label: 'Portal do Empreendedor: como pagar o DAS',
      url: 'https://www.gov.br/empresas-e-negocios/pt-br/empreendedor/servicos-para-mei/pagamento-de-contribuicao-mensal/como-pagar-o-das',
    },
    {
      label: 'Agência Brasil: contribuição do MEI sobe para R$ 81,05 em 2026',
      url: 'https://agenciabrasil.ebc.com.br/economia/noticia/2026-01/recolhimento-do-mei-sobe-para-r-8105-em-2026',
    },
    {
      label: 'Receita Federal: perdão das dívidas do MEI será automático',
      url: 'https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/novembro/perdao-das-dividas-do-mei-sera-automatico-nao-e-preciso-fazer-pedido',
    },
  ],
} as const satisfies NewsDocument;
