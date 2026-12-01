import type { NewsDocument } from '../../types';

export const newsEsocialPrazoJornadas15Janeiro2026 = {
  kind: 'news',
  slug: 'esocial-prazo-15-de-janeiro-atualizar-jornadas-regras-de-42-horas-valem-desde-16-12',
  title:
    'eSocial: empregadores têm até 15/01 para atualizar jornadas, e as regras de 42 horas valem desde 16/12',
  description:
    'Todo empregador, inclusive doméstico, deve revisar as jornadas no eSocial até 15/01/2027. As novas regras de 42 horas e duas folgas valem desde 16/12/2026.',
  category: 'trabalho',
  coverImage: {
    src: '/images/news/esocial-prazo-15-de-janeiro-atualizar-jornadas-regras-de-42-horas-valem-desde-16-12.jpg',
    alt: 'Documento com o prazo do eSocial, etiqueta com a data 15/01, calendário de janeiro de 2027 e celular com a jornada de 42 horas.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'pedro-bueno-salvador',
  publishedAt: '2026-12-01',
  updatedAt: '2026-12-01',
  tags: [
    'esocial',
    'escala-5x2',
    'jornada-de-trabalho',
    'empregador',
    'trabalho',
  ],
  featuredCalculators: ['horas-extras', 'salario-por-hora'],
  highlights: [
    {
      value: '15/01',
      label: 'Prazo para atualizar o eSocial',
      note: 'Vale só para o envio das informações; as regras valem desde 16/12.',
    },
    {
      value: '42h',
      label: 'Jornada máxima semanal',
      note: 'Cai para 40 horas daqui a um ano, sem corte de salário.',
    },
    {
      value: '2 dias',
      label: 'Descanso remunerado por semana',
      note: 'De preferência um deles aos domingos.',
    },
  ],
  sections: [
    {
      heading: 'O que o empregador precisa fazer no eSocial até 15/01',
      paragraphs: [
        'Segundo a Agência Brasil, todos os empregadores, inclusive os domésticos, devem atualizar as jornadas de trabalho no eSocial até 15 de janeiro de 2027. O prazo vale apenas para o envio das informações ao sistema. As novas regras de jornada, por sua vez, devem ser cumpridas desde 16 de dezembro de 2026.',
        'A atualização vale até para quem já oferece duas folgas semanais e jornada abaixo de 42 horas. O motivo é que o eSocial passará a usar novos códigos para registrar as escalas. Por isso, todos os contratos ativos precisam ser revisados e reenquadrados, mesmo sem mudança na rotina do empregado.',
        'Devem ser conferidos os dias de trabalho, os dois dias de folga semanal, os horários de entrada, saída e intervalos e a carga horária semanal, que não pode passar de 42 horas.',
      ],
    },
    {
      heading: 'Passo a passo para atualizar a jornada',
      image: {
        src: '/images/news/esocial-prazo-15-de-janeiro-atualizar-jornadas-regras-de-42-horas-valem-desde-16-12-detalhe.jpg',
        alt: 'Detalhe da ilustração: documento com as datas 16/12 e 15/01, a jornada de 42 horas e dois dias de descanso.',
        caption:
          'As regras valem desde 16/12/2026; o eSocial recebe a atualização até 15/01/2027.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'O caminho indicado é entrar no eSocial com a conta Gov.br, abrir Empregados, depois Gestão de Empregados, e selecionar o empregado. Em seguida, vá em Dados Contratuais, escolha Alterar dados contratuais, revise a jornada e grave a alteração.',
        'O procedimento é feito contrato por contrato. Quem tem mais de um empregado, inclusive doméstico, repete o passo a passo para cada um deles.',
      ],
      table: {
        caption: 'Datas que o empregador precisa guardar',
        columns: ['Data', 'O que acontece'],
        rows: [
          ['16/12/2026', 'Novas regras de jornada devem ser cumpridas'],
          ['15/01/2027', 'Prazo para enviar a atualização ao eSocial'],
          ['Daqui a um ano', 'Jornada máxima cai de 42 para 40 horas'],
        ],
      },
    },
    {
      heading: 'O que muda para o trabalhador e na hora extra',
      paragraphs: [
        'O trabalhador passa a ter dois dias de descanso remunerado por semana, de preferência um deles aos domingos, e jornada máxima de 42 horas semanais com a manutenção do salário. Quem hoje tem jornada de 44 horas precisa ter a escala adequada para 42 horas, sem redução salarial.',
        'As horas além de 42 passam a ser extras, com adicional de no mínimo 50%. Em um exemplo de salário de R$ 2.000, a hora de referência com divisor 220 é de R$ 9,09. Com o divisor 210, que acompanha a jornada de 42 horas, vai a R$ 9,52. A hora extra com adicional de 50% fica em R$ 14,29. Em 5 horas extras no mês, o valor é de R$ 71,43, sem contar reflexos no descanso remunerado e outras verbas.',
        'Os cálculos são arredondados e servem como exemplo. Para simular o seu caso, use as calculadoras de horas extras e de salário por hora do portal. O divisor de 210 foi tratado em notícia anterior do portal sobre o decreto da escala 5x2.',
      ],
    },
  ],
  faq: [
    {
      question: 'Quem precisa atualizar a jornada no eSocial?',
      answer:
        'Todos os empregadores, inclusive os domésticos. Mesmo quem já dá duas folgas semanais e tem jornada abaixo de 42 horas deve revisar os dados, porque o sistema passa a usar novos códigos de escala.',
    },
    {
      question: 'O prazo de 15/01 adia as novas regras de jornada?',
      answer:
        'Não. Segundo a Agência Brasil, o prazo vale apenas para o envio das informações ao eSocial. As novas regras de jornada devem ser cumpridas desde 16/12/2026.',
    },
    {
      question: 'Quem trabalha 44 horas por semana perde salário?',
      answer:
        'Não. A jornada precisa ser adequada para 42 horas sem redução do salário. As horas que passarem de 42 são pagas como extras, com adicional de no mínimo 50%.',
    },
  ],
  sources: [
    {
      label:
        'Agência Brasil: Fim da escala 6x1 exige atualização no eSocial até 15 de janeiro',
      url: 'https://agenciabrasil.ebc.com.br/economia/noticia/2026-11/fim-da-escala-6x1-exige-atualizacao-no-esocial-ate-15-de-janeiro',
    },
    {
      label:
        'Agência Brasil: Veja como será o cálculo da hora extra com a escala de trabalho 5x2',
      url: 'https://agenciabrasil.ebc.com.br/economia/noticia/2026-11/veja-como-sera-o-calculo-da-hora-extra-com-escala-de-trabalho-5x2',
    },
    {
      label: 'eSocial: portal oficial',
      url: 'https://www.gov.br/esocial/pt-br',
    },
  ],
} as const satisfies NewsDocument;
