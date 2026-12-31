import type { NewsDocument } from '../../types';

export const newsMp1412EtanolSubvencao = {
  kind: 'news',
  slug: 'mp-1412-etanol-subvencao-limitada-a-r-1-2-bi-so-produtores-habilitados-pela-anp',
  title:
    'MP 1.412 muda o rateio da subvenção ao etanol: teto de R$ 1,2 bi e só produtor habilitado pela ANP recebe',
  description:
    'A MP 1.412 define como o dinheiro da subvenção ao etanol hidratado é dividido e liga Receita e ANP. Veja quem recebe, o limite e o que muda na bomba.',
  category: 'economia',
  coverImage: {
    src: '/images/news/mp-1412-etanol-subvencao-limitada-a-r-1-2-bi-so-produtores-habilitados-pela-anp-foto.jpg',
    alt: 'Frentista abastece um carro em posto de combustível de Brasília, em foto de arquivo.',
    credit: 'Foto: Edilson Rodrigues/Agência Senado',
    license: 'CC BY 2.0',
    sourceUrl: 'https://www.flickr.com/photos/agenciasenado/52294108517/',
  },
  authorId: 'pedro-bueno-salvador',
  publishedAt: '2026-12-31',
  updatedAt: '2026-12-31',
  tags: ['etanol', 'subvencao', 'anp', 'combustiveis', 'medida-provisoria'],
  featuredCalculators: ['porcentagem'],
  inOneMinute: {
    whatHappened:
      'O governo publicou a Medida Provisória 1.412, assinada em 30/12, que altera a Lei Complementar 235/2026 e dita como será dividida a subvenção aos produtores de etanol hidratado.',
    whatChangesForYou:
      'Para o motorista, nada muda no preço de imediato: a MP não fixa valor por litro. Quem sente o efeito primeiro são usinas e cooperativas, que precisam estar habilitadas.',
    whatComesNext:
      'A MP vale desde a publicação no Diário Oficial de 31/12 e precisa ser votada pelo Congresso. O valor por litro ainda depende de regulamento.',
  },
  highlights: [
    {
      value: '30 dias',
      label: 'Prazo da Receita para a ANP',
      note: 'Para enviar dados e notas fiscais de vendas de etanol, contados do pedido.',
    },
    {
      value: 'R$ 120 mi',
      label: 'Fatia de quem tem 10% do volume',
      note: 'Exemplo de conta, se o teto for pago por inteiro.',
    },
  ],
  sections: [
    {
      heading: 'O que a MP 1.412 muda na subvenção ao etanol',
      image: {
        src: '/images/news/mp-1412-etanol-subvencao-limitada-a-r-1-2-bi-so-produtores-habilitados-pela-anp-detalhe.jpg',
        alt: 'Visor de bomba de combustível com a identificação de etanol comum.',
        caption:
          'Bomba de posto em Brasília, em foto de arquivo da Agência Senado. A imagem não mostra preços atuais.',
        credit: 'Foto: Edilson Rodrigues/Agência Senado',
        license: 'CC BY 2.0',
        sourceUrl: 'https://www.flickr.com/photos/agenciasenado/52295092238/',
      },
      paragraphs: [
        'A Medida Provisória 1.412, de 30 de dezembro de 2026, mexe na Lei Complementar 235, de 27 de agosto de 2026, que criou a subvenção econômica aos produtores e às cooperativas de produtores de etanol hidratado. A MP não cria um novo benefício: ela diz como o dinheiro já previsto será apurado e dividido.',
        'Pelo texto, entram na conta apenas os volumes de etanol hidratado efetivamente vendidos no período, comprovados pelo produtor. O pagamento é rateado na proporção desses volumes, respeitados o limite total de R$ 1,2 bilhão fixado na lei complementar e um limite por litro que ainda será definido em regulamento.',
        'A MP também revoga o parágrafo 9º do artigo 2º da LC 235, que tratava do acompanhamento do reflexo da subvenção no preço de venda dos combustíveis.',
      ],
    },
    {
      heading: 'Quem recebe e como o rateio funciona',
      paragraphs: [
        'Só recebem produtores e cooperativas habilitados pela Agência Nacional do Petróleo, Gás Natural e Biocombustíveis (ANP). Quem tem pedido de habilitação pendente de decisão administrativa ou judicial entra no cálculo, mas a parcela dessa empresa fica reservada.',
        'Se a decisão final for contrária, o valor reservado é redistribuído aos demais beneficiários. Na prática, a conta é uma divisão proporcional: quem comprova mais litros vendidos fica com fatia maior do bolo.',
        'Exemplo de conta, só para ilustrar: se um produtor responder por 10% do volume comprovado de todos os habilitados e o teto de R$ 1,2 bilhão for pago por inteiro, a parte dele seria de R$ 120 milhões. O valor real depende dos volumes apurados e do limite por litro.',
      ],
      table: {
        caption: 'Regras do rateio segundo a MP 1.412',
        columns: ['Ponto', 'Regra'],
        rows: [
          ['Quem entra', 'Produtores e cooperativas habilitados pela ANP'],
          [
            'Base de cálculo',
            'Litros de etanol hidratado vendidos e comprovados',
          ],
          ['Pedido pendente', 'Parcela fica reservada até a decisão final'],
          ['Teto total', 'R$ 1,2 bilhão, previsto na LC 235'],
          ['Valor por litro', 'Definido em regulamento'],
        ],
      },
    },
    {
      heading: 'Receita e ANP vão cruzar notas fiscais',
      paragraphs: [
        'Para conferir as vendas, a Receita Federal deverá fornecer à ANP, por meio eletrônico e em até 30 dias contados do pedido da agência, dados e documentos fiscais das vendas de etanol hidratado, inclusive as chaves de acesso das notas fiscais eletrônicas. O sigilo fiscal passa a valer também para a ANP.',
        'A agência poderá contratar, sem licitação, uma empresa pública federal de tecnologia da informação designada pela Receita para operar esse acesso aos dados.',
        'Para o consumidor, o efeito depende de como o governo regulamentar o valor por litro e de como o mercado repassa o benefício. Por isso, vale conferir o preço do etanol na bomba e comparar com a gasolina antes de abastecer.',
      ],
    },
  ],
  faq: [
    {
      question: 'A MP 1.412 baixa o preço do etanol?',
      answer:
        'Não há efeito automático. A MP não fixa valor por litro e não manda repassar desconto na bomba. O preço continua dependendo do mercado.',
    },
    {
      question: 'Quem pode receber a subvenção?',
      answer:
        'Produtores e cooperativas de produtores de etanol hidratado habilitados pela ANP. Pedidos de habilitação pendentes têm a parcela reservada.',
    },
    {
      question: 'A medida provisória já está valendo?',
      answer:
        'Sim. Ela vale desde a publicação, mas precisa ser votada pelo Congresso para virar lei definitiva.',
    },
  ],
  sources: [
    {
      label: 'Planalto: Medida Provisória 1.412, de 30/12/2026',
      url: 'https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/mpv/mpv1412.htm',
    },
    {
      label: 'Planalto: Lei Complementar 235, de 27/8/2026',
      url: 'https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp235.htm',
    },
    {
      label: 'ANP: Agência Nacional do Petróleo, Gás Natural e Biocombustíveis',
      url: 'https://www.gov.br/anp/pt-br',
    },
  ],
} as const satisfies NewsDocument;
