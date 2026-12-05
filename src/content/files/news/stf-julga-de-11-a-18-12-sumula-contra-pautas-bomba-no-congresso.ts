import type { NewsDocument } from '../../types';

export const newsStfSumulaPautasBomba = {
  kind: 'news',
  slug: 'stf-julga-de-11-a-18-12-sumula-contra-pautas-bomba-no-congresso',
  title:
    'STF julga de 11 a 18/12 súmula contra leis que gastam sem indicar compensação',
  description:
    'Proposta de súmula vinculante exige estimativa de impacto e compensação em leis que criam despesa ou benefício fiscal. Veja o que pode mudar.',
  category: 'politica',
  coverImage: {
    src: '/images/news/stf-julga-de-11-a-18-12-sumula-contra-pautas-bomba-no-congresso.jpg',
    alt: 'Ilustração com folha de proposta de súmula, calendário de dezembro com os dias 11 e 18 marcados, calculadora e gráfico.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'thales-xavier',
  publishedAt: '2026-12-05',
  updatedAt: '2026-12-05',
  tags: ['stf', 'congresso', 'orcamento', 'contas-publicas', 'sumula'],
  featuredCalculators: ['contador-de-dias', 'porcentagem'],
  highlights: [
    {
      value: '11 a 18/12',
      label: 'Julgamento no plenário virtual',
      note: 'Começa às 11h e recebe votos até 23h59.',
    },
    {
      value: 'art. 113',
      label: 'Regra do ADCT em discussão',
      note: 'Exige estimativa de impacto no orçamento.',
    },
    {
      value: '2/3',
      label: 'Votos para aprovar uma súmula',
      note: 'São 8 votos na composição completa.',
    },
  ],
  sections: [
    {
      heading: 'O que o Supremo vai analisar',
      paragraphs: [
        'O presidente do Supremo Tribunal Federal, ministro Edson Fachin, marcou para 11 de dezembro de 2026 o início do julgamento de uma proposta de súmula vinculante sobre projetos e leis que aumentam gastos ou reduzem a arrecadação sem mostrar como a conta será coberta. A análise será no plenário virtual, a partir das 11h, com votos até as 23h59 de 18 de dezembro.',
        'A proposta é do ministro Gilmar Mendes e foi enviada em junho, depois de uma reunião em que o ministro da Fazenda, Dario Durigan, manifestou preocupação com matérias de grande impacto fiscal aprovadas pelo Congresso. A Advocacia-Geral da União defendeu o texto.',
        'O julgamento ainda não tem resultado. Um pedido de vista pode dar mais prazo a um ministro, e um pedido de destaque leva o caso para o plenário presencial. Nos dois casos, o calendário previsto pode mudar.',
      ],
    },
    {
      heading: 'O que diz o texto proposto',
      image: {
        src: '/images/news/stf-julga-de-11-a-18-12-sumula-contra-pautas-bomba-no-congresso-detalhe.jpg',
        alt: 'Detalhe da ilustração: folha com os dados do julgamento da súmula.',
        caption: 'O julgamento virtual está previsto para 11 a 18 de dezembro.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'O enunciado afirma que o artigo 113 do Ato das Disposições Constitucionais Transitórias se aplica à União, aos estados, ao Distrito Federal e aos municípios. Pelo texto, seria inconstitucional a lei ou o ato normativo que crie ou altere despesa obrigatória, conceda benefício fiscal ou implique renúncia de receita sem estimativa prévia do impacto no orçamento e sem as medidas de compensação, nos termos da Lei de Responsabilidade Fiscal.',
        'Uma súmula vinculante é um enunciado que precisa ser seguido pelos demais órgãos do Judiciário e pela administração pública em todas as esferas. Pela Constituição, a aprovação exige dois terços dos ministros do STF, o que corresponde a 8 votos na composição completa de 11. Os ministros também podem alterar a redação antes de aprovar.',
        'Segundo a Agência Brasil, a AGU sustenta que o entendimento reforça a prudência fiscal, sobretudo em estados e municípios que costumam precisar de socorro federal, e que a tese deveria alcançar também projetos que não indiquem a fonte dos recursos.',
      ],
      table: {
        caption: 'Calendário e pontos da proposta',
        columns: ['Ponto', 'Informação'],
        rows: [
          ['Início', '11/12, às 11h'],
          ['Fim dos votos', '18/12, às 23h59'],
          ['Formato', 'Plenário virtual'],
          ['Alcance', 'União, estados, DF e municípios'],
        ],
      },
    },
    {
      heading: 'O que pode mudar para o cidadão',
      paragraphs: [
        'A discussão afeta a forma como se aprovam medidas que chegam ao bolso, como isenções, reduções de imposto, renegociações de dívidas com custo para o Tesouro e criação de despesas permanentes. Se a súmula for aprovada, uma norma desse tipo sem a estimativa e a compensação exigidas ficaria mais exposta a ser derrubada na Justiça. A proposta não cria imposto nem corta, por si só, um benefício específico.',
        'Quando a proposta foi apresentada, em junho, a Agência Brasil citou como exemplo de matéria de alto custo a autorização, aprovada pelo Senado naquele mês, para renegociar dívidas de produtores rurais, com impacto que poderia chegar a R$ 140 bilhões em dez anos. Em média simples, isso equivale a R$ 14 bilhões por ano. A conta serve apenas para dimensionar o valor, já que o gasto não se distribui necessariamente por igual.',
        'Para quem acompanha um projeto que promete desconto ou benefício, a pergunta prática passa a ser se o texto informa quanto custa e de onde sai o dinheiro. Essas informações costumam aparecer nos pareceres e nas notas técnicas de orçamento divulgados durante a tramitação no Congresso, nas assembleias e nas câmaras municipais.',
      ],
    },
    {
      heading: 'Próximos passos',
      paragraphs: [
        'Os ministros registram os votos no sistema eletrônico durante a janela do julgamento. O resultado só pode ser tratado como definido quando houver o número de votos exigido e o encerramento da sessão. Até lá, valem as regras atuais, inclusive o próprio artigo 113 do ADCT, que já pede a estimativa de impacto nas propostas que criam despesa obrigatória ou renúncia de receita.',
        'A calculadora de contador de dias do PortalFina ajuda a acompanhar o prazo até o fim da votação virtual.',
      ],
    },
  ],
  faq: [
    {
      question: 'Quando o STF julga a súmula das pautas-bomba?',
      answer:
        'No plenário virtual, com início previsto para 11 de dezembro às 11h e votos até as 23h59 de 18 de dezembro de 2026.',
    },
    {
      question: 'A súmula já está valendo?',
      answer:
        'Não. É uma proposta. Para ser aprovada, precisa de dois terços dos ministros.',
    },
  ],
  sources: [
    {
      label:
        'Agência Brasil: STF marca para 11 de dezembro análise de súmula sobre pautas-bomba',
      url: 'https://agenciabrasil.ebc.com.br/justica/noticia/2026-11/stf-marca-para-11-de-dezembro-analise-de-sumula-sobre-pautas-bomba',
    },
    {
      label:
        'Agência Brasil: Gilmar Mendes propõe súmula para conter pautas-bomba no Congresso',
      url: 'https://agenciabrasil.ebc.com.br/justica/noticia/2026-06/gilmar-mendes-propoe-sumula-para-conter-pautas-bomba-no-congresso',
    },
    {
      label: 'Planalto: Constituição Federal, art. 103-A e art. 113 do ADCT',
      url: 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm',
    },
  ],
} as const satisfies NewsDocument;
