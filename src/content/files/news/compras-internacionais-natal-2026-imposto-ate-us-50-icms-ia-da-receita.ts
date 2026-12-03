import type { NewsDocument } from '../../types';

export const newsComprasInternacionaisNatal2026Ia = {
  kind: 'news',
  slug: 'compras-internacionais-natal-2026-imposto-ate-us-50-icms-ia-da-receita',
  title:
    'Compras do exterior no Natal: veja o imposto de US$ 40 e de US$ 100 e a nova IA da Receita',
  description:
    'Em site certificado, compra até US$ 50 não paga imposto de importação, mas paga ICMS. Veja a conta em reais e use a nova IA gratuita da Receita.',
  category: 'financas',
  coverImage: {
    src: '/images/news/compras-internacionais-natal-2026-imposto-ate-us-50-icms-ia-da-receita.jpg',
    alt: 'Simulação de imposto de uma compra de US$ 40, pacote, presente, celular e calculadora.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'pedro-bueno-salvador',
  publishedAt: '2026-12-03',
  updatedAt: '2026-12-03',
  tags: [
    'compras-internacionais',
    'impostos',
    'receita-federal',
    'icms',
    'consumo',
  ],
  featuredCalculators: ['porcentagem'],
  highlights: [
    {
      value: 'US$ 50',
      label: 'Limite com imposto federal zero',
      note: 'Em site do Remessa Conforme. O ICMS continua.',
    },
    {
      value: '60%',
      label: 'Alíquota acima de US$ 50',
      note: 'Em site certificado há desconto de US$ 30.',
    },
    {
      value: '17% a 20%',
      label: 'ICMS conforme o estado',
    },
  ],
  sections: [
    {
      heading: 'O que a Receita lançou',
      paragraphs: [
        'A Receita Federal colocou no ar, em 2/12, a IA Compras Internacionais, uma ferramenta de inteligência artificial que responde em linguagem simples a dúvidas de quem compra do exterior. Ela fica no Portal Compras Internacionais, dentro do gov.br, é gratuita, funciona 24 horas por dia e não exige cadastro nem aplicativo.',
        'A ferramenta trata de imposto de importação, ICMS, Programa Remessa Conforme, produtos com restrição ou proibição, encomenda retida na fiscalização, contestação de valores e formas seguras de pagar os tributos. A própria Receita avisa que as respostas são informativas e não substituem a legislação. A novidade não muda nenhuma regra de cobrança.',
      ],
    },
    {
      heading: 'Quanto se paga de imposto em cada caso',
      image: {
        src: '/images/news/compras-internacionais-natal-2026-imposto-ate-us-50-icms-ia-da-receita-detalhe.jpg',
        alt: 'Detalhe da simulação com compra de US$ 40, ICMS e total em reais.',
        caption: 'Mesmo sem imposto federal, a compra de até US$ 50 paga ICMS.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'Pelas regras publicadas pela Receita, o que decide a faixa é o valor da compra somado ao frete e ao seguro, quando cobrados. Em site certificado no Remessa Conforme, até US$ 50 o imposto de importação é zero. De US$ 50,01 a US$ 3.000, a alíquota é de 60%, com desconto de US$ 30 no imposto. Em site fora do programa, a alíquota é de 60% sem desconto, em qualquer valor até US$ 3.000.',
        'O ICMS, imposto estadual, vale em todos os casos, com alíquota de 17% a 20% conforme o estado. Ele é calculado por dentro: soma-se o valor da compra ao imposto de importação, divide-se por 1 menos a alíquota e aplica-se a alíquota sobre o resultado. Por isso o peso real é maior do que o percentual sugere.',
      ],
      table: {
        caption: 'Imposto de importação em remessas, segundo a Receita',
        columns: [
          'Valor da compra',
          'Site certificado',
          'Site não certificado',
        ],
        rows: [
          ['Até US$ 50', 'Zero', '60%'],
          ['De US$ 50,01 a US$ 3.000', '60% menos US$ 30', '60%'],
          ['ICMS estadual', '17% a 20%', '17% a 20%'],
        ],
      },
    },
    {
      heading: 'Exemplo em reais com dólar a R$ 5,60',
      paragraphs: [
        'Os exemplos usam uma cotação hipotética de R$ 5,60 e ICMS de 17%. Uma compra de US$ 40, já com frete, equivale a R$ 224. Em site certificado, não há imposto de importação e o ICMS é de R$ 45,88, o que leva o total a R$ 269,88. Em um estado com ICMS de 20%, o imposto sobe para R$ 56 e o total fica em R$ 280.',
        'A mesma compra de US$ 40 em site não certificado paga R$ 134,40 de imposto de importação e R$ 73,41 de ICMS. O total chega a R$ 431,81, ou R$ 161,93 a mais do que no site certificado.',
        'Já uma compra de US$ 100 equivale a R$ 560. Em site certificado, o imposto de importação é de R$ 336 menos o desconto de R$ 168, ou seja, R$ 168. O ICMS de 17% soma R$ 149,11 e o total vai a R$ 877,11. Fora do programa, o imposto de importação fica em R$ 336, o ICMS em R$ 183,52 e o total em R$ 1.079,52.',
      ],
      table: {
        caption: 'Total com impostos, dólar a R$ 5,60 e ICMS de 17%',
        columns: ['Compra', 'Site certificado', 'Site não certificado'],
        rows: [
          ['US$ 40 (R$ 224)', 'R$ 269,88', 'R$ 431,81'],
          ['US$ 100 (R$ 560)', 'R$ 877,11', 'R$ 1.079,52'],
        ],
      },
    },
    {
      heading: 'Cuidados antes de fechar o pedido',
      paragraphs: [
        'Em site certificado, os impostos são pagos na própria compra e a liberação tende a ser mais rápida. Confira no fechamento se o ICMS e o imposto de importação aparecem discriminados. Fora do programa, a cobrança acontece depois que a mercadoria chega ao Brasil, e o comprador precisa reservar esse dinheiro.',
        'A cotação usada pela loja, o valor do frete e a alíquota do seu estado alteram o resultado. Desde setembro, uma lei confirmou o imposto federal zero até US$ 50 e deu ao Ministério da Fazenda poder para alterar as alíquotas, então vale simular na calculadora do portal da Receita antes de comprar. Desconfie de mensagens que cobram taxa para liberar encomenda e acesse o serviço apenas pelos canais oficiais.',
        'Para presentes de Natal, considere também o prazo de entrega: o envio internacional e a fiscalização podem levar semanas. Parcelar no cartão pode somar juros e, em compras em moeda estrangeira, custos da operação. Compare o preço final, com tudo incluído, com o de uma loja no Brasil.',
      ],
    },
  ],
  faq: [
    {
      question: 'Compra de até US$ 50 é totalmente livre de imposto?',
      answer:
        'Não. Em site certificado o imposto de importação é zero, mas o ICMS do estado continua sendo cobrado.',
    },
    {
      question: 'O frete entra na conta dos US$ 50?',
      answer:
        'Sim. A base considera o valor dos produtos, o frete e o seguro, quando cobrados.',
    },
    {
      question: 'A IA da Receita é paga?',
      answer:
        'Não. Ela é gratuita, funciona 24 horas e não exige cadastro. As respostas são informativas.',
    },
  ],
  sources: [
    {
      label:
        'Agência Gov: Receita apresenta IA para orientar sobre compras internacionais',
      url: 'https://agenciagov.ebc.com.br/noticias/202612/receita-federal-apresenta-ferramenta-de-inteligencia-artificial-generativa-para-orientar-cidadaos-sobre-compras-internacionais-em-linguagem-simples',
    },
    {
      label:
        'Receita Federal: regras de tributação das remessas internacionais',
      url: 'https://www.gov.br/receitafederal/pt-br/assuntos/aduana-e-comercio-exterior/manuais/remessas-postal-e-expressa/regras-futuras',
    },
    {
      label:
        'Agência Senado: Senado zera imposto em remessas internacionais de até US$ 50',
      url: 'https://www12.senado.leg.br/noticias/materias/2026/09/03/senado-zera-taxa-das-blusinhas-nas-remessas-internacionais-de-ate-us-50',
    },
    {
      label: 'Agência Brasil: isenção até US$ 50 é sancionada',
      url: 'https://agenciabrasil.ebc.com.br/economia/noticia/2026-09/isencao-da-taxa-das-blusinhas-em-compras-ate-us-50-e-sancionada',
    },
  ],
} as const satisfies NewsDocument;
