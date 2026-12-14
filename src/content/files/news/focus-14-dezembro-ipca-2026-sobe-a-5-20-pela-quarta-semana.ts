import type { NewsDocument } from '../../types';

export const newsFocus14Dezembro2026 = {
  kind: 'news',
  slug: 'focus-14-dezembro-ipca-2026-sobe-a-5-20-pela-quarta-semana',
  title:
    'Focus de 14/12: IPCA de 2026 sobe a 5,20% pela quarta semana e PIB de 2027 cai a 0,70%',
  description:
    'O boletim Focus de 14/12 elevou a previsão do IPCA de 2026 para 5,20%, acima do teto da meta, e manteve a de 2027 em 5,32%.',
  category: 'mercado',
  coverImage: {
    src: '/images/news/focus-14-dezembro-ipca-2026-sobe-a-5-20-pela-quarta-semana.jpg',
    alt: 'Ficha do boletim Focus de 14/12 com IPCA de 2026 em 5,20%, gráfico em alta, calculadora e cédula de real.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'pedro-bueno-salvador',
  publishedAt: '2026-12-14',
  updatedAt: '2026-12-14',
  tags: ['focus', 'selic', 'ipca', 'dolar', 'inflacao', 'juros', 'pib'],
  featuredCalculators: ['porcentagem', 'cdb-liquido', 'cdi'],
  highlights: [
    {
      value: '5,20%',
      label: 'IPCA de 2026 no Focus',
      note: 'Era 5,18% na semana anterior.',
    },
    { value: '5,32%', label: 'IPCA de 2027', note: 'Sem mudança no boletim.' },
    {
      value: '13,75%',
      label: 'Selic no fim de 2026',
      note: 'Mesmo nível da taxa atual.',
    },
    { value: '0,70%', label: 'PIB de 2027', note: 'Era 0,71%.' },
  ],
  sections: [
    {
      heading: 'O que mudou no Focus de 14/12',
      paragraphs: [
        'A projeção do mercado para a inflação de 2026 subiu de 5,18% para 5,20%, a quarta alta semanal seguida. O número está no boletim Focus, pesquisa do Banco Central com instituições financeiras, divulgado na segunda-feira, 14/12, com expectativas coletadas até 11/12.',
        'O IPCA esperado para 2027 ficou em 5,32%, interrompendo uma sequência de altas, e o de 2028 seguiu em 4,02%. A Selic projetada para o fim de 2026 permaneceu em 13,75% ao ano, segundo o InfoMoney, e a de 2027, em 13%.',
        'Para a atividade econômica, a previsão de crescimento do PIB em 2026 continuou em 1,70%. A de 2027 passou de 0,71% para 0,70%, a nona revisão seguida para baixo. O dólar esperado para o fim de 2026 ficou em R$ 5,60, e o de 2027, em R$ 5,50.',
      ],
      table: {
        caption: 'Projeções do boletim Focus (mediana)',
        columns: ['Indicador', 'Focus de 7/12', 'Focus de 14/12'],
        rows: [
          ['IPCA de 2026', '5,18%', '5,20%'],
          ['IPCA de 2027', '5,32%', '5,32%'],
          ['Selic no fim de 2026', '13,75%', '13,75%'],
          ['Selic no fim de 2027', '13,00%', '13,00%'],
          ['PIB de 2026', '1,70%', '1,70%'],
          ['PIB de 2027', '0,71%', '0,70%'],
          ['Dólar no fim de 2026', 'R$ 5,60', 'R$ 5,60'],
        ],
      },
    },
    {
      heading: 'Por que 5,20% chama atenção',
      image: {
        src: '/images/news/focus-14-dezembro-ipca-2026-sobe-a-5-20-pela-quarta-semana-detalhe.jpg',
        alt: 'Detalhe da ficha do Focus com IPCA de 2026 em 5,20% ao lado de um gráfico em alta.',
        caption:
          'A projeção para o IPCA de 2026 subiu pela quarta semana seguida.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'A meta de inflação tem centro de 3% e teto de 4,5%. A previsão de 5,20% está 0,70 ponto acima do limite máximo. De janeiro a novembro, o IPCA acumulou 4,47%, segundo o IBGE.',
        'Para o ano fechar em 5,20%, a inflação de dezembro precisaria ficar perto de 0,70%. A conta é esta: 1,052 dividido por 1,0447 resulta em cerca de 1,0070. O resultado oficial de dezembro está previsto para 12/1/2027.',
        'O Focus não é uma previsão do próprio Banco Central. É a mediana das expectativas de quem responde à pesquisa, e os números podem mudar a cada semana.',
      ],
    },
    {
      heading: 'O efeito no seu bolso, em reais',
      paragraphs: [
        'Imagine uma família que gasta R$ 3.000 por mês em uma cesta de despesas que suba exatamente o que o mercado espera. Com inflação de 5,20%, o mesmo conjunto passaria a custar R$ 3.156, ou R$ 156 a mais por mês. Se depois subir mais 5,32%, chegaria a cerca de R$ 3.323,90. A inflação de cada casa pode ser diferente da média.',
        'Do lado de quem investe, uma conta simplificada: R$ 10.000 rendendo 13,75% por um ano dariam R$ 1.375 brutos. Com Imposto de Renda de 17,5%, sobrariam cerca de R$ 1.134. A conta supõe a taxa parada o ano inteiro e 100% da Selic, o que não é garantido, já que o próprio Focus espera 13% no fim de 2027.',
        'Do lado de quem deve, juros altos mantêm o crédito caro. Antes de parcelar as compras de fim de ano, compare o Custo Efetivo Total (CET) e o valor final, não só o tamanho da parcela.',
      ],
    },
    {
      heading: 'O que acompanhar nesta semana',
      paragraphs: [
        'O Comitê de Política Monetária (Copom) manteve a Selic em 13,75% na reunião de 9/12. A ata, prevista para 15/12, deve detalhar os motivos da decisão. Em 17/12, o Banco Central publica o relatório trimestral de política monetária, com as projeções da própria instituição.',
        'O próximo boletim Focus sai em 21/12. Vale observar se a projeção de 2026 volta a subir e se a de 2027, que ficou parada, retoma a alta.',
      ],
    },
  ],
  faq: [
    {
      question: 'O que é o boletim Focus?',
      answer:
        'É uma pesquisa semanal do Banco Central com as projeções de instituições financeiras para inflação, juros, câmbio e PIB.',
    },
    {
      question: 'A Selic vai mudar por causa do Focus?',
      answer:
        'Não. Quem decide a taxa é o Copom. O Focus mostra apenas o que o mercado espera.',
    },
    {
      question: 'A meta de inflação será cumprida em 2026?',
      answer:
        'A projeção de 5,20% está acima do teto de 4,5%, mas o resultado só será conhecido com o IPCA de dezembro, em janeiro de 2027.',
    },
  ],
  sources: [
    {
      label: 'Banco Central: relatório Focus',
      url: 'https://www.bcb.gov.br/publicacoes/focus',
    },
    {
      label:
        'InfoMoney: Focus eleva projeção de inflação de 2026 pela quarta semana seguida',
      url: 'https://www.infomoney.com.br/mercados/boletim-focus-projecoes-14122026/',
    },
    {
      label:
        'Money Times: economistas projetam nova alta para inflação em 2026',
      url: 'https://www.moneytimes.com.br/economistas-projetam-nova-alta-para-inflacao-em-2026-confira-o-focus-desta-segunda-feira-14-jcav/',
    },
    {
      label:
        'Melhor Investimento: Focus eleva IPCA de 2026 a 5,20% pela quarta semana',
      url: 'https://melhorinvestimento.net/noticias/boletim-focus-ipca-2026-520',
    },
  ],
} as const satisfies NewsDocument;
