import type { SearchResult } from './types';

/**
 * Núcleo da busca, sem dados importados: roda no navegador, sobre o índice
 * gerado no build em /pesquisa/indice.json, e nos testes.
 */
export function normalizeSearchText(value: string) {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase('pt-BR');
}

/**
 * Busca simples por termos. Ordena pelo que mais importa a quem procura:
 * primeiro o que traz todos os termos no título, depois o mais recente.
 */
export function searchContent(
  content: readonly SearchResult[],
  query: string,
): SearchResult[] {
  const terms = normalizeSearchText(query).trim().split(/\s+/).filter(Boolean);

  if (terms.length === 0) {
    return [];
  }

  return content
    .filter((item) => {
      const haystack = normalizeSearchText(
        `${item.title} ${item.description} ${item.category} ${item.type}`,
      );

      return terms.every((term) => haystack.includes(term));
    })
    .map((item, index) => {
      const title = normalizeSearchText(item.title);
      const titleHits = terms.filter((term) => title.includes(term)).length;

      return {
        index,
        item,
        score: titleHits === terms.length ? 2 : titleHits > 0 ? 1 : 0,
      };
    })
    .sort(
      (a, b) =>
        b.score - a.score ||
        (b.item.date ?? '').localeCompare(a.item.date ?? '') ||
        a.index - b.index,
    )
    .map(({ item }) => item);
}
