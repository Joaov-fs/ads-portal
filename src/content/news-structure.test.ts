import { describe, expect, it } from 'vitest';

import { newsStructureProblems } from './news-structure';
import { contentRepository } from './repository';
import type { NewsDocument } from './types';

const base = {
  kind: 'news',
  slug: 'exemplo',
  title: 'Governo libera R$ 3 bi para o banco',
  description:
    'A medida vale desde 19/12 e libera R$ 3 bi da Caixa em 10 anos, sem garantia da União.',
  category: 'politica',
  authorId: 'sara-souza',
  publishedAt: '2026-12-30',
  updatedAt: '2026-12-30',
  tags: [],
  faq: [],
  sources: [],
  highlights: [{ value: '5', label: 'Tribunais no acordo' }],
  sections: [
    {
      heading: 'O que muda',
      paragraphs: [
        'A Caixa poderá abrir uma linha de liquidez para o banco, com prazo de pagamento de 10 anos e juros de até 100% do CDI.',
      ],
    },
  ],
} as const satisfies NewsDocument;

const goodSummary = {
  whatHappened:
    'Uma medida provisória pôs em vigor o acordo que transfere as obrigações judiciais do banco para uma nova estatal.',
  whatChangesForYou:
    'Para quem tem conta, cartão ou poupança no banco, nada muda agora. Quem espera precatório deve seguir o tribunal.',
  whatComesNext:
    'O Congresso tem até 120 dias para votar o texto; sem votação, a medida perde a validade.',
};

describe('estrutura do topo das notícias', () => {
  it('exige o 1 minuto só a partir da data de corte', () => {
    expect(newsStructureProblems(base)).toContain(
      'falta inOneMinute ("A notícia em 1 minuto")',
    );
    expect(
      newsStructureProblems({ ...base, publishedAt: '2026-12-22' }),
    ).toEqual([]);
  });

  it('aceita três frases próprias e números novos', () => {
    expect(
      newsStructureProblems({ ...base, inOneMinute: goodSummary }),
    ).toEqual([]);
  });

  it('reprova 1 minuto que repete o subtítulo ou copia o texto', () => {
    const problems = newsStructureProblems({
      ...base,
      inOneMinute: {
        ...goodSummary,
        whatHappened: base.description,
        whatChangesForYou: base.sections[0].paragraphs[0],
      },
    });

    expect(problems).toContain('inOneMinute.whatHappened repete o subtítulo');
    expect(problems).toContain(
      'inOneMinute.whatChangesForYou copia um parágrafo do texto',
    );
  });

  it('reprova "Em números" com nome de norma ou valor já dito', () => {
    const problems = newsStructureProblems({
      ...base,
      inOneMinute: goodSummary,
      highlights: [
        { value: 'MP 1.408', label: 'Medida provisória' },
        { value: 'R$ 3 bi', label: 'Linha da Caixa' },
        { value: '120 dias', label: 'Prazo do Congresso' },
      ],
    });

    expect(problems).toContain(
      'Em números "MP 1.408" não é um número (nome de norma vai no texto)',
    );
    expect(problems).toContain('Em números "R$ 3 bi" já está no título');
    expect(problems).toContain('Em números "120 dias" já está no 1 minuto');
  });

  it('mantém todas as notícias publicadas sem repetição no topo', () => {
    for (const news of contentRepository.list('news')) {
      expect(newsStructureProblems(news), news.slug).toEqual([]);
    }
  });
});
