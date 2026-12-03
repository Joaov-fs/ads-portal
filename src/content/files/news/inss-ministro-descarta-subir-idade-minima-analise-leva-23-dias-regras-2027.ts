import type { NewsDocument } from '../../types';

export const newsInssIdadeMinimaPrazos23Dias = {
  kind: 'news',
  slug: 'inss-ministro-descarta-subir-idade-minima-analise-leva-23-dias-regras-2027',
  title:
    'INSS: ministro descarta subir idade mínima e diz que análise leva 23 dias',
  description:
    'Wolney Queiroz afirma que não haverá nova idade mínima e que a perícia sai em 16 dias. As regras de transição já previstas para 2027 continuam valendo.',
  category: 'beneficios',
  coverImage: {
    src: '/images/news/inss-ministro-descarta-subir-idade-minima-analise-leva-23-dias-regras-2027.jpg',
    alt: 'Documento com prazos do INSS e idades de 2027, calendário de janeiro de 2027, celular do Meu INSS, caneta e moedas.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'pedro-bueno-salvador',
  publishedAt: '2026-12-03',
  updatedAt: '2026-12-03',
  tags: ['inss', 'aposentadoria', 'previdencia', 'pericia', 'beneficios'],
  featuredCalculators: ['contador-de-dias', 'inss'],
  highlights: [
    {
      value: '23 dias',
      label: 'Tempo médio de análise',
      note: 'Segundo o ministro. O prazo legal é de 45 dias.',
    },
    {
      value: '16 dias',
      label: 'Espera média por perícia',
      note: 'Já passou de 200 dias, segundo o ministro.',
    },
    {
      value: 'R$ 3,5 bi',
      label: 'Descontos indevidos devolvidos',
      note: 'A cerca de 5 milhões de aposentados e pensionistas.',
    },
  ],
  sections: [
    {
      heading: 'O que o ministro disse sobre a idade mínima',
      paragraphs: [
        'O ministro da Previdência Social, Wolney Queiroz, afirmou em 2/12, no programa Bom Dia, Ministro, que o presidente Lula descartou mudar a idade mínima para a aposentadoria. Segundo ele, os serviços do INSS continuarão recebendo ajustes para ganhar eficiência, mas a diretriz é não aumentar a idade para se aposentar.',
        'A fala veio depois que Luiz Carlos Trabuco, escolhido para o Ministério da Fazenda a partir de 2027, defendeu reformas permanentes na Previdência. Wolney disse esperar uma conversa com ele e reforçou que a orientação do presidente já está definida.',
        'A declaração é uma posição do governo, não uma lei nova. Qualquer mudança na idade mínima prevista na Constituição precisaria passar pelo Congresso.',
      ],
    },
    {
      heading: 'Atenção: as regras de transição ainda mudam em 2027',
      image: {
        src: '/images/news/inss-ministro-descarta-subir-idade-minima-analise-leva-23-dias-regras-2027-detalhe.jpg',
        alt: 'Close do documento com os prazos de análise, perícia e o limite legal do INSS.',
        caption:
          'Os prazos citados pelo ministro ficam abaixo do limite legal de 45 dias.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'Descartar uma nova reforma não congela o calendário da reforma de 2019. Quem já contribuía antes de 13/11/2019 e usa as regras de transição encontra requisitos maiores a partir de 1/1/2027, segundo o Ministério da Previdência.',
        'Na idade mínima progressiva, a mulher passa a precisar de 60 anos e o homem de 65 anos, com 30 e 35 anos de contribuição. Na regra dos pontos, que soma idade e tempo de contribuição, a exigência sobe para 94 pontos para mulheres e 104 para homens.',
        'Um exemplo: uma mulher com 59 anos e 8 meses de idade e 30 anos de contribuição completos em dezembro de 2026 cumpre a idade progressiva deste ano, de 59 anos e 6 meses. Pela regra do direito adquirido, ela mantém esse direito mesmo que faça o pedido em 2027. Quem só completar os requisitos em janeiro terá de atender às exigências novas.',
      ],
      table: {
        caption: 'Regras de transição do INSS em 2026 e 2027',
        columns: ['Requisito', '2026', '2027'],
        rows: [
          ['Idade progressiva, mulher', '59 anos e 6 meses', '60 anos'],
          ['Idade progressiva, homem', '64 anos e 6 meses', '65 anos'],
          ['Pontos, mulher', '93', '94'],
          ['Pontos, homem', '103', '104'],
        ],
      },
    },
    {
      heading: 'Quanto tempo o pedido deve levar',
      paragraphs: [
        'Wolney declarou que o estoque de requerimentos fora do prazo legal foi zerado e que a análise leva, em média, 23 dias. A lei dá ao INSS até 45 dias. Na perícia médica, a espera média informada é de 16 dias, contra mais de 200 dias em períodos anteriores.',
        'Para ter uma ideia no calendário: contando dias corridos a partir de um pedido feito em 3/12, 23 dias levam a 26/12, enquanto 45 dias chegam a 17/1/2027. A média não é garantia. Cada processo pode andar mais rápido ou mais devagar, principalmente quando o INSS pede documentos extras.',
        'O ministro também atribuiu à redução dos prazos uma economia de R$ 12,6 bilhões em 2026. Os números de fila e de prazos são informados pelo próprio ministério.',
      ],
    },
    {
      heading: 'Descontos devolvidos e o que fazer agora',
      paragraphs: [
        'Sobre os descontos associativos cobrados sem autorização, Wolney disse que mais de R$ 3,5 bilhões foram devolvidos a cerca de 5 milhões de aposentados e pensionistas e que o mecanismo de desconto foi encerrado. Dividindo os dois valores, a média fica em torno de R$ 700 por pessoa, mas cada devolução depende do que foi descontado.',
        'Para quem está perto de se aposentar, o passo prático é conferir o extrato de contribuições, o CNIS, no Meu INSS. Vínculos faltando ou salários errados podem tirar meses da conta e fazer diferença na virada do ano. Vale também usar a simulação de aposentadoria do aplicativo e guardar carteira de trabalho, carnês e comprovantes.',
        'Desconfie de mensagens que prometem antecipar o benefício ou evitar a mudança de regra mediante pagamento. O pedido ao INSS é gratuito e pode ser feito pelo Meu INSS, com orientação pela Central 135.',
      ],
    },
  ],
  faq: [
    {
      question: 'A idade mínima da aposentadoria vai subir de novo?',
      answer:
        'O ministro da Previdência afirma que o governo descartou uma nova mudança. As regras de transição criadas em 2019, porém, seguem avançando conforme o calendário.',
    },
    {
      question: 'Quem completar os requisitos em 2026 perde o direito em 2027?',
      answer:
        'Não. Quem cumprir todos os requisitos de uma modalidade até 31/12/2026 mantém o direito, mesmo pedindo depois.',
    },
    {
      question: 'Qual é o prazo para o INSS analisar um pedido?',
      answer:
        'O limite legal citado é de 45 dias. Segundo o ministro, a média atual é de 23 dias.',
    },
  ],
  sources: [
    {
      label:
        'Agência Brasil: Previdência terá ajustes, mas sem mudança na idade mínima',
      url: 'https://agenciabrasil.ebc.com.br/economia/noticia/2026-12/previdencia-tera-ajustes-mas-sem-mudanca-na-idade-minima-diz-wolney',
    },
    {
      label:
        'Agência Gov: fila de espera do INSS continua zerada, diz ministro',
      url: 'https://agenciagov.ebc.com.br/noticias/202612/fila-de-espera-do-inss-continua-zerada-afirma-ministro',
    },
    {
      label:
        'Ministério da Previdência: INSS 2027, as novas regras para se aposentar',
      url: 'https://www.gov.br/previdencia/pt-br/noticias/2026/novembro/inss-2027-conheca-as-novas-regras-para-se-aposentar',
    },
  ],
} as const satisfies NewsDocument;
