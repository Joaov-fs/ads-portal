import {
  categories,
  featuredGuides,
  latestNews,
  popularTools,
} from './mock-data';
import { searchContent } from './search-core';
import type { SearchResult } from './types';

/** Tudo o que a busca encontra; vira /pesquisa/indice.json no build. */
export const searchableContent: readonly SearchResult[] = [
  ...categories.map((category) => ({
    type: 'categoria' as const,
    title: category.label,
    description: category.description,
    category: 'Categoria',
    editoria: category.slug,
    href: `/categorias/${category.slug}`,
  })),
  ...popularTools.map((tool) => ({
    type: 'ferramenta' as const,
    title: tool.title,
    description: tool.description,
    category:
      categories.find((category) => category.slug === tool.category)?.label ??
      'Ferramenta',
    editoria: tool.category,
    href: tool.href,
  })),
  ...latestNews.map((news) => ({
    type: 'noticia' as const,
    title: news.title,
    description: news.description,
    category:
      categories.find((category) => category.slug === news.category)?.label ??
      'Notícia',
    date: news.date,
    editoria: news.category,
    image: news.image,
    href: news.href,
  })),
  ...featuredGuides.map((guide) => ({
    type: 'guia' as const,
    title: guide.title,
    description: guide.description,
    category: 'Guia',
    editoria: guide.category,
    href: guide.href,
  })),
];

export function searchPublicContent(query: string) {
  return searchContent(searchableContent, query);
}
