import type { NewsDocument } from '../../types';

export const newsGasolinaDesoneracaoAte31Dezembro = {
  kind: 'news',
  slug: 'gasolina-sem-tributos-prorrogada-ate-31-12-decreto-13200',
  title:
    'Gasolina e etanol seguem sem tributos federais até 31/12 com o Decreto 13.200',
  description:
    'Decreto 13.200 mantém zerados PIS/Cofins e Cide na gasolina e PIS/Cofins no etanol até 31/12. Veja quanto isso pesa em um tanque.',
  category: 'economia',
  coverImage: {
    src: '/images/news/gasolina-sem-tributos-prorrogada-ate-31-12-decreto-13200.jpg',
    alt: 'Documento sobre gasolina e etanol, bomba de combustível e calendário de dezembro de 2026 com o dia 31 marcado.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'thales-xavier',
  publishedAt: '2026-12-10',
  updatedAt: '2026-12-10',
  tags: ['gasolina', 'etanol', 'combustiveis', 'pis-cofins', 'diesel'],
  featuredCalculators: ['porcentagem'],
  highlights: [
    {
      value: '31/12',
      label: 'Novo fim do prazo',
      note: 'O prazo anterior terminou em 9/12.',
    },
    {
      value: 'R$ 0,89',
      label: 'Corte por litro de gasolina A',
      note: 'Valor da gasolina antes da mistura.',
    },
    {
      value: 'R$ 0,428',
      label: 'Subsídio por litro de etanol',
      note: 'Pago a produtores e cooperativas.',
    },
    {
      value: 'R$ 15,4 bi',
      label: 'Crédito para o subsídio do diesel',
      note: 'Aberto pela MP 1.406.',
    },
  ],
  sections: [
    {
      heading: 'O que o decreto prorrogou',
      paragraphs: [
        'O Decreto 13.200, assinado em 9/12 e publicado no Diário Oficial da União em 10/12, estende até 31 de dezembro de 2026 a alíquota zero de PIS/Pasep e Cofins sobre a gasolina e o etanol hidratado. A Cide-Combustíveis também continua zerada na gasolina. A gasolina de aviação ficou fora do benefício.',
        'O prazo anterior, fixado pelo Decreto 13.159, terminou em 9 de dezembro. Com o novo ato, a regra passa a valer por mais 22 dias, de 10 a 31 de dezembro. É a segunda prorrogação do pacote anunciado em 9 de outubro.',
        'O subsídio ao etanol, de R$ 0,428 por litro, também foi mantido até o fim do ano. Ele é pago a produtores e cooperativas, e não diretamente ao motorista.',
        'Quem leu a notícia anterior do portal sobre a pesquisa de preços da ANP viu que o corte venceria em 9/12 e que ainda não havia ato de prorrogação. O que mudou desde então é a publicação do novo decreto, que afasta a volta dos tributos neste mês.',
      ],
      table: {
        caption: 'Como ficam os combustíveis com os atos de 9/12',
        columns: ['Medida', 'Situação'],
        rows: [
          ['PIS/Pasep e Cofins na gasolina', 'zerados até 31/12'],
          ['Cide na gasolina', 'zerada até 31/12'],
          ['PIS/Pasep e Cofins no etanol hidratado', 'zerados até 31/12'],
          ['Subsídio ao etanol', 'R$ 0,428 por litro até 31/12'],
          ['Diesel', 'crédito extra de R$ 15,4 bilhões'],
        ],
      },
    },
    {
      heading: 'Quanto isso representa no tanque',
      image: {
        src: '/images/news/gasolina-sem-tributos-prorrogada-ate-31-12-decreto-13200-detalhe.jpg',
        alt: 'Detalhe da ilustração: documento com R$ 0,89 por litro de gasolina A, R$ 0,428 de etanol, Decreto 13.200 e validade até 31/12.',
        caption: 'O benefício foi estendido até o último dia de 2026.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'O corte de R$ 0,89 por litro se refere à gasolina A, a parte derivada de petróleo, antes da mistura com etanol anidro. A gasolina vendida no posto leva essa mistura, e por isso o efeito por litro na bomba é menor que R$ 0,89.',
        'Pela mistura atual, de 68% de gasolina A e 32% de etanol anidro, o corte equivale a cerca de R$ 0,61 por litro vendido (R$ 0,89 x 68%). Em um tanque de 50 litros, são cerca de R$ 30,26. Quem consome 200 litros por mês teria um efeito de R$ 121,04. A conta é uma estimativa do portal e considera que o corte chega inteiro ao preço.',
        'Na prática, isso não quer dizer que a gasolina vai ficar mais barata agora. A medida só mantém uma situação que já existia, então o decreto, sozinho, não cria uma nova queda. O preço do posto continua dependendo do ICMS, do valor do etanol, do transporte e das margens de distribuição e revenda.',
        'Como referência, a pesquisa da ANP de 29/11 a 5/12 apontou a gasolina a R$ 6,47 por litro na média do país. Por esse preço, 50 litros custam R$ 323,50.',
      ],
      table: {
        caption: 'Efeito estimado do corte, com 68% de gasolina A na mistura',
        columns: ['Consumo', 'Efeito estimado'],
        rows: [
          ['30 litros', 'R$ 18,16'],
          ['50 litros', 'R$ 30,26'],
          ['200 litros', 'R$ 121,04'],
        ],
      },
    },
    {
      heading: 'E o diesel?',
      paragraphs: [
        'Para o diesel, o governo publicou em edição extra do Diário Oficial de 9/12 a Medida Provisória 1.406, que abre crédito extraordinário de R$ 15,4 bilhões ao Ministério de Minas e Energia. O dinheiro paga a subvenção ao diesel criada em setembro, executada pela ANP e fixada em R$ 2,12 por litro para produtores e importadores.',
        'A medida provisória vale desde a publicação, mas ainda precisa ser analisada pelo Congresso. Assim como no etanol, a subvenção vai para quem produz ou importa, e não aparece como desconto separado na nota do posto.',
      ],
    },
    {
      heading: 'O que acontece depois de 31/12',
      paragraphs: [
        'O decreto não garante o benefício em 2027. Se não houver novo ato até 31 de dezembro, os tributos federais voltam a ser cobrados sobre a gasolina e o etanol hidratado. O governo já renovou a medida antes, mas cada extensão depende de publicação.',
        'Para saber se o preço mudou onde você abastece, anote o valor do litro agora e compare no começo de janeiro. A calculadora de porcentagem do portal mostra a variação: informe o preço antigo e o novo. Em carro flex, divida o preço do etanol pelo da gasolina: resultado abaixo de 0,70 costuma favorecer o etanol.',
      ],
    },
  ],
  faq: [
    {
      question: 'Até quando a gasolina fica sem PIS/Cofins e Cide?',
      answer:
        'Até 31 de dezembro de 2026, pelo Decreto 13.200. Uma nova extensão depende de outro ato do governo.',
    },
    {
      question: 'A gasolina vai baixar R$ 0,89 no posto?',
      answer:
        'Não. O valor é da gasolina A, antes da mistura, e o decreto apenas mantém um benefício que já estava em vigor.',
    },
  ],
  sources: [
    {
      label:
        'Eixos: Governo prorroga desoneração de gasolina e etanol e abre crédito para diesel',
      url: 'https://eixos.com.br/newsletters/comece-seu-dia/governo-prorroga-desoneracao-de-gasolina-e-etanol-e-abre-credito-de-r-154-bilhoes-para-diesel/',
    },
    {
      label:
        'Agência Gov: Governo prorrogou em novembro a desoneração de gasolina e etanol',
      url: 'https://agenciagov.ebc.com.br/noticias/202611/governo-federal-prorroga-por-mais-30-dias-medidas-de-desoneracao-de-tributos-sobre-gasolina-e-etanol',
    },
    {
      label:
        'BNT Online: Governo prorroga subsídio da gasolina até 31 de dezembro',
      url: 'https://bntonline.com.br/governo-prorroga-subsidio-da-gasolina-ate-31-de-dezembro/',
    },
    {
      label: 'ANP: preços de combustíveis',
      url: 'https://www.gov.br/anp/pt-br/assuntos/precos-e-defesa-da-concorrencia/precos',
    },
  ],
} as const satisfies NewsDocument;
