import type { NewsDocument } from '../../types';

export const newsSuplementosCamaraPl5229 = {
  kind: 'news',
  slug: 'suplementos-alimentares-camara-aprova-pl-5229-vai-ao-senado',
  title: 'Whey e creatina: Câmara aprova novas regras e texto vai ao Senado',
  description:
    'PL 5.229/2025 exige empresa autorizada, teste por lote e rótulo com QR Code para suplementos alimentares. Proposta ainda passa pelo Senado.',
  category: 'brasil',
  coverImage: {
    src: '/images/news/suplementos-alimentares-camara-aprova-pl-5229-vai-ao-senado.jpg',
    alt: 'Ilustração com potes de suplemento sem marca, lupa e documento de projeto de lei.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'thales-xavier',
  publishedAt: '2026-12-16',
  updatedAt: '2026-12-16',
  tags: ['suplementos', 'anvisa', 'consumidor', 'saude', 'projeto-de-lei'],
  featuredCalculators: ['porcentagem', 'contador-de-dias'],
  highlights: [
    {
      value: '24 meses',
      label: 'Prazo de adaptação',
      note: 'Contado da publicação da futura lei.',
    },
    {
      value: 'PL 5.229',
      label: 'Projeto de 2025',
      note: 'Segue para o Senado.',
    },
    {
      value: '16/12',
      label: 'Aprovação na Câmara',
      note: 'Na forma de substitutivo.',
    },
  ],
  sections: [
    {
      heading: 'O que os deputados aprovaram',
      paragraphs: [
        'A Câmara dos Deputados aprovou em 16/12 o Projeto de Lei 5.229/2025, que cria regras para a produção, a publicidade, a venda e a fiscalização de suplementos alimentares, categoria que inclui produtos populares como whey protein e creatina. O texto, um substitutivo do relator Felipe Carreras (PSB-PE), ainda precisa passar pelo Senado.',
        'Na prática, nada muda agora para quem compra. As regras só valerão se o Senado aprovar o projeto e ele virar lei, e mesmo assim haverá um período de adaptação de 24 meses para produtores, distribuidores, transportadores e comerciantes.',
        'A definição de suplemento continua sendo feita pela Anvisa. Alimentos enriquecidos ou fortificados com vitaminas e minerais não entram na categoria, e as fórmulas preparadas por farmácias de manipulação também ficam de fora.',
      ],
    },
    {
      heading: 'O que muda para fabricantes e para o rótulo',
      image: {
        src: '/images/news/suplementos-alimentares-camara-aprova-pl-5229-vai-ao-senado-detalhe.jpg',
        alt: 'Detalhe da ilustração com os potes de suplemento.',
        caption:
          'O rótulo e os testes por lote estão entre os pontos do projeto.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'Só empresas autorizadas pela Anvisa e licenciadas pelo órgão sanitário estadual poderão fabricar, importar, exportar, armazenar, rotular, distribuir e transportar os produtos. Para obter a autorização, será preciso ter certificação de boas práticas de fabricação, o que inclui controle de qualidade com testes no produto final de cada lote.',
        'Os ingredientes terão de ser avaliados e autorizados antes pela autoridade sanitária como seguros. O texto proíbe substâncias vetadas pela Agência Mundial Antidoping e as sujeitas a controle especial.',
        'O rótulo deverá trazer o número de regularização sanitária, advertências sobre uso inadequado, avisos sobre substâncias com alto potencial de causar alergia e informação sobre aromatizantes artificiais. O projeto também prevê QR Code para o consumidor conferir se o produto é autêntico e proíbe imagens ou frases que enganem sobre ingredientes naturais.',
      ],
      table: {
        caption: 'O que o projeto exige',
        columns: ['Ponto', 'Regra proposta'],
        rows: [
          ['Quem pode produzir', 'Empresa autorizada pela Anvisa'],
          ['Qualidade', 'Testes no produto final de cada lote'],
          ['Ingredientes', 'Avaliação e autorização prévia'],
          ['Rótulo', 'Registro, advertências e QR Code'],
          ['Adaptação', '24 meses após a lei'],
        ],
      },
    },
    {
      heading: 'Fiscalização e punições',
      paragraphs: [
        'A Anvisa e as vigilâncias sanitárias estaduais, distrital e municipais poderão suspender a qualquer momento, por motivo fundamentado, a fabricação, a importação, a venda e o uso de um suplemento. O projeto ainda trata de multas às empresas e endurece a punição para quem adultera alimento e o torna nocivo à saúde: segundo a Agência Brasil, a pena passaria de 4 a 8 anos para 10 a 20 anos de prisão, além de multa.',
        'Esses pontos podem ser alterados pelos senadores. Se o Senado mudar o texto, o projeto volta para a Câmara antes de seguir para sanção.',
      ],
    },
    {
      heading: 'Como se proteger enquanto a regra não vale',
      paragraphs: [
        'Quem consome suplemento já pode tomar alguns cuidados: comprar em loja conhecida, conferir fabricante, lote e validade, desconfiar de promessas de emagrecimento ou ganho rápido de massa e consultar as listas de produtos irregulares da Anvisa antes de comprar.',
        'Preço muito baixo também é sinal de alerta. Um pote anunciado por R$ 45 quando o preço comum é de R$ 120 está 62,5% mais barato. Antes de fechar o pedido, vale verificar o vendedor e guardar a nota fiscal, que ajuda numa reclamação ao Procon. Quem tiver reação após o consumo deve procurar atendimento médico e avisar a vigilância sanitária.',
        'Sobre o prazo: se a lei fosse publicada em 15/03/2027, o período de 24 meses terminaria em março de 2029. A data real dependerá de quando, e se, o projeto for sancionado.',
      ],
    },
  ],
  faq: [
    {
      question: 'As novas regras de suplementos já valem?',
      answer:
        'Não. O projeto ainda precisa ser aprovado pelo Senado e sancionado.',
    },
    {
      question: 'Vou precisar de receita para comprar whey?',
      answer:
        'O que foi divulgado sobre o projeto não cria exigência de receita. O foco está em fabricação, rótulo, propaganda e fiscalização.',
    },
  ],
  sources: [
    {
      label:
        'Agência Câmara: Câmara aprova projeto que regulamenta produção e venda de suplementos alimentares',
      url: 'https://www.camara.leg.br/noticias/1330490-camara-aprova-projeto-que-regulamenta-producao-e-venda-de-suplementos-alimentares',
    },
    {
      label:
        'Agência Brasil: Câmara aprova regras para produção e venda de suplementos alimentares',
      url: 'https://agenciabrasil.ebc.com.br/politica/noticia/2026-12/camara-aprova-regras-para-producao-e-venda-de-suplementos-alimentares',
    },
  ],
} as const satisfies NewsDocument;
