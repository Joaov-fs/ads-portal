import type { NewsDocument } from '../../types';

export const newsStfPautasBombaTresVotos = {
  kind: 'news',
  slug: 'stf-sumula-pautas-bomba-3-votos-dino-amplia-regra',
  title:
    'Pautas-bomba: STF tem 3 votos por súmula e Dino quer estender a exigência',
  description:
    'Fachin, Gilmar e Dino votam pela súmula que exige cálculo de impacto e compensação. São precisos 8 votos e o julgamento vai até 18/12.',
  category: 'politica',
  coverImage: {
    src: '/images/news/stf-sumula-pautas-bomba-3-votos-dino-amplia-regra.jpg',
    alt: 'Ilustração com a proposta de súmula do STF, o placar de 3 votos e o calendário de dezembro com os dias 11 e 18 marcados.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'thales-xavier',
  publishedAt: '2026-12-12',
  updatedAt: '2026-12-12',
  tags: ['stf', 'sumula-vinculante', 'orcamento', 'congresso', 'politica'],
  featuredCalculators: ['contador-de-dias'],
  highlights: [
    {
      value: '3 votos',
      label: 'A favor da súmula até 12/12',
      note: 'Fachin, Gilmar Mendes e Flávio Dino.',
    },
    {
      value: '8 votos',
      label: 'Mínimo para aprovar',
      note: 'Dois terços dos ministros do tribunal.',
    },
    {
      value: '18/12',
      label: 'Fim da votação virtual',
      note: 'Até as 23h59, se não houver interrupção.',
    },
  ],
  sections: [
    {
      heading: 'Como está o placar no Supremo',
      paragraphs: [
        'O Supremo Tribunal Federal (STF) registrava, em 12/12, três votos a favor da Proposta de Súmula Vinculante 150, que trata de leis com custo para os cofres públicos aprovadas sem a conta correspondente. Votaram o presidente do tribunal, Edson Fachin, e os ministros Gilmar Mendes e Flávio Dino.',
        'Desde a abertura do julgamento, em 11/12, a novidade é o voto de Dino. Ele concorda com a súmula, mas propõe um acréscimo que aumenta o alcance da regra. Para a aprovação são necessários pelo menos oito votos, ou seja, faltam cinco.',
        'A sessão é no plenário virtual e os ministros podem votar até as 23h59 de 18/12. Um pedido de vista pode suspender a análise, e um pedido de destaque leva o caso para o plenário presencial. Até o encerramento, não há resultado definido.',
      ],
    },
    {
      heading: 'O acréscimo proposto por Flávio Dino',
      image: {
        src: '/images/news/stf-sumula-pautas-bomba-3-votos-dino-amplia-regra-detalhe.jpg',
        alt: 'Detalhe da ilustração com o placar da proposta e o prazo da votação.',
        caption:
          'O placar de 12/12 é parcial e ainda pode mudar até o fim da sessão.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'O texto em discussão fala de leis e atos normativos que criem ou alterem despesa obrigatória, concedam benefício fiscal ou impliquem renúncia de receita. Sem estimativa prévia do impacto no orçamento e sem medidas de compensação, eles seriam inconstitucionais, na União, nos estados, no Distrito Federal e nos municípios.',
        'Dino quer deixar claro que a mesma disciplina vale, no que couber, para atos administrativos normativos do Legislativo, do Judiciário e dos órgãos constitucionais autônomos quando criarem despesa obrigatória ou renúncia de receita. Isso alcançaria também tribunais de contas, Conselho Nacional de Justiça e Conselho Nacional do Ministério Público.',
        'O ministro propõe ainda um limite para as reclamações levadas ao STF. Esse tipo de ação poderia apontar a falta da estimativa e da compensação, mas não serviria para discutir se os cálculos apresentados são suficientes.',
      ],
      table: {
        caption: 'Proposta em julgamento e acréscimo de Dino, em 12/12/2026',
        columns: ['Ponto', 'Texto em discussão', 'O que Dino acrescenta'],
        rows: [
          [
            'Quem é alcançado',
            'Leis e atos normativos nos quatro níveis',
            'Atos administrativos normativos dos Poderes e órgãos autônomos',
          ],
          [
            'Exigência',
            'Estimativa de impacto e compensação',
            'A mesma, no que couber',
          ],
          [
            'Reclamação ao STF',
            'Sem limite específico citado',
            'Só para apontar a falta das exigências',
          ],
        ],
      },
    },
    {
      heading: 'Por que a regra pesa no bolso do cidadão',
      paragraphs: [
        'Uma súmula vinculante precisa ser seguida pelos demais órgãos do Judiciário e pela administração pública em todas as esferas. Na prática, uma isenção, uma renegociação de dívida ou um novo pagamento aprovado sem a conta poderia ser derrubado com mais rapidez na Justiça. A proposta não cria imposto nem cancela, por si só, um benefício específico.',
        'Segundo estimativas do governo citadas pelo Correio Braziliense, nove medidas em discussão poderiam custar cerca de R$ 111 bilhões por ano. Dividido por 12, o valor equivale a R$ 9,25 bilhões por mês. A conta serve para dimensionar o tamanho do debate, e não significa que essas medidas já estejam em vigor.',
        'Para entender o efeito do acréscimo de Dino, imagine um órgão que crie por ato próprio um pagamento mensal de R$ 500 para 2.000 pessoas. O custo seria de R$ 1 milhão por mês (2.000 x R$ 500) e de R$ 12 milhões em um ano. Pelo voto do ministro, um ato assim precisaria trazer a estimativa e a compensação. O exemplo é hipotético.',
      ],
    },
    {
      heading: 'O que acompanhar até 18/12',
      paragraphs: [
        'A proposta foi apresentada por Gilmar Mendes em junho e tem apoio da Advocacia-Geral da União, que defende alcançar também projetos sem indicação da fonte de recursos. Os ministros ainda podem sugerir outras redações antes da conclusão.',
        'Quem acompanha um projeto que promete desconto ou benefício pode conferir se os pareceres informam quanto ele custa e de onde sai o dinheiro. O próprio artigo 113 do Ato das Disposições Constitucionais Transitórias já pede a estimativa para despesa obrigatória e renúncia de receita, independentemente do resultado do julgamento.',
        'A calculadora de contador de dias do PortalFina ajuda a acompanhar o prazo até o fim da votação virtual.',
      ],
    },
  ],
  faq: [
    {
      question: 'A súmula das pautas-bomba foi aprovada?',
      answer:
        'Não até 12/12/2026. Há três votos a favor, e são necessários pelo menos oito.',
    },
    {
      question: 'Até quando os ministros podem votar?',
      answer:
        'Até as 23h59 de 18/12/2026, no plenário virtual, salvo pedido de vista ou de destaque.',
    },
  ],
  sources: [
    {
      label:
        'ConJur: Dino propõe ampliar regra fiscal para atos dos demais Poderes',
      url: 'https://conjur.com.br/2026-dez-12/dino-propoe-ampliar-regra-fiscal-para-atos-dos-demais-poderes-e-orgaos-publicos/',
    },
    {
      label:
        'Agência Brasil: STF marca para 11 de dezembro análise de súmula sobre pautas-bomba',
      url: 'https://agenciabrasil.ebc.com.br/justica/noticia/2026-11/stf-marca-para-11-de-dezembro-analise-de-sumula-sobre-pautas-bomba',
    },
    {
      label:
        'Correio Braziliense: STF tem dois votos para barrar pautas-bomba aprovadas pelo Congresso',
      url: 'https://www.correiobraziliense.com.br/politica/2026/12/7553079-stf-tem-dois-votos-para-barrar-pautas-bomba-aprovadas-pelo-congresso.html',
    },
  ],
} as const satisfies NewsDocument;
