/**
 * Depois do `next build`, grava out/_redirects e out/_headers no formato da
 * Cloudflare Pages, a partir das mesmas regras que o `next dev` aplica.
 * Roda com `node scripts/cloudflare-pages.mts` (Node 24 executa TypeScript).
 */
import { existsSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

import { headers, redirects } from '../src/config/http-rules.ts';

const outDir = join(import.meta.dirname, '..', 'out');

if (!existsSync(outDir)) {
  throw new Error('Pasta out/ não encontrada: rode `next build` antes.');
}

/** `/:path*` do Next equivale a `/*` na Cloudflare. */
const toPagesPath = (source: string) => source.replace(/\/:path\*$/, '/*');

const redirectLines = redirects.map(
  (rule) => `${rule.source} ${rule.destination} ${rule.statusCode}`,
);

const headerBlocks: string[] = headers
  // As telas locais não são exportadas; não há o que proteger nelas.
  .filter((rule) => !/^\/(admin|acesso-admin|design-system)/.test(rule.source))
  .map((rule) =>
    [
      toPagesPath(rule.source),
      ...rule.headers.map((header) => `  ${header.key}: ${header.value}`),
    ].join('\n'),
  );

/**
 * Ícones e imagens sociais gerados pelo Next saem sem extensão (/icon,
 * /apple-icon, /opengraph-image); sem isto a Cloudflare os serve como binário.
 */
const pngWithoutExtension = [
  '/icon',
  '/apple-icon',
  '/opengraph-image',
  '/noticias/:slug/opengraph-image',
  '/noticias/:slug/twitter-image',
].map((path) => `${path}\n  Content-Type: image/png`);

headerBlocks.push(...pngWithoutExtension);

writeFileSync(join(outDir, '_redirects'), `${redirectLines.join('\n')}\n`);
writeFileSync(join(outDir, '_headers'), `${headerBlocks.join('\n\n')}\n`);

console.log(
  `Cloudflare Pages: ${redirectLines.length} redirecionamentos e ${headerBlocks.length} blocos de cabeçalhos em out/.`,
);
