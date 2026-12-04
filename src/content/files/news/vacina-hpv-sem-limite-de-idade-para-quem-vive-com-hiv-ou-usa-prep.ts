import type { NewsDocument } from '../../types';

export const newsVacinaHpvAcima45HivPrep = {
  kind: 'news',
  slug: 'vacina-hpv-sem-limite-de-idade-para-quem-vive-com-hiv-ou-usa-prep',
  title:
    'Vacina contra HPV no SUS perde limite de idade para quem vive com HIV ou usa PrEP',
  description:
    'O SUS passou a vacinar contra o HPV pessoas acima de 45 anos que vivem com HIV ou usam PrEP. Veja quem pode, as três doses e onde se vacinar.',
  category: 'brasil',
  coverImage: {
    src: '/images/news/vacina-hpv-sem-limite-de-idade-para-quem-vive-com-hiv-ou-usa-prep.jpg',
    alt: 'Caderneta de vacinação, documento com o resumo da nova regra da vacina contra o HPV, frasco e seringa.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'thales-xavier',
  publishedAt: '2026-12-04',
  updatedAt: '2026-12-04',
  tags: ['hpv', 'vacinacao', 'sus', 'hiv', 'saude-publica'],
  featuredCalculators: ['contador-de-dias'],
  highlights: [
    {
      value: '3 doses',
      label: 'Esquema para os dois grupos',
      note: 'Segunda em 2 meses e terceira em 6 meses.',
    },
    {
      value: '494 mil',
      label: 'Pessoas com HIV acima de 45 anos',
      note: 'Cerca de 40% das pessoas vivendo com HIV.',
    },
    {
      value: '20,6 mil',
      label: 'Usuários de PrEP nessa faixa',
      note: 'Identificados em um período de 12 meses.',
    },
  ],
  sections: [
    {
      heading: 'O que mudou na vacinação contra o HPV',
      paragraphs: [
        'O Ministério da Saúde retirou o limite máximo de idade para a vacina contra o HPV oferecida pelo SUS a pessoas que vivem com HIV ou aids e a usuários da PrEP, a profilaxia pré-exposição ao HIV. A medida foi anunciada em 1º de dezembro, Dia Mundial de Luta contra a Aids.',
        'Antes, a oferta para esses dois grupos ia até os 45 anos. Agora, quem passou dessa idade também pode se vacinar, desde que nunca tenha recebido a vacina ou esteja com o esquema incompleto.',
        'A mudança não vale para toda a população adulta. No calendário de rotina, a vacina continua destinada a crianças e adolescentes de 9 a 14 anos. Outras situações seguem regras próprias, por isso quem tem dúvida deve perguntar na unidade de saúde.',
      ],
      table: {
        caption: 'Quem pode se vacinar, segundo o anúncio de 1º/12',
        columns: ['Grupo', 'Regra'],
        rows: [
          ['9 a 14 anos', 'Calendário de rotina'],
          ['Pessoas com HIV ou aids', 'Sem limite máximo de idade'],
          ['Usuários de PrEP', 'Sem limite máximo de idade'],
        ],
      },
    },
    {
      heading: 'Como funcionam as três doses',
      image: {
        src: '/images/news/vacina-hpv-sem-limite-de-idade-para-quem-vive-com-hiv-ou-usa-prep-detalhe.jpg',
        alt: 'Detalhe do resumo da vacina contra o HPV: três doses, com a segunda após 2 meses e a terceira após 6 meses.',
        caption:
          'O intervalo das doses é contado a partir da primeira aplicação.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'Para os dois grupos, o esquema tem três doses. A segunda é aplicada dois meses depois da primeira, e a terceira, seis meses depois da primeira. Quem já tomou uma ou duas doses deve levar a caderneta para que a equipe avalie o que falta.',
        'Um exemplo prático: quem tomar a primeira dose em 8 de dezembro de 2026 terá a segunda prevista para 8 de fevereiro de 2027 e a terceira para 8 de junho de 2027. A data exata é marcada pela equipe de vacinação. A calculadora de contagem de dias ajuda a conferir os intervalos.',
        'No SUS, a vacina é gratuita: as três doses custam R$ 0 para quem faz parte dos grupos atendidos. A versão usada é a quadrivalente, que protege contra os tipos 6, 11, 16 e 18 do HPV.',
      ],
    },
    {
      heading: 'Onde se vacinar e o que levar',
      paragraphs: [
        'A aplicação é feita em serviços públicos com sala de vacinação. Entre eles estão as unidades básicas de saúde, os serviços especializados em HIV, os serviços que acompanham quem usa PrEP e os Centros de Testagem e Aconselhamento.',
        'Vale levar documento com foto, o Cartão SUS e a caderneta de vacinação, se houver. Como cada município organiza o atendimento de um jeito, é bom confirmar horário e eventual comprovante do acompanhamento antes de sair de casa.',
        'A vacina não substitui os exames de rastreamento dos cânceres associados ao HPV, o acompanhamento de lesões nem as outras formas de prevenção de infecções sexualmente transmissíveis. O Ministério da Saúde destaca que o benefício é maior quando a aplicação ocorre antes do início da vida sexual, e a avaliação individual cabe à equipe de saúde.',
      ],
    },
    {
      heading: 'O cenário do HIV no país',
      paragraphs: [
        'O anúncio veio junto com o boletim epidemiológico de 2026. Os novos casos de HIV passaram de 39.198 em 2024 para 39.051 em 2025, queda de 0,4%. Os casos de aids foram de 37.343 para 37.082, redução de 0,7%.',
        'A mortalidade por aids caiu de 5,3 para 3,4 óbitos por 100 mil habitantes entre 2015 e 2025. O número de usuários de PrEP no SUS saiu de 50,8 mil em 2022 para 166,2 mil em outubro de 2026.',
        'Segundo o ministério, cerca de 494 mil pessoas que vivem com HIV têm mais de 45 anos, o equivalente a cerca de 40% desse total. Também foram identificados mais de 20,6 mil usuários de PrEP nessa faixa em 12 meses. Nem todos precisam das doses, porque isso depende do histórico de vacinação.',
      ],
    },
  ],
  faq: [
    {
      question: 'Qualquer pessoa acima de 45 anos pode tomar a vacina no SUS?',
      answer:
        'Não. A retirada do limite de idade vale para quem vive com HIV ou aids e para usuários de PrEP que não foram vacinados ou estão com o esquema incompleto.',
    },
    {
      question: 'Já tomei uma dose. Preciso recomeçar?',
      answer:
        'Leve a caderneta a uma sala de vacinação. A equipe verifica o histórico e orienta quais doses faltam.',
    },
  ],
  sources: [
    {
      label:
        'Ministério da Saúde: vacinação contra HPV para pessoas acima de 45 anos com HIV ou em PrEP',
      url: 'https://www.gov.br/saude/pt-br/assuntos/noticias/2026/dezembro/ministerio-da-saude-amplia-vacinacao-contra-hpv-para-pessoas-acima-de-45-anos-que-vivem-com-hiv-ou-usam-prep',
    },
    {
      label: 'Ministério da Saúde: boletim epidemiológico de HIV e aids 2026',
      url: 'https://www.gov.br/saude/pt-br/assuntos/noticias/2026/dezembro/pela-primeira-vez-em-40-anos-brasil-registra-queda-em-infeccoes-pelo-hiv-casos-de-aids-e-mortalidade',
    },
    {
      label: 'Agência Brasil: vacinação contra HPV é ampliada',
      url: 'https://agenciabrasil.ebc.com.br/saude/noticia/2026-12/vacinacao-contra-hpv-e-ampliada-para-maiores-de-45-com-hiv',
    },
  ],
} as const satisfies NewsDocument;
