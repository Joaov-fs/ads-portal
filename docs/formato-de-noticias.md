# Formato de notícias do PortalFina

Cada notícia é **um arquivo TypeScript** em `src/content/files/news/` e **uma linha** em
`src/content/files/news/index.ts`. Não há painel: a IA entrega o arquivo pronto e ele entra pelo GitHub.

## Regras editoriais (valem para toda notícia)

1. **Fato verificável.** Todo número vem de fonte oficial (Banco Central, IBGE, Receita Federal, INSS,
   Ministério do Trabalho e Emprego, MDS, Caixa, Diário Oficial). Nada de "segundo especialistas".
2. **Um número por frase, em reais.** Troque adjetivos por exemplos: "salário de R$ 3.000 paga R$ 248,60 de INSS".
3. **Exemplo calculado.** Todo exemplo deve ser conferido na calculadora do portal antes de publicar.
4. **Fontes com link.** Toda fonte leva `url` (desde 15/10/2026, para passar credibilidade). Cite o documento ou a página ("Lei 15.270/2025",
   "INSS: tabela de contribuição mensal de 2026") e use o endereço real da matéria ou página oficial, copiado do resultado de busca
   (WebSearch com `allowed_domains` ajuda: gov.br, agenciabrasil.ebc.com.br, bcb.gov.br, planalto.gov.br etc.). Nunca invente URL: sem a
   página exata, use a página oficial do órgão. O corpo do texto continua sem links externos; os links ficam só na seção de fontes.
5. **Leva para uma calculadora.** `featuredCalculators` com 1 a 3 slugs reais de `/calculadoras`.
6. **Sem repetição.** Cada seção diz algo novo. Não reescreva a descrição no primeiro parágrafo.
7. **Sem promessas.** Benefícios e prazos: "tem direito quem cumpre os requisitos", nunca "você vai receber".
8. **Sem travessão (— ou –).** Nem em título, subtítulo, seção, tabela ou fonte. Use dois-pontos, vírgula ou ponto. O travessão sozinho só vale como célula vazia de tabela.
9. **Número de destaque.** O **primeiro item de `highlights`** abre o bloco "Em números" da matéria:
   número curto (até 14 caracteres, ex.: `R$ 1.741`, `26/10`, `13,75%`) e legenda (até 40 caracteres).
   Ele **não** aparece mais por cima da foto (desde 14/11/2026); só a ilustração, quando não há foto,
   usa esse número. O teste `pipeline.test.ts` reprova a notícia sem esse destaque.
   **"Em números" só traz número novo** (desde 28/12/2026): cada `value` tem algarismo e não é nome de
   norma (nada de `MP 1.408`, `PL 805`, `Lei 15.270`: isso vai no texto); não repete um valor que já está
   no título, no "1 minuto" ou, idêntico, numa célula da tabela do texto; e não se repete entre os itens.
   Bons candidatos: quantos são afetados, quanto custa, quantos dias faltam, o valor de referência.
   9a. **"A notícia em 1 minuto" (`inOneMinute`), obrigatório desde 29/12/2026.** Três frases escritas só para
   esse bloco, de 40 a 240 caracteres cada, que **não** repetem o subtítulo nem copiam um parágrafo do texto:
   - `whatHappened`: o fato, em uma frase, com quem decidiu e quando.
   - `whatChangesForYou`: o efeito prático para quem lê (no bolso, no benefício, no prazo, na conta).
     Se nada muda agora, diga isso e diga para quem algo muda. Nunca descreva só a medida.
   - `whatComesNext`: o próximo passo concreto: votação, sanção, data de pagamento, prazo, o que acompanhar.
     O teste `news-structure.test.ts` reprova a notícia que repete o topo. Sem `inOneMinute`, o bloco não aparece.
