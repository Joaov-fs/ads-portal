import type { NewsDocument } from '../../types';

export const newsPlanaltoBpcPrevidenciaPacoteFiscal = {
  kind: 'news',
  slug: 'planalto-descarta-cortes-no-bpc-e-previdencia-pacote-fiscal-ate-7-12',
  title:
    'Planalto descarta cortes no BPC e na Previdência e nega recuo em saúde e educação; pacote é esperado até 7/12',
  description:
    'Nota do Planalto de 3/12 diz que não haverá mudança nos critérios do BPC e da Previdência. Veja o que ainda está em estudo no pacote fiscal.',
  category: 'beneficios',
  coverImage: {
    src: '/images/news/planalto-descarta-cortes-no-bpc-e-previdencia-pacote-fiscal-ate-7-12.jpg',
    alt: 'Documento com o resumo da nota sobre o pacote fiscal, calendário de dezembro com o dia 7 marcado, cartão de benefício e cédulas.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'pedro-bueno-salvador',
  publishedAt: '2026-12-04',
  updatedAt: '2026-12-04',
  tags: ['bpc', 'inss', 'previdencia', 'ajuste-fiscal', 'beneficios'],
  featuredCalculators: ['bpc', 'porcentagem'],
  highlights: [
    {
      value: '7/12',
      label: 'Data limite esperada para o pacote',
      note: 'Segundo a cobertura da nota de 3/12.',
    },
    {
      value: 'R$ 1.621',
      label: 'Salário mínimo e BPC em 2026',
      note: 'O BPC paga um salário mínimo por mês.',
    },
    {
      value: '3/5',
      label: 'Votos exigidos para aprovar uma PEC',
      note: 'Em dois turnos na Câmara e no Senado.',
    },
  ],
  sections: [
    {
      heading: 'O que o Planalto afirmou em 3/12',
      paragraphs: [
        'Em nota divulgada em 3 de dezembro, o Palácio do Planalto afirmou que o presidente Lula "em nenhum momento defendeu ou cogitou" limitar o crescimento dos recursos de saúde e educação às regras do arcabouço fiscal. A Secretaria de Comunicação também declarou que não houve recuo do presidente sobre o tema.',
        'A mesma posição tratou de benefícios pagos pelo INSS: segundo a nota, não haverá cortes nem alterações nos critérios de concessão dos benefícios previdenciários e do Benefício de Prestação Continuada, o BPC. O governo disse ainda que mantém o compromisso de equilibrar as contas sem retirar direitos da população.',
        'A manifestação veio depois de reportagens publicadas no mesmo dia segundo as quais o presidente teria barrado a ideia de conter a alta das despesas com saúde e educação. Há, portanto, duas versões sobre o que foi discutido internamente: a das reportagens e a do Planalto. O texto do pacote ainda não foi apresentado.',
      ],
    },
    {
      heading: 'O que muda agora para quem recebe BPC ou benefício do INSS',
      image: {
        src: '/images/news/planalto-descarta-cortes-no-bpc-e-previdencia-pacote-fiscal-ate-7-12-detalhe.jpg',
        alt: 'Detalhe do resumo da nota: sem mudança nos critérios do BPC e da Previdência e pacote esperado até 7/12.',
        caption:
          'Os pontos da nota de 3 de dezembro. O texto das propostas ainda não foi enviado ao Congresso.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'Na prática, nada muda neste momento. Os critérios de acesso ao BPC e às aposentadorias e pensões continuam os mesmos, e nenhum beneficiário precisa fazer pedido, recadastramento ou pagamento por causa do pacote. Obrigações que já existiam antes, como manter o Cadastro Único atualizado no caso do BPC, seguem valendo.',
        'O BPC paga um salário mínimo por mês, hoje R$ 1.621, a idosos a partir de 65 anos e a pessoas com deficiência que cumpram os requisitos, entre eles o de renda familiar. O benefício não tem 13º. A proposta de orçamento de 2027 prevê salário mínimo de R$ 1.741, valor que ainda é uma previsão.',
        'Um exemplo com essa previsão: se o mínimo for confirmado em R$ 1.741, quem recebe o BPC passará a ter R$ 120 a mais por mês, ou R$ 1.440 em 12 pagamentos. Já um aposentado do INSS que recebe o piso e tem 13º somaria R$ 1.560 a mais em 13 parcelas. A nota do Planalto não anuncia o valor do mínimo: a conta serve apenas para dimensionar o que está no orçamento.',
        'Também vale cautela com golpes. Mensagens que pedem senha, foto de documento ou taxa para "garantir" o benefício diante do pacote fiscal não têm relação com a nota. A consulta ao benefício é feita pelo Meu INSS ou pela central 135.',
      ],
    },
    {
      heading: 'O que ainda está em discussão no pacote',
      paragraphs: [
        'Segundo a cobertura publicada em 3/12, o governo prepara uma proposta de emenda à Constituição e um projeto de lei, com anúncio esperado até 7 de dezembro. Reportagens citam entre os temas em análise a redução de cerca de 30% das emendas parlamentares obrigatórias, gatilhos para segurar despesas se a dívida subir, medidas de receita e novos controles sobre gastos obrigatórios. Nada disso é texto oficial ainda.',
        'Saúde e educação têm pisos na Constituição: no caso federal, 15% da receita corrente líquida para a saúde e 18% da receita líquida de impostos para a educação. O arcabouço fiscal, por sua vez, limita o crescimento real das despesas totais a no máximo 2,5% ao ano. Para entender a diferença: sob um teto real de 2,5%, um gasto de R$ 100 bilhões poderia chegar a R$ 102,5 bilhões no ano seguinte, além da reposição da inflação.',
        'Uma emenda à Constituição só é aprovada com três quintos dos votos em dois turnos em cada Casa, o equivalente a 308 deputados e 49 senadores. Os presidentes da Câmara, Hugo Motta, e do Senado, Davi Alcolumbre, reuniram-se com Lula em 3/12 e a tramitação começa quando os textos chegarem ao Congresso.',
      ],
      table: {
        caption: 'Situação dos temas em 3/12/2026',
        columns: ['Tema', 'Situação'],
        rows: [
          ['Critérios do BPC', 'Planalto diz que não mudam'],
          ['Benefícios da Previdência', 'Planalto diz que não terão cortes'],
          [
            'Saúde e educação no arcabouço',
            'Planalto diz que nunca foi cogitado',
          ],
          ['Emendas obrigatórias', 'Corte em análise, segundo reportagens'],
          ['PEC e projeto de lei', 'Texto ainda não apresentado'],
        ],
      },
    },
    {
      heading: 'Como o mercado reagiu e o que acompanhar',
      paragraphs: [
        'No pregão de 3/12, marcado pelas notícias sobre o pacote, o dólar comercial subiu 1,77%, a R$ 5,686, e o Ibovespa caiu 1,11%, aos 170.703 pontos. Os juros negociados no mercado futuro também avançaram: o contrato para janeiro de 2031 passou de 13,86% para 14,245% ao ano. Juros mais altos tendem a encarecer o crédito e a derrubar o preço de títulos prefixados vendidos antes do vencimento.',
        'O pano de fundo é a dívida pública: dados do Banco Central citados na cobertura mostram a dívida bruta do governo em R$ 11,3 trilhões em outubro, ou 83,7% do PIB.',
        'Os próximos passos são a apresentação oficial das medidas, o envio ao Congresso e a votação nas comissões e plenários. Só o texto publicado permitirá dizer quem será afetado e a partir de quando. Para simular os requisitos de renda do BPC, use a calculadora do portal.',
      ],
    },
  ],
  faq: [
    {
      question: 'O BPC vai acabar ou ter o valor desvinculado do mínimo?',
      answer:
        'A nota de 3/12 diz que não haverá cortes nem alterações nos critérios de concessão. Nenhum texto do pacote foi apresentado até agora, e qualquer mudança em lei ou na Constituição precisa passar pelo Congresso.',
    },
    {
      question: 'Preciso atualizar algo no INSS por causa do pacote?',
      answer:
        'Não. A nota não cria nenhuma exigência. Mantenha apenas os cadastros que já são obrigatórios em dia.',
    },
    {
      question: 'Quando o pacote será conhecido?',
      answer:
        'A expectativa informada é de anúncio até 7/12. A data pode mudar, e a aprovação depende de votação no Congresso.',
    },
  ],
  sources: [
    {
      label:
        'InfoMoney (Reuters): Planalto diz que Lula não cogitou submeter saúde e educação ao teto',
      url: 'https://www.infomoney.com.br/politica/planalto-lula-nao-cogitou-submeter-gastos-com-educacao-e-saude-ao-teto-do-arcabouco/',
    },
    {
      label:
        'TMC: Planalto nega recuo e descarta cortes no BPC e na Previdência',
      url: 'https://tmc.com.br/politica/planalto-nega-recuo-de-lula-sobre-pisos-da-saude-e-educacao-e-descarta-cortes-no-bpc-e-na-previdencia/',
    },
    {
      label: 'BM&C News: temas em discussão na PEC de ajuste fiscal',
      url: 'https://bmcnews.com.br/economia/lula-retira-saude-e-educacao-das-discussoes-sobre-nova-pec-de-ajuste-fiscal/',
    },
    {
      label: 'Exame: fechamento do Ibovespa e do dólar em 3/12/2026',
      url: 'https://exame.com/invest/mercados/ibovespa-hoje-03-12-2026/',
    },
    {
      label: 'Diário do Grande ABC: juros futuros em 3/12/2026',
      url: 'https://www.dgabc.com.br/Noticia/4372307/taxas-de-juros-tem-firme-alta-com-recuo-de-lula-sobre-conteudo-de-pec-fiscal',
    },
  ],
} as const satisfies NewsDocument;
