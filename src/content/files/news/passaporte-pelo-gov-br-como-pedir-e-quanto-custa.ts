import type { NewsDocument } from '../../types';

export const newsPassaportePeloGovBr = {
  kind: 'news',
  slug: 'passaporte-pelo-gov-br-como-pedir-e-quanto-custa',
  title:
    'Passaporte agora pode ser pedido pelo Gov.br: veja taxa de R$ 257,25 e passo a passo',
  description:
    'Desde 14/12, o pedido de passaporte também começa pelo Gov.br, com dados preenchidos. Veja taxa, documentos, prazos e exemplo para uma família.',
  category: 'brasil',
  coverImage: {
    src: '/images/news/passaporte-pelo-gov-br-como-pedir-e-quanto-custa.jpg',
    alt: 'Ilustração com um passaporte, um celular com acesso pelo Gov.br, cédulas e uma ficha com as taxas de emissão.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'pedro-bueno-salvador',
  publishedAt: '2026-12-14',
  updatedAt: '2026-12-14',
  tags: ['passaporte', 'policia-federal', 'gov-br', 'viagem', 'documentos'],
  featuredCalculators: ['porcentagem', 'contador-de-dias'],
  highlights: [
    {
      value: 'R$ 257,25',
      label: 'Taxa do passaporte comum',
      note: 'Valor para adultos e crianças.',
    },
    {
      value: '14/12',
      label: 'Pedido pelo Gov.br liberado',
      note: 'Sistema antigo segue valendo por ora.',
    },
    {
      value: '6 a 10',
      label: 'Dias úteis para ficar pronto',
      note: 'Estimativa após o atendimento.',
    },
  ],
  sections: [
    {
      heading: 'O que mudou em 14 de dezembro',
      paragraphs: [
        'O pedido de passaporte passou a poder ser feito também pela plataforma Gov.br a partir de 14 de dezembro. Ao entrar com a conta, o sistema preenche automaticamente parte do formulário com os dados já cadastrados. Segundo a Polícia Federal, isso reduz erros de digitação e informações que não batem.',
        'Para usar o novo caminho é preciso ter conta Gov.br, inclusive para crianças e adolescentes, que precisam de conta própria. Na fase de adaptação, o sistema antigo continua funcionando.',
        'A mudança está no começo do processo. O pagamento da taxa, o agendamento e o atendimento presencial em um posto da Polícia Federal continuam obrigatórios, inclusive para menores.',
      ],
    },
    {
      heading: 'Passo a passo até receber o documento',
      image: {
        src: '/images/news/passaporte-pelo-gov-br-como-pedir-e-quanto-custa-detalhe.jpg',
        alt: 'Detalhe da ficha com a taxa de R$ 257,25, a urgência de R$ 334,42 e o prazo de 6 a 10 dias úteis.',
        caption:
          'As taxas e os prazos do passaporte, em ilustração do PortalFina.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'Primeiro, preencha o formulário e confira cada campo, porque informação errada atrasa a emissão. Depois, pague a taxa gerada no envio, por PIX, cartão de crédito no PagTesouro, boleto ou débito autorizado no banco. O PIX é compensado na hora e os outros meios podem levar de 24 a 72 horas.',
        'Com o pagamento confirmado, agende o atendimento e escolha bem o posto, pois a retirada é feita no mesmo lugar. No dia marcado, leve os documentos originais: cópias não são aceitas, nem autenticadas. Ali são coletadas as digitais e a foto.',
        'A estimativa é de 6 a 10 dias úteis para o documento ficar pronto, podendo aumentar perto de férias escolares e feriados. Quem não retirar em até 90 dias corridos tem o passaporte cancelado e perde o valor pago.',
      ],
      table: {
        caption: 'Taxas do passaporte comum',
        columns: ['Situação', 'Valor total'],
        rows: [
          ['Emissão comum', 'R$ 257,25'],
          ['Urgência ou emergência', 'R$ 334,42'],
          ['Anterior válido perdido ou não apresentado', 'R$ 514,50'],
        ],
      },
    },
    {
      heading: 'Documentos que costumam ser pedidos',
      paragraphs: [
        'Para adultos, a Polícia Federal exige CPF regular ou pendente de regularização e documento de identidade com nome completo, data e local de nascimento e filiação, como a carteira de identidade ou a CNH. Passaporte anterior ainda válido precisa ser entregue no atendimento.',
        'Também podem ser exigidos comprovação de quitação eleitoral, situação militar para homens de 19 a 45 anos e certidões que expliquem mudança de nome. A lista completa varia com o caso e deve ser conferida antes de ir ao posto.',
        'Para menores de 18 anos, há ainda a autorização dos pais. Se apenas um deles comparecer, o outro precisa enviar autorização com firma reconhecida, salvo as exceções previstas, como decisão judicial. Crianças menores de 12 anos podem usar a certidão de nascimento como identidade.',
      ],
    },
    {
      heading: 'Exemplo: quanto custa para uma família',
      paragraphs: [
        'Um casal com um filho paga três taxas comuns de R$ 257,25, ou R$ 771,75 no total. Se um dos adultos perdeu um passaporte que ainda era válido, a taxa dele sobe para R$ 514,50 e a conta da família passa a R$ 1.029,00.',
        'Vale olhar a validade. Para maiores de 18 anos o documento dura 10 anos, o que equivale a cerca de R$ 25,73 por ano. Entre 4 e 18 anos, dura 5 anos, cerca de R$ 51,45 por ano. Para crianças mais novas, a validade é menor, de 1 a 4 anos, conforme a idade.',
        'Quem tem viagem marcada deve começar com folga: some o tempo de compensação do pagamento, a espera pela data de atendimento e o prazo de emissão. Verifique também se o país de destino exige visto ou validade mínima do passaporte.',
      ],
    },
  ],
  faq: [
    {
      question: 'Preciso ir à Polícia Federal mesmo pedindo pelo Gov.br?',
      answer:
        'Sim. O atendimento presencial para conferir documentos e coletar digitais e foto continua obrigatório.',
    },
    {
      question: 'O sistema antigo acabou?',
      answer: 'Não. Na fase de adaptação, ele continua valendo.',
    },
    {
      question: 'Quanto custa o passaporte?',
      answer: 'A taxa comum é de R$ 257,25. Urgência custa R$ 334,42 no total.',
    },
  ],
  sources: [
    {
      label:
        'Agência Brasil: solicitação de passaporte passa a ser feita pelo Gov.br',
      url: 'https://agenciabrasil.ebc.com.br/geral/noticia/2026-12/solicitacao-de-passaporte-passa-ser-feita-pelo-govbr',
    },
    {
      label: 'Gov.br: obter passaporte comum para brasileiro',
      url: 'https://www.gov.br/pt-br/servicos/obter-passaporte-comum-para-brasileiro',
    },
    {
      label: 'Polícia Federal: documentação para o passaporte',
      url: 'https://www.gov.br/pf/pt-br/assuntos/passaporte/documentacao/lista-brasileiro',
    },
  ],
} as const satisfies NewsDocument;
