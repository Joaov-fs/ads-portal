import type { NewsDocument } from '../../types';

export const newsIofLciLcaNovasAplicacoes = {
  kind: 'news',
  slug: 'iof-em-lci-e-lca-quem-paga-o-que-muda-e-quando-comeca',
  title:
    'IOF em LCI e LCA: cobrança só vale para aplicações novas e ainda não tem data para começar',
  description:
    'Governo vai cobrar IOF equivalente a 5% do IR em títulos isentos. Quem já aplicou fica fora. Veja o que falta definir e uma simulação em reais.',
  category: 'financas',
  coverImage: {
    src: '/images/news/iof-em-lci-e-lca-quem-paga-o-que-muda-e-quando-comeca.jpg',
    alt: 'Extrato de investimento em LCI e LCA com os pontos do anúncio, calculadora, moedas e cédulas.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'sara-souza',
  publishedAt: '2026-12-07',
  updatedAt: '2026-12-07',
  tags: ['lci-lca', 'iof', 'renda-fixa', 'investimentos', 'ajuste-fiscal'],
  featuredCalculators: ['lci-lca', 'cdb-liquido', 'tesouro-selic'],
  highlights: [
    {
      value: '5% do IR',
      label: 'Peso equivalente do IOF anunciado',
      note: 'A alíquota exata ainda não saiu.',
    },
    {
      value: 'R$ 0',
      label: 'IOF novo sobre o que já foi aplicado',
      note: 'Segundo o governo, o estoque fica fora.',
    },
    {
      value: 'R$ 22 bi',
      label: 'Receita anual estimada',
      note: 'Soma o decreto e um projeto de lei.',
    },
  ],
  sections: [
    {
      heading: 'O que o governo anunciou em 7/12',
      paragraphs: [
        'Quem aplica em LCI, LCA e outros títulos incentivados vai passar a pagar IOF nas novas aplicações. A medida foi anunciada em 7 de dezembro pela equipe econômica, junto com o pacote de ajuste das contas públicas. Ela depende de um decreto que ainda será redigido e levado ao presidente da República.',
        'O ministro da Fazenda, Dario Durigan, afirmou que o imposto deve equivaler a 5% do Imposto de Renda nos títulos hoje isentos. Isso não significa criar um Imposto de Renda de 5% sobre essas aplicações: a cobrança será feita pelo IOF, e a forma de cálculo ainda precisa ser publicada.',
        'O ministro do Planejamento, Bruno Moretti, disse que a medida não alcança o estoque, apenas o fluxo. Na prática, os títulos comprados antes de o decreto entrar em vigor ficam fora da nova cobrança. O governo trata a mudança como regulatória, e não como medida para arrecadar, embora o decreto e um projeto de lei somem cerca de R$ 22 bilhões por ano nas estimativas oficiais.',
      ],
    },
    {
      heading: 'O que muda e o que ainda não foi definido',
      image: {
        src: '/images/news/iof-em-lci-e-lca-quem-paga-o-que-muda-e-quando-comeca-detalhe.jpg',
        alt: 'Detalhe do extrato com novas aplicações, IOF equivalente a 5% do IR e data ainda sem definição.',
        caption: 'Pontos anunciados pelo governo em 7 de dezembro de 2026.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'Atualmente, a pessoa física não paga Imposto de Renda sobre o rendimento de LCI e LCA, e esses papéis também não têm cobrança de IOF para quem mantém o dinheiro pelo prazo mínimo. Até a publicação do decreto, essa situação continua igual.',
        'A lista final dos títulos atingidos, a alíquota, a possibilidade de percentuais diferentes entre papéis e a data de início não foram divulgadas. Por isso, qualquer conta feita agora é apenas uma simulação.',
        'Uma proposta parecida já passou pelo Congresso: a Medida Provisória 1.303, de junho de 2025, previa Imposto de Renda de 5% sobre novas emissões de títulos isentos e perdeu a validade em outubro de 2025 sem ser votada. Agora o caminho escolhido é um decreto sobre o IOF.',
      ],
      table: {
        caption: 'Situação em 7/12/2026',
        columns: ['Ponto', 'O que se sabe'],
        rows: [
          ['Quem é atingido', 'Novas aplicações em títulos incentivados'],
          ['Quem já aplicou', 'Fica fora, segundo o governo'],
          ['Tamanho do imposto', 'Equivalente a 5% do IR'],
          ['Data de início', 'Não informada'],
          ['Instrumento', 'Decreto ainda não publicado'],
        ],
      },
    },
    {
      heading: 'Quanto pesaria em R$ 10 mil: uma simulação',
      paragraphs: [
        'Imagine R$ 10.000 aplicados por mais de um ano em um título que renda R$ 1.200 no período. Esse rendimento é um número escolhido só para o exemplo, não uma oferta de mercado. Pela regra atual da LCI e da LCA, os R$ 1.200 ficam inteiros com o investidor.',
        'Se o novo IOF tiver o mesmo peso de 5% sobre o rendimento, o desconto seria de R$ 60, e sobrariam R$ 1.140. Essa é uma hipótese de leitura do anúncio. O decreto pode trazer outra forma de cobrança e mudar o resultado.',
        'Para comparar, um CDB com o mesmo rendimento bruto de R$ 1.200, mantido por mais de 360 dias, paga Imposto de Renda de 17,5%, ou R$ 210, e deixa R$ 990 líquidos. Na hipótese acima, o título hoje isento continuaria R$ 150 à frente. A vantagem real depende da taxa que cada banco oferece, porque LCI e LCA costumam pagar um percentual menor do que o CDB.',
        'A calculadora de LCI e LCA do portal mostra quanto um CDB precisa render para empatar com um título isento. A de CDB líquido desconta o Imposto de Renda conforme o prazo.',
      ],
    },
    {
      heading: 'O que fazer antes de aplicar ou resgatar',
      paragraphs: [
        'Quem já tem LCI ou LCA não precisa resgatar por causa do anúncio. Pelo que o governo informou, esses títulos não entram na cobrança. Resgatar antes do prazo, quando o banco permite, pode reduzir o rendimento combinado.',
        'Quem pensa em investir deve olhar primeiro para o prazo. LCI e LCA normalmente têm carência, período em que o dinheiro não pode ser retirado. Não coloque nesses papéis a reserva para emergências só para tentar aplicar antes da mudança.',
        'Também vale desconfiar de ofertas que prometam isenção garantida ou pressa para fechar em poucas horas. Confira se a instituição é autorizada pelo Banco Central, leia a taxa, o vencimento e a regra de resgate e acompanhe a publicação do decreto.',
      ],
    },
  ],
  faq: [
    {
      question: 'O IOF em LCI e LCA já está valendo?',
      answer:
        'Não. O anúncio é de 7/12 e a cobrança depende de um decreto que ainda não foi publicado.',
    },
    {
      question: 'Quem já tem LCI ou LCA vai pagar?',
      answer:
        'Segundo o governo, não. A cobrança deve alcançar apenas as aplicações feitas depois que o decreto entrar em vigor.',
    },
    {
      question: 'A LCI vai passar a pagar Imposto de Renda?',
      answer:
        'O anúncio trata de IOF, com peso equivalente a 5% do Imposto de Renda. Não é a criação de um IR sobre o título.',
    },
  ],
  sources: [
    {
      label:
        'Agência Brasil: governo prepara cobrança de IOF sobre títulos isentos, como LCI e LCA',
      url: 'https://agenciabrasil.ebc.com.br/economia/noticia/2026-12/governo-prepara-cobranca-de-iof-sobre-titulos-isentos-como-lci-e-lca',
    },
    {
      label:
        'InfoMoney: governo confirma IOF sobre títulos isentos de Imposto de Renda',
      url: 'https://www.infomoney.com.br/onde-investir/governo-confirma-iof-sobre-titulos-isentos-de-imposto-de-renda-como-lci-e-lca/',
    },
    {
      label:
        'Agência Gov: nova etapa do plano fiscal equilibra contas e amplia investimentos',
      url: 'https://agenciagov.ebc.com.br/noticias/202612/nova-etapa-de-plano-fiscal-equilibra-contas-e-amplia-investimentos-sem-cortar-direitos',
    },
  ],
} as const satisfies NewsDocument;
