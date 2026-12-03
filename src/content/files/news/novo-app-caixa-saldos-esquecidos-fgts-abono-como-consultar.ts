import type { NewsDocument } from '../../types';

export const newsNovoAppCaixaSaldos = {
  kind: 'news',
  slug: 'novo-app-caixa-saldos-esquecidos-fgts-abono-como-consultar',
  title:
    'Novo App Caixa mostra saldos parados no CPF: veja como consultar FGTS, abono e contas',
  description:
    'O novo aplicativo da Caixa reúne saldos de conta, poupança, FGTS e benefícios. A consulta é gratuita, mas ver o valor não garante saque imediato.',
  category: 'financas',
  coverImage: {
    src: '/images/news/novo-app-caixa-saldos-esquecidos-fgts-abono-como-consultar.jpg',
    alt: 'Celular com aviso de consulta grátis, lupa, cédula e lista com FGTS, abono, seguro-desemprego e contas.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'thales-xavier',
  publishedAt: '2026-12-03',
  updatedAt: '2026-12-03',
  tags: ['caixa', 'fgts', 'abono', 'dinheiro-esquecido', 'golpes'],
  featuredCalculators: ['fgts-multa', 'pis', 'seguro-desemprego'],
  highlights: [
    {
      value: 'R$ 0',
      label: 'Custo da consulta',
      note: 'O aplicativo é gratuito para Android e iOS.',
    },
    {
      value: 'CPF',
      label: 'Ponto de partida do acesso',
      note: 'Com validação dos dados do usuário.',
    },
    {
      value: '2',
      label: 'Lojas oficiais para baixar',
      note: 'Google Play e App Store.',
    },
  ],
  sections: [
    {
      heading: 'O que o novo aplicativo da Caixa mostra',
      paragraphs: [
        'A Caixa lançou em novembro um novo aplicativo, junto com a nova identidade visual do banco, e muita gente passou a usar a ferramenta para descobrir se há dinheiro parado em seu nome. Depois do acesso, a tela inicial pode exibir saldos de contas na própria Caixa, como conta corrente e poupança, e há atalhos para FGTS, abono salarial e seguro-desemprego.',
        'Também podem aparecer valores em contas ligadas a benefícios sociais, incluindo a Poupança Social Digital, que em alguns casos é aberta automaticamente para receber pagamentos. Quem recebeu um benefício há anos e nunca movimentou a conta tem um bom motivo para conferir.',
        'Um ponto importante: segundo a Caixa, os valores já estavam nas contas dos clientes. O aplicativo não é um programa novo de liberação de dinheiro nem cria saldo que não existia. Ele apenas organiza as informações em um só lugar. O aplicativo antigo e o Caixa Tem continuam funcionando, e usar a versão nova é opcional.',
      ],
    },
    {
      heading: 'Como consultar em poucos passos',
      image: {
        src: '/images/news/novo-app-caixa-saldos-esquecidos-fgts-abono-como-consultar-detalhe.jpg',
        alt: 'Detalhe da lista de consulta com FGTS, abono salarial, seguro-desemprego e contas.',
        caption:
          'Os atalhos do aplicativo levam a FGTS, abono e seguro-desemprego.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'Primeiro, baixe o aplicativo somente na Google Play ou na App Store e confira se o desenvolvedor informado é a Caixa Econômica Federal. Desconfie de arquivos recebidos por mensagem ou de sites que oferecem a instalação fora das lojas.',
        'Depois, abra o aplicativo e informe o CPF. Será preciso confirmar dados de contato, como celular e e-mail. A validação pode incluir um código enviado por WhatsApp ou e-mail e o reconhecimento facial, principalmente no primeiro acesso.',
        'Feito isso, veja os saldos na tela inicial. Para um serviço específico, toque no atalho de FGTS, abono salarial ou seguro-desemprego. Se as contas do FGTS não aparecerem de imediato, procure a opção de FGTS no menu "Mais".',
        'Quem procura dinheiro esquecido em outros bancos precisa usar outro caminho: o Sistema de Valores a Receber, do Banco Central, que também é gratuito. O aplicativo da Caixa mostra apenas o que está na própria Caixa em nome do titular.',
      ],
      table: {
        caption: 'Onde procurar cada tipo de valor',
        columns: ['O que você procura', 'Onde consultar'],
        rows: [
          ['Conta corrente ou poupança da Caixa', 'Novo App Caixa'],
          ['FGTS', 'Novo App Caixa ou aplicativo FGTS'],
          ['Abono salarial e seguro-desemprego', 'Atalhos no Novo App Caixa'],
          [
            'Dinheiro esquecido em outras instituições',
            'Sistema de Valores a Receber, do Banco Central',
          ],
        ],
      },
    },
    {
      heading: 'Ver o saldo não significa poder sacar',
      paragraphs: [
        'O saque depende do tipo de conta ou benefício. Dinheiro em conta corrente ou poupança pode ser movimentado conforme as regras da conta. Já o FGTS só pode ser retirado nas hipóteses previstas em lei, como demissão sem justa causa, aposentadoria, compra da casa própria dentro das condições legais, doenças graves e adesão ao saque-aniversário.',
        'Um exemplo mostra a diferença. Um trabalhador encontra R$ 2.000 no FGTS. Se não se enquadrar em nenhuma hipótese de saque, o valor continua na conta. Se tiver aderido ao saque-aniversário, a retirada anual segue a tabela: nessa faixa, são 30% do saldo, ou R$ 600, mais a parcela adicional de R$ 150, total de R$ 750. Os outros R$ 1.250 permanecem no fundo.',
        'Antes de mudar para o saque-aniversário só para tirar parte do dinheiro, vale pensar no efeito: quem está nessa modalidade e é demitido sem justa causa recebe a multa rescisória, mas não saca o saldo total do FGTS pela demissão. A calculadora de multa do FGTS do portal ajuda a simular os valores.',
      ],
    },
    {
      heading: 'Cuidado com golpes que usam o dinheiro esquecido',
      paragraphs: [
        'A busca por valores parados costuma ser usada como isca. Não pague nenhuma taxa para consultar ou liberar saldo, não informe senhas nem códigos de confirmação a terceiros e desconfie de mensagens com links que prometem dinheiro mediante pagamento.',
        'Para valores de outras instituições, entre apenas no site oficial do Banco Central, digitando o endereço no navegador. O Banco Central não envia links nem cobra para fazer a consulta. Se você caiu em um golpe, avise o seu banco imediatamente, guarde as mensagens e registre boletim de ocorrência.',
      ],
    },
  ],
  faq: [
    {
      question: 'Quanto custa consultar saldos no novo App Caixa?',
      answer:
        'Nada. O aplicativo é gratuito, assim como a consulta ao Sistema de Valores a Receber do Banco Central.',
    },
    {
      question: 'Sou obrigado a trocar o aplicativo antigo pelo novo?',
      answer:
        'Não. O uso do novo aplicativo é opcional, e o aplicativo antigo e o Caixa Tem seguem funcionando.',
    },
    {
      question: 'Se o saldo do FGTS aparecer, posso sacar na hora?',
      answer:
        'Só se você estiver em uma das situações de saque previstas em lei, como demissão sem justa causa ou aposentadoria.',
    },
  ],
  sources: [
    {
      label:
        'Agência Brasil: Novo aplicativo da Caixa permite consultar saldos esquecidos',
      url: 'https://agenciabrasil.ebc.com.br/economia/noticia/2026-12/novo-aplicativo-da-caixa-permite-consultar-saldos-esquecidos',
    },
    {
      label:
        'BM&C News: Novo aplicativo da Caixa permite consultar saldos esquecidos',
      url: 'https://bmcnews.com.br/economia/novo-aplicativo-da-caixa-permite-consultar-saldos-esquecidos/',
    },
    {
      label: 'ParaibaOnline: FGTS e dinheiro esquecido no novo app da Caixa',
      url: 'https://paraibaonline.com.br/brasil/2026/12/02/fgts-saiba-se-tem-dinheiro-esquecido-no-novo-aplicativo-da-caixa/',
    },
    {
      label: 'Caixa: aplicativo FGTS',
      url: 'https://www.caixa.gov.br/atendimento/aplicativos/fgts/Paginas/default.aspx',
    },
  ],
} as const satisfies NewsDocument;