10. **Imagem obrigatória: capa + uma no meio do texto.** Toda notícia tem `coverImage` (aparece na home, nas
    listas, na página e no compartilhamento do WhatsApp/Google) e uma `image` na 2ª seção.

    **Primeira opção: foto real com licença livre.** Foto real é o padrão: a ilustração só entra
    quando não houver foto que mostre o assunto. Senado aprovou algo: foto do plenário no dia da votação
    (a Agência Senado publica as fotos da sessão no mesmo dia). STF decidiu: foto do plenário ou do
    ministro relator. Use `scripts/covers/foto.py`, que busca, confere a licença, recorta e imprime o
    crédito pronto:

    ```bash
    python3 scripts/covers/foto.py busca agenciasenado "plenário 21/12"   # folha de contato em /tmp
    python3 scripts/covers/foto.py capa flickr:agenciasenado/<id> <slug> [--foco 0.5,0.4] [--zoom 1.2]
    python3 scripts/covers/foto.py detalhe flickr:agenciasenado/<id> <slug>
    ```

    Onde procurar, nesta ordem:
    - Flickr da Agência Senado (`agenciasenado`, CC BY-SA 4.0 ou CC BY 2.0): sessões, comissões e um
      banco de imagens de temas do dia a dia. Comece a busca por `Fotos produzidas pelo Senado` + tema
      (posto de combustível, supermercado, carteira de trabalho, aeroporto, conta de luz, Banco Central,
      Ministério da Fazenda, lixão, Imposto de Renda...);
    - Flickr do STF (`supremotribunalfederal`, domínio público): sessões e ministros;
    - Wikimedia Commons (`File:...`), que reúne fotos da Agência Brasil. O Commons bloqueia a busca a
      partir do servidor; ache o nome do arquivo pela busca na web com o domínio commons.wikimedia.org e
      passe `"File:Nome.jpg"` ao script. Os downloads às vezes voltam com erro 429: tente outra foto.
    - Não use: Flickr do Planalto (CC BY-ND, não permite recorte), da Fazenda e da Saúde (CC BY-NC).

    Abra a folha de contato e as duas imagens recortadas antes de usar. Evite repetir a mesma foto em
    notícias próximas na home e prefira a foto do próprio evento à foto de arquivo.

    Regras da foto (o teste `image-license.ts` confere):
    - licença CC0, domínio público, CC BY ou CC BY-SA. **Nunca** CC BY-NC, CC BY-ND ou "todos os direitos
      reservados" (o site da Agência Brasil passou a exibir "© Todos os direitos reservados pela EBC" e
      publica fotos da Reuters "proibida reprodução": não copie do site, use a página da foto no Commons);
    - o script grava `public/images/news/<slug>-foto.jpg` (1280x672) e `<slug>-detalhe.jpg`
      (1200x630); nada de link direto para o site de origem. Capa e detalhe levam `credit`, `license`
      e `sourceUrl`;
    - preencha `credit` exatamente como a origem pede (`'Foto: Jefferson Rudy/Agência Senado'`),
      `license` (`'CC BY 2.0'`) e `sourceUrl` (a página da foto). O crédito aparece no canto da capa e,
      com a licença e o link, abaixo da imagem na matéria;
    - foto de jornal, banco pago ou Google Imagens não pode, mesmo com crédito.

    **Sem foto adequada: ilustração própria.** Crie uma cena em `scripts/covers/scenes.py` (regras no topo
    do arquivo, sem logotipo de órgão ou marca) e rode `python3 scripts/covers/make.py <cena> <slug>`.
    Evite carimbos e números escritos na ilustração: o número já está no título. Confira as duas imagens
    antes de publicar e use o crédito `'Ilustração: PortalFina'`.

## Modelo do arquivo

