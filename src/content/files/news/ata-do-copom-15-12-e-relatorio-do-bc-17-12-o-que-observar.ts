import type { NewsDocument } from '../../types';

export const newsAtaCopom15Dezembro = {
  kind: 'news',
  slug: 'ata-do-copom-15-12-e-relatorio-do-bc-17-12-o-que-observar',
  title:
    'Ata do Copom sai em 15/12 e relatório do Banco Central em 17/12: o que observar',
  description:
    'Semana tem Focus em 14/12, ata do Copom em 15/12 e relatório do BC em 17/12. Veja o que pode mexer com juros, dólar e seu dinheiro.',
  category: 'mercado',
  coverImage: {
    src: '/images/news/ata-do-copom-15-12-e-relatorio-do-bc-17-12-o-que-observar.jpg',
    alt: 'Documento com a agenda do Banco Central, calendário de dezembro com os dias 14, 15 e 17 marcados, gráfico do Ibovespa e lupa sobre a Selic de 13,75.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'sara-souza',
  publishedAt: '2026-12-12',
  updatedAt: '2026-12-12',
  tags: ['copom', 'selic', 'juros', 'dolar', 'ibovespa', 'inflacao'],
  featuredCalculators: ['cdb-liquido', 'tesouro-selic', 'cdi'],
  highlights: [
    {
      value: '15/12',
      label: 'Ata do Copom',
      note: 'Explica a decisão de 9/12.',
    },
    {
      value: '17/12',
      label: 'Relatório de Política Monetária',
      note: 'Traz as projeções do Banco Central.',
    },
    {
      value: '13,75%',
      label: 'Selic em vigor',
      note: 'Mantida em 9/12.',
    },
    {
      value: 'R$ 5,75',
      label: 'Dólar no fechamento de 11/12',
      note: 'Alta de 0,74% na semana.',
    },
  ],
  sections: [
    {
      heading: 'As datas que o mercado vai acompanhar',
      paragraphs: [
        'A semana de 14 a 18 de dezembro, a última cheia antes do Natal, concentra a comunicação do Banco Central. Na segunda-feira, 14/12, sai o boletim Focus, com as projeções de analistas para inflação, juros, câmbio e crescimento. Na terça, 15/12, o Comitê de Política Monetária (Copom) publica a ata da reunião de 8 e 9 de dezembro. Na quinta, 17/12, é a vez do Relatório de Política Monetária.',
        'A ata detalha os motivos que levaram o comitê a manter a Selic em 13,75% ao ano, a segunda pausa seguida depois de cinco cortes. O relatório, divulgado a cada três meses, mostra as projeções do próprio Banco Central para a inflação e a atividade.',
        'Nenhum dos dois documentos muda a taxa. A próxima decisão sobre os juros está marcada para 26 e 27 de janeiro de 2027. O que eles podem mudar é a expectativa sobre quando os cortes voltam, e isso mexe com as taxas dos títulos, o dólar e a Bolsa.',
      ],
      table: {
        caption: 'Agenda do Banco Central',
        columns: ['Data', 'O que sai', 'Para que serve'],
        rows: [
          [
            '14/12',
            'Boletim Focus',
            'Primeiras projeções depois do IPCA de novembro',
          ],
          ['15/12', 'Ata do Copom', 'Motivos da Selic em 13,75%'],
          [
            '17/12',
            'Relatório de Política Monetária',
            'Projeções do Banco Central',
          ],
          [
            '26 e 27/1/2027',
            'Reunião do Copom',
            'Próxima decisão sobre a Selic',
          ],
        ],
      },
    },
    {
      heading: 'Como o mercado chega à semana',
      image: {
        src: '/images/news/ata-do-copom-15-12-e-relatorio-do-bc-17-12-o-que-observar-detalhe.jpg',
        alt: 'Close da agenda com o Focus em 14/12, a ata do Copom em 15/12, o relatório em 17/12 e a Selic em 13,75%.',
        caption:
          'A ata de 15/12 é o primeiro documento detalhado desde a decisão de 9/12.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'Na sexta-feira, 11/12, o dólar comercial fechou a R$ 5,75, com queda de 0,56% no dia e alta de 0,74% na semana. O Ibovespa terminou aos 165.174 pontos, com recuo de 0,24% no dia e de 3,00% na semana, a segunda seguida no vermelho.',
        'A Petrobras pesou sobre o índice: as ações preferenciais caíram 3,94% na sexta, em um dia de queda forte do petróleo no exterior. No ano, o Ibovespa ainda acumulava alta de 2,51%, mas em dezembro a baixa chegava a 7,39%.',
        'Do lado da inflação, o IPCA de novembro subiu 0,36% e levou o acumulado em 12 meses a 4,82%, acima do teto da meta, de 4,5%. A meta central é de 3%. Antes desse dado, o Focus de 7/12 projetava IPCA de 5,18% em 2026 e de 5,32% em 2027.',
      ],
    },
    {
      heading: 'O que procurar na ata e no relatório',
      paragraphs: [
        'O primeiro ponto é a leitura sobre a inflação: se o Banco Central vê a alta recente, puxada em boa parte pelos alimentos, como passageira ou como algo que pode se espalhar para outros preços. Quanto mais preocupado o tom, menor tende a ser a aposta em corte já no começo de 2027.',
        'O segundo é a atividade. O PIB recuou 0,4% no terceiro trimestre, sinal de que os juros altos estão freando a economia. Se o comitê der mais peso a essa perda de ritmo, o mercado pode antecipar a volta dos cortes.',
        'O terceiro é o cenário externo e fiscal. Os Estados Unidos subiram seus juros para a faixa de 4% a 4,25% em 9/12, o que pode pesar sobre o câmbio. No Brasil, o Congresso promulgou o ajuste fiscal e ainda tem a LDO de 2027 na pauta de 15/12.',
        'Ninguém sabe de antemão o que o texto vai dizer. Por isso, evite mudar todos os investimentos com base em uma única frase da ata ou em um dia de sobe e desce.',
      ],
    },
    {
      heading: 'O que isso significa para o seu dinheiro',
      paragraphs: [
        'Enquanto a Selic fica em 13,75%, o dinheiro pós-fixado rende no mesmo ritmo. Com o CDI em 13,65% ao ano, R$ 10.000 em um CDB que paga 100% do CDI rendem cerca de R$ 107,20 brutos em um mês. Descontado o Imposto de Renda de 22,5%, que vale para resgate em até 180 dias, sobram cerca de R$ 83,08. É uma simulação, com taxa constante e mês médio.',
        'No câmbio, US$ 1.000 pelo dólar comercial de 11/12 equivalem a R$ 5.750,00. Quem vai viajar paga mais que isso, porque o dólar turismo e o cartão incluem margem e imposto. Comprar aos poucos, em datas diferentes, reduz o risco de pegar a pior cotação.',
        'Para quem tem dívida, a ata não traz alívio imediato. Cartão, cheque especial e empréstimo pessoal cobram muito acima da Selic. Se houver 13º salário disponível, quitar primeiro a dívida mais cara costuma render mais do que aplicar o dinheiro.',
      ],
    },
  ],
  faq: [
    {
      question: 'Quando sai a ata do Copom de dezembro?',
      answer:
        'Na terça-feira, 15/12, com os detalhes da reunião de 8 e 9 de dezembro.',
    },
    {
      question: 'A ata pode mudar a Selic?',
      answer:
        'Não. A taxa só muda em reunião do Copom. A próxima está marcada para 26 e 27 de janeiro de 2027.',
    },
    {
      question: 'O que é o Relatório de Política Monetária?',
      answer:
        'É o documento trimestral do Banco Central com projeções e análise sobre inflação, atividade e juros. O próximo sai em 17/12.',
    },
  ],
  sources: [
    {
      label: 'InfoMoney: fechamento de 11/12 e agenda da próxima semana',
      url: 'https://www.infomoney.com.br/mercados/ibovespa-hoje-bolsa-de-valores-ao-vivo-11122026/',
    },
    {
      label: 'Agência Brasil: dólar cai para R$ 5,75, mas sobe 0,74% na semana',
      url: 'https://agenciabrasil.ebc.com.br/economia/noticia/2026-12/dolar-cai-para-r-575-nesta-sexta-feira-mas-sobe-074-na-semana',
    },
    {
      label:
        'Agência Brasil: Copom mantém juros em 13,75% pela segunda vez seguida',
      url: 'https://agenciabrasil.ebc.com.br/economia/noticia/2026-12/copom-mantem-juros-basicos-em-1375-ao-ano-por-segunda-vez-seguida',
    },
    {
      label: 'Banco Central: Comitê de Política Monetária (Copom)',
      url: 'https://www.bcb.gov.br/controleinflacao/copom',
    },
    {
      label: 'Banco Central: boletim Focus',
      url: 'https://www.bcb.gov.br/publicacoes/focus',
    },
  ],
} as const satisfies NewsDocument;
