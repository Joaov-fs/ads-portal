import type { NewsDocument } from '../../types';

export const newsPecAjusteFiscalAval = {
  kind: 'news',
  slug: 'pec-de-ajuste-fiscal-lula-da-aval-e-texto-deve-ir-ao-senado-em-7-12',
  title:
    'PEC de ajuste fiscal: Lula dá aval, e texto deve chegar ao Senado em 7/12',
  description:
    'Presidente aprovou em 5/12 a PEC de ajuste fiscal, esperada no Senado em 7/12. Veja o que está em discussão, o que o Planalto descarta e o trâmite.',
  category: 'politica',
  coverImage: {
    src: '/images/news/pec-de-ajuste-fiscal-lula-da-aval-e-texto-deve-ir-ao-senado-em-7-12.jpg',
    alt: 'Documento com os pontos da PEC de ajuste fiscal, calendário de dezembro com os dias 7 e 17 marcados, caneta e óculos.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'thales-xavier',
  publishedAt: '2026-12-05',
  updatedAt: '2026-12-05',
  tags: ['ajuste-fiscal', 'pec', 'senado', 'orcamento', 'politica'],
  featuredCalculators: ['porcentagem', 'contador-de-dias', 'bpc'],
  highlights: [
    {
      value: '7/12',
      label: 'Envio esperado ao Senado',
      note: 'O texto oficial ainda não foi divulgado.',
    },
    {
      value: 'R$ 80 bi',
      label: 'Efeito potencial estimado em 2027',
      note: 'Número apurado pela imprensa.',
    },
    {
      value: '49',
      label: 'Votos mínimos no Senado',
      note: 'Em dois turnos, como em toda PEC.',
    },
    {
      value: '17/12',
      label: 'Votação prevista do Orçamento',
      note: 'O governo quer aprovar a PEC antes.',
    },
  ],
  sections: [
    {
      heading: 'O que foi decidido em 5/12',
      paragraphs: [
        'O presidente Lula deu aval, no sábado, 5 de dezembro, à proposta de emenda à Constituição que forma a segunda etapa do ajuste das contas públicas. Segundo a cobertura publicada no mesmo dia, o texto deve ser protocolado na segunda-feira, 7 de dezembro, e começar a tramitar pelo Senado.',
        'Reportagens indicam que o senador Camilo Santana (PT-CE) deve ser o relator. O jornal Valor Econômico apurou que o conteúdo pode representar economia de cerca de R$ 80 bilhões em 2027, entre contenção de despesas e medidas de receita.',
        'É importante separar o que é fato do que ainda é expectativa. O texto oficial da PEC não foi divulgado. Datas, valores e detalhes vêm de relatos da imprensa e podem mudar até o protocolo ou durante a votação no Congresso.',
      ],
    },
    {
      heading: 'O que está em discussão e o que o governo descarta',
      image: {
        src: '/images/news/pec-de-ajuste-fiscal-lula-da-aval-e-texto-deve-ir-ao-senado-em-7-12-detalhe.jpg',
        alt: 'Detalhe do documento com envio em 7/12, votos exigidos e meta de aprovação antes de 17/12.',
        caption:
          'A PEC precisa de três quintos dos votos em dois turnos no Senado e na Câmara.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'Entre os pontos citados estão gatilhos para segurar despesas quando a dívida pública atingir determinados níveis, travas em gastos obrigatórios, incluindo os previdenciários, e mudanças em despesas que hoje ficam fora do arcabouço fiscal, como os precatórios. Também se discute reduzir o peso das emendas parlamentares, com a possibilidade de um mecanismo para cortar ou flexibilizar as de pagamento obrigatório.',
        'O Planalto descartou mudar a forma de crescimento dos recursos de saúde e educação e afirma que não vai reduzir direitos nem cortar benefícios sociais. Em nota de 3 de dezembro, o governo já tinha dito que não haveria alteração nos critérios de concessão do BPC e dos benefícios previdenciários.',
        'Há, porém, relatos de que a equipe econômica quer corrigir problemas identificados nas regras do BPC, sem detalhamento. Só o texto protocolado vai mostrar se algum artigo trata do benefício. Até lá, nenhum aposentado, pensionista ou beneficiário do BPC precisa fazer pedido ou recadastramento por causa da PEC.',
      ],
      table: {
        caption: 'Situação dos temas em 5/12/2026',
        columns: ['Tema', 'O que se sabe'],
        rows: [
          ['Gatilhos ligados à dívida', 'Citados nas reportagens'],
          ['Emendas parlamentares', 'Redução em discussão'],
          ['Precatórios', 'Mudança em discussão'],
          ['Saúde e educação', 'Planalto descarta mudar o crescimento'],
          ['BPC', 'Relatos divergem; aguardar o texto'],
        ],
      },
    },
    {
      heading: 'Como uma PEC é aprovada e por que há pressa',
      paragraphs: [
        'Uma emenda à Constituição exige três quintos dos votos em dois turnos em cada Casa. No Senado, que tem 81 integrantes, três quintos dão 48,6, ou seja, são necessários 49 votos. Na Câmara, com 513 deputados, a conta dá 307,8, o que significa 308 votos. Se a Câmara mudar o conteúdo aprovado pelos senadores, a parte alterada precisa voltar ao Senado.',
        'O governo quer aprovar a proposta antes da votação do Orçamento de 2027, prevista para 17 de dezembro. De 7 a 17 de dezembro são apenas 10 dias de intervalo. O relator do Orçamento, senador Eduardo Braga (MDB-AM), alertou que não vê condições de incluir a projeção de superávit primário sem a aprovação de novas medidas fiscais.',
        'Em 3 de dezembro, Lula se reuniu sobre o tema com os presidentes da Câmara, Hugo Motta, e do Senado, Davi Alcolumbre.',
      ],
    },
    {
      heading: 'O que isso significa para o seu bolso',
      paragraphs: [
        'A proposta não cria cobrança, não altera pagamentos de dezembro e não muda regra alguma enquanto não for aprovada e promulgada. O efeito que o cidadão pode sentir antes disso é indireto, pelo dólar e pelos juros, que têm reagido às notícias sobre o pacote.',
        'Um exemplo de como o câmbio chega ao consumidor: uma compra de US$ 100 custa R$ 550 com o dólar a R$ 5,50 e R$ 570 com o dólar a R$ 5,70, sem contar impostos e tarifas. São R$ 20 de diferença no mesmo produto.',
        'Os próximos passos a acompanhar são o protocolo do texto, a definição oficial do relator, a análise no Senado e depois na Câmara. Com a PEC publicada, será possível dizer quem é afetado, a partir de quando e em quanto.',
      ],
    },
  ],
  faq: [
    {
      question: 'A PEC de ajuste fiscal já está valendo?',
      answer:
        'Não. Em 5/12 houve o aval do presidente. O texto ainda precisa ser protocolado, aprovado em dois turnos no Senado e na Câmara e promulgado.',
    },
    {
      question: 'Uma PEC pode ser vetada pelo presidente?',
      answer:
        'Não. Emendas à Constituição não passam por sanção ou veto: depois de aprovadas, são promulgadas pelas mesas da Câmara e do Senado.',
    },
    {
      question: 'O BPC e a aposentadoria vão mudar?',
      answer:
        'O Planalto afirma que não haverá cortes em benefícios. Como há relatos sobre ajustes em regras do BPC, a confirmação depende do texto oficial.',
    },
  ],
  sources: [
    {
      label:
        'CNN Brasil (via Sim Notícias): Lula dá aval à PEC de ajuste fiscal',
      url: 'https://simnoticias.com.br/cnn-brasil/lula-da-aval-a-pec-de-ajuste-fiscal-texto-sera-apresentado-na-segunda-7/',
    },
    {
      label: 'Valor Econômico (via Headtopics): PEC pode render R$ 80 bilhões',
      url: 'https://br.headtopics.com/news/lula-bate-o-martelo-sobre-pec-de-ajuste-fiscal-com-foco-na-90482516',
    },
    {
      label: 'Transmissão Política: emendas e BPC entre os temas da PEC',
      url: 'https://transmissaopolitica.com.br/politica-nacional/2026/12/05/governo-lula-pec-ajuste-fiscal-emendas-bpc/',
    },
    {
      label: 'InfoMoney: nota do Planalto sobre saúde, educação e benefícios',
      url: 'https://www.infomoney.com.br/politica/planalto-lula-nao-cogitou-submeter-gastos-com-educacao-e-saude-ao-teto-do-arcabouco/',
    },
  ],
} as const satisfies NewsDocument;
