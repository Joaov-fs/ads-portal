import type { NewsDocument } from '../../types';

export const newsLeiteIogurteSoLacteosPl1030 = {
  kind: 'news',
  slug: 'leite-e-iogurte-nome-so-para-lacteos-pl-1030-comissao-do-senado',
  title:
    'Bebida vegetal não poderá se chamar leite: comissão do Senado aprova regra para rótulos',
  description:
    'PL 1.030/2026 reserva as palavras leite, iogurte, manteiga e requeijão aos lácteos. Leite de coco fica fora da proibição. Texto vai ao Plenário.',
  category: 'brasil',
  coverImage: {
    src: '/images/news/leite-e-iogurte-nome-so-para-lacteos-pl-1030-comissao-do-senado.jpg',
    alt: 'Ilustração com caixa de leite, pote de iogurte, um rótulo e o resumo do PL 1.030/2026.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'thales-xavier',
  publishedAt: '2026-12-10',
  updatedAt: '2026-12-10',
  tags: ['consumidor', 'rotulo', 'alimentos', 'senado', 'leite'],
  featuredCalculators: ['contador-de-dias', 'porcentagem'],
  highlights: [
    {
      value: '180 dias',
      label: 'Prazo para adaptação',
      note: 'Contado da publicação, se virar lei.',
    },
    {
      value: '5',
      label: 'Nomes reservados aos lácteos',
      note: 'Leite, manteiga, requeijão, creme e iogurte.',
    },
    {
      value: 'PL 1.030',
      label: 'Projeto de 2026',
      note: 'Ainda não é lei.',
    },
  ],
  sections: [
    {
      heading: 'O que a comissão aprovou',
      paragraphs: [
        'A Comissão de Agricultura e Reforma Agrária (CRA) do Senado aprovou em 9/12 o PL 1.030/2026, que restringe o uso de nomes de derivados do leite em rótulos e propagandas. Pelo texto, as palavras leite, manteiga, requeijão, creme de leite e iogurte ficam reservadas a alimentos lácteos. A regra alcança também traduções e termos equivalentes em outros idiomas.',
        'O projeto nasceu na Câmara dos Deputados, de autoria da hoje senadora Tereza Cristina (PP-MS). O texto que veio de lá tratava também de carne e mel. O relator na comissão, senador Jaime Bagattoli (PL-RO), restringiu a proposta aos lácteos e similares, para evitar complexidade na regulação e insegurança jurídica.',
        'Nomes tradicionais de alimentos de origem vegetal que não confundem o consumidor continuam liberados. É o caso de leite de coco e manteiga de cacau.',
      ],
      table: {
        caption: 'Como ficaria a regra, pelo texto aprovado na comissão',
        columns: ['Nome no rótulo', 'Uso'],
        rows: [
          ['Leite, iogurte e requeijão', 'Só para produtos lácteos'],
          ['Manteiga e creme de leite', 'Só para produtos lácteos'],
          ['Leite de coco', 'Continua permitido'],
          ['Manteiga de cacau', 'Continua permitida'],
        ],
      },
    },
    {
      heading: 'O que muda no mercado e no restaurante',
      image: {
        src: '/images/news/leite-e-iogurte-nome-so-para-lacteos-pl-1030-comissao-do-senado-detalhe.jpg',
        alt: 'Detalhe do resumo do projeto: nomes de leite e iogurte só para lácteos e prazo de 180 dias.',
        caption:
          'Principais pontos do PL 1.030/2026, em ilustração do PortalFina.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'Os produtos substitutos terão de informar em português, de forma clara, o que são e qual a composição nutricional. Empresas que fabricam tanto a versão láctea quanto a vegetal precisarão diferenciar as duas também pelas cores e imagens da embalagem.',
        'Restaurantes e outros estabelecimentos terão de mostrar essa informação em balcões, cardápios e propagandas, inclusive na internet. Quem descumprir pode receber as penalidades do Código de Defesa do Consumidor e perder ou ter restringidos benefícios fiscais federais.',
        'Na prática, quem hoje pega na prateleira uma bebida de soja, aveia ou amêndoa tende a encontrar outro nome na embalagem. O produto não fica proibido: a proposta trata de como ele é apresentado.',
      ],
    },
    {
      heading: 'O que o consumidor pode conferir desde já',
      paragraphs: [
        'Independentemente do projeto, vale ler a lista de ingredientes e a tabela nutricional antes de comprar. Dois produtos de aparência parecida podem ter quantidades bem diferentes de proteína, cálcio e açúcar.',
        'Um exemplo hipotético ajuda a comparar preço. Se uma caixa de 1 litro de leite custa R$ 5 e uma bebida vegetal de 1 litro custa R$ 12, a segunda sai 140% mais cara. Quem consome 8 litros por mês gastaria R$ 40 em um caso e R$ 96 no outro, diferença de R$ 56. Os preços reais variam por marca e cidade.',
      ],
    },
    {
      heading: 'Quando passa a valer',
      paragraphs: [
        'Nada muda por enquanto. A comissão também aprovou pedido de urgência, e o projeto segue para o Plenário do Senado, ainda sem data de votação informada. Como o texto veio da Câmara e foi alterado, uma versão com mudanças aprovada pelos senadores precisa voltar aos deputados, como determina a Constituição. Só depois vai à sanção presidencial.',
        'Se virar lei, fabricantes e estabelecimentos terão 180 dias a partir da publicação para se adaptar. Em uma publicação hipotética em 1º de março de 2027, o prazo terminaria em 28 de agosto de 2027.',
      ],
    },
  ],
  faq: [
    {
      question: 'Leite de coco vai ter de mudar de nome?',
      answer:
        'Não pelo texto aprovado na comissão. Nomes vegetais tradicionais que não confundem o consumidor continuam permitidos.',
    },
    {
      question: 'A regra já está valendo?',
      answer:
        'Não. O projeto ainda precisa passar pelo Plenário do Senado e, com mudanças, voltar à Câmara antes da sanção.',
    },
    {
      question: 'Bebidas vegetais serão proibidas?',
      answer:
        'Não. A proposta trata do nome e das informações no rótulo e no cardápio, não da venda do produto.',
    },
  ],
  sources: [
    {
      label: 'Agência Senado: termos como leite e iogurte, decisão da CRA',
      url: 'https://www12.senado.leg.br/noticias/materias/2026/12/10/termos-como-leite-e-iogurte-podem-ficar-restritos-a-produtos-lacteos-decide-cra',
    },
    {
      label: 'Senado Federal: tramitação do PL 1.030/2026',
      url: 'https://www25.senado.leg.br/web/atividade/materias/-/materia/172970',
    },
  ],
} as const satisfies NewsDocument;
