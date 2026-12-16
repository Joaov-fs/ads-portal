import type { NewsDocument } from '../../types';

export const newsDesenrolaCamara365Votos = {
  kind: 'news',
  slug: 'desenrola-3-0-camara-aprova-mp-por-365-votos-vai-ao-senado',
  title:
    'Desenrola 3.0: Câmara aprova MP por 365 a 105 e texto com MEIs vai ao Senado',
  description:
    'Plenário aprovou em 15/12 a compra de dívidas atrasadas de até R$ 10 mil, agora com MEIs. Veja quem pode entrar e o que falta para virar lei.',
  category: 'financas',
  coverImage: {
    src: '/images/news/desenrola-3-0-camara-aprova-mp-por-365-votos-vai-ao-senado.jpg',
    alt: 'Ilustração com o placar da Câmara na MP 1.393, boletos de dívidas atrasadas e calculadora.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'thales-xavier',
  publishedAt: '2026-12-16',
  updatedAt: '2026-12-16',
  tags: ['desenrola', 'dividas', 'congresso', 'mp-1393', 'mei'],
  featuredCalculators: ['porcentagem', 'contador-de-dias'],
  highlights: [
    {
      value: '365 a 105',
      label: 'Placar na Câmara em 15/12',
      note: 'Houve ainda 1 abstenção.',
    },
    {
      value: 'R$ 10 mil',
      label: 'Teto do valor original da dívida',
      note: 'Regra geral do texto.',
    },
    {
      value: 'R$ 15 bi',
      label: 'Limite para a União comprar dívidas',
      note: 'Pode alcançar até R$ 150 bi em débitos.',
    },
  ],
  sections: [
    {
      heading: 'O que foi aprovado e o que falta',
      paragraphs: [
        'O plenário da Câmara dos Deputados aprovou em 15/12 a Medida Provisória 1.393/2026, que cria o Desenrola Brasil 3.0. Foram 365 votos a favor, 105 contra e 1 abstenção. No mesmo dia, o texto do relator, senador Cid Gomes (PSB-CE), já tinha passado pela comissão mista.',
        'Na notícia anterior do PortalFina, a votação na comissão ainda era esperada. Agora as duas primeiras etapas foram cumpridas e falta o plenário do Senado. Como o texto original foi alterado, depois do Congresso ele ainda segue para sanção do presidente.',
        'A MP vale desde setembro, mas perde a validade se o Congresso não concluir a votação até 4/3/2027. Até 15/12, não havia data informada para a votação no Senado.',
      ],
    },
    {
      heading: 'Quem pode ter a dívida comprada',
      image: {
        src: '/images/news/desenrola-3-0-camara-aprova-mp-por-365-votos-vai-ao-senado-detalhe.jpg',
        alt: 'Detalhe da ilustração com o placar de 365 a 105, o próximo passo no Senado e o prazo da MP.',
        caption: 'O placar e o prazo para o Congresso concluir a análise.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'O programa alcança pessoas físicas e, com a mudança feita pelo relator, também microempreendedores individuais (MEIs). Pela regra geral, entram dívidas de valor original abaixo de R$ 10 mil, atrasadas há mais de 720 dias e menos de 1.645 dias, contados a partir de 25/09/2026.',
        'Isso corresponde a cerca de dois anos até quatro anos e meio de atraso. Uma conta que venceu há um ano fica fora. Podem entrar débitos com bancos, contas de serviços públicos, compras no comércio e outras dívidas que levam o nome a cadastros como SPC e Serasa.',
        'O Ministério da Fazenda pode ampliar os critérios, para aceitar dívidas maiores ou com menos atraso. As fontes consultadas não trazem limites específicos para MEIs, então o empresário deve aguardar a regulamentação.',
      ],
      table: {
        caption: 'Critérios gerais do texto aprovado pela Câmara',
        columns: ['Ponto', 'Como fica'],
        rows: [
          ['Quem', 'Pessoas físicas e MEIs'],
          ['Valor original', 'Abaixo de R$ 10 mil'],
          ['Atraso', 'De 720 a 1.645 dias em 25/09/2026'],
          ['Pagamento', 'À vista ou parcelado'],
          ['Programa', 'Até 30/06/2028'],
        ],
      },
    },
    {
      heading: 'O desconto de 90% não é garantia para o devedor',
      paragraphs: [
        'A União vai comprar carteiras de dívidas em uma seleção pública. Os credores precisam oferecer desconto de pelo menos 90% na venda, e as propostas com maior abatimento têm prioridade, dentro do dinheiro disponível.',
        'Esse percentual é o preço que o governo paga ao credor. O abatimento que chegará ao consumidor pode ser parecido, mas depende das regras. Juros, número de parcelas e prazos serão definidos pelo Conselho Monetário Nacional.',
        'Veja um exemplo hipotético: se uma dívida de R$ 3.000 fosse repassada ao devedor com 90% de desconto, restariam R$ 300 para pagar. Com 80%, seriam R$ 600. Nenhum dos dois percentuais está assegurado.',
        'O governo pode destinar até R$ 15 bilhões à compra, o que, segundo o relator, permitiria alcançar até R$ 150 bilhões em dívidas se todo o dinheiro for usado.',
      ],
    },
    {
      heading: 'Outras mudanças no mesmo texto',
      paragraphs: [
        'A MP aprovada prorroga o Gás do Povo até novembro de 2031 e tira os benefícios do INSS da portabilidade automática de salários, mantendo para o beneficiário a escolha do banco, sem taxa. Também prevê mais R$ 750 milhões para o fundo que garante financiamentos do Minha Casa, Minha Vida.',
        'Nos combustíveis, o relatório reduz a faixa de multa dos postos por aumento abusivo para R$ 5 mil a R$ 1 milhão. Esses pontos ainda podem mudar no Senado.',
        'Enquanto o programa não é regulamentado, não há inscrição nem taxa de adesão. Desconfie de mensagens que peçam depósito para garantir vaga. Vale anotar o credor, o valor original e a data de vencimento de cada dívida.',
      ],
    },
  ],
  faq: [
    {
      question: 'Já posso aderir ao Desenrola 3.0?',
      answer:
        'Ainda não há adesão aberta para essa renegociação. O texto precisa passar pelo Senado e as condições de pagamento dependem de regulamentação.',
    },
    {
      question: 'MEI entra no programa?',
      answer:
        'Sim, no texto aprovado pela Câmara. A inclusão precisa ser confirmada pelo Senado.',
    },
  ],
  sources: [
    {
      label:
        'O Tempo: Câmara aprova Desenrola Brasil 3.0 e prorrogação do Gás do Povo',
      url: 'https://www.otempo.com.br/politica/congresso/2026/12/15/camara-aprova-desenrola-brasil-3-0-e-prorrogacao-do-gas-do-povo-ate-2031',
    },
    {
      label:
        'Agência Câmara: comissão aprova o Desenrola Brasil 3.0 com inclusão de MEIs',
      url: 'https://www.camara.leg.br/noticias/1329832-comissao-aprova-medida-provisoria-do-desenrola-brasil-3-0-com-inclusao-de-meis',
    },
    {
      label:
        'Agência Senado: comissão aprova Desenrola 3.0 e inclui MEIs na renegociação',
      url: 'https://www12.senado.leg.br/noticias/materias/2026/12/15/comissao-aprova-desenrola-3-0-e-inclui-meis-na-renegociacao-de-dividas',
    },
  ],
} as const satisfies NewsDocument;
