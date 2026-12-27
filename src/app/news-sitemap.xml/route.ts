import { buildNewsSitemap } from '@/content/news-sitemap';

/** Gerado no build; as publicações a cada 2 horas mantêm a janela de 2 dias em dia. */
export const dynamic = 'force-static';

export function GET() {
  return new Response(buildNewsSitemap(), {
    headers: { 'content-type': 'application/xml; charset=utf-8' },
  });
}
