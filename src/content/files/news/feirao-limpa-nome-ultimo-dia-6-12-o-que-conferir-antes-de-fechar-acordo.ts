import type { NewsDocument } from '../../types';

export const newsFeiraoLimpaNomeUltimoDia = {
  kind: 'news',
  slug: 'feirao-limpa-nome-ultimo-dia-6-12-o-que-conferir-antes-de-fechar-acordo',
  title:
    'Feirão Limpa Nome acaba em 6/12: o que conferir antes de fechar o acordo',
  description:
    'Descontos de até 99% terminam às 23h59 de domingo, 6/12. Veja onde negociar, como funciona o cupom à vista e o prazo para o nome sair do cadastro.',
  category: 'financas',
  coverImage: {
    src: '/images/news/feirao-limpa-nome-ultimo-dia-6-12-o-que-conferir-antes-de-fechar-acordo.jpg',
    alt: 'Ilustração com folha de acordo, calendário de dezembro com o dia 6 marcado, celular e boleto.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'pedro-bueno-salvador',
  publishedAt: '2026-12-05',
  updatedAt: '2026-12-05',
  tags: ['dividas', 'inadimplencia', 'limpa-nome', 'serasa', 'renegociacao'],
  featuredCalculators: ['porcentagem', 'simulador-de-emprestimo'],
  highlights: [
    {
      value: '6/12',
      label: 'Último dia do feirão',
      note: 'Domingo, com ofertas pelos canais digitais.',
    },
    {
      value: 'até 99%',
      label: 'Desconto máximo anunciado',
      note: 'Cada dívida tem o seu percentual.',
    },
    {
      value: 'até R$ 500',
      label: 'Cupom para pagamento à vista',
      note: 'Depende da oferta e não vale para parcelamento.',
    },
    {
      value: '5 dias úteis',
      label: 'Prazo para retirar a negativação',
      note: 'Contado após o pagamento.',
    },
  ],
  sections: [
    {
      heading: 'O que termina no domingo',
      paragraphs: [
        'A 36ª edição do Feirão Limpa Nome, aberta pela Serasa em 3 de novembro, termina em 6 de dezembro de 2026. As negociações pela internet valem até as 23h59. A campanha anuncia mais de 3.300 empresas parceiras, descontos de até 99% e parcelas a partir de R$ 9,90.',
        'Desde a abertura, noticiada pelo PortalFina em novembro, o que muda agora é o tempo: quem ainda não consultou o CPF tem o fim de semana para decidir. As ofertas exibidas pela campanha são divulgadas como válidas até 6/12. Depois disso, a empresa credora pode manter, mudar ou retirar a proposta.',
        'O desconto de 99% é o teto. O percentual real depende da empresa, do tipo de dívida e do tempo de atraso, e só aparece na consulta. Por isso, anúncio com o número máximo não significa que a sua dívida terá esse abatimento.',
      ],
    },
    {
      heading: 'Onde negociar no último dia',
      image: {
        src: '/images/news/feirao-limpa-nome-ultimo-dia-6-12-o-que-conferir-antes-de-fechar-acordo-detalhe.jpg',
        alt: 'Detalhe da ilustração: folha com os dados do acordo e o prazo de 6/12.',
        caption: 'Antes de pagar, confira valor total, parcelas e vencimento.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'Há quatro caminhos divulgados pela campanha: o site da Serasa, o aplicativo da Serasa, o WhatsApp oficial no número (11) 99575-2096 e as agências participantes dos Correios, onde a negociação não tem taxa. Como 6 de dezembro é um domingo, quem pretende ir ao balcão deve confirmar antes se a agência abre. Os canais digitais são o caminho mais seguro para não perder o prazo.',
        'No atendimento presencial, leve um documento oficial com foto e o número do CPF. A negociação não exige inscrição e a participação é gratuita. Serviços adicionais oferecidos pela empresa, como monitoramento de CPF, são cobrados à parte e não são condição para fechar um acordo.',
        'Cuidado com golpes: digite o endereço oficial no navegador em vez de clicar em link recebido por mensagem, não informe senha do banco e, antes de pagar o boleto ou o Pix, confira o nome de quem vai receber. Se o beneficiário for uma pessoa física ou um nome estranho ao acordo, não conclua o pagamento.',
      ],
      table: {
        caption: 'Canais de negociação do feirão',
        columns: ['Canal', 'Atenção'],
        rows: [
          ['Site e aplicativo', 'Consulta pelo CPF, até 23h59 de 6/12'],
          ['WhatsApp oficial', '(11) 99575-2096'],
          ['Agências dos Correios', 'Sem taxa; confirme o funcionamento'],
        ],
      },
    },
    {
      heading: 'Cupom, desconto e parcelas: a conta em reais',
      paragraphs: [
        'A campanha também divulga cupons de até R$ 500. Segundo as regras apresentadas pela Serasa, o cupom serve para propostas à vista, pagas por Pix ou boleto, não entra automaticamente, não vale para parcelamento e depende de cada oferta. Veja na tela se ele aparece antes de contar com o abatimento.',
        'Exemplo: numa dívida de R$ 2.000 com 80% de desconto, o valor à vista cai para R$ 400. Se a oferta aceitar um cupom de R$ 50, o pagamento fica em R$ 350. O cupom de R$ 50 é apenas uma hipótese para a conta, já que o valor disponível varia.',
        'No parcelamento, multiplique a parcela pelo número de meses. Uma proposta hipotética de 10 parcelas de R$ 48 soma R$ 480, ou R$ 80 a mais que os R$ 400 à vista. Se for preciso tomar empréstimo para pagar à vista, compare o custo total do crédito com o do parcelamento oferecido no acordo.',
      ],
      table: {
        caption: 'Dívida hipotética de R$ 2.000 com 80% de desconto',
        columns: ['Forma', 'Total pago'],
        rows: [
          ['À vista', 'R$ 400'],
          ['À vista com cupom de R$ 50', 'R$ 350'],
          ['10 parcelas de R$ 48', 'R$ 480'],
        ],
      },
    },
    {
      heading: 'Quando o nome sai do cadastro de inadimplentes',
      paragraphs: [
        'Depois do pagamento, a empresa credora tem até cinco dias úteis para retirar o registro do cadastro de inadimplentes. Num exemplo, se o pagamento for compensado na segunda-feira, 7/12, e não houver feriado local no período, os cinco dias úteis seguintes vão até 14/12.',
        'Guarde o comprovante, a proposta aceita e o número do acordo. Se o registro continuar depois do prazo, procure primeiro a empresa credora com esses documentos. Sem solução, é possível registrar reclamação no Procon ou na plataforma consumidor.gov.br.',
        'Antes de confirmar, veja se a parcela cabe no orçamento até o fim do contrato. Janeiro costuma concentrar despesas como IPVA, material escolar e outras contas anuais. Um acordo que atrasa pode ser cancelado, conforme as condições aceitas, e a dívida voltar a ser cobrada.',
      ],
    },
  ],
  faq: [
    {
      question: 'Até que horas vai o Feirão Limpa Nome?',
      answer:
        'A campanha digital termina às 23h59 de 6 de dezembro de 2026, um domingo.',
    },
    {
      question: 'O cupom vale para acordo parcelado?',
      answer:
        'Não. Pelas regras divulgadas, ele é para propostas à vista, por Pix ou boleto, e depende de cada oferta.',
    },
    {
      question: 'O nome sai do cadastro na hora?',
      answer:
        'A empresa credora tem até cinco dias úteis após o pagamento para retirar o registro.',
    },
  ],
  sources: [
    {
      label: 'Serasa: Feirão Serasa Limpa Nome',
      url: 'https://www.serasa.com.br/limpa-nome-online/feirao/',
    },
    {
      label:
        'Agência Gov: Correios e Serasa dão início a nova edição do Feirão Limpa Nome',
      url: 'https://agenciagov.ebc.com.br/noticias/202611/correios-e-serasa-promovem-nova-edicao-do-feirao-limpa-nome-com-atendimento-em-mais-de-7-mil-agencias',
    },
    {
      label: 'Serasa: Limpa Nome, dúvidas e respostas',
      url: 'https://www.serasa.com.br/limpa-nome-online/faq/',
    },
  ],
} as const satisfies NewsDocument;