```ts
import type { NewsDocument } from '../../types';

export const newsSlugDaNoticia = {
  kind: 'news',
  slug: 'slug-curto-com-palavras-chave', // minúsculas, hífens, sem acento
  title: 'Título com o fato e o número principal', // até ~110 caracteres
  description:
    'Uma frase de 120 a 160 caracteres com o que mudou e o efeito prático.',
  category: 'trabalho', // financas | politica | economia | mercado | brasil | beneficios | trabalho | utilidades
  coverImage: {
    src: '/images/news/slug-curto-com-palavras-chave.jpg',
    alt: 'O que a imagem mostra, em uma frase.',
    credit: 'Foto: Nome do fotógrafo/Agência Senado', // ou 'Ilustração: PortalFina'
    license: 'CC BY 2.0', // só para foto
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:...', // só para foto: página da foto
  },
  authorId: 'sara-souza', // notícias: alterne ao acaso entre 'pedro-bueno-salvador', 'sara-souza' e 'thales-xavier'
  publishedAt: '2026-10-01', // AAAA-MM-DD
  updatedAt: '2026-10-01',
  tags: ['salario', 'inss', 'trabalho'], // ajudam a ligar com guias e calculadoras
  featuredCalculators: ['inss', 'salario-liquido'], // slugs de calculadoras que já existem
  inOneMinute: {
    // "A notícia em 1 minuto": três frases próprias, sem repetir subtítulo nem texto
    whatHappened: 'O fato, em uma frase, com quem decidiu e quando.',
    whatChangesForYou:
      'O efeito prático para quem lê. Se nada muda agora, diga isso e para quem muda.',
    whatComesNext:
      'O próximo passo: votação, sanção, data de pagamento ou prazo.',
  },
  highlights: [
    // 2 a 4 números novos ("Em números"): sem nome de norma, sem repetir título ou 1 minuto
    {
      value: 'R$ 8.475,55',
      label: 'Teto de contribuição',
      note: 'Acima disso o desconto não aumenta.',
    },
  ],
  sections: [
    // 3 a 5 seções
    {
      heading: 'Pergunta ou afirmação direta',
      image: {
        // na 2ª seção: o close gerado junto com a capa
        src: '/images/news/slug-curto-com-palavras-chave-detalhe.jpg',
        alt: 'O que o detalhe mostra.',
        caption: 'Uma frase que ligue a imagem ao texto.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: ['Parágrafo 1.', 'Parágrafo 2.'],
      table: {
        // opcional
        caption: 'Legenda da tabela',
        columns: ['Coluna A', 'Coluna B'],
        rows: [
          ['a1', 'b1'],
          ['a2', 'b2'],
        ],
      },
    },
  ],
  faq: [
    // 2 ou 3 perguntas reais do leitor
    { question: 'Pergunta?', answer: 'Resposta curta e objetiva.' },
  ],
  sources: [
    // 2 a 4 fontes oficiais
    {
      label: 'INSS: tabela de contribuição mensal de 2026',
      url: 'https://www.gov.br/inss/pt-br/direitos-e-deveres/inscricao-e-contribuicao/tabela-de-contribuicao-mensal',
    },
    { label: 'Receita Federal', url: 'https://www.gov.br/receitafederal/' },
  ],
} as const satisfies NewsDocument;
```

## Como publicar

1. Crie `src/content/files/news/<slug>.ts` com o modelo acima.
2. Em `src/content/files/news/index.ts`, acrescente o `import` e o nome na lista `newsFiles`.
3. Faça o commit na `main`. A Cloudflare Pages publica sozinha e o teste `pipeline.test.ts` garante que os slugs
   das calculadoras existem e que não há slugs repetidos.

## Calculadoras disponíveis (slugs)

`rescisao-clt`, `seguro-desemprego`, `decimo-salario`, `irrf`, `horas-extras`, `fgts-multa`, `inss`,
`contador-de-dias`, `porcentagem`, `cdi`, `financiamento-sac-price`, `reajuste-aluguel`, `bolsa-familia`,
`pis`, `das-limite-mei`, `custo-funcionario-clt`, `fator-r`, `salario-por-hora`, `adicional-noturno`,
`dsr`, `banco-de-horas`, `ferias-proporcionais`, `decimo-proporcional`, `aviso-previo`, `plr-ppr-liquido`,
`vale-transporte`, `insalubridade`, `periculosidade`, `pensao-alimenticia`, `custo-demissao`, `pro-labore`,
`inss-autonomo`, `simples-nacional`, `excesso-limite-mei`, `das-mei-atraso`, `bpc`, `salario-maternidade`,
`auxilio-incapacidade`, `ipva`, `cdb-liquido`, `cdb-x-poupanca`, `tesouro-selic`, `lci-lca`,
`conversao-taxa-mensal-anual`, `juros-simples`, `simulador-de-emprestimo`, `amortizacao-antecipada`,
`ferias`, `juros-compostos`, `salario-liquido`.
