<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Verificação obrigatória do GitHub

Antes de usar os arquivos locais em qualquer tarefa, execute `git fetch origin`
e compare a revisão local com a branch de produção no GitHub
(`Joaov-fs/ads-portal`, atualmente `main`). Se houver commits novos e a árvore
estiver limpa, atualize com `git merge --ff-only origin/main`. Preserve mudanças
locais e não use uma cópia desatualizada como base para publicação. Se não for
possível verificar o remoto, informe o impedimento antes de prosseguir com trabalho
que dependa da versão atual.

## Rotina editorial autorizada

O usuário autorizou publicação sem aprovação editorial prévia, todos os dias a
cada 2 horas, das 06h às 22h, no fuso `America/Sao_Paulo`. A rotina está agendada
no Claude, sob o nome "PortalFina - notícias a cada 2h (6h às 22h)", e faz rodízio
entre as editorias da home (Política, Economia, Mercado, Brasil, Finanças e
Benefícios e trabalho) para que todas recebam notícia todos os dias.

Siga `docs/formato-de-noticias.md`, verifique fontes oficiais atuais e evite
duplicações. Foto real com licença livre e crédito é o padrão para capa e
detalhe: busque e recorte com `scripts/covers/foto.py` (Flickr da Agência Senado
e do STF, e Wikimedia Commons; regras no item 10 do formato). A ilustração de
`scripts/covers/scenes.py` só entra quando não houver foto que mostre o assunto. Inspecione capa e detalhe visualmente. Execute
as validações exigidas antes de publicar pelo fluxo GitHub/Cloudflare Pages e confirme a
matéria e as imagens na URL pública antes de anunciar sucesso.

Após cada publicação confirmada, entregue nesta conversa três blocos de código
separados, identificados como WhatsApp, Instagram e Facebook, com texto chamativo
e fiel e o link completo da notícia. Os textos são para o usuário compartilhar;
a autorização não inclui postar diretamente nas redes sociais. Informe falhas
reais de execução sem apresentar a publicação como concluída.
