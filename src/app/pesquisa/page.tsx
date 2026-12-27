import type { Metadata } from 'next';
import { Suspense } from 'react';

import { categories } from '@/features/public-content';

import { SearchView } from './search-view';

export const metadata: Metadata = {
  title: 'Resultados da busca',
  description: 'Encontre calculadoras, notícias, guias e categorias.',
  alternates: { canonical: '/pesquisa' },
  robots: { index: false, follow: true },
  openGraph: {
    title: 'Resultados da busca | PortalFina',
    description: 'Encontre ferramentas e informação clara em poucos segundos.',
    url: '/pesquisa',
  },
};

export default function SearchPage() {
  const links = categories.map(({ label, slug }) => ({ label, slug }));

  return (
    <Suspense>
      <SearchView categories={links} />
    </Suspense>
  );
}
