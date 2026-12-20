import type { Metadata } from 'next';

import { siteConfig } from '@/config/site';
import { getMarketIndicators } from '@/features/public-content';

import { HomeView } from './home-view';

export const metadata: Metadata = {
  title: {
    absolute: 'PortalFina | Notícias que mexem no seu bolso',
  },
  description: siteConfig.description,
  alternates: { canonical: '/' },
  openGraph: {
    title: 'PortalFina | Notícias que mexem no seu bolso',
    description: siteConfig.description,
    url: '/',
    type: 'website',
  },
};

/** A faixa de indicadores traz os dados do Banco Central do momento do build (cada publicação refaz o build). */
export const dynamic = 'force-static';

export default async function Home() {
  return <HomeView marketIndicators={await getMarketIndicators()} />;
}
