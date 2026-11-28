import type { NewsDocument } from '../../types';

export const newsPecFundoConstitucionalDf = {
  kind: 'news',
  slug: 'pec-1-2025-fundo-constitucional-do-df-vai-ao-plenario-em-1-12-sem-correcao-automatica',
  title:
    'PEC 1/2025 do Fundo Constitucional do DF vai ao Plenário do Senado em 1º/12 sem o reajuste automático',
  description:
    'A PEC 1/2025 põe o Fundo do DF na Constituição como financiador da segurança do DF e deve ir ao Plenário em 1º/12, sem a correção automática.',
  category: 'politica',
  coverImage: {
    src: '/images/news/pec-1-2025-fundo-constitucional-do-df-vai-ao-plenario-em-1-12-sem-correcao-automatica.jpg',
    alt: 'Documento com os dados da PEC 1/2025, calendário de dezembro de 2026 com o dia 1º marcado e celular com a pauta do Senado.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'pedro-bueno-salvador',
  publishedAt: '2026-11-28',
  updatedAt: '2026-11-28',
  tags: [
    'senado',
    'pec',
    'distrito-federal',
    'fundo-constitucional',
    'congresso',
  ],
  featuredCalculators: ['porcentagem'],
  highlights: [
    {
      value: '1º/12',
      label: 'Previsão de pauta no Plenário',
      note: 'Terça-feira. Anunciada pelo presidente do Senado; a pauta pode mudar.',
    },
    {
      value: 'PEC 1/2025',
      label: 'Proposta do senador Izalci Lucas',
      note: 'Aprovada na CCJ em 25/11, segundo a Agência Senado.',
    },
    {
      value: 'FCDF',
      label: 'Fundo que paga a segurança do DF',
      note: 'A PEC o cita expressamente na Constituição.',
    },
  ],
  sections: [
    {
      heading: 'O que o Senado deve votar em 1º/12',
      paragraphs: [
        'A Proposta de Emenda à Constituição 1/2025, do senador Izalci Lucas (PL-DF), deve entrar na pauta do Plenário do Senado na terça-feira, 1º/12. O anúncio foi do presidente da Casa, Davi Alcolumbre, após os senadores aprovarem um requerimento de calendário especial para a proposta, segundo a Agência Senado, em matéria publicada em 25/11. Até essa data, o Plenário não havia votado a PEC.',
        'Como a inclusão na pauta depende do Plenário, a data deve ser confirmada na agenda oficial do Senado. Se for votada, a PEC ainda precisa cumprir as etapas previstas para emendas constitucionais antes de valer.',
      ],
    },
    {
      heading: 'O que a PEC muda no Fundo do DF',
      image: {
        src: '/images/news/pec-1-2025-fundo-constitucional-do-df-vai-ao-plenario-em-1-12-sem-correcao-automatica-detalhe.jpg',
        alt: 'Detalhe do documento com PEC 1/2025, Plenário em 1º/12, fundo FCDF e tema segurança do DF.',
        caption:
          'Pontos da PEC 1/2025 conforme a Agência Senado, com Plenário previsto para 1º/12.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'O Fundo Constitucional do Distrito Federal (FCDF) é o dinheiro da União que ajuda a financiar as forças de segurança do DF. Pelo texto aprovado na CCJ, a Constituição passaria a citar expressamente o FCDF como o fundo responsável por financiar as polícias e o corpo de bombeiros do DF. Hoje, segundo a Agência Senado, o texto constitucional menciona apenas um "fundo próprio".',
        'A versão original, apresentada em 2025, previa que o valor repassado pela União fosse corrigido todo ano pela variação da receita corrente líquida (RCL) da União. O relatório aprovado na CCJ retirou essa previsão. A Agência Senado informa que a correção do fundo já segue esses fatores pelas regras da Lei 10.633, de 2002. Ou seja, o texto que vai ao Plenário não cria um novo mecanismo de reajuste.',
      ],
      table: {
        caption: 'PEC 1/2025: texto original e texto aprovado na CCJ',
        columns: ['Ponto', 'Situação'],
        rows: [
          ['Citação expressa ao FCDF na Constituição', 'Mantida'],
          [
            'Financiamento das polícias e dos bombeiros do DF',
            'Fica a cargo do FCDF',
          ],
          [
            'Correção anual pela receita corrente líquida',
            'Prevista no original, retirada pela CCJ',
          ],
          ['Próxima etapa', 'Plenário do Senado, previsto para 1º/12'],
        ],
      },
    },
    {
      heading: 'O que dizem os senadores',
      paragraphs: [
        'O autor, Izalci Lucas, afirma que a Constituição de 1988 previu a manutenção das forças de segurança do DF pela União porque, naquela época, o governador era indicado pelo presidente da República. A eleição direta para governador veio depois, e ele chama o arranjo atual de distorção. Segundo o senador, hoje concursos e reajustes na segurança do DF dependem de autorização do governo federal e do Congresso, e a PEC busca dar mais autonomia ao governo distrital na gestão dessas corporações.',
        'O senador Hamilton Mourão (Republicanos-RS) argumentou que o texto original poderia gerar interpretações ambíguas e prejudiciais ao fundo, por não definir um valor inicial para a correção. Ele também citou que o Congresso já protegeu o FCDF em outras normas, como a Lei Complementar 200/2023 e a Lei 15.077/2024. Omar Aziz (PSD-AM) disse que a possibilidade de reduzir recursos do fundo gera insegurança para servidores e para os governadores do DF.',
      ],
    },
    {
      heading: 'Como a PEC pode virar regra e o que muda para o cidadão',
      paragraphs: [
        'Uma emenda constitucional precisa ser aprovada em dois turnos de votação no Senado, com o apoio de pelo menos três quintos dos senadores (49 dos 81), e depois passa pela Câmara dos Deputados. A regra está no artigo 60 da Constituição. O calendário especial aprovado no Senado serve justamente para ajustar os prazos regimentais dessa tramitação, mas a Agência Senado não detalha as datas de cada turno.',
        'Para o morador do DF, o efeito direto não é imediato: a PEC trata de como o fundo é descrito na Constituição e de quem organiza as corporações, e não fixa valor em reais nem cria benefício. Para o resto do país, o tema interessa por envolver dinheiro da União. A notícia não traz o valor atual do FCDF, e este texto não o estima. Quem quiser conferir a votação deve acompanhar a pauta e o resultado no site do Senado.',
      ],
    },
  ],
  faq: [
    {
      question: 'A PEC 1/2025 já foi aprovada pelo Senado?',
      answer:
        'Não. A CCJ aprovou o texto em 25/11, segundo a Agência Senado, e o Plenário deve analisá-lo a partir de 1º/12, se a pauta se confirmar.',
    },
    {
      question: 'A PEC garante reajuste automático do Fundo do DF?',
      answer:
        'Não no texto aprovado na CCJ. A previsão de correção anual pela receita corrente líquida, que estava na versão original, foi retirada. A correção segue as regras da Lei 10.633, de 2002.',
    },
    {
      question: 'Quantos votos uma PEC precisa no Senado?',
      answer:
        'O apoio de três quintos dos senadores (49 de 81), em dois turnos de votação, conforme o artigo 60 da Constituição.',
    },
  ],
  sources: [
    {
      label:
        'Agência Senado: PEC que inclui Fundo do DF expressamente na Constituição avança na CCJ (25/11/2026)',
      url: 'https://www12.senado.leg.br/noticias/materias/2026/11/25/vai-a-plenario-inclusao-de-fundo-constitucional-do-df-na-constituicao',
    },
    {
      label:
        'Agência Senado: Plenário aprova calendário especial para PEC do Fundo Constitucional do DF (25/11/2026)',
      url: 'https://www12.senado.leg.br/noticias/materias/2026/11/25/plenario-aprova-calendario-especial-para-pec-do-fundo-constitucional-do-df',
    },
    {
      label:
        'Agência Senado: Izalci defende PEC que garante reajuste automático do Fundo Constitucional (13/03/2025)',
      url: 'https://www12.senado.leg.br/noticias/materias/2025/03/13/izalci-defende-pec-que-garante-reajuste-automatico-do-fundo-constitucional',
    },
    {
      label: 'Constituição Federal, artigo 60',
      url: 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm',
    },
  ],
} as const satisfies NewsDocument;
