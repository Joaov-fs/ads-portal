import type { NextConfig } from 'next';
import { PHASE_DEVELOPMENT_SERVER } from 'next/constants';

import { headers, redirects } from './src/config/http-rules';

/**
 * Produção: HTML estático (`output: 'export'`) publicado na Cloudflare Pages.
 * Não há servidor Node em produção; o que dependia dele (busca, cotações da
 * home, sitemap de notícias) é gerado no build, e cada publicação refaz o build.
 *
 * As telas locais (/admin, /acesso-admin e /design-system) usam a extensão
 * `.local.tsx` e só existem no `next dev`: a exportação estática não aceita
 * Server Actions nem cookies.
 */
export default function config(phase: string): NextConfig {
  const isDev = phase === PHASE_DEVELOPMENT_SERVER;

  return {
    output: isDev ? undefined : 'export',
    pageExtensions: isDev
      ? ['local.tsx', 'tsx', 'ts', 'jsx', 'js']
      : ['tsx', 'ts', 'jsx', 'js'],
    poweredByHeader: false,
    reactStrictMode: true,
    /**
     * As imagens são servidas direto de /public, sem otimizador: os arquivos já
     * saem do scripts/covers em JPG comprimido, e a exportação estática não tem
     * servidor para otimizar imagens.
     */
    images: {
      unoptimized: true,
    },
    // Na Cloudflare, estas regras viram out/_redirects e out/_headers.
    ...(isDev
      ? {
          redirects: () =>
            Promise.resolve(redirects.map((rule) => ({ ...rule }))),
          headers: () =>
            Promise.resolve(
              headers.map((rule) => ({
                source: rule.source,
                headers: rule.headers.map((header) => ({ ...header })),
              })),
            ),
        }
      : {}),
  };
}
