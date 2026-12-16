import type { NewsDocument } from '../../types';

export const newsCriptoativosPatrimonioSeparado = {
  kind: 'news',
  slug: 'criptoativos-dinheiro-do-cliente-separado-pl-4932-vai-a-sancao',
  title:
    'Criptoativos: Senado aprova separar dinheiro do cliente do caixa da corretora',
  description:
    'PL 4.932/2023 vai à sanção e impede que dinheiro e criptoativos de clientes paguem dívidas da corretora. Veja o que muda se ela quebrar.',
  category: 'mercado',
  coverImage: {
    src: '/images/news/criptoativos-dinheiro-do-cliente-separado-pl-4932-vai-a-sancao.jpg',
    alt: 'Ilustração com ficha do projeto sobre ativos virtuais, cofre em forma de pote com moedas e celular com carteira digital.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'thales-xavier',
  publishedAt: '2026-12-16',
  updatedAt: '2026-12-16',
  tags: ['criptomoedas', 'investimentos', 'senado', 'banco-central', 'mercado'],
  featuredCalculators: ['porcentagem', 'juros-compostos'],
  highlights: [
    {
      value: 'PL 4.932',
      label: 'Projeto que vai à sanção',
      note: 'Aprovado pelo Senado em 15/12.',
    },
    {
      value: 'R$ 10 mil',
      label: 'Operações acima disso são registradas',
      note: 'Controle contra lavagem de dinheiro.',
    },
    {
      value: '24 horas',
      label: 'Prazo para comunicar ao Coaf',
      note: 'Vale para operações que a lei manda informar.',
    },
  ],
  sections: [
    {
      heading: 'O que o Senado aprovou em 15/12',
      paragraphs: [
        'O plenário do Senado aprovou em 15/12 o Projeto de Lei 4.932/2023, que cria proteções para quem deixa dinheiro ou ativos virtuais em empresas do setor, como as corretoras de criptomoedas. O texto recebeu apenas um ajuste de redação e segue direto para a sanção do presidente da República, sem precisar voltar à Câmara.',
        'A proposta nasceu de uma sugestão da CPI das Pirâmides Financeiras, que funcionou na Câmara em 2023. Ela altera a Lei 14.478/2022, conhecida como marco legal dos ativos virtuais, e a Lei 13.506/2017, que trata das punições aplicadas pelo Banco Central.',
        'A regra ainda não está valendo. Depois da sanção, o texto precisa ser publicado no Diário Oficial da União, e parte dos detalhes depende de regulamentação.',
      ],
    },
    {
      heading: 'O que acontece se a corretora quebrar',
      image: {
        src: '/images/news/criptoativos-dinheiro-do-cliente-separado-pl-4932-vai-a-sancao-detalhe.jpg',
        alt: 'Detalhe da ilustração com a ficha do projeto de lei.',
        caption:
          'Pelo projeto, o que é do cliente fica fora do patrimônio da empresa.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'A principal mudança é a separação de patrimônio. O dinheiro e os ativos virtuais dos clientes passam a ficar separados dos bens da própria empresa. Com isso, não poderão ser usados para pagar dívidas dela, nem bloqueados pela Justiça por causa dessas dívidas, nem oferecidos como garantia.',
        'A proteção vale também em caso de falência, liquidação judicial ou extrajudicial e disputa entre credores. Nessas situações, os recursos devem ser devolvidos aos titulares.',
        'Veja um exemplo. Um cliente mantém o equivalente a R$ 5.000 em criptoativos numa corretora que deve R$ 2 milhões a fornecedores e quebra. Pelo projeto, os R$ 5.000 não entram na conta para pagar os credores da empresa e devem voltar ao dono. O que o texto não garante é o preço: se o ativo cair 20%, o que volta vale R$ 4.000.',
        'O projeto também prevê que todo o patrimônio da empresa responda por prejuízos causados por descumprimento de normas, negligência, gestão temerária ou desvio de finalidade dos bens que deveriam estar separados.',
      ],
      table: {
        caption: 'Exemplo com R$ 5.000 aplicados em criptoativos',
        columns: ['Situação', 'Efeito previsto no projeto'],
        rows: [
          [
            'Corretora deve a fornecedores',
            'Saldo do cliente não paga a dívida',
          ],
          [
            'Justiça bloqueia bens da empresa',
            'Saldo do cliente fica fora do bloqueio',
          ],
          ['Empresa vai à falência', 'Recursos devem voltar ao titular'],
          ['Preço do ativo cai 20%', 'Saldo passa a valer R$ 4.000'],
        ],
      },
    },
    {
      heading: 'Como ficam as transferências e o controle das operações',
      paragraphs: [
        'Toda transferência em reais ou em moeda estrangeira entre o usuário e a prestadora deverá ser feita a partir de conta em nome do próprio usuário, em instituição autorizada pelo Banco Central. As regras para envio ou recebimento envolvendo outras pessoas ainda dependem de regulamentação.',
        'As empresas terão de registrar operações acima de R$ 10 mil, manter controles internos e cadastro atualizado no Coaf, o órgão que acompanha suspeitas de lavagem de dinheiro. As operações acima desse valor que a lei manda informar e as que tiverem indícios relevantes de irregularidade deverão ser comunicadas em até 24 horas.',
        'Enquanto não houver regulamentação do setor, as prestadoras precisam estar constituídas no Brasil, identificar os clientes e manter os cadastros em dia.',
      ],
    },
    {
      heading: 'O que o cliente pode fazer desde já',
      paragraphs: [
        'Vale conferir se a empresa usada é brasileira, quem guarda os ativos e o que o contrato diz sobre separação de patrimônio. Também é útil baixar extratos com frequência, porque eles ajudam a comprovar o saldo em caso de problema.',
        'A separação de patrimônio não protege contra golpe de senha, envio para endereço errado ou promessa de rendimento garantido. Ofertas com ganho fixo alto em criptomoedas continuam sendo um sinal de alerta.',
      ],
    },
  ],
  faq: [
    {
      question: 'A regra já está valendo?',
      answer:
        'Não. O projeto foi aprovado pelo Senado em 15/12 e aguarda a sanção presidencial e a publicação.',
    },
    {
      question: 'O projeto garante que não vou perder dinheiro com cripto?',
      answer:
        'Não. Ele separa o que é do cliente dos bens da empresa, mas a variação de preço continua sendo risco do investidor.',
    },
  ],
  sources: [
    {
      label:
        'Agência Senado: medidas de proteção a investidores em ativos virtuais seguem para sanção',
      url: 'https://www12.senado.leg.br/noticias/materias/2026/12/15/medidas-de-protecao-a-investidores-em-ativos-virtuais-seguem-para-sancao',
    },
    {
      label: 'Lei 14.478/2022: marco legal dos ativos virtuais',
      url: 'https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2022/lei/l14478.htm',
    },
  ],
} as const satisfies NewsDocument;
