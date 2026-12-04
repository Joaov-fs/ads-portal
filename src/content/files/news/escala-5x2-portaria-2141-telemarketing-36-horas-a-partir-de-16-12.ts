import type { NewsDocument } from '../../types';

export const newsPortaria2141JornadasEspeciais = {
  kind: 'news',
  slug: 'escala-5x2-portaria-2141-telemarketing-36-horas-a-partir-de-16-12',
  title:
    'Escala 5x2: portaria 2.141 define regras para telemarketing, jornalistas e mais categorias',
  description:
    'Portaria do Trabalho permite 7h12 por dia no telemarketing a partir de 16/12, com acordo coletivo, e reduz a 30 horas na semana em 2028. Veja quem entra.',
  category: 'trabalho',
  coverImage: {
    src: '/images/news/escala-5x2-portaria-2141-telemarketing-36-horas-a-partir-de-16-12.jpg',
    alt: 'Documento com o cronograma do teleatendimento, calendário de dezembro de 2026 com o dia 16 marcado e relógio.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'pedro-bueno-salvador',
  publishedAt: '2026-12-04',
  updatedAt: '2026-12-04',
  tags: ['escala-5x2', 'jornada-de-trabalho', 'portaria', 'telemarketing'],
  featuredCalculators: ['horas-extras', 'salario-por-hora', 'dsr'],
  highlights: [
    {
      value: '16/12',
      label: 'Início do novo limite no telemarketing',
      note: 'Até 36 horas por semana na primeira etapa.',
    },
    {
      value: '7h12',
      label: 'Máximo por dia na primeira etapa',
      note: 'Com compensação em acordo ou convenção.',
    },
    {
      value: '30 horas',
      label: 'Limite semanal a partir de 16/12/2028',
      note: 'Seis horas por dia, com pausas incluídas.',
    },
  ],
  sections: [
    {
      heading: 'O que saiu no Diário Oficial',
      paragraphs: [
        'O Ministério do Trabalho e Emprego publicou a Portaria nº 2.141 em edição extra do Diário Oficial da União de 3 de dezembro de 2026. Ela trata das jornadas especiais depois da Emenda Constitucional nº 141, que garante dois dias de repouso por semana, e complementa o Decreto nº 13.173 e a Portaria nº 2.041, de novembro.',
        'A norma permite que algumas categorias compensem horas, em caráter excepcional, por convenção ou acordo coletivo. São sete: telefonistas, operadores de teleatendimento e telemarketing, trabalhadores em minas de subsolo, radialistas, artistas e técnicos em espetáculos de diversões, jornalistas e trabalhadores em serviços auxiliares de transporte aéreo.',
        'Mesmo com compensação, a média no mês não pode passar do limite semanal previsto na Constituição, os dois repousos semanais continuam garantidos e as pausas e intervalos de cada atividade devem ser preservados.',
      ],
    },
    {
      heading: 'Telemarketing: cronograma até 2028',
      image: {
        src: '/images/news/escala-5x2-portaria-2141-telemarketing-36-horas-a-partir-de-16-12-detalhe.jpg',
        alt: 'Detalhe da ilustração: cronograma de 36, 34 e 30 horas semanais e calendário de dezembro.',
        caption: 'A redução no teleatendimento é feita em três etapas.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'Para o teleatendimento, a portaria altera o Anexo II da Norma Regulamentadora 17. De 16 de dezembro de 2026 a 15 de dezembro de 2027, a compensação negociada permite até 7h12 por dia e 36 horas por semana. Divididas em cinco dias, as 36 horas dão exatamente 7h12.',
        'De 16 de dezembro de 2027 a 15 de dezembro de 2028, o teto cai para 6h48 por dia e 34 horas por semana. A partir de 16 de dezembro de 2028, passa a 6 horas por dia e 30 horas por semana, com as pausas incluídas e sem redução de salário.',
        'As empresas que adotarem a compensação devem revisar a avaliação ergonômica do trabalho, ajustar pausas e organização do serviço e registrar as medidas no programa de gerenciamento de riscos.',
      ],
      table: {
        caption: 'Limites no teleatendimento',
        columns: ['Período', 'Por dia', 'Por semana'],
        rows: [
          ['16/12/2026 a 15/12/2027', '7h12', '36 horas'],
          ['16/12/2027 a 15/12/2028', '6h48', '34 horas'],
          ['A partir de 16/12/2028', '6 horas', '30 horas'],
        ],
      },
    },
    {
      heading: 'Exemplo: quanto vale a redução de horas',
      paragraphs: [
        'Considere um operador com salário de R$ 1.800 por mês, mantido sem redução. Com 36 horas semanais, o salário corresponde a R$ 50 por mês para cada hora da jornada semanal. Com 34 horas, sobe para cerca de R$ 52,94. Com 30 horas, chega a R$ 60.',
        'Na prática, da primeira para a última etapa são 6 horas a menos por semana pelo mesmo salário, o equivalente a 20% de valorização de cada hora trabalhada. É uma conta de proporção, que não substitui o cálculo da folha, com divisor, adicionais e descanso semanal remunerado.',
        'Para estimar o valor da sua hora e de horas extras no contrato atual, use as calculadoras de salário por hora e de horas extras e confira o que diz a convenção da categoria.',
      ],
    },
    {
      heading: 'Quem passa mais de sete dias fora da base',
      paragraphs: [
        'A portaria também cuida de quem permanece mais de sete dias longe da base ou de casa, caso de motoristas de longa distância, petroleiros em unidades marítimas ou de difícil acesso, aquaviários embarcados, aeronautas e mineradores em locais remotos com alojamento.',
        'Por acordo ou convenção, os repousos podem ser concedidos depois do ciclo de trabalho, que vai da apresentação para o deslocamento ou escala até o retorno. O acordo precisa garantir média de dois repousos a cada sete dias, fixar o tempo máximo de afastamento e o número de folgas que podem ser adiadas, e manter registro do que foi concedido e do que está pendente.',
        'As folgas acumuladas vêm logo após o retorno e o saldo não passa de um ciclo para outro. Se o contrato terminar com repousos pendentes, eles devem ser pagos. Como as categorias têm leis próprias, como a dos motoristas na CLT, vale consultar o sindicato antes de aceitar uma nova escala.',
      ],
    },
  ],
  faq: [
    {
      question: 'A compensação vale sem acordo coletivo?',
      answer:
        'Não. A ampliação excepcional da jornada diária para essas categorias depende de convenção ou acordo coletivo.',
    },
    {
      question: 'O salário do telemarketing diminui com a jornada menor?',
      answer:
        'Não. O cronograma até as 30 horas semanais é sem redução de remuneração.',
    },
  ],
  sources: [
    {
      label:
        'Diário Oficial da União: Portaria MTE nº 2.141, de 3/12/2026 (reprodução do Atlas Público)',
      url: 'https://atlaspublico.com.br/regulacao/dou/portaria-mte-n-2-141-de-3-de-dezembro-de-2026-969162',
    },
    {
      label:
        'SBT News: jornalistas e telefonistas entram nas regras especiais (4/12/2026)',
      url: 'https://sbtnews.sbt.com.br/noticia/brasil/5x2-jornalistas-e-telefonistas-entram-nas-regras-especiais',
    },
    {
      label:
        'TVT News: governo regulamenta escala 5x2 para jornalistas, artistas e telemarketing (4/12/2026)',
      url: 'https://tvtnews.com.br/governo-escala-5x2-jornalista-artista-telemarketing/',
    },
    {
      label:
        'Ministério do Trabalho e Emprego: portaria com regras complementares da escala 5x2 (novembro de 2026)',
      url: 'https://www.gov.br/trabalho-e-emprego/pt-br/noticias-e-conteudo/2026/novembro/governo-federal-publica-portaria-com-regras-complementares-para-aplicacao-da-escala-5x2',
    },
  ],
} as const satisfies NewsDocument;
