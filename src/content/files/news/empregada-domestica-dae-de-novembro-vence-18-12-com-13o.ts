import type { NewsDocument } from '../../types';

export const newsDomesticaDaeNovembroVence1812 = {
  kind: 'news',
  slug: 'empregada-domestica-dae-de-novembro-vence-18-12-com-13o',
  title: 'Empregada doméstica: DAE de novembro vence em 18/12, junto com o 13º',
  description:
    'Como 20/12 cai em um domingo, a guia do eSocial e a 2ª parcela do 13º devem ser pagas até 18/12. Veja a conta com o salário mínimo.',
  category: 'trabalho',
  coverImage: {
    src: '/images/news/empregada-domestica-dae-de-novembro-vence-18-12-com-13o.jpg',
    alt: 'Guia do eSocial doméstico com valores, calendário de dezembro com o dia 18 marcado, chaves e cédula.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'thales-xavier',
  publishedAt: '2026-12-13',
  updatedAt: '2026-12-13',
  tags: ['trabalho', 'domestica', 'esocial', '13o-salario', 'fgts'],
  featuredCalculators: ['decimo-salario', 'inss', 'custo-funcionario-clt'],
  highlights: [
    {
      value: '18/12',
      label: 'Vencimento do DAE e do 13º',
      note: 'O dia 20 cai em um domingo.',
    },
    {
      value: 'R$ 536,56',
      label: 'DAE de novembro no exemplo',
      note: 'Salário mínimo e 1ª parcela paga no mês.',
    },
    {
      value: 'R$ 688,92',
      label: '2ª parcela do 13º no exemplo',
      note: 'Ano completo, salário de R$ 1.621.',
    },
  ],
  sections: [
    {
      heading: 'O que vence até 18/12',
      paragraphs: [
        'Quem emprega trabalhador doméstico tem dois compromissos na mesma data em dezembro. O primeiro é o DAE, a guia única do eSocial, referente à folha de novembro. O segundo é a 2ª parcela do 13º salário.',
        'As duas obrigações têm como referência o dia 20. Em 2026, o dia 20/12 é um domingo. Pelo manual do eSocial doméstico, o DAE é antecipado quando o vencimento cai em dia não útil, o que leva o pagamento para sexta-feira, 18/12. A 2ª parcela do 13º também precisa sair até essa data.',
        'Atrasar a guia gera multa e juros, e o documento passa a ser emitido com os acréscimos. Vale fechar a folha de novembro e gerar o DAE com alguns dias de folga, para evitar problema no banco no último momento.',
      ],
    },
    {
      heading: 'Quanto entra na guia de novembro',
      image: {
        src: '/images/news/empregada-domestica-dae-de-novembro-vence-18-12-com-13o-detalhe.jpg',
        alt: 'Detalhe da guia com INSS, FGTS e o total do exemplo.',
        caption:
          'A guia de novembro leva também o FGTS sobre a 1ª parcela do 13º paga no mês.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'O DAE reúne a parte do empregador e o que é descontado do empregado. Do lado do patrão são 8% de contribuição ao INSS, 0,8% de seguro contra acidentes de trabalho, 8% de FGTS e 3,2% de reserva para a indenização por demissão. Do empregado sai a contribuição ao INSS, pela tabela progressiva, e o Imposto de Renda quando houver.',
        'Quem pagou a 1ª parcela do 13º em novembro tem um item a mais: o FGTS sobre esse adiantamento entra na guia do mesmo mês. Por isso o valor de agora fica maior que o de um mês comum.',
        'No exemplo com salário de R$ 1.621, o salário mínimo de 2026, e adiantamento de R$ 810,50, a guia soma R$ 536,56. A tabela mostra cada parte. Nesse salário não há Imposto de Renda, e o INSS do empregado é de 7,5%.',
      ],
      table: {
        caption: 'DAE de novembro para salário de R$ 1.621',
        columns: ['Item', 'Quem paga', 'Valor'],
        rows: [
          ['INSS patronal (8%)', 'Empregador', 'R$ 129,68'],
          ['Seguro de acidentes (0,8%)', 'Empregador', 'R$ 12,97'],
          ['FGTS (8%)', 'Empregador', 'R$ 129,68'],
          ['Reserva de indenização (3,2%)', 'Empregador', 'R$ 51,87'],
          ['INSS do empregado (7,5%)', 'Desconto no salário', 'R$ 121,58'],
          ['FGTS e reserva sobre o adiantamento', 'Empregador', 'R$ 90,78'],
          ['Total da guia', 'Recolhido pelo empregador', 'R$ 536,56'],
        ],
      },
    },
    {
      heading: 'Como calcular a 2ª parcela do 13º',
      paragraphs: [
        'A 2ª parcela corresponde ao 13º cheio, com base no salário de dezembro, menos o adiantamento e os descontos. Para quem trabalhou o ano inteiro e ganha R$ 1.621, a conta é R$ 1.621 menos R$ 810,50 de 1ª parcela e menos R$ 121,58 de INSS. O empregado recebe R$ 688,92.',
        'Quem foi contratado durante o ano recebe o valor proporcional, de 1/12 por mês trabalhado. Mês com pelo menos 15 dias de trabalho conta como mês inteiro. Horas extras e adicionais pagos com frequência entram na média e aumentam o resultado.',
        'Os encargos sobre o 13º não vão todos para a guia agora. Segundo o manual do eSocial, o FGTS da 2ª parcela e o eventual Imposto de Renda entram na folha de dezembro. A contribuição ao INSS e o seguro de acidentes sobre o 13º saem em um DAE próprio. As duas guias vencem em janeiro de 2027.',
      ],
    },
    {
      heading: 'Passo a passo no eSocial',
      paragraphs: [
        'Entre no eSocial com a conta gov.br, abra a folha de novembro e confira salário, faltas, horas extras e o adiantamento do 13º. Depois encerre a folha e emita o DAE. Se a folha já estiver encerrada, basta acessar a guia e conferir a data de vencimento.',
        'Para a 2ª parcela, faça o pagamento ao empregado até 18/12 e guarde o recibo assinado ou o comprovante de transferência. A folha do 13º é encerrada no sistema antes da folha de dezembro.',
        'O empregado pode acompanhar os depósitos pelo aplicativo do FGTS e o registro das contribuições pelo Meu INSS. Se algum mês não aparecer, o caminho é conversar com o empregador e pedir o comprovante da guia paga.',
      ],
    },
  ],
  faq: [
    {
      question: 'Posso pagar o DAE na segunda-feira, 21/12?',
      answer:
        'Não. Para o DAE, o vencimento em dia não útil é antecipado. O pagamento deve ser feito até 18/12.',
    },
    {
      question: 'A 1ª parcela do 13º não foi paga. O que fazer?',
      answer:
        'O prazo terminou em 30/11. O empregador deve regularizar o pagamento o quanto antes e pode ficar sujeito a penalidades.',
    },
  ],
  sources: [
    {
      label: 'eSocial: Manual do Empregador Doméstico, versão de 13/08/2026',
      url: 'https://www.gov.br/esocial/pt-br/documentacao-tecnica/manuais/manual-do-esocial-empregador-domestico-versao-13-08-2026.pdf',
    },
    {
      label: 'eSocial: direitos do trabalhador doméstico',
      url: 'https://www.gov.br/esocial/pt-br/empregador-domestico/orientacoes/direitos-do-trabalhador-domestico',
    },
    {
      label: 'INSS: tabela de contribuição mensal',
      url: 'https://www.gov.br/inss/pt-br/direitos-e-deveres/inscricao-e-contribuicao/tabela-de-contribuicao-mensal',
    },
  ],
} as const satisfies NewsDocument;
