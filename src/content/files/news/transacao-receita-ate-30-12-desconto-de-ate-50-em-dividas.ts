import type { NewsDocument } from '../../types';

export const newsReceitaTransacaoAte30Dezembro = {
  kind: 'news',
  slug: 'transacao-receita-ate-30-12-desconto-de-ate-50-em-dividas',
  title:
    'Dívida com a Receita: acordo com desconto de até 50% para pequeno valor termina em 30/12',
  description:
    'Pessoas físicas, MEI e pequenas empresas com débito em disputa na Receita podem negociar até 30/12. Veja quem entra e quanto fica a parcela.',
  category: 'financas',
  coverImage: {
    src: '/images/news/transacao-receita-ate-30-12-desconto-de-ate-50-em-dividas.jpg',
    alt: 'Documento com as condições do edital 10/2026 da Receita, calendário de dezembro com o dia 30 marcado, calculadora, etiqueta de 50% e moedas.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'thales-xavier',
  publishedAt: '2026-12-12',
  updatedAt: '2026-12-12',
  tags: ['receita-federal', 'dividas', 'impostos', 'mei', 'renegociacao'],
  featuredCalculators: ['porcentagem', 'simulador-de-emprestimo'],
  highlights: [
    {
      value: '30/12',
      label: 'Fim do prazo de adesão',
      note: 'No edital de pequeno valor, até 20h59 de Brasília.',
    },
    {
      value: '50%',
      label: 'Maior desconto do pequeno valor',
      note: 'Para pagamento em até 12 parcelas.',
    },
    {
      value: 'R$ 97.260',
      label: 'Teto por processo',
      note: 'Equivale a 60 salários mínimos.',
    },
    {
      value: 'R$ 200',
      label: 'Parcela mínima',
      note: 'No edital de pequeno valor.',
    },
  ],
  sections: [
    {
      heading: 'O que termina em 30/12',
      paragraphs: [
        'A Receita Federal aceita até 30 de dezembro de 2026 a adesão a dois editais de transação tributária, o nome dado ao acordo em que o contribuinte paga a dívida com desconto e desiste de continuar discutindo a cobrança. São os editais RFB nº 9 e nº 10, publicados em julho. O prazo original ia até 30 de outubro e foi prorrogado em novembro.',
        'Os dois valem para débitos em discussão administrativa, ou seja, cobranças que o contribuinte contestou dentro da própria Receita, com impugnação ou recurso ainda sem solução. Uma dívida que você apenas deixou de pagar, sem contestação, não entra por esse caminho. Cobranças já inscritas em dívida ativa são tratadas pela Procuradoria-Geral da Fazenda Nacional (PGFN), que tem regras próprias.',
        'O edital nº 10 é o de pequeno valor: atende pessoas físicas, microempreendedores individuais (MEI), microempresas e empresas de pequeno porte com débitos de até 60 salários mínimos por processo, o que dá R$ 97.260,00. O edital nº 9 é mais amplo e alcança pessoas e empresas com até R$ 50 milhões por processo em disputa.',
      ],
    },
    {
      heading: 'Desconto e parcelas no edital de pequeno valor',
      image: {
        src: '/images/news/transacao-receita-ate-30-12-desconto-de-ate-50-em-dividas-detalhe.jpg',
        alt: 'Close das condições do edital: prazo em 30/12, desconto de até 50%, até 55 parcelas e mínimo de R$ 200.',
        caption:
          'No pequeno valor, quanto mais curto o parcelamento, maior o desconto.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'No edital nº 10, o desconto depende só do número de parcelas escolhido. Quem paga em até 12 meses tem 50% de redução. Em até 24 meses, 40%. Em até 36 meses, 35%. E em até 55 meses, 30%. Segundo as orientações da Receita, o percentual incide sobre o total da dívida, somando principal, juros, multas e encargos.',
        'Existe uma trava importante: nenhuma parcela pode ficar abaixo de R$ 200,00. Por isso, dívidas menores não conseguem usar o prazo máximo. As prestações também não ficam fixas: sobre elas incidem a taxa Selic acumulada e mais 1% no mês do pagamento.',
        'Veja uma simulação com uma dívida de R$ 12.000,00, sem contar os juros das parcelas. Na opção de 12 meses, ela cai para R$ 6.000,00, ou 12 prestações de R$ 500,00. Em 24 meses, vai a R$ 7.200,00, com R$ 300,00 por mês. Em 36 meses, fica em R$ 7.800,00, perto de R$ 216,67. Já na opção de 30% de desconto, o saldo de R$ 8.400,00 dividido por 55 daria R$ 152,73, abaixo do mínimo. Com prestações de R$ 200,00, o pagamento se encerraria em 42 meses.',
      ],
      table: {
        caption:
          'Simulação para dívida de R$ 12.000 no edital nº 10, sem juros das parcelas',
        columns: ['Prazo', 'Desconto', 'Valor a pagar', 'Parcela inicial'],
        rows: [
          ['12 meses', '50%', 'R$ 6.000,00', 'R$ 500,00'],
          ['24 meses', '40%', 'R$ 7.200,00', 'R$ 300,00'],
          ['36 meses', '35%', 'R$ 7.800,00', 'R$ 216,67'],
          [
            '42 meses (teto pela parcela mínima)',
            '30%',
            'R$ 8.400,00',
            'R$ 200,00',
          ],
        ],
      },
    },
    {
      heading: 'E no edital para dívidas maiores',
      paragraphs: [
        'No edital nº 9, os descontos podem chegar a 65% do total da dívida e, em casos específicos, a 70%. O percentual de cada contribuinte depende das condições descritas no texto do edital, por isso não dá para aplicar o número máximo a qualquer débito.',
        'Não há valor mínimo de dívida para participar. A menor prestação é de R$ 200,00 para pessoa física e de R$ 300,00 nos demais casos.',
        'Débitos apurados no Simples Nacional ficam fora do edital de pequeno valor, com exceção de multas por atraso na entrega de obrigações acessórias. Quem é MEI ou microempresa deve conferir a origem da cobrança antes de tentar incluir o processo.',
      ],
    },
    {
      heading: 'Como aderir e o que pesar antes',
      paragraphs: [
        'O pedido é feito no Portal de Serviços da Receita Federal, com a conta Gov.br. No pequeno valor, o caminho indicado é a área Minhas Negociações de Dívidas, na opção de negociar um novo parcelamento: o contribuinte escolhe os débitos, formaliza o acordo e paga a primeira parcela até o último dia útil do mês da adesão. No edital nº 9, a solicitação passa pela área Meus Processos, por processo digital, com envio dos documentos pedidos.',
        'Antes de assinar, lembre que aderir significa desistir das impugnações e recursos sobre os débitos incluídos e reconhecer a dívida. Se você tem documentos fortes para derrubar a cobrança, compare a chance de ganhar a disputa com o desconto oferecido. Se a cobrança está correta e cabe no orçamento, o abatimento pode valer a pena.',
        'Faça a conta da parcela junto com as despesas de começo de ano, como IPVA, IPTU e material escolar. E não deixe para a última hora: documentos faltando ou problemas de acesso à conta Gov.br podem atrasar o pedido, e o prazo de 30/12 cai na última semana do ano.',
        'O acesso é gratuito e feito pelos canais oficiais. Desconfie de mensagens com link para pagamento ou de quem cobra taxa para liberar o desconto.',
      ],
    },
  ],
  faq: [
    {
      question: 'Posso negociar qualquer dívida de Imposto de Renda?',
      answer:
        'Não. Os editais 9 e 10 tratam de débitos em discussão administrativa na Receita, com contestação ou recurso pendente. É preciso atender às demais condições do edital.',
    },
    {
      question: 'Até quando dá para aderir?',
      answer:
        'Até 30/12/2026. No edital de pequeno valor, o limite é 20h59 de Brasília desse dia.',
    },
    {
      question: 'A parcela fica igual até o fim?',
      answer:
        'Não. Sobre as prestações incidem a Selic acumulada e mais 1% no mês do pagamento.',
    },
  ],
  sources: [
    {
      label:
        'Receita Federal: prazo dos editais de transação prorrogado até 30 de dezembro',
      url: 'https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/novembro/receita-federal-prorroga-prazo-para-adesao-a-editais-de-transacao-tributaria-ate-30-de-dezembro',
    },
    {
      label:
        'Receita Federal: transação de pequeno valor, edital nº 10 de 2026',
      url: 'https://www.gov.br/receitafederal/pt-br/assuntos/orientacao-tributaria/transacao-tributaria/pequeno-valor',
    },
    {
      label: 'Receita Federal: publicação dos editais nº 9 e nº 10',
      url: 'https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/julho/transacao-tributaria-2026-receita-federal-publica-dois-novos-editais-de-negociacao-de-debitos-em-contencioso-administrativo',
    },
    {
      label:
        'Receita Federal: perguntas frequentes sobre o edital nº 10 de 2026',
      url: 'https://www.gov.br/receitafederal/pt-br/acesso-a-informacao/perguntas-frequentes/transacao-tributaria/edital-de-transacao-por-adesao-rfb-no-10-2026/edital-de-transacao-por-adesao-rfb-04-2025',
    },
  ],
} as const satisfies NewsDocument;
