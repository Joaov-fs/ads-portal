import type { NewsDocument } from '../../types';

export const newsInssAfastamentoProtetivo5MilPedidos = {
  kind: 'news',
  slug: 'inss-afastamento-protetivo-5-mil-pedidos-2-12-quem-tem-direito-e-como-pedir',
  title:
    'Afastamento protetivo do INSS: 5 mil pedidos até 2/12. Veja quem tem direito e como pedir',
  description:
    'Ministro da Previdência diz que 5 mil pedidos já foram feitos ao INSS. Veja quem tem direito, documentos e como pedir pelo Meu INSS.',
  category: 'beneficios',
  coverImage: {
    src: '/images/news/inss-afastamento-protetivo-5-mil-pedidos-2-12-quem-tem-direito-e-como-pedir.jpg',
    alt: 'Documento com o resumo do benefício, celular do Meu INSS com 5 mil pedidos e selo de que não há perícia.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'thales-xavier',
  publishedAt: '2026-12-02',
  updatedAt: '2026-12-02',
  tags: [
    'inss',
    'beneficios',
    'violencia-domestica',
    'maria-da-penha',
    'meu-inss',
    'previdencia',
  ],
  featuredCalculators: ['salario-liquido', 'auxilio-incapacidade'],
  highlights: [
    {
      value: '5 mil',
      label: 'Pedidos feitos ao INSS',
      note: 'Número citado pelo ministro da Previdência em 2/12.',
    },
    {
      value: '6 meses',
      label: 'Duração máxima',
      note: 'Afastamento remunerado quando a Justiça determina.',
    },
    {
      value: '45 dias',
      label: 'Prazo de análise',
      note: 'Informado na página oficial do serviço.',
    },
  ],
  sections: [
    {
      heading: 'O que o ministro da Previdência informou em 2/12',
      paragraphs: [
        'O ministro da Previdência Social, Wolney Queiroz, disse em 2 de dezembro de 2026, no programa Bom Dia, Ministro, que 5 mil requerimentos já foram feitos ao INSS para o Benefício de Afastamento Protetivo, também chamado de benefício Lei Maria da Penha. O número se refere a pedidos apresentados, e não a pagamentos confirmados.',
        'O benefício está em vigor desde o início de outubro de 2026 e é destinado a seguradas do INSS afastadas do trabalho por medida protetiva de urgência prevista na Lei Maria da Penha. Ele paga até seis meses de salário durante o afastamento.',
        'A notícia anterior do portal explicou o parecer que organizou o pagamento. O fato novo é o primeiro balanço de procura, que mostra que o serviço já está sendo usado em escala.',
      ],
    },
    {
      heading: 'Quem tem direito ao benefício',
      image: {
        src: '/images/news/inss-afastamento-protetivo-5-mil-pedidos-2-12-quem-tem-direito-e-como-pedir-detalhe.jpg',
        alt: 'Detalhe da ilustração: quadro com o benefício, os 5 mil pedidos até 2/12 e a duração de até 6 meses.',
        caption:
          'Até 2/12, 5 mil pedidos tinham sido feitos, segundo o ministro.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'Segundo a página oficial do serviço no gov.br, pode pedir a segurada do INSS em qualquer categoria que tenha decisão judicial assegurando o afastamento do trabalho como medida protetiva. Entram empregadas, empregadas domésticas, trabalhadoras avulsas, contribuintes individuais, seguradas facultativas e seguradas especiais.',
        'A decisão precisa dizer expressamente que a mulher deve se afastar do trabalho. A página destaca que não basta determinar apenas o afastamento do agressor ou proibir que ele se aproxime da segurada. A trabalhadora também precisa ter qualidade de segurada na data indicada e estar efetivamente afastada, caso trabalhe.',
        'Tem direito quem cumpre os requisitos, e o INSS analisa cada pedido. Não há exigência de tempo mínimo de contribuição, e não é necessária perícia médica.',
      ],
      table: {
        caption: 'Regras do benefício segundo a página oficial do serviço',
        columns: ['Ponto', 'O que vale'],
        rows: [
          ['Duração', 'Até 6 meses'],
          ['Carência', 'Não é exigida'],
          ['Perícia médica', 'Não é necessária'],
          ['Como pedir', 'Pela internet, no Meu INSS'],
          ['Prazo de análise', 'Até 45 dias corridos'],
          ['Custo do serviço', 'Gratuito'],
        ],
      },
    },
    {
      heading: 'Como pedir pelo Meu INSS',
      paragraphs: [
        'O pedido é feito totalmente pela internet, e a segurada não precisa ir ao INSS. O caminho indicado é entrar no Meu INSS com CPF e senha, abrir o campo Do que você precisa?, buscar por Benefício por Afastamento Temporário ou Lei Maria da Penha e escolher Pedir Novo Benefício. O acesso exige conta gov.br nível Bronze, Prata ou Ouro.',
        'Os documentos são um documento com foto (RG, CIN, CNH ou CTPS), o CPF e a cópia da decisão judicial que assegure expressamente o afastamento do trabalho em decorrência da medida protetiva. Se houver procurador, ele apresenta também o próprio documento com foto, o CPF, a procuração e o documento de representação legal, quando for o caso.',
        'Se o sistema estiver indisponível, o canal é a Central 135, que atende de segunda a sábado, das 7h às 22h (horário de Brasília). O atendimento presencial só é necessário em último caso e deve ser agendado pelo 135 ou em unidade conveniada ao INSS, com espera de até 30 dias corridos. O andamento aparece no Meu INSS, em Consultar Pedidos.',
      ],
    },
    {
      heading: 'Quanto tempo leva e qual é o valor',
      paragraphs: [
        'A análise leva até 45 dias corridos. Na prática, quem fez o pedido em 2 de dezembro de 2026 pode ter a resposta até 16 de janeiro de 2027. Esse é um limite máximo informado pelo serviço, e o prazo real pode ser menor.',
        'O valor é calculado pelas mesmas regras do benefício por incapacidade temporária, o antigo auxílio-doença. A página oficial não traz um valor em reais, porque ele depende do histórico de contribuições de cada segurada. Para ter uma ideia do desconto e do líquido de um salário, a calculadora de salário líquido do portal ajuda a comparar.',
        'Quando a mulher não contribui para o INSS, a notícia da Agência Gov informa que cabe ao juiz determinar que o estado ou o município pague o período de até seis meses.',
      ],
    },
    {
      heading: 'Onde buscar ajuda em caso de violência',
      paragraphs: [
        'Em caso de violência ou risco, a Central de Atendimento à Mulher funciona pelo telefone 180, e a Polícia Militar atende emergências pelo 190. O pedido do benefício vem depois da medida protetiva, que é decidida pela Justiça.',
        'Quem já tem a decisão em mãos deve guardar uma cópia, porque ela é o documento principal do pedido no Meu INSS.',
      ],
    },
  ],
  faq: [
    {
      question: 'Os 5 mil são mulheres que já recebem o benefício?',
      answer:
        'Não necessariamente. A Agência Gov informa 5 mil requerimentos feitos até 2/12. O número de pagamentos confirmados não foi divulgado na matéria.',
    },
    {
      question:
        'Preciso passar por perícia ou ter contribuído por um tempo mínimo?',
      answer:
        'Não. Segundo a página oficial do serviço, não há carência e não é necessária avaliação médico-pericial. É preciso ser segurada e apresentar a decisão judicial.',
    },
    {
      question: 'Posso pedir sem ir ao INSS?',
      answer:
        'Sim. O pedido é feito pela internet, no Meu INSS, e, se o sistema estiver fora do ar, pela Central 135.',
    },
  ],
  sources: [
    {
      label:
        'Agência Gov: Cinco mil mulheres vítimas de violência requerem Benefício de Afastamento Protetivo (2/12/2026)',
      url: 'https://agenciagov.ebc.com.br/noticias/202612/segundo-wolney-queiroz-beneficio-de-afastamento-protetivo-contribui-para-enfrentar-a-violencia-contra-a-mulher',
    },
    {
      label:
        'gov.br: Solicitar Benefício de Afastamento Protetivo, Lei Maria da Penha',
      url: 'https://www.gov.br/pt-br/servicos/solicitar-beneficio-de-afastamento-protetivo-lei-maria-da-penha',
    },
    {
      label:
        'INSS: Benefício Lei Maria da Penha garante renda à mulher afastada do trabalho por situação de violência doméstica',
      url: 'https://www.gov.br/inss/pt-br/assuntos/noticias/beneficio-lei-maria-da-penha-do-inss-garante-renda-a-mulher-afastada-do-trabalho-por-situacao-de-violencia-domestica',
    },
    {
      label: 'Lei 11.340/2006 (Lei Maria da Penha)',
      url: 'https://www.planalto.gov.br/ccivil_03/_ato2004-2006/2006/lei/l11340.htm',
    },
  ],
} as const satisfies NewsDocument;
