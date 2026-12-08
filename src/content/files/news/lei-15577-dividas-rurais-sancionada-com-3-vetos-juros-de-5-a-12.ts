import type { NewsDocument } from '../../types';

export const newsLei15577DividasRurais = {
  kind: 'news',
  slug: 'lei-15577-dividas-rurais-sancionada-com-3-vetos-juros-de-5-a-12',
  title:
    'Dívidas rurais: Lei 15.577 é sancionada com 3 vetos e juros de 5% a 12% ao ano',
  description:
    'Lei publicada em 8/12 cria linhas para renegociar dívidas rurais com até 10 anos de prazo. Veja quem pode pedir, os vetos e o que falta para começar.',
  category: 'politica',
  coverImage: {
    src: '/images/news/lei-15577-dividas-rurais-sancionada-com-3-vetos-juros-de-5-a-12.jpg',
    alt: 'Documento da Lei 15.577 com juros e prazos da renegociação rural, calculadora, moedas, planta e etiqueta de sancionada.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'pedro-bueno-salvador',
  publishedAt: '2026-12-08',
  updatedAt: '2026-12-08',
  tags: ['dividas-rurais', 'lei-15577', 'pronaf', 'pronamp', 'agricultura'],
  featuredCalculators: ['juros-simples', 'porcentagem'],
  highlights: [
    {
      value: '5% a 12%',
      label: 'Juros ao ano nas novas linhas',
      note: 'Variam com o porte do produtor e a perda.',
    },
    {
      value: '10 anos',
      label: 'Prazo máximo para pagar',
      note: 'Só nos casos de perda mais severa.',
    },
    {
      value: '120 dias',
      label: 'Prazo para contratar',
      note: 'Conta a partir da regulamentação.',
    },
    {
      value: '3',
      label: 'Vetos presidenciais',
      note: 'Ainda serão analisados pelo Congresso.',
    },
  ],
  sections: [
    {
      heading: 'O que mudou em 8 de dezembro',
      paragraphs: [
        'A renegociação de dívidas rurais virou lei. A Lei 15.577/2026 foi sancionada em 7/12, com três vetos, e publicada no Diário Oficial da União em 8/12. O texto nasceu da Medida Provisória 1.376/2026 e foi aprovado pelo Senado em 11/11, como o PortalFina noticiou. A novidade agora é a sanção, os trechos vetados e o início da fase de regulamentação.',
        'Podem pedir produtores rurais e cooperativas de produção agropecuária com perdas em pelo menos duas safras entre 2019 e 2025 e redução de no mínimo 30% da renda bruta esperada. Nas áreas da Sudam, da Sudene e da Sudeco, o piso de perda é de 25%. Entram perdas por eventos climáticos extremos, como secas, enchentes e geadas, e também por queda nos preços dos produtos.',
        'Segundo a Agência Brasil, alcança operações contratadas até 31/12/2025 que ficaram inadimplentes a partir de 1/1/2021 e continuavam assim em 31/10/2026. Operações em dia, dívidas já renegociadas e certas parcelas de investimento que vencem até 31/12/2026 também podem entrar.',
      ],
    },
    {
      heading: 'Juros, limites e prazos para cada perfil',
      image: {
        src: '/images/news/lei-15577-dividas-rurais-sancionada-com-3-vetos-juros-de-5-a-12-detalhe.jpg',
        alt: 'Detalhe do documento com os juros por perfil de produtor na renegociação rural.',
        caption:
          'Os juros mudam conforme o programa em que o produtor se enquadra.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'Há duas faixas de condições. Na geral, o prazo é de até 8 anos. Na especial, para quem perdeu em três ou mais safras por clima extremo, com queda de pelo menos 40% da renda esperada (35% nas áreas da Sudam, Sudene e Sudeco), o prazo chega a 10 anos, os limites sobem e os juros caem 1 ponto.',
        'Nas duas faixas há 2 anos de carência para o principal, com pagamento de juros nesse período. Os limites valem por mutuário e somam todas as operações. Para valores acima deles, a lei permite outra linha, com juros de mercado.',
        'Agricultores familiares, pequenos e médios produtores enquadrados no Pronaf e no Pronamp podem comprovar as perdas com laudo técnico coletivo. Nos demais casos, o laudo é de profissional habilitado. Documento falso leva à perda do benefício.',
      ],
      table: {
        caption: 'Limites e juros das linhas de renegociação',
        columns: ['Perfil', 'Condição geral', 'Perda mais severa'],
        rows: [
          [
            'Agricultura familiar (Pronaf)',
            'Até R$ 400 mil, 6% ao ano',
            'Até R$ 500 mil, 5% ao ano',
          ],
          [
            'Pequenos e médios (Pronamp)',
            'Até R$ 2 milhões, 9% ao ano',
            'Até R$ 2,5 milhões, 8% ao ano',
          ],
          [
            'Demais produtores',
            'Até R$ 4 milhões, 12% ao ano',
            'Até R$ 8 milhões, 11% ao ano',
          ],
        ],
      },
    },
    {
      heading: 'Quanto custaria uma dívida de R$ 100 mil',
      paragraphs: [
        'Considere uma dívida de R$ 100.000 de um agricultor do Pronaf, na condição geral, a 6% ao ano. Nos dois anos de carência, os juros ficam em torno de R$ 6.000 por ano. Se o principal for dividido em seis parcelas anuais iguais depois disso, cada uma terá R$ 16.666,67. Somando os juros do primeiro ano de amortização, o desembolso seria de cerca de R$ 22.666,67.',
        'A mesma dívida custaria R$ 9.000 de juros por ano no Pronamp, a 9%, e R$ 12.000 para os demais produtores, a 12%. A conta é uma simulação simples: não considera tarifas, seguros, a data de cada vencimento nem o formato de parcela que o banco vai adotar.',
        'Antes de assinar, compare o valor total a pagar em cada proposta, e não apenas a primeira parcela. Um prazo maior alivia o caixa no curto prazo, mas aumenta o total de juros.',
      ],
      table: {
        caption: 'Juros anuais sobre R$ 100.000, em conta simples',
        columns: ['Perfil', 'Condição geral', 'Perda mais severa'],
        rows: [
          ['Pronaf', 'R$ 6.000', 'R$ 5.000'],
          ['Pronamp', 'R$ 9.000', 'R$ 8.000'],
          ['Demais produtores', 'R$ 12.000', 'R$ 11.000'],
        ],
      },
    },
    {
      heading: 'O que foi vetado e o que falta para começar',
      paragraphs: [
        'O primeiro veto barrou o trecho que estendia condições dos fundos constitucionais do Norte, Nordeste e Centro-Oeste a certas operações de composição de dívidas. O Ministério da Fazenda alegou conflito com limites e regras de risco já previstos na própria lei.',
        'O segundo retirou a inclusão de operações como Cédulas de Crédito Bancário contratadas até o fim de 2025 e usadas para pagar dívidas rurais. A justificativa foi o risco de desvio de finalidade, porque nem sempre é fácil comprovar o vínculo com a atividade no campo. O terceiro vetou a revogação expressa da medida provisória, considerada desnecessária, já que ela deixa de valer ao ser convertida em lei.',
        'Os vetos serão analisados pelo Congresso, que pode mantê-los ou derrubá-los. A lei já está em vigor, mas a contratação depende de regras do Conselho Monetário Nacional e das políticas dos bancos. O prazo de 120 dias para contratar só começa a contar com a regulamentação.',
        'Enquanto isso, o produtor pode separar contratos, extratos das dívidas e provas das perdas, e pedir ao sindicato, à cooperativa ou à assistência técnica informações sobre o laudo. Desconfie de quem cobra para garantir vaga: a lei não cria fila paga.',
      ],
    },
  ],
  faq: [
    {
      question: 'Já posso renegociar a dívida rural no banco?',
      answer:
        'A lei está em vigor desde 8/12, mas as linhas dependem de regulamentação do Conselho Monetário Nacional. Procure o banco ou a cooperativa para saber quando os pedidos serão aceitos.',
    },
    {
      question: 'Quem perdeu apenas uma safra tem direito?',
      answer:
        'Não por esse critério. A lei exige perdas em pelo menos duas safras entre 2019 e 2025, com redução mínima da renda esperada.',
    },
    {
      question: 'Renegociar suja o nome do produtor?',
      answer:
        'Segundo a Agência Brasil, a contratação, por si só, não gera registro em cadastros restritivos nem impede novas operações de crédito rural.',
    },
  ],
  sources: [
    {
      label: 'Agência Brasil: governo amplia renegociação de dívida rural',
      url: 'https://agenciabrasil.ebc.com.br/economia/noticia/2026-12/governo-amplia-renegociacao-de-divida-rural-entenda',
    },
    {
      label: 'Canal Rural: renegociação é sancionada com três vetos',
      url: 'https://www.canalrural.com.br/politica/lula-sanciona-renegociacao-de-dividas-rurais-com-tres-vetos-veja-o-que-muda/',
    },
    {
      label: 'Jornal do Comércio: lei é sancionada com vetos',
      url: 'https://www.jornaldocomercio.com/economia/2026/12/1273183-lula-sanciona-lei-de-renegociacao-de-dividas-rurais-com-vetos.html',
    },
    {
      label: 'Agência Senado: aprovação da renegociação no Senado',
      url: 'https://www12.senado.leg.br/noticias/materias/2026/11/11/renegociacao-de-dividas-rurais-e-aprovada-pelo-senado-e-vai-a-sancao-presidencial',
    },
  ],
} as const satisfies NewsDocument;
