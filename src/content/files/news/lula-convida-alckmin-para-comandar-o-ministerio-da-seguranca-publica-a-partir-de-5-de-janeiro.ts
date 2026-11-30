import type { NewsDocument } from '../../types';

export const newsAlckminMinisterioSegurancaPublica = {
  kind: 'news',
  slug: 'lula-convida-alckmin-para-comandar-o-ministerio-da-seguranca-publica-a-partir-de-5-de-janeiro',
  title:
    'Lula convida Alckmin para comandar o Ministério da Segurança Pública, a ser criado no novo mandato, a partir de 5 de janeiro',
  description:
    'O Planalto informou em 30/11 que Geraldo Alckmin será o ministro da Segurança Pública, pasta nova que o governo criará no mandato que começa em 5 de janeiro.',
  category: 'politica',
  coverImage: {
    src: '/images/news/lula-convida-alckmin-para-comandar-o-ministerio-da-seguranca-publica-a-partir-de-5-de-janeiro.jpg',
    alt: 'Documento sobre o ministério novo, calendário de janeiro de 2027 com o dia 5 marcado, etiqueta com o nome de Alckmin e celular sobre fundo azul.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'pedro-bueno-salvador',
  publishedAt: '2026-11-30',
  updatedAt: '2026-11-30',
  tags: [
    'seguranca-publica',
    'alckmin',
    'governo-lula',
    'ministerio',
    'pec-da-seguranca',
  ],
  featuredCalculators: ['porcentagem'],
  highlights: [
    {
      value: '30/11',
      label: 'Convite de Lula a Alckmin',
      note: 'Reunião no Palácio do Planalto.',
    },
    {
      value: '5/1',
      label: 'Início do novo mandato',
      note: 'Data em que a pasta passa a existir, segundo o Planalto.',
    },
  ],
  sections: [
    {
      heading: 'O que o Planalto anunciou',
      paragraphs: [
        'O vice-presidente Geraldo Alckmin será o ministro da Segurança Pública, pasta a ser criada no próximo mandato do presidente Luiz Inácio Lula da Silva, que começa em 5 de janeiro, segundo a Agência Brasil. O convite foi feito por Lula na tarde de segunda-feira, 30 de novembro, em reunião no Palácio do Planalto.',
        'A informação vem de nota do Planalto. A reportagem da Agência Brasil não traz o número nem a data do ato oficial que criará o ministério. Em 5/11, a mesma agência já havia noticiado que o presidente pretendia criar a pasta por medida provisória.',
      ],
    },
    {
      heading: 'O que o ministério vai fazer, segundo o governo',
      image: {
        src: '/images/news/lula-convida-alckmin-para-comandar-o-ministerio-da-seguranca-publica-a-partir-de-5-de-janeiro-detalhe.jpg',
        alt: 'Detalhe do documento com convite de 30/11, cargo de ministro, pasta de Segurança Pública e novo mandato a partir de 5/1.',
        caption: 'Os dados centrais do anúncio de 30 de novembro de 2026.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'De acordo com o Planalto, o ministério coordenará, em articulação com estados e municípios, a execução das políticas nacionais de segurança pública. O objetivo declarado é fortalecer a integração entre União, estados e municípios no enfrentamento às organizações criminosas.',
        'A nota liga a criação da pasta à PEC da Segurança Pública, que o governo diz ter sido aprovada no Congresso. Segundo o Planalto, o texto amplia os recursos do setor, garante financiamento contínuo e prevê penas mais severas e regimes mais rigorosos. O Senado aprovou a proposta em 3/11 por 75 votos a 0, e o portal já explicou o que muda no texto.',
        'A reportagem não detalha medidas práticas para a população além dessas diretrizes. Por isso, o efeito para o cidadão dependerá do ato que criar o ministério e das regras definidas depois da posse.',
      ],
    },
    {
      heading: 'O que ainda não está definido',
      paragraphs: [
        'Ainda não há, nas fontes consultadas, o ato oficial de criação, a estrutura do ministério nem a lista de órgãos que ficarão sob o comando de Alckmin. A reportagem também não informa o que acontece com o cargo que ele ocupa hoje.',
        'Enquanto isso, a pasta só passa a existir no novo mandato, que começa em 5 de janeiro. Até lá, as políticas de segurança continuam com a estrutura atual do governo federal.',
      ],
    },
  ],
  faq: [
    {
      question: 'Quem será o ministro da Segurança Pública?',
      answer:
        'O vice-presidente Geraldo Alckmin, segundo nota do Planalto divulgada em 30/11 após o convite de Lula.',
    },
    {
      question: 'Quando o ministério começa a funcionar?',
      answer:
        'A pasta será criada no próximo mandato de Lula, que começa em 5 de janeiro. O ato oficial de criação ainda não foi detalhado.',
    },
    {
      question: 'O que o ministério vai coordenar?',
      answer:
        'Segundo o Planalto, a execução das políticas nacionais de segurança pública, em articulação com estados e municípios.',
    },
  ],
  sources: [
    {
      label:
        'Agência Brasil: Alckmin vai comandar o ministério da Segurança Pública',
      url: 'https://agenciabrasil.ebc.com.br/politica/noticia/2026-11/alckmin-vai-comandar-o-ministerio-da-seguranca-publica',
    },
    {
      label:
        'Agência Brasil: Lula vai criar Ministério da Segurança Pública com Medida Provisória',
      url: 'https://agenciabrasil.ebc.com.br/politica/noticia/2026-11/lula-vai-criar-ministerio-da-seguranca-publica-com-medida-provisoria',
    },
    {
      label: 'Planalto: notícias do governo federal',
      url: 'https://www.gov.br/planalto/pt-br/acompanhe-o-planalto/noticias',
    },
  ],
} as const satisfies NewsDocument;
