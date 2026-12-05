import type { NewsDocument } from '../../types';

export const newsSimplesReceitasAnterioresPgdas = {
  kind: 'news',
  slug: 'simples-nacional-2027-receitas-anteriores-a-opcao-pgdas-d-ate-20-12',
  title:
    'Simples Nacional 2027: novas empresas no regime têm até 20/12 para conferir receitas no PGDAS-D',
  description:
    'Módulo da Receita pede receita e folha de quem entra no Simples em 2027, inclusive ex-MEI. Sem conferência, valem os dados pré-preenchidos.',
  category: 'financas',
  coverImage: {
    src: '/images/news/simples-nacional-2027-receitas-anteriores-a-opcao-pgdas-d-ate-20-12.jpg',
    alt: 'Documento com os prazos de 20/12 e 20/1 do Simples Nacional, calendário de dezembro de 2026, calculadora e moedas.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'sara-souza',
  publishedAt: '2026-12-05',
  updatedAt: '2026-12-05',
  tags: ['simples-nacional', 'mei', 'impostos', 'pgdas-d', 'financas'],
  featuredCalculators: ['simples-nacional', 'fator-r', 'excesso-limite-mei'],
  highlights: [
    {
      value: '20/12',
      label: 'Prazo para conferir 12 meses de dados',
      note: 'Competências de dezembro de 2025 a novembro de 2026.',
    },
    {
      value: '20/1/2027',
      label: 'Prazo da competência dezembro de 2026',
      note: 'Segunda etapa do preenchimento.',
    },
    {
      value: 'R$ 260',
      label: 'Diferença por mês no exemplo',
      note: 'Simulação com Anexo III e receita de R$ 20 mil.',
    },
  ],
  sections: [
    {
      heading: 'Quem precisa preencher o novo módulo',
      paragraphs: [
        'A Receita Federal colocou no ar o módulo Receitas Anteriores à Opção, dentro do PGDAS-D, o programa que calcula o imposto do Simples Nacional. Ele serve para a empresa que passa a ser do regime em 1º de janeiro de 2027 informar quanto faturou e quanto gastou com folha de salários nos meses anteriores.',
        'Segundo o roteiro oficial, deve preencher quem entra no Simples em 2027 e, em 2026, ficou fora do regime o ano todo ou em parte dele. A regra alcança também quem tem a opção ainda em discussão administrativa ou judicial.',
        'O microempreendedor individual que foi desenquadrado do Simei e passa a recolher pelo Simples Nacional em 1º de janeiro de 2027 também está na lista. Já a empresa que começou a funcionar em 2026 e ficou no Simples desde a inscrição no CNPJ até 31 de dezembro está dispensada.',
      ],
      table: {
        caption: 'Quem preenche o módulo',
        columns: ['Situação em 2026', 'Precisa preencher?'],
        rows: [
          ['Fora do Simples o ano todo e opção válida em 2027', 'Sim'],
          ['No Simples só em parte do ano e opção válida em 2027', 'Sim'],
          ['MEI desenquadrado que vai para o Simples em 2027', 'Sim'],
          [
            'Aberta em 2026 e no Simples desde o CNPJ até 31/12',
            'Não, está dispensada',
          ],
        ],
      },
    },
    {
      heading: 'Prazos, dados pedidos e o que vem preenchido',
      image: {
        src: '/images/news/simples-nacional-2027-receitas-anteriores-a-opcao-pgdas-d-ate-20-12-detalhe.jpg',
        alt: 'Detalhe do documento com os prazos para informar receita e folha no PGDAS-D.',
        caption:
          'Os dados informados no módulo servem de base para a alíquota efetiva a partir de janeiro de 2027.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'São duas datas. Até 20 de dezembro de 2026, a empresa precisa confirmar, corrigir ou completar os dados de dezembro de 2025 a novembro de 2026. Até 20 de janeiro de 2027, deve informar os números de dezembro de 2026. Como 20 de dezembro cai num domingo e o roteiro não menciona prorrogação, o mais seguro é resolver antes do fim de semana, até 18/12.',
        'Para cada mês o sistema pede a receita bruta, separada em mercado interno e externo, e a folha de salários. Parte dos campos aparece pré-preenchida com informações da EFD-Contribuições e do eSocial. O que veio do próprio PGDAS-D fica só para consulta e, se estiver errado, deve ser corrigido por retificação da declaração daquele mês.',
        'Quem foi MEI não encontra os meses do Simei preenchidos: os campos chegam em branco e precisam ser digitados a partir dos controles do negócio. Campo vazio não é salvo. Quando não houve receita ou folha no mês, é preciso escrever R$ 0,00.',
      ],
    },
    {
      heading: 'O que acontece com quem não conferir',
      paragraphs: [
        'Sem manifestação no prazo, a administração tributária usa os valores pré-preenchidos, inclusive para calcular a alíquota efetiva. A correção continua possível depois, com apuração de eventuais diferenças a pagar. O roteiro não cita valor de multa para a falta de conferência.',
        'O efeito é prático: a partir de janeiro de 2027, essa alíquota fica disponível para a emissão de documentos fiscais e para a integração com os sistemas da reforma tributária do consumo.',
        'Atenção especial para a folha. O pré-preenchimento vem do eSocial, mas a lei considera o que foi efetivamente pago em cada período. Parcelas como pró-labore, encargos patronais e FGTS recolhido podem entrar na conta e precisam ser revisadas, porque influenciam o Fator R de várias atividades de serviço.',
      ],
    },
    {
      heading: 'Exemplo: quanto um erro na receita muda o imposto',
      paragraphs: [
        'Veja uma simulação pela tabela do Anexo III vigente em 2026, usada aqui apenas como ilustração. Uma empresa de serviços faturou R$ 240.000 nos 12 meses anteriores. Nessa faixa, a alíquota nominal é de 11,2%, com parcela a deduzir de R$ 9.360. A conta é: R$ 240.000 vezes 11,2% dá R$ 26.880. Menos R$ 9.360, sobram R$ 17.520, que divididos por R$ 240.000 resultam em alíquota efetiva de 7,3%.',
        'Em um mês com R$ 20.000 de receita, o imposto estimado fica em R$ 1.460. Se o histórico estivesse incompleto e mostrasse apenas R$ 180.000, a empresa cairia na primeira faixa, de 6%, e o cálculo daria R$ 1.200. A diferença de R$ 260 por mês poderia ser cobrada depois.',
        'Para refazer a conta com seus números, use a calculadora do Simples Nacional e a do Fator R do portal. O valor final depende do anexo da atividade e das regras aplicáveis a cada empresa.',
      ],
    },
    {
      heading: 'Como acessar',
      paragraphs: [
        'O caminho pelo e-CAC é entrar com a conta gov.br, ajustar o perfil de acesso para o CNPJ quando necessário, abrir o grupo Simples Nacional e escolher a opção Declarar Receitas Antes do Simples.',
        'Pelo Portal do Simples Nacional, o acesso é feito com CNPJ, CPF do responsável e código de acesso, no menu Cálculo e Declaração, item Receitas Anteriores à Opção do PGDAS-D.',
        'Antes de salvar, separe o faturamento mensal, os recibos de pró-labore, a folha e as guias de FGTS e INSS. Depois de salvo, o sistema não volta sozinho aos valores originais, mas guarda um histórico para consulta.',
      ],
    },
  ],
  faq: [
    {
      question: 'O MEI que continua como MEI em 2027 precisa preencher?',
      answer:
        'Não é o caso descrito no roteiro. A regra cita o MEI desenquadrado do Simei que passa a ser optante do Simples Nacional em 1º de janeiro de 2027.',
    },
    {
      question: 'Posso corrigir os dados depois de 20/12?',
      answer:
        'Sim, a correção é possível, mas diferenças de imposto apuradas podem ser cobradas.',
    },
  ],
  sources: [
    {
      label:
        'Receita Federal: módulo de receitas anteriores do PGDAS-D entra em produção',
      url: 'https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/dezembro/modulo-de-receitas-anteriores-do-pgdas-d-entra-em-producao',
    },
    {
      label:
        'Simples Nacional: roteiro do módulo de receitas brutas anteriores à opção',
      url: 'https://www8.receita.fazenda.gov.br/SimplesNacional/Arquivos/manual/Roteiro%20do%20M%C3%B3dulo%20de%20RB%20anteriores.pdf',
    },
    {
      label:
        'Planalto: Lei Complementar 123/2006 e tabelas do Simples Nacional',
      url: 'https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp123.htm',
    },
  ],
} as const satisfies NewsDocument;
