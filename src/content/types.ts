export type ContentKind = 'calculator' | 'guide' | 'news';

export type ContentCategory =
  | 'beneficios'
  | 'brasil'
  | 'economia'
  | 'financas'
  | 'mercado'
  | 'politica'
  | 'trabalho'
  | 'utilidades';

export type Author = Readonly<{
  bio: string;
  id: string;
  name: string;
  role: string;
}>;

export type ContentTable = Readonly<{
  caption?: string;
  columns: readonly string[];
  rows: readonly (readonly string[])[];
}>;

export type ContentSection = Readonly<{
  heading: string;
  /** Imagem opcional exibida depois do título da seção. */
  image?: ContentImage;
  paragraphs: readonly string[];
  /** Tabela opcional exibida depois dos parágrafos. */
  table?: ContentTable;
}>;

/** Número em destaque exibido no topo de uma notícia ("Em números"). */
export type ContentHighlight = Readonly<{
  label: string;
  note?: string;
  value: string;
}>;

export type ContentFaq = Readonly<{
  answer: string;
  question: string;
}>;

export type ContentSource = Readonly<{
  label: string;
  /** Opcional: fontes oficiais podem ser citadas só pelo nome. */
  url?: string;
}>;

export type ContentImage = Readonly<{
  alt: string;
  /** Legenda opcional exibida abaixo da imagem. */
  caption?: string;
  /** Crédito: "Ilustração: PortalFina" ou "Foto: Nome/Agência Senado". */
  credit?: string;
  /**
   * Foto de terceiros: licença da página de origem (ex.: "CC BY 3.0 BR").
   * Obrigatória quando o crédito começa com "Foto"; veja `image-license.ts`.
   */
  license?: string;
  /** Foto de terceiros: página da foto (Wikimedia Commons ou Flickr oficial). */
  sourceUrl?: string;
  src: string;
}>;

export type ContentCoverImage = ContentImage;

export type CalculatorField = Readonly<{
  hint?: string;
  label: string;
  name: string;
  placeholder: string;
  type: 'date' | 'money' | 'number' | 'percentage';
}>;

/** Resposta direta exibida logo abaixo do título, antes de qualquer outro bloco. */
export type ContentQuickAnswer = Readonly<{
  /** Pergunta que a página responde, como a pessoa busca. */
  question: string;
  /** Resposta em uma ou duas frases. */
  answer: string;
  /** Condições, passos ou números que completam a resposta. */
  items?: readonly string[];
  /** Observação curta depois da lista, para desfazer confusões comuns. */
  note?: string;
  /** Ações que resolvem o assunto (calculadora, guia, serviço oficial). */
  actions?: readonly Readonly<{ href: string; label: string }>[];
}>;

type BaseContentDocument = Readonly<{
  /** Resposta direta para a intenção principal de busca; aparece logo após o título. */
  quickAnswer?: ContentQuickAnswer;
  authorId: string;
  category: ContentCategory;
  coverImage?: ContentCoverImage;
  description: string;
  faq: readonly ContentFaq[];
  /** Calculadoras (slugs) que resolvem o assunto; viram botões de ação no topo. */
  featuredCalculators?: readonly string[];
  highlights?: readonly ContentHighlight[];
  publishedAt: string;
  sections: readonly ContentSection[];
  slug: string;
  sources: readonly ContentSource[];
  tags: readonly string[];
  title: string;
  updatedAt: string;
}>;

/**
 * "A notícia em 1 minuto": três frases escritas só para este bloco.
 * Nenhuma repete o subtítulo (`description`) nem copia um parágrafo do texto.
 */
export type NewsInOneMinute = Readonly<{
  /** O fato, em uma frase. */
  whatHappened: string;
  /** Efeito prático para o leitor (inclusive "nada muda agora", quando for o caso). */
  whatChangesForYou: string;
  /** Próximo passo: prazo, votação, data de pagamento, o que acompanhar. */
  whatComesNext: string;
}>;

export type NewsDocument = BaseContentDocument &
  Readonly<{
    /** Obrigatório nas notícias publicadas a partir de 29/12/2026. */
    inOneMinute?: NewsInOneMinute;
    kind: 'news';
  }>;

export type GuideDocument = BaseContentDocument &
  Readonly<{
    kind: 'guide';
  }>;

export type CalculatorDocument = BaseContentDocument &
  Readonly<{
    calculatorId: import('@/calculators/types').CalculatorId;
    fields: readonly CalculatorField[];
    kind: 'calculator';
    resultLabel: string;
    resultPlaceholder: string;
  }>;

export type ContentDocument = CalculatorDocument | GuideDocument | NewsDocument;

export type ContentDocumentByKind<K extends ContentKind> = Extract<
  ContentDocument,
  { kind: K }
>;

export type ContentSummary = Readonly<{
  category: ContentCategory;
  description: string;
  featuredCalculators?: readonly string[];
  coverImage?: ContentCoverImage;
  highlight?: ContentHighlight;
  href: string;
  kind: ContentKind;
  readingTime: string;
  slug: string;
  title: string;
  updatedAt: string;
}>;

export type BreadcrumbEntry = Readonly<{
  href?: string;
  label: string;
}>;

export type JsonLd = Readonly<Record<string, unknown>>;

export type ContentPageModel<K extends ContentKind = ContentKind> = Readonly<{
  author: Author;
  breadcrumbSchema: JsonLd;
  breadcrumbs: readonly BreadcrumbEntry[];
  document: ContentDocumentByKind<K>;
  faqSchema?: JsonLd;
  mainSchema: JsonLd;
  pathname: string;
  featured: readonly ContentSummary[];
  readingMinutes: number;
  related: readonly ContentSummary[];
  relatedByKind: Readonly<{
    calculator: readonly ContentSummary[];
    guide: readonly ContentSummary[];
    news: readonly ContentSummary[];
  }>;
}>;
