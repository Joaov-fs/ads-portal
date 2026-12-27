import { searchableContent } from '@/features/public-content';

export const dynamic = 'force-static';

/** Índice da busca, gerado no build e lido pelo navegador em /pesquisa. */
export function GET() {
  return Response.json(searchableContent);
}
