# Produção

O PortalFina é exportado como site estático (`output: 'export'` do Next.js) e
publicado na **Cloudflare Pages**, com o domínio `www.portalfina.com.br`. Não há
servidor Node em produção: cada push na `main` dispara um build na Cloudflare,
que gera o HTML de todas as páginas e publica a pasta `out/`.

O que antes dependia do servidor agora é gerado no build:

- **busca** (`/pesquisa`): o índice sai em `/pesquisa/indice.json` e a busca roda
  no navegador;
- **cotações da home** (Banco Central): lidas no build; como há publicação a
  cada 2 horas, os números acompanham;
- **sitemap de notícias**: regenerado a cada build;
- **redirecionamentos e cabeçalhos**: definidos em `src/config/http-rules.ts` e
  gravados em `out/_redirects` e `out/_headers` pelo
  `scripts/cloudflare-pages.mts` depois do `next build`.

`/admin`, `/acesso-admin` e `/design-system` usam a extensão `.local.tsx` e só
existem no `pnpm dev`.

## 1. Pré-requisitos

- conta gratuita na Cloudflare;
- acesso ao repositório no GitHub;
- domínio sob controle da equipe;
- Node.js 24 ou superior e pnpm 11 ou superior para validação local.

Valide o projeto antes do deploy:

```bash
pnpm install --frozen-lockfile
pnpm format
pnpm lint
pnpm test
pnpm build   # gera out/
pnpm start   # serve out/ em http://localhost:3000
```

## 2. Criar o projeto na Cloudflare Pages

1. No painel da Cloudflare, abra **Workers & Pages > Create > Pages >
   Connect to Git** e autorize o repositório `ads-portal`.
2. Production branch: `main`.
3. Framework preset: **None**.
4. Build command:
   `npx --yes pnpm@11.19.0 install --frozen-lockfile && npx --yes pnpm@11.19.0 build`
5. Build output directory: `out`
6. Em **Environment variables** (Production e Preview), cadastre:
   - `NODE_VERSION` = `24`
   - `SKIP_DEPENDENCY_INSTALL` = `true` (a instalação já está no build command)
7. Salve e faça o primeiro deploy. Valide o endereço `*.pages.dev` antes de
   associar o domínio.

## 3. Variáveis do site

Os valores públicos de produção (URL canônica, GA4, AdSense, verificação do
Search Console) ficam em `.env.production`, versionado: todos já aparecem no
HTML do site, então não são segredos. Para mudar um deles, edite o arquivo e
faça push; o próximo build usa o valor novo. Nunca coloque segredos nele.

| Variável                            | Uso                                                         |
| ----------------------------------- | ----------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_NAME`             | Nome público e metadata.                                    |
| `NEXT_PUBLIC_SITE_URL`              | URL canônica, sem caminho: `https://www.portalfina.com.br`. |
| `NEXT_PUBLIC_CONTACT_EMAIL`         | Canal exibido em `/contato` (opcional).                     |
| `NEXT_PUBLIC_ANALYTICS_ENABLED`     | `true` habilita os scripts configurados.                    |
| `NEXT_PUBLIC_GOOGLE_ANALYTICS_ID`   | Measurement ID do GA4.                                      |
| `NEXT_PUBLIC_GOOGLE_TAG_MANAGER_ID` | Container ID do GTM.                                        |
| `NEXT_PUBLIC_MICROSOFT_CLARITY_ID`  | Project ID do Clarity.                                      |
| `GOOGLE_SITE_VERIFICATION`          | Token de verificação do Search Console.                     |
| `NEXT_PUBLIC_ADSENSE_ENABLED`       | `true` carrega o AdSense.                                   |
| `NEXT_PUBLIC_ADSENSE_PUBLISHER_ID`  | Publisher ID (`ca-pub-…`); também gera o `/ads.txt`.        |

No build da `main` na Cloudflare (`CF_PAGES_BRANCH=main`), o build falha se
`NEXT_PUBLIC_SITE_URL` estiver ausente ou sem HTTPS.

## 4. Domínio, DNS e HTTPS

1. Em **Websites > Add a site**, adicione `portalfina.com.br` no plano Free.
   A Cloudflare mostra dois nameservers.
2. No registro.br (ou onde o domínio foi comprado), troque os nameservers do
   domínio pelos dois da Cloudflare e aguarde a ativação (minutos a horas).
3. No projeto Pages, abra **Custom domains** e adicione
   `www.portalfina.com.br` e `portalfina.com.br`. A Cloudflare cria os registros
   DNS e o certificado HTTPS sozinha.
4. Em **Rules > Redirect Rules**, crie a regra que manda o domínio sem www para
   o www, preservando o `/ads.txt` (o AdSense lê o arquivo no domínio
   cadastrado e não segue redirecionamento):
   - Expressão: `(http.host eq "portalfina.com.br" and http.request.uri.path ne "/ads.txt")`
   - Tipo: dinâmico, `concat("https://www.portalfina.com.br", http.request.uri.path)`,
     status 301, preservando a query string.
