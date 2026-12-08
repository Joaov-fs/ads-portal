import type { NewsDocument } from '../../types';

export const newsDinheiroEsquecido63Bilhoes = {
  kind: 'news',
  slug: 'dinheiro-esquecido-r-6-3-bilhoes-em-bancos-dezembro-2026',
  title:
    'Dinheiro esquecido chega a R$ 6,3 bilhões: 23,6 milhões de pessoas podem resgatar',
  description:
    'Dados de outubro do Banco Central mostram R$ 6,3 bilhões parados em bancos e consórcios. Veja como consultar de graça e receber por Pix.',
  category: 'financas',
  coverImage: {
    src: '/images/news/dinheiro-esquecido-r-6-3-bilhoes-em-bancos-dezembro-2026.jpg',
    alt: 'Documento com o total de R$ 6,3 bilhões a receber, cofre de moedas, celular com consulta de valores e cédulas.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'thales-xavier',
  publishedAt: '2026-12-08',
  updatedAt: '2026-12-08',
  tags: ['valores-a-receber', 'banco-central', 'dinheiro-esquecido', 'pix'],
  featuredCalculators: ['porcentagem', 'cdb-x-poupanca'],
  highlights: [
    {
      value: 'R$ 6,3 bi',
      label: 'Ainda disponíveis para resgate',
      note: 'Dados de outubro, divulgados em 8/12.',
    },
    {
      value: '23,6 milhões',
      label: 'Pessoas físicas com saldo',
      note: 'Além de 2,6 milhões de empresas.',
    },
    {
      value: 'R$ 17,04 bi',
      label: 'Já devolvidos',
      note: 'Cerca de 73% do total identificado.',
    },
  ],
  sections: [
    {
      heading: 'O que o Banco Central divulgou em 8/12',
      paragraphs: [
        'O Sistema Valores a Receber (SVR) tinha R$ 6,3 bilhões esperando resgate no fim de outubro, segundo os dados que o Banco Central divulgou em 8 de dezembro. É dinheiro de clientes que ficou em bancos, consórcios, cooperativas e outras instituições depois de contas encerradas, cobranças indevidas ou cotas não retiradas.',
        'O número subiu cerca de R$ 270 milhões em relação ao levantamento anterior, de R$ 6,03 bilhões. Do total atual, R$ 4,62 bilhões pertencem a pessoas físicas e R$ 1,68 bilhão a empresas. São 23.628.631 pessoas e 2.597.095 empresas com algo a receber.',
        'Desde o início do programa, o sistema identificou R$ 23,34 bilhões e devolveu R$ 17,04 bilhões. Só em outubro, os resgates somaram cerca de R$ 295 milhões.',
      ],
    },
    {
      heading: 'Quanto cada um costuma ter a receber',
      image: {
        src: '/images/news/dinheiro-esquecido-r-6-3-bilhoes-em-bancos-dezembro-2026-detalhe.jpg',
        alt: 'Detalhe do documento com os valores de pessoas físicas, empresas e total já devolvido.',
        caption: 'A maior parte dos registros é de valores pequenos.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'A maioria dos saldos é baixa. De cada três registros, cerca de dois são de até R$ 10. Já os valores acima de R$ 1 mil aparecem em 665 mil registros, ou 2,36% do total. Quem tem dinheiro em mais de uma faixa ou instituição pode ser contado mais de uma vez.',
        'A conta ajuda a ajustar a expectativa. Dividindo os R$ 4,62 bilhões das pessoas físicas pelos 23,6 milhões de beneficiários, a média fica perto de R$ 196. Mas a média é puxada pelos poucos saldos altos, e o mais provável é encontrar uma quantia bem menor.',
        'Mesmo assim, a consulta leva poucos minutos e não custa nada. Para uma família de quatro pessoas, vale fazer quatro consultas, uma por CPF.',
      ],
      table: {
        caption: 'Registros por faixa de valor',
        columns: ['Faixa', 'Registros', 'Participação'],
        rows: [
          ['Até R$ 10', '18.881.029', '66,94%'],
          ['De R$ 10,01 a R$ 100', '5.778.926', '20,49%'],
          ['De R$ 100,01 a R$ 1.000', '2.882.192', '10,22%'],
          ['Acima de R$ 1.000', '665.037', '2,36%'],
        ],
      },
    },
    {
      heading: 'Como consultar e receber',
      paragraphs: [
        'Entre no site oficial do Valores a Receber, do Banco Central. Pessoa física informa CPF e data de nascimento. Empresa informa CNPJ e data de abertura. Essa primeira etapa só diz se existe ou não algum valor.',
        'Para ver quanto é e pedir o dinheiro, é preciso entrar com a conta gov.br de nível prata ou ouro, com a verificação em duas etapas ativada. Com uma chave Pix que não seja aleatória, como o CPF, o pagamento sai em até 12 dias úteis. Sem Pix, o acerto é combinado direto com a instituição, sem prazo máximo definido.',
        'Quem tem o CPF cadastrado como chave Pix também pode ativar o recebimento automático, disponível para pessoas físicas desde maio de 2025. Assim, os novos valores informados pelas instituições participantes caem na conta sem um pedido a cada vez.',
        'Herdeiros e representantes legais podem consultar valores de pessoas falecidas, informando o CPF e a data de nascimento do titular, e seguir as instruções do sistema para o resgate.',
      ],
    },
    {
      heading: 'Onde está o dinheiro e como evitar golpe',
      paragraphs: [
        'Os bancos concentram R$ 2,93 bilhões do total. Depois vêm as administradoras de consórcio, com R$ 1,88 bilhão, e as cooperativas, com R$ 860 milhões. Instituições de pagamento somam R$ 402 milhões e financeiras, R$ 132 milhões. O restante está em corretoras, distribuidoras e outras empresas. Por isso vale consultar mesmo quem nunca deixou conta aberta em banco, mas já participou de um consórcio.',
        'O Banco Central não envia link por mensagem, não liga pedindo senha e não cobra taxa para liberar o saldo. Se alguém prometer adiantar o resgate em troca de um Pix, é golpe. Digite o endereço do site no navegador e não instale aplicativos enviados por terceiros.',
        'Se o valor encontrado for relevante, decida o destino antes de gastar: abater uma dívida cara costuma render mais do que deixar o dinheiro parado. Sem dívidas, a calculadora de CDB x poupança do PortalFina ajuda a comparar onde guardar.',
      ],
    },
  ],
  faq: [
    {
      question: 'Posso consultar valores de um familiar que morreu?',
      answer:
        'Sim. Herdeiros e representantes legais podem consultar com o CPF e a data de nascimento do titular e seguir as instruções do sistema.',
    },
    {
      question: 'Preciso pagar alguma taxa para receber?',
      answer:
        'Não. A consulta e o resgate são gratuitos. Cobrança antecipada é sinal de golpe.',
    },
    {
      question: 'Em quanto tempo o Pix cai na conta?',
      answer:
        'Em até 12 dias úteis, quando o pedido é feito pelo sistema com uma chave Pix que não seja aleatória.',
    },
  ],
  sources: [
    {
      label: 'Banco Central: Valores a Receber',
      url: 'https://www.bcb.gov.br/meubc/valores-a-receber',
    },
    {
      label:
        'SBT News: R$ 6,3 bilhões ainda podem ser resgatados, com dados do BC',
      url: 'https://sbtnews.sbt.com.br/noticia/economia/dinheiro-esquecido-r-6-3-bilhoes-ainda-podem-ser-resgatados',
    },
    {
      label: 'O Especialista (Safra): BC busca donos de R$ 6,3 bilhões',
      url: 'https://oespecialista.safra.com.br/valores-esquecidos-svr-bc-r-63-bilhoes/',
    },
    {
      label: 'Agência Brasil: levantamento anterior do dinheiro esquecido',
      url: 'https://agenciabrasil.ebc.com.br/economia/noticia/2026-11/dinheiro-esquecido-no-sistema-financeiro-ultrapassa-r-6-bilhoes',
    },
  ],
} as const satisfies NewsDocument;
