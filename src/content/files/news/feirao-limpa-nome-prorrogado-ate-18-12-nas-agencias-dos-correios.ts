import type { NewsDocument } from '../../types';

export const newsFeiraoCorreiosProrrogado1812 = {
  kind: 'news',
  slug: 'feirao-limpa-nome-prorrogado-ate-18-12-nas-agencias-dos-correios',
  title:
    'Feirão Limpa Nome é prorrogado até 18/12 nos Correios: veja como negociar dívidas',
  description:
    'Quem perdeu o prazo de 6/12 pode negociar até 18/12 em mais de 7 mil agências dos Correios, sem taxa e com descontos que chegam a 99%.',
  category: 'financas',
  coverImage: {
    src: '/images/news/feirao-limpa-nome-prorrogado-ate-18-12-nas-agencias-dos-correios.jpg',
    alt: 'Ilustração com folha de acordo, calendário de dezembro com o dia 18 marcado, envelope e lupa.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'pedro-bueno-salvador',
  publishedAt: '2026-12-07',
  updatedAt: '2026-12-07',
  tags: ['dividas', 'inadimplencia', 'limpa-nome', 'serasa', 'correios'],
  featuredCalculators: ['porcentagem', 'simulador-de-emprestimo'],
  highlights: [
    {
      value: '18/12',
      label: 'Novo prazo nas agências',
      note: 'Sexta-feira.',
    },
    {
      value: '7 mil+',
      label: 'Agências dos Correios',
      note: 'Atendimento presencial sem taxa.',
    },
    {
      value: 'até 99%',
      label: 'Desconto máximo anunciado',
      note: 'Varia conforme o credor e a dívida.',
    },
    {
      value: '32 mil+',
      label: 'Acordos feitos nos Correios',
      note: 'Desde o início da ação.',
    },
  ],
  sections: [
    {
      heading: 'O que mudou depois de 6 de dezembro',
      paragraphs: [
        'O Feirão Serasa Limpa Nome, que tinha encerramento anunciado para domingo, 6 de dezembro de 2026, ganhou mais prazo. Segundo informação publicada em 7 de dezembro pela Agência Gov, consumidores de todo o país têm até 18 de dezembro para consultar e negociar dívidas presencialmente nas agências dos Correios.',
        'A mesma publicação lista o site serasalimpanome.com.br entre os canais para negociar até essa data. Ela não menciona o aplicativo nem o WhatsApp da Serasa na prorrogação. Quem pretende usar a internet deve conferir na própria tela a validade de cada oferta antes de pagar.',
        'Esta é a 36ª edição do feirão, que reúne cerca de 3,3 mil empresas parceiras e aproximadamente 785 milhões de ofertas. Somando todos os canais, o balanço informa 4,5 milhões de pessoas atendidas e 7,9 milhões de dívidas negociadas.',
      ],
    },
    {
      heading: 'Como negociar na agência',
      image: {
        src: '/images/news/feirao-limpa-nome-prorrogado-ate-18-12-nas-agencias-dos-correios-detalhe.jpg',
        alt: 'Detalhe da ilustração: folha de acordo com o prazo de 18/12 e o desconto máximo.',
        caption: 'Nas agências, basta um documento oficial com foto.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'Leve um documento oficial com foto. O serviço é gratuito, e as condições são as mesmas oferecidas nos canais digitais da Serasa. O atendimento presencial ajuda quem não tem internet, não se sente seguro para negociar pelo celular ou quer tirar dúvidas no balcão.',
        'Antes de sair de casa, confira o endereço e o horário da agência no serviço de busca dos Correios. Em 8 de dezembro há feriado municipal em algumas cidades, e o funcionamento pode mudar.',
        'Peça para ver o valor original, o desconto, o total a pagar, o número de parcelas e a data de vencimento. Não é preciso fechar acordo na hora da consulta. Guarde a proposta aceita e o comprovante de pagamento.',
      ],
      table: {
        caption: 'O que conferir antes de aceitar',
        columns: ['Item', 'Por que importa'],
        rows: [
          ['Total do acordo', 'Mostra quanto sai do orçamento de fato'],
          ['Parcela e vencimento', 'Precisam caber até o último mês'],
          ['Nome do credor', 'Evita pagar dívida que você não reconhece'],
          ['Beneficiário do boleto', 'Ajuda a barrar golpes'],
        ],
      },
    },
    {
      heading: 'Exemplo em reais: à vista ou parcelado',
      paragraphs: [
        'Considere uma dívida hipotética de R$ 1.500 com desconto de 70%. O abatimento é de R$ 1.050, e o valor à vista cai para R$ 450. Se o credor oferecesse seis parcelas de R$ 85, o total seria de R$ 510, ou R$ 60 a mais.',
        'O 99% é o teto da campanha, não a regra. O percentual da sua dívida só aparece na consulta pelo CPF e depende da empresa, do tipo de débito e das condições oferecidas.',
        'Quem recebe a segunda parcela do 13º salário em dezembro pode usar parte dela para quitar à vista. Antes, separe o dinheiro das contas essenciais e das despesas de janeiro, como IPVA e material escolar.',
      ],
      table: {
        caption: 'Dívida hipotética de R$ 1.500 com 70% de desconto',
        columns: ['Forma', 'Total pago'],
        rows: [
          ['À vista', 'R$ 450'],
          ['6 parcelas de R$ 85', 'R$ 510'],
        ],
      },
    },
    {
      heading: 'Depois de pagar e cuidados com golpes',
      paragraphs: [
        'Após o pagamento, a empresa credora tem até cinco dias úteis para retirar o registro do cadastro de inadimplentes. Se o nome continuar negativado depois disso, procure o credor com o comprovante. Sem solução, registre reclamação no Procon ou na plataforma consumidor.gov.br.',
        'Desconfie de mensagem que promete limpar o nome mediante pagamento de taxa. Não informe senha do banco, digite o endereço oficial no navegador e confira quem vai receber o Pix ou o boleto antes de confirmar.',
      ],
    },
  ],
  faq: [
    {
      question: 'Perdi o prazo de 6/12. Ainda posso negociar?',
      answer:
        'Sim. Nas agências dos Correios o prazo foi estendido até 18 de dezembro de 2026, com atendimento gratuito.',
    },
    {
      question: 'Preciso levar o quê?',
      answer: 'Um documento oficial com foto.',
    },
    {
      question: 'Toda dívida tem 99% de desconto?',
      answer:
        'Não. Esse é o desconto máximo anunciado. Cada credor define as condições de cada débito.',
    },
  ],
  sources: [
    {
      label:
        'Agência Gov: Feirão Serasa Limpa Nome é prorrogado até 18 de dezembro nas agências dos Correios',
      url: 'https://agenciagov.ebc.com.br/noticias/202612/feirao-serasa-limpa-nome-e-prorrogado-ate-18-de-dezembro-nas-agencias-dos-correios',
    },
    {
      label: 'Correios: Sala de Imprensa sobre a prorrogação do feirão',
      url: 'https://saladeimprensa.correios.com.br/arquivos/14886',
    },
    {
      label: 'Serasa: Limpa Nome, dúvidas e respostas',
      url: 'https://www.serasa.com.br/limpa-nome-online/faq/',
    },
  ],
} as const satisfies NewsDocument;