5. Em **SSL/TLS**, use o modo **Full** e ative **Always Use HTTPS**.
6. Se o domínio tinha registros de e-mail (MX, SPF, DKIM) ou de verificação no
   provedor antigo, confira se a Cloudflare os importou antes de trocar os
   nameservers.

Depois, abra `/robots.txt`, `/sitemap.xml`, `/news-sitemap.xml`, `/ads.txt`,
`/manifest.webmanifest` e `/browserconfig.xml` no domínio final.

## 5. Google Analytics 4

1. Crie uma propriedade e um fluxo Web no Google Analytics.
2. Cadastre o Measurement ID em `NEXT_PUBLIC_GOOGLE_ANALYTICS_ID` e defina
   `NEXT_PUBLIC_ANALYTICS_ENABLED=true`.
3. Faça novo deploy e valide o Realtime e o DebugView. A integração usa o
   App Router para enviar um único pageview por mudança de rota.
4. Antes de publicar, confirme que a política de cookies e qualquer mecanismo
   de consentimento aplicável permitem o carregamento. O projeto não possui
   bloqueio de consentimento próprio.

Se o GA4 for configurado dentro do GTM, deixe
`NEXT_PUBLIC_GOOGLE_ANALYTICS_ID` vazio para evitar pageviews duplicados.

## 6. Google Tag Manager

1. Crie um container Web.
2. Cadastre o Container ID em `NEXT_PUBLIC_GOOGLE_TAG_MANAGER_ID`.
3. Habilite analytics, faça novo deploy e use o Preview do GTM.
4. Publique o container somente após validar tags, gatilhos e consentimento.

## 7. Microsoft Clarity

1. Crie o projeto no Clarity.
2. Cadastre o Project ID em `NEXT_PUBLIC_MICROSOFT_CLARITY_ID`.
3. Habilite analytics e faça novo deploy. O script usa carregamento tardio para
   reduzir impacto na renderização inicial.

## 8. Google Search Console

1. Cadastre uma propriedade de domínio (preferencial) ou prefixo de URL.
2. Para propriedade de domínio, use a verificação DNS fornecida pelo Google.
3. Para a alternativa por tag HTML, copie somente o valor de `content` para
   `GOOGLE_SITE_VERIFICATION`, faça novo deploy e solicite a verificação.
4. Envie `https://www.seudominio.com.br/sitemap.xml` e acompanhe cobertura e
   Core Web Vitals.

## 9. Google AdSense

O script oficial só é carregado quando `NEXT_PUBLIC_ADSENSE_ENABLED=true` e um
Publisher ID válido estiverem configurados. As posições sem um ID de bloco real
continuam ocultas em produção; em desenvolvimento,
`NEXT_PUBLIC_ADSENSE_PREVIEW=true` revela apenas o rótulo de revisão.

1. Publique o domínio com as páginas institucionais completas.
2. Solicite aprovação no AdSense.
3. Depois da aprovação, cadastre o Publisher ID em `.env.production`, informe os IDs
   individuais de bloco na propriedade `slotId` de cada `AdSlot` e mantenha
   `placementId` como a identificação editorial da posição.
4. Habilite `NEXT_PUBLIC_ADSENSE_ENABLED=true` e valide políticas,
   consentimento, densidade de anúncios e Core Web Vitals.
5. Com um Publisher ID iniciado por `ca-pub-`, `/ads.txt` passa a responder a
   linha oficial do Google automaticamente. Sem esse valor, a rota responde
   404 e não publica conteúdo de exemplo.

## 10. Checklist de publicação

- [ ] `pnpm format`, `pnpm lint`, `pnpm test` e `pnpm build` aprovados.
- [ ] URL canônica e e-mail configurados em `.env.production`.
- [ ] Domínio principal e redirecionamento alternativo definidos.
- [ ] DNS propagado e HTTPS válido.
- [ ] `robots.txt`, sitemap, manifesto e ícones respondendo.
- [ ] Metadata, Open Graph, Twitter Cards e schemas validados.
- [ ] Páginas Sobre, Contato, Privacidade, Cookies, Termos e Autor revisadas.
- [ ] Consentimento e textos jurídicos revisados antes de habilitar métricas.
- [ ] Apenas uma origem de pageview do GA4 ativa (direta ou via GTM).
- [ ] Search Console verificado e sitemap enviado.
- [ ] AdSense mantido desabilitado até aprovação e implementação oficial.
- [ ] Testes móveis, acessibilidade e Core Web Vitals executados no domínio real.

## 11. Publicação e rollback

Promova para produção apenas um deploy de Preview já validado. Após publicar,
faça um smoke test da Home, pesquisa, uma categoria, uma notícia, um guia, uma
calculadora e todas as páginas institucionais. Em caso de regressão, use o
rollback da Cloudflare Pages (Deployments > Rollback) para voltar ao último deploy saudável e investigue em
Preview.
