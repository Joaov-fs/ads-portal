import type { NewsDocument } from '../../types';

export const newsLei15601ContratoPrimeiroEmprego = {
  kind: 'news',
  slug: 'lei-15601-contrato-de-primeiro-emprego-vale-para-jovens-de-18-a-29-anos',
  title:
    'Lei 15.601 já vale: contrato de primeiro emprego tem FGTS de 2% a 6% e INSS patronal de 10%',
  description:
    'A Lei 15.601, publicada em 29/12, cria o contrato de primeiro emprego para jovens de 18 a 29 anos, com FGTS de 2% a 6% e contribuição patronal de 10%.',
  category: 'trabalho',
  coverImage: {
    src: '/images/news/lei-15601-contrato-de-primeiro-emprego-vale-para-jovens-de-18-a-29-anos-foto.jpg',
    alt: 'Mãos de uma pessoa preenchendo uma carteira de trabalho azul com uma caneta sobre uma mesa clara.',
    caption:
      'Carteira de Trabalho e Previdência Social, em foto de 16/11/2018.',
    credit: 'Foto: Ana Volpe/Agência Senado',
    license: 'CC BY 2.0',
    sourceUrl: 'https://www.flickr.com/photos/agenciasenado/46639070772/',
  },
  authorId: 'thales-xavier',
  publishedAt: '2026-12-29',
  updatedAt: '2026-12-29',
  tags: ['primeiro-emprego', 'fgts', 'jovens', 'clt', 'trabalho', 'lei'],
  featuredCalculators: [
    'fgts-multa',
    'custo-funcionario-clt',
    'salario-liquido',
  ],
  inOneMinute: {
    whatHappened:
      'O presidente do Senado promulgou em 28/12/2026 a lei do contrato de primeiro emprego, que o governo tinha vetado por inteiro e o Congresso restabeleceu. O texto saiu no Diário Oficial de 29/12.',
    whatChangesForYou:
      'Quem tem de 18 a 29 anos e nunca teve emprego formal pode ser contratado nessa modalidade, com menos encargos para a empresa. Para o jovem, o saldo do FGTS cresce mais devagar do que num contrato comum.',
    whatComesNext:
      'O Ministério do Trabalho e Emprego passa a coordenar e fiscalizar o programa e pode editar normas complementares. Vale acompanhar essa regulamentação antes de as empresas começarem a contratar.',
  },
  highlights: [
    {
      value: '24 meses',
      label: 'Duração máxima do contrato',
      note: 'O prazo mínimo é de 6 meses, com até 3 renovações dentro do teto.',
    },
    {
      value: 'R$ 864',
      label: 'FGTS a menos em 24 meses',
      note: 'Exemplo: salário de R$ 1.800 em empresa que deposita 6% em vez de 8%.',
    },
    {
      value: '1 vaga',
      label: 'Limite em empresa com até 10 empregados',
      note: 'De 11 a 20 empregados, são até 2 vagas.',
    },
  ],
  sections: [
    {
      heading: 'O que a Lei 15.601 criou e como chegou até aqui',
      paragraphs: [
        'A Lei 15.601, de 28/12/2026, altera a Consolidação das Leis do Trabalho (CLT) e a Lei 8.212/1991 para instituir o contrato de primeiro emprego. Ela foi publicada no Diário Oficial da União de 29/12/2026 e, pelo artigo 6º, vale desde a publicação.',
        'O texto nasceu do PL 5.228/2019. O governo vetou o projeto por inteiro em junho de 2026, com o argumento de risco para direitos trabalhistas, para as contas da Previdência e para a continuidade dos estudos dos jovens. O Congresso derrubou o veto na sessão conjunta de 17/12/2026, e a lei foi promulgada pelo presidente do Senado, Davi Alcolumbre, nos termos do artigo 66, parágrafo 7º, da Constituição.',
        'Desde a notícia sobre a derrubada do veto, o que mudou é que o programa deixou de ser uma possibilidade e virou lei em vigor, com o texto final publicado. Este é o resumo do que está escrito nele.',
      ],
    },
    {
      heading: 'Quem pode ser contratado e quantas vagas a empresa pode abrir',
      image: {
        src: '/images/news/lei-15601-contrato-de-primeiro-emprego-vale-para-jovens-de-18-a-29-anos-detalhe.jpg',
        alt: 'Carteira de Trabalho e Previdência Social azul erguida por uma mão, com fundo desfocado.',
        caption:
          'A modalidade vale para quem tem de 18 a 29 anos e ainda não teve vínculo formal de emprego.',
        credit: 'Foto: Ana Volpe/Agência Senado',
        license: 'CC BY 2.0',
        sourceUrl: 'https://www.flickr.com/photos/agenciasenado/46639069952/',
      },
      paragraphs: [
        'O artigo 441-A da CLT, criado pela lei, exige idade entre 18 e 29 anos e ausência de vínculo formal de emprego anterior. Contrato de experiência, trabalho intermitente e trabalho avulso não contam como vínculo anterior. Além disso, o jovem precisa estar em um de três casos: matriculado em curso superior, profissional, tecnológico ou de educação de jovens e adultos; já formado nesses cursos; ou fora da sala de aula sem ter concluído o curso.',
        'No terceiro caso, o trabalhador tem 2 meses depois da contratação para apresentar matrícula e voltar a estudar. Se não o fizer, a empresa perde os benefícios previstos para a modalidade.',
        'A empresa só pode usar o contrato de primeiro emprego em postos novos. A referência é a média de empregados registrados na folha de janeiro a dezembro do ano anterior, sem contar os contratados por essa modalidade. O limite é de 10% do total de empregados: empresa com até 10 empregados pode contratar 1 jovem, e a que tem de 11 a 20 pode contratar até 2. Frações a partir de 0,5 contam como uma unidade.',
        'Não podem ser contratados nesse formato os trabalhadores excluídos pelo artigo 7º da CLT, como os domésticos, e o contrato não pode ser intermitente.',
      ],
    },
    {
      heading: 'Quanto cai o FGTS e a contribuição da empresa: a conta',
      paragraphs: [
        'Pela regra geral, a empresa deposita 8% do salário no FGTS do empregado e paga 20% de contribuição patronal sobre a folha. No contrato de primeiro emprego, o depósito do FGTS passa a ser de 2% para microempresas, 4% para empresas de pequeno porte, entidades sem fins lucrativos, filantrópicas, associações e sindicatos, e 6% para as demais. A contribuição patronal sobre esses contratos cai para 10%, pelo novo artigo 23-A da Lei 8.212.',
        'Exemplo com salário de R$ 1.800 por mês, valor usado apenas para a conta, acima do salário mínimo de R$ 1.743 de 2027. No contrato comum, o FGTS seria de R$ 144 (8%) e a contribuição patronal de R$ 360 (20%). Numa empresa grande enquadrada nos 6%, o FGTS cai para R$ 108, uma diferença de R$ 36 por mês, ou R$ 864 em 24 meses. A contribuição patronal cai para R$ 180. Numa microempresa, o FGTS é de R$ 36, e a diferença para o contrato comum sobe para R$ 108 por mês, ou R$ 2.592 em 24 meses.',
        'Esses valores mostram só os dois encargos que a lei altera; outras contribuições e custos da folha continuam como antes. Microempreendedores individuais e empresas do Simples Nacional não têm a redução da contribuição patronal, segundo o parágrafo único do artigo 441-G.',
      ],
      table: {
        caption: 'FGTS e contribuição patronal sobre um salário de R$ 1.800',
        columns: [
          'Tipo de empresa',
          'Depósito de FGTS',
          'FGTS por mês',
          'Contribuição patronal por mês',
        ],
        rows: [
          ['Contrato comum (regra geral)', '8%', 'R$ 144', 'R$ 360'],
          ['Primeiro emprego: microempresa', '2%', 'R$ 36', 'R$ 180'],
          [
            'Primeiro emprego: pequeno porte, sem fins lucrativos, sindicato',
            '4%',
            'R$ 72',
            'R$ 180',
          ],
          ['Primeiro emprego: demais empresas', '6%', 'R$ 108', 'R$ 180'],
        ],
      },
    },
    {
      heading: 'Prazo, jornada e rescisão no novo contrato',
      paragraphs: [
        'O contrato é por prazo determinado, de no mínimo 6 e no máximo 24 meses. Pode ser renovado até 3 vezes, respeitado o teto de 24 meses somados. Se empresa e jovem concordarem, ele pode virar contrato por prazo indeterminado, sem que a empresa precise devolver os valores dos benefícios.',
        'A jornada é de até 8 horas por dia e 44 horas por semana, com possibilidade de redução por acordo ou lei. São permitidas até 2 horas extras por dia, por acordo individual ou coletivo, e o banco de horas deve ser compensado em até 6 meses.',
        'Na rescisão, são devidas a indenização sobre o saldo do FGTS e as demais verbas trabalhistas previstas em lei. Não se aplica o artigo 479 da CLT, que prevê indenização de metade do que o empregado receberia até o fim de um contrato por prazo determinado, e vale a cláusula de rescisão recíproca do artigo 481. Interromper o curso e se matricular de novo em até 2 meses não gera rescisão. O Executivo vai regular outras hipóteses, como desempenho insuficiente, falta grave e ausência injustificada aos cursos.',
      ],
    },
    {
      heading: 'O que o jovem deve conferir antes de assinar',
      paragraphs: [
        'Quem receber uma proposta nessa modalidade deve verificar se o contrato diz que se trata de primeiro emprego, qual é o prazo, em qual faixa de FGTS a empresa se enquadra e se a matrícula em curso, quando exigida, está acompanhada. A calculadora de salário líquido mostra o desconto de INSS e de imposto de renda sobre o salário combinado, e a de FGTS e multa ajuda a estimar o saldo.',
        'O texto não cria vagas por si só nem obriga empresa alguma a contratar. Ele apenas abre uma modalidade com encargos menores para quem escolher usá-la, dentro dos limites acima.',
      ],
    },
  ],
  faq: [
    {
      question: 'A Lei 15.601 já está em vigor?',
      answer:
        'Sim. O artigo 6º prevê vigência na data da publicação, que foi 29/12/2026 no Diário Oficial da União. O Ministério do Trabalho e Emprego pode editar normas complementares.',
    },
    {
      question: 'Quem tem direito ao contrato de primeiro emprego?',
      answer:
        'Pessoas de 18 a 29 anos sem vínculo formal de emprego anterior que estejam matriculadas, já tenham concluído curso superior, profissional ou tecnológico, ou estejam fora da escola e se matriculem em até 2 meses. Cada empresa só pode contratar nessa modalidade para postos novos e dentro do limite de 10% dos empregados.',
    },
    {
      question: 'O jovem perde o FGTS nesse contrato?',
      answer:
        'Não perde, mas o depósito mensal é menor: 2%, 4% ou 6% do salário, conforme o porte da empresa, em vez de 8%. O saldo, portanto, cresce mais devagar durante o contrato.',
    },
  ],
  sources: [
    {
      label: 'Planalto: Lei nº 15.601, de 28 de dezembro de 2026',
      url: 'https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/lei/l15601.htm',
    },
    {
      label: 'Congresso Nacional: Veto nº 34/2026 ao PL 5.228/2019',
      url: 'https://www.congressonacional.leg.br/materias/vetos-exercicio/-/veto/detalhe/18411',
    },
    {
      label: 'Senado Federal: Projeto de Lei nº 5.228, de 2019',
      url: 'https://www25.senado.leg.br/web/atividade/materias/-/materia/161392',
    },
  ],
} as const satisfies NewsDocument;
