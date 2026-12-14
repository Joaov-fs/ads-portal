import type { NewsDocument } from '../../types';

export const newsInssAtrasadosCorrecaoDezembro = {
  kind: 'news',
  slug: 'inss-atrasados-correcao-0-41-dezembro-2026',
  title:
    'Atrasados do INSS têm correção de 0,41% em dezembro: veja quanto muda',
  description:
    'Portaria publicada em 14/12 fixa o fator 1,004100 para parcelas do INSS pagas com atraso. Não é reajuste do benefício: veja as contas.',
  category: 'beneficios',
  coverImage: {
    src: '/images/news/inss-atrasados-correcao-0-41-dezembro-2026.jpg',
    alt: 'Ilustração com a ficha dos atrasados do INSS, calendário de dezembro de 2026, calculadora e moedas.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'sara-souza',
  publishedAt: '2026-12-14',
  updatedAt: '2026-12-14',
  tags: ['inss', 'retroativos', 'beneficios', 'previdencia'],
  featuredCalculators: ['retroativos-inss', 'porcentagem'],
  highlights: [
    {
      value: '0,41%',
      label: 'Correção usada em dezembro',
      note: 'Fator 1,004100.',
    },
    {
      value: 'R$ 1.004,10',
      label: 'Quanto viram R$ 1.000',
      note: 'Aplicando o fator do mês uma vez.',
    },
    {
      value: '14/12',
      label: 'Publicação no Diário Oficial',
      note: 'Portaria MPS 1.739.',
    },
  ],
  sections: [
    {
      heading: 'O que a portaria define',
      paragraphs: [
        'O Ministério da Previdência Social publicou no Diário Oficial da União de 14/12 a Portaria MPS 1.739, que traz os índices de atualização usados pelo INSS em dezembro de 2026. O principal é o fator 1,004100, o que corresponde a uma correção de 0,41%.',
        'Ele é aplicado a parcelas de benefícios pagas com atraso e aos salários de contribuição que entram no cálculo de novos benefícios. A portaria também traz os fatores dos pecúlios, uma devolução de contribuições que só alcança situações antigas específicas. A norma vale desde a publicação.',
        'O ponto que mais gera confusão: a correção não é um aumento do benefício. Quem já recebe aposentadoria ou pensão não terá 0,41% a mais no pagamento mensal por causa dessa portaria. O reajuste anual dos benefícios é outra regra, definida no começo do ano.',
      ],
    },
    {
      heading: 'Quanto muda em reais',
      image: {
        src: '/images/news/inss-atrasados-correcao-0-41-dezembro-2026-detalhe.jpg',
        alt: 'Detalhe da ficha com o fator 1,004100 e os exemplos de R$ 1.000 e R$ 5.000.',
        caption: 'O fator do mês aplicado a dois valores de exemplo.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'Para ter uma ideia do tamanho da correção, basta multiplicar o valor por 1,004100. Uma parcela de R$ 1.000 passa a R$ 1.004,10. Uma de R$ 5.000 passa a R$ 5.020,50.',
        'No piso, o atraso de seis meses somaria R$ 9.726 sem nenhuma correção, considerando o salário mínimo de R$ 1.621. Se o fator de dezembro fosse aplicado uma única vez sobre o total, o valor iria a R$ 9.765,88.',
        'Essa conta é só uma ilustração. No cálculo real, cada parcela atrasada é atualizada desde o mês em que deveria ter sido paga, com o índice acumulado de cada período. Parcelas mais antigas recebem uma correção maior que as recentes. Por isso, o valor do seu extrato pode ser diferente dos exemplos.',
      ],
      table: {
        caption: 'Fator de dezembro aplicado uma vez (exemplo)',
        columns: ['Valor original', 'Com 0,41%', 'Diferença'],
        rows: [
          ['R$ 1.000,00', 'R$ 1.004,10', 'R$ 4,10'],
          ['R$ 1.621,00', 'R$ 1.627,65', 'R$ 6,65'],
          ['R$ 5.000,00', 'R$ 5.020,50', 'R$ 20,50'],
          ['R$ 9.726,00', 'R$ 9.765,88', 'R$ 39,88'],
        ],
      },
    },
    {
      heading: 'Quem sente o efeito',
      paragraphs: [
        'O primeiro grupo é o de quem vai receber valores atrasados: por exemplo, quem esperou meses pela análise de um pedido e teve o benefício reconhecido com data anterior, ou quem teve uma revisão aceita. Nesses casos, o INSS atualiza as parcelas devidas.',
        'O segundo é o de quem está com o benefício em cálculo. Os salários de contribuição do passado são trazidos a valores atuais antes de entrar na média. Sem essa atualização, a média ficaria menor do que deveria.',
        'A portaria também estabelece que o valor corrigido não pode ficar abaixo do original da dívida. Ou seja, a atualização não serve para reduzir o que o segurado tem a receber.',
        'Não é preciso fazer pedido para que o fator seja usado: ele entra no sistema de cálculo do INSS. Desconfie de qualquer mensagem que ofereça liberar uma correção de 0,41% mediante taxa, senha ou envio de documentos por aplicativo.',
      ],
    },
    {
      heading: 'Como conferir o seu pagamento',
      paragraphs: [
        'Entre no Meu INSS, pelo site ou aplicativo, e abra o extrato de pagamento do benefício. Veja o período a que cada crédito se refere, o valor principal, a correção e os descontos. Compare com a carta de concessão, que mostra a data de início do benefício.',
        'Anote quantos meses se passaram entre o início do direito e o primeiro pagamento. Com essa informação, a calculadora de retroativos do PortalFina ajuda a estimar o valor bruto antes da correção. Diferenças grandes merecem um pedido de esclarecimento pelo telefone 135 ou em uma agência, com agendamento.',
        'Para ações na Justiça, os atrasados seguem critérios definidos no processo, que podem incluir juros e outros índices. Nesse caso, o fator da portaria não deve ser usado para conferir o cálculo judicial.',
      ],
    },
  ],
  faq: [
    {
      question: 'Meu benefício vai aumentar 0,41% em dezembro?',
      answer:
        'Não. O fator serve para atualizar valores atrasados e salários de contribuição, não para reajustar o pagamento mensal.',
    },
    {
      question: 'Preciso pedir a correção?',
      answer:
        'Não. O INSS aplica o índice no cálculo. Não pague taxa nem envie senha a quem prometer liberar o valor.',
    },
    {
      question: 'O fator vale para processo na Justiça?',
      answer:
        'Os valores judiciais seguem os critérios fixados na ação, que podem ser diferentes.',
    },
  ],
  sources: [
    {
      label:
        'O Tempo: INSS corrige em 1,004100 benefícios atrasados e salários de dezembro',
      url: 'https://www.otempo.com.br/economia/2026/12/14/inss-corrige-em-1-004100-beneficios-atrasados-e-salarios-de-dezembro-veja-quem-e-afetado',
    },
    {
      label:
        'Brasil em Folhas: Previdência atualiza índices de correção de benefícios do INSS',
      url: 'https://brasilemfolhas.com.br/2026/12/previdencia-atualiza-indices-de-correcao-de-beneficios-do-inss/',
    },
    {
      label: 'Ministério da Previdência Social: legislação',
      url: 'https://www.gov.br/previdencia/pt-br/assuntos/previdencia-social/legislacao',
    },
  ],
} as const satisfies NewsDocument;
