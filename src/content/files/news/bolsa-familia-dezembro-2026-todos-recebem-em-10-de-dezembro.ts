import type { NewsDocument } from '../../types';

export const newsBolsaFamiliaDezembroPagamentoUnico = {
  kind: 'news',
  slug: 'bolsa-familia-dezembro-2026-todos-recebem-em-10-de-dezembro',
  title:
    'Bolsa Família de dezembro: todos os finais de NIS recebem em 10/12, em pagamento único',
  description:
    'O governo antecipou e unificou a parcela de dezembro do Bolsa Família: o dinheiro sai em 10/12 para todas as famílias, sem divisão por final do NIS.',
  category: 'beneficios',
  coverImage: {
    src: '/images/news/bolsa-familia-dezembro-2026-todos-recebem-em-10-de-dezembro.jpg',
    alt: 'Calendário de dezembro de 2026 com o dia 10 marcado, documento com as datas do Bolsa Família e celular com o Caixa Tem.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'pedro-bueno-salvador',
  publishedAt: '2026-12-03',
  updatedAt: '2026-12-03',
  tags: ['bolsa-familia', 'beneficios', 'calendario', 'caixa', 'nis'],
  featuredCalculators: ['bolsa-familia'],
  highlights: [
    {
      value: '10/12',
      label: 'Pagamento de dezembro',
      note: 'Data única para todos os finais de NIS.',
    },
    {
      value: '15 milhões',
      label: 'Famílias que esperavam 14/12',
      note: 'Número aproximado informado pelo governo.',
    },
    {
      value: 'R$ 783,63',
      label: 'Valor médio em novembro',
      note: 'Média por família na folha do mês anterior.',
    },
  ],
  sections: [
    {
      heading: 'O que mudou no calendário de dezembro?',
      paragraphs: [
        'O governo federal decidiu antecipar e unificar o pagamento de dezembro do Bolsa Família. Todas as famílias beneficiárias poderão movimentar o dinheiro em 10/12, independentemente do final do Número de Identificação Social (NIS).',
        'O calendário anterior dividia o pagamento em três datas: 10/12 para o NIS final 1, 11/12 para o final 2 e 14/12 para os finais 3 a 9 e 0. Com a mudança, quem tem final 1 continua na mesma data, o final 2 ganha um dia e os demais passam a receber quatro dias antes.',
        'Segundo o governo, a alteração muda apenas a data: não altera o valor dos benefícios e não gera gasto adicional no orçamento. Não se trata de parcela extra nem de décimo terceiro do programa.',
      ],
      table: {
        caption: 'Bolsa Família: datas de dezembro de 2026, antes e depois',
        columns: ['Final do NIS', 'Calendário anterior', 'Nova data'],
        rows: [
          ['1', '10/12', '10/12'],
          ['2', '11/12', '10/12'],
          ['3, 4, 5, 6, 7, 8, 9 e 0', '14/12', '10/12'],
        ],
      },
    },
    {
      heading: 'Por que o pagamento foi concentrado em um só dia?',
      image: {
        src: '/images/news/bolsa-familia-dezembro-2026-todos-recebem-em-10-de-dezembro-detalhe.jpg',
        alt: 'Detalhe do documento do Bolsa Família com a data de pagamento 10/12 em destaque.',
        caption: 'A parcela de dezembro passa a ter uma única data.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'A medida é apresentada como prevenção diante dos efeitos do fenômeno El Niño sobre a população mais vulnerável. Há também uma razão operacional. Pelas regras anteriores, o dinheiro das cerca de 15 milhões de famílias com pagamento marcado para segunda-feira, 14/12, ficaria disponível já no sábado, 12/12.',
        'No sábado, as agências bancárias estão fechadas e as lotéricas funcionam em horário reduzido. A antecipação para 10/12, uma quinta-feira, busca reduzir o risco de sobrecarga nos canais presenciais, garantir recursos para saques e manter o mesmo padrão de acompanhamento adotado em outubro e novembro.',
        'Em novembro, o programa chegou a mais de 19,07 milhões de famílias, com benefício médio de R$ 783,63 e investimento federal de mais de R$ 14,88 bilhões, segundo os dados oficiais daquele mês. Os números de dezembro podem ser diferentes.',
      ],
    },
    {
      heading: 'Como movimentar o dinheiro sem enfrentar fila',
      paragraphs: [
        'O valor é creditado na conta do responsável familiar. Pelo Caixa Tem ou pelo aplicativo Caixa, é possível consultar o saldo, pagar contas, transferir dinheiro e fazer Pix, sem precisar ir a uma agência.',
        'Com o cartão do programa, a família pode comprar no débito e sacar em casas lotéricas, correspondentes Caixa Aqui, terminais de autoatendimento e agências. Nos terminais, o saque também pode ser feito sem cartão por quem já tem a biometria cadastrada.',
        'Como muita gente receberá no mesmo dia, pagar contas pelo celular ou comprar no débito é uma forma de evitar deslocamento. O governo orienta o uso preferencial dos canais digitais.',
      ],
    },
    {
      heading: 'Exemplo: quanto o dinheiro precisa durar',
      paragraphs: [
        'Considere uma família hipotética que recebe R$ 838. Com o depósito em 10/12, de 10/12 a 31/12 são 22 dias, contando as duas datas. Dividindo R$ 838 por 22, o resultado é de cerca de R$ 38 por dia até o fim do mês.',
        'Quem tem NIS final 3 a 0 receberia em 14/12 e agora recebe quatro dias antes. O valor é o mesmo, então a antecipação não aumenta a renda: ela apenas estica o intervalo até a parcela de janeiro. Vale separar primeiro o que for de aluguel, gás, luz e comida, e deixar as compras de fim de ano para o que sobrar.',
        'Para um planejamento simples, a mesma família pode reservar R$ 500 para as despesas fixas e dividir os R$ 338 restantes em três semanas, o que dá cerca de R$ 112 por semana. O valor real de cada parcela depende da composição familiar e aparece no extrato.',
      ],
    },
    {
      heading: 'O que conferir antes de 10/12',
      paragraphs: [
        'Abra o aplicativo Bolsa Família ou o Caixa Tem e confira se a parcela de dezembro aparece, com valor e data. Se tiver contas programadas para depois de 14/12, não há problema: o dinheiro apenas estará disponível antes.',
        'Desconfie de mensagens, ligações ou links que prometem liberar a antecipação mediante pagamento, senha ou código. A mudança vale para todas as famílias beneficiárias e não exige pedido nem taxa. Para tirar dúvidas, use os aplicativos e os canais oficiais do programa e da Caixa.',
      ],
    },
  ],
  faq: [
    {
      question: 'Preciso pedir a antecipação do Bolsa Família?',
      answer:
        'Não. A data de 10/12 vale para todas as famílias beneficiárias, sem pedido e sem depender do final do NIS.',
    },
    {
      question: 'A parcela de dezembro vem com valor maior?',
      answer:
        'Não por causa desta mudança. O governo informou que ela altera apenas a data e não muda o valor dos benefícios.',
    },
    {
      question: 'Posso sacar sem o cartão do programa?',
      answer:
        'Nos terminais de autoatendimento, o saque sem cartão é possível para quem já cadastrou a biometria. Pelo aplicativo, dá para pagar contas e fazer Pix.',
    },
  ],
  sources: [
    {
      label: 'MDS: Bolsa Família terá pagamento antecipado para 10 de dezembro',
      url: 'https://www.gov.br/mds/pt-br/noticias-e-conteudos/Noticias/2026/bolsa-familia-tera-pagamento-antecipado-para-10-de-dezembro',
    },
    {
      label:
        'Agência Gov: governo antecipa e unifica pagamentos do Bolsa Família',
      url: 'https://agenciagov.ebc.com.br/noticias/202612/governo-federal-antecipa-e-unifica-pagamentos-do-bolsa-familia-para-10-de-dezembro',
    },
    {
      label: 'Agência Gov: Bolsa Família de novembro em números',
      url: 'https://agenciagov.ebc.com.br/noticias/202611/bolsa-familia-chega-a-mais-de-19-07-milhoes-de-familias-a-partir-desta-segunda-feira-16-11',
    },
  ],
} as const satisfies NewsDocument;
