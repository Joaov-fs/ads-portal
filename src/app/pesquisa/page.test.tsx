import { render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { categories, searchableContent } from '@/features/public-content';

import { SearchView } from './search-view';

const searchParams = vi.hoisted(() => ({ current: new URLSearchParams() }));

vi.mock('next/navigation', () => ({
  useSearchParams: () => searchParams.current,
}));

const links = categories.map(({ label, slug }) => ({ label, slug }));

describe('SearchView', () => {
  beforeEach(() => {
    vi.stubGlobal(
      'fetch',
      vi.fn(() => Promise.resolve(Response.json(searchableContent))),
    );
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    searchParams.current = new URLSearchParams();
  });

  it('renders results from the query string', async () => {
    searchParams.current = new URLSearchParams({ q: 'selic' });
    render(<SearchView categories={links} />);

    expect(
      await screen.findByRole('heading', {
        name: /^\d+ resultados para “selic”$/,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByText('Calculadora de Tesouro Selic'),
    ).toBeInTheDocument();
    expect(screen.getByRole('search')).toHaveFormValues({ q: 'selic' });
    expect(fetch).toHaveBeenCalledWith('/pesquisa/indice.json');
  });

  it('guides users before a query is informed', () => {
    render(<SearchView categories={links} />);

    expect(
      screen.getByRole('heading', { name: 'Digite um termo para começar' }),
    ).toBeInTheDocument();
    expect(screen.getByText('Uma busca, vários caminhos')).toBeInTheDocument();
    expect(fetch).not.toHaveBeenCalled();
  });
});
