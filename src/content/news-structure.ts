import type { NewsDocument } from './types';

/** A partir desta data de publicação, toda notícia precisa de `inOneMinute`. */
export const inOneMinuteRequiredFrom = '2026-12-29';

const minLength = 40;
const maxLength = 240;
/** Fração das palavras de uma frase do 1 minuto que já está em outro trecho. */
const maxOverlap = 0.75;

/** Nomes de normas não são números: vão no texto, não em "Em números". */
const identifierPattern =
  /^(mp|pl|plp|pln|pec|lc|lei|decreto|portaria|resolução|in)\b/i;

function normalize(text: string) {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9$%,./ ]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function words(text: string) {
  return new Set(
    normalize(text)
      .split(' ')
      .map((word) => word.replace(/[.,]+$/, ''))
      .filter((word) => word.length > 3),
  );
}

function overlap(sentence: string, other: string) {
  const own = words(sentence);
  if (own.size === 0) return 0;
  const theirs = words(other);
  let shared = 0;
  for (const word of own) if (theirs.has(word)) shared += 1;
  return shared / own.size;
}

function contains(haystack: string, needle: string) {
  return normalize(haystack).includes(normalize(needle));
}

/**
 * Problemas de estrutura do topo da notícia: "A notícia em 1 minuto" e
 * "Em números" não podem repetir o subtítulo, o texto nem uns aos outros.
 */
export function newsStructureProblems(news: NewsDocument): string[] {
  const problems: string[] = [];
  const summary = news.inOneMinute;

  if (!summary) {
    if (news.publishedAt >= inOneMinuteRequiredFrom) {
      problems.push('falta inOneMinute ("A notícia em 1 minuto")');
    }
    return problems;
  }

  const paragraphs = news.sections.flatMap((section) => section.paragraphs);
  const entries = Object.entries(summary);

  for (const [field, text] of entries) {
    if (text.length < minLength || text.length > maxLength) {
      problems.push(
        `inOneMinute.${field} deve ter de ${minLength} a ${maxLength} caracteres (tem ${text.length})`,
      );
    }
    if (overlap(text, news.description) > maxOverlap) {
      problems.push(`inOneMinute.${field} repete o subtítulo`);
    }
    for (const paragraph of paragraphs) {
      if (
        contains(paragraph, text) ||
        contains(text, paragraph) ||
        overlap(text, paragraph) > maxOverlap
      ) {
        problems.push(`inOneMinute.${field} copia um parágrafo do texto`);
        break;
      }
    }
  }

  for (let i = 0; i < entries.length; i += 1) {
    for (let j = i + 1; j < entries.length; j += 1) {
      if (overlap(entries[i][1], entries[j][1]) > maxOverlap) {
        problems.push(
          `inOneMinute.${entries[i][0]} e inOneMinute.${entries[j][0]} dizem a mesma coisa`,
        );
      }
    }
  }

  const tableCells = news.sections.flatMap(
    (section) => section.table?.rows.flat() ?? [],
  );
  const seen = new Set<string>();

  for (const { value } of news.highlights ?? []) {
    const label = `Em números "${value}"`;
    if (!/\d/.test(value) || identifierPattern.test(value.trim())) {
      problems.push(`${label} não é um número (nome de norma vai no texto)`);
    }
    if (seen.has(normalize(value))) {
      problems.push(`${label} aparece duas vezes`);
    }
    seen.add(normalize(value));
    if (contains(news.title, value)) {
      problems.push(`${label} já está no título`);
    }
    if (entries.some(([, text]) => contains(text, value))) {
      problems.push(`${label} já está no 1 minuto`);
    }
    if (tableCells.some((cell) => normalize(cell) === normalize(value))) {
      problems.push(`${label} repete uma célula da tabela do texto`);
    }
  }

  return problems;
}
