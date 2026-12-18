import type { NewsDocument } from '../../types';

export const newsVetosDerrubados17Dezembro = {
  kind: 'news',
  slug: 'congresso-derruba-17-vetos-reajuste-de-8-judiciario-mpu',
  title:
    'Congresso derruba 17 vetos: Judiciário e MPU terão reajustes de 8% em 2027 e 2028',
  description:
    'Sessão de 17/12 restabelece reajustes de servidores, idade máxima em concursos da PM e programa de primeiro emprego. Veja o que muda.',
  category: 'politica',
  coverImage: {
    alt: 'Ilustração com documento de vetos do Congresso, calendário de julho de 2027, calculadora e dinheiro.',
    src: '/images/news/congresso-derruba-17-vetos-reajuste-de-8-judiciario-mpu.jpg',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'pedro-bueno-salvador',
  publishedAt: '2026-12-17',
  updatedAt: '2026-12-17',
  tags: ['congresso', 'vetos', 'servidores', 'concurso', 'emprego'],
  featuredCalculators: ['porcentagem', 'salario-liquido'],
  highlights: [
    {
      value: '17',
      label: 'Vetos derrubados',
      note: 'Outros 23 foram mantidos.',
    },
    {
      value: '8%',
      label: 'Reajuste em julho de 2027',
      note: 'Para Judiciário e MPU.',
    },
    {
      value: '8%',
      label: 'Reajuste em julho de 2028',
      note: 'Segunda parcela restabelecida.',
    },
  ],
  sections: [
    {
      heading: 'O que o Congresso decidiu em 17/12',
      paragraphs: [
        'Deputados e senadores derrubaram 17 vetos presidenciais e mantiveram outros 23 em sessão do Congresso Nacional realizada em 17/12. Entre os derrubados, seis eram vetos integrais, ou seja, atingiam o projeto inteiro.',
        'Um veto é a recusa do presidente da República a um projeto, ou a parte dele, aprovado pelo Legislativo. Quando o Congresso derruba o veto, o trecho volta a valer e segue para promulgação, que é a etapa que o transforma oficialmente em norma.',
        'Os pontos com efeito direto para o cidadão envolvem salários de servidores federais, regras de concursos da polícia militar e dos bombeiros, pedágio no transporte coletivo, contratação de jovens e acessibilidade.',
      ],
    },
    {
      heading: 'Reajuste de servidores: exemplo em reais',
      paragraphs: [
        'Para o Judiciário e o Ministério Público da União (MPU), foram restabelecidos reajustes de 8% em julho de 2027 e mais 8% em julho de 2028.',
        'Veja um exemplo simples. Sobre uma parcela salarial de R$ 10.000 alcançada pelo reajuste, o primeiro aumento leva o valor a R$ 10.800. Se o segundo percentual for aplicado sobre o valor já corrigido, o total chega a R$ 11.664, alta acumulada de 16,64%. São valores brutos, antes de Imposto de Renda e contribuição previdenciária.',
        'O efeito no contracheque depende da carreira e de quais parcelas a lei reajusta. Por isso, vale conferir o texto promulgado e a orientação do órgão antes de contar com o dinheiro.',
        'No Senado e no Tribunal de Contas da União (TCU), a derrubada foi parcial. Ficam os reajustes escalonados de 2027 a 2029, mas continuam vetados os pagamentos retroativos a fevereiro de 2026, no caso do Senado, e a janeiro de 2026, no caso do TCU.',
      ],
      image: {
        src: '/images/news/congresso-derruba-17-vetos-reajuste-de-8-judiciario-mpu-detalhe.jpg',
        alt: 'Detalhe do documento com o placar dos vetos e os reajustes de 8%.',
        caption:
          'Os reajustes restabelecidos para Judiciário e MPU começam em julho de 2027.',
        credit: 'Ilustração: PortalFina',
      },
      table: {
        caption: 'Reajustes restabelecidos',
        columns: ['Órgão', 'O que volta a valer', 'O que segue vetado'],
        rows: [
          [
            'Judiciário e MPU',
            '8% em julho de 2027 e 8% em julho de 2028',
            'A fonte não aponta restrição',
          ],
          [
            'Senado',
            'Reajustes de 2027 a 2029',
            'Retroativo a fevereiro de 2026',
          ],
          ['TCU', 'Reajustes de 2027 a 2029', 'Retroativo a janeiro de 2026'],
        ],
      },
    },
    {
      heading: 'Primeiro emprego e concursos da PM',
      paragraphs: [
        'O Congresso também derrubou o veto integral ao Programa Contrato de Primeiro Emprego. Ele é voltado a jovens de 18 a 29 anos que nunca tiveram carteira assinada e prevê redução da alíquota do FGTS e da contribuição previdenciária paga pelas empresas que os contratarem.',
        'Quem se encaixa nesse perfil não precisa fazer nada de imediato. O programa ainda depende de promulgação, e é preciso acompanhar as regras de aplicação antes que as contratações no novo formato comecem.',
        'Nos concursos para polícia militar e corpo de bombeiros, volta a idade máxima de 35 anos para oficiais e praças e de 40 anos para oficiais médicos ou de áreas especializadas. Hoje, cada estado define o próprio limite. Quem pretende prestar concurso deve ler o edital e observar a data em que a regra passar a valer.',
      ],
    },
    {
      heading: 'Pedágio, cidades pequenas e acessibilidade',
      paragraphs: [
        'Foi derrubado o veto que impedia a isenção de pedágio para veículos do transporte público coletivo urbano em contratos firmados a partir do marco legal sancionado em junho de 2026.',
        'Voltou a valer ainda a destinação de pelo menos 60% da arrecadação da Cide-Combustíveis para áreas urbanas. A Cide é um tributo cobrado sobre combustíveis.',
        'Municípios de até 65 mil habitantes ficam dispensados de comprovar algumas exigências da Lei de Responsabilidade Fiscal para receber transferências voluntárias. O governo argumentava que isso permitiria repasses a cidades inadimplentes.',
        'Na área de acessibilidade, voltam a distribuição pelo SUS de cordões de girassol, que identificam pessoas com deficiências ocultas, e um símbolo nacional para pessoas com visão monocular. Também caiu o veto que proibia o uso do vale-cultura em eventos esportivos.',
      ],
    },
  ],
  faq: [
    {
      question: 'Os reajustes de 8% já estão no salário?',
      answer:
        'Não. Para Judiciário e MPU, as parcelas são de julho de 2027 e julho de 2028, e os trechos ainda seguem para promulgação.',
    },
    {
      question: 'Qual passa a ser a idade máxima para concurso da PM?',
      answer:
        'O texto restabelecido fixa 35 anos para oficiais e praças e 40 anos para oficiais médicos ou de áreas especializadas.',
    },
  ],
  sources: [
    {
      label:
        'Agência Brasil: Congresso derruba 17 vetos e restabelece reajustes de servidores',
      url: 'https://agenciabrasil.ebc.com.br/politica/noticia/2026-12/congresso-derruba-17-vetos-e-restabelece-reajustes-de-servidores',
    },
    {
      label: 'Congresso Nacional: vetos presidenciais',
      url: 'https://www.congressonacional.leg.br/',
    },
  ],
} as const satisfies NewsDocument;
