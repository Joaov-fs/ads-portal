import type { NewsDocument } from '../../types';

export const newsCagedNovembro2026 = {
  kind: 'news',
  slug: 'caged-novembro-2026-perde-12-7-mil-vagas-primeiro-saldo-negativo-do-ano',
  title:
    'Caged de novembro fecha 12.751 vagas, o primeiro saldo negativo de 2026, mas o ano soma 1,25 milhão',
  description:
    'O Novo Caged mostra 12.751 empregos formais a menos em novembro, após alta de 1,25 milhão no ano, enquanto o IBGE aponta desemprego de 5,0%.',
  category: 'trabalho',
  coverImage: {
    src: '/images/news/caged-novembro-2026-perde-12-7-mil-vagas-primeiro-saldo-negativo-do-ano-foto.jpg',
    alt: 'Homem de chapéu e óculos, visto de cima, mostra uma carteira de trabalho azul.',
    credit: 'Foto: Edilson Rodrigues/Agência Senado',
    license: 'CC BY 2.0',
    sourceUrl: 'https://www.flickr.com/photos/agenciasenado/30453180890/',
  },
  authorId: 'thales-xavier',
  publishedAt: '2026-12-30',
  updatedAt: '2026-12-30',
  tags: ['caged', 'emprego', 'carteira-assinada', 'salario', 'trabalho'],
  featuredCalculators: ['salario-liquido', 'seguro-desemprego', 'inss'],
  inOneMinute: {
    whatHappened:
      'Em novembro, pela primeira vez neste ano, mais gente perdeu o emprego com carteira do que foi contratada, segundo dados do governo divulgados em 30/12.',
    whatChangesForYou:
      'Para quem busca vaga, o mês foi mais fraco: construção, indústria e agropecuária fecharam postos, e o comércio abriu vagas ligadas às festas de fim de ano.',
    whatComesNext:
      'O próximo Caged, o de dezembro, sai em janeiro e mostra se o ritmo de 2026 fecha o ano no azul. O Ministério divulga as datas em seu calendário.',
  },
  highlights: [
    {
      value: '103,8 mi',
      label: 'Pessoas ocupadas, recorde do IBGE',
      note: 'A Pnad inclui quem trabalha sem carteira e por conta própria.',
    },
    {
      value: '34,3%',
      label: 'Queda na criação de vagas no ano',
      note: 'Frente a 1,90 milhão de janeiro a novembro de 2025.',
    },
    {
      value: '13 de 27',
      label: 'Estados com saldo positivo',
      note: 'São Paulo lidera, com 14.214 vagas.',
    },
  ],
  sections: [
    {
      heading: 'O que o Caged mostrou para novembro de 2026',
      paragraphs: [
        'O Novo Caged, do Ministério do Trabalho e Emprego, foi apresentado em 30/12 pelo ministro Luiz Marinho. Em novembro, o país registrou 1.909.758 contratações e 1.922.509 demissões com carteira assinada: um saldo negativo de 12.751 empregos formais. É o primeiro resultado negativo de 2026. O estoque de vínculos formais está em 48.359.047.',
        'Em outubro, com dados já revisados, o saldo tinha sido de apenas 711 vagas. Em novembro de 2025, o saldo havia sido positivo em 79.641. De janeiro a novembro de 2026, o saldo soma 1.248.384 postos, alta de 2,65% sobre o estoque, mas a criação de empregos no período é 34,3% menor que a de 2025, quando foram abertas 1.900.569 vagas.',
        'O Caged conta só os vínculos com carteira assinada. Quem trabalha sem carteira ou por conta própria entra na Pnad Contínua, do IBGE, que divulgou em 29/12 desemprego de 5,0% no trimestre até novembro, a menor taxa da série iniciada em 2012, e recorde de 103,8 milhões de pessoas ocupadas. As duas pesquisas medem coisas diferentes, por isso podem apontar em direções distintas no mesmo mês.',
      ],
    },
    {
      heading: 'Quais setores abriram e quais fecharam vagas',
      image: {
        src: '/images/news/caged-novembro-2026-perde-12-7-mil-vagas-primeiro-saldo-negativo-do-ano-detalhe.jpg',
        alt: 'Homem sorridente segura uma carteira de trabalho antiga, de capa azul desbotada.',
        caption:
          'A carteira de trabalho segue como o registro do emprego formal, o que o Caged conta. Foto de arquivo feita no Senado em 3/11/2016.',
        credit: 'Foto: Edilson Rodrigues/Agência Senado',
        license: 'CC BY 2.0',
        sourceUrl: 'https://www.flickr.com/photos/agenciasenado/30122003184/',
      },
      paragraphs: [
        'O comércio puxou o resultado: abriu 55.969 vagas, a maior parte no varejo (55.453), no período das compras de fim de ano. Serviços criaram 29.232, com destaque para atividades administrativas (14.667), transporte e correio (12.320) e alojamento e alimentação (9.464). Educação fechou 6.734 postos.',
        'Três grupos fecharam mais do que abriram: construção (menos 41.933), indústria (menos 36.691) e agropecuária (menos 19.323). Na indústria, a confecção de vestuário perdeu 7.062 vagas e couro e calçados, 5.052. Na agropecuária, o cultivo de soja perdeu 3.278.',
        'Por estado, 13 das 27 unidades da federação tiveram saldo positivo em novembro. São Paulo teve 14.214 vagas, o Rio de Janeiro, 8.482, e o Distrito Federal, 3.682. No acumulado do ano, as 27 UFs seguem no azul.',
      ],
      table: {
        caption: 'Caged de novembro de 2026 por setor',
        columns: ['Setor', 'Saldo em novembro', 'Variação sobre o estoque'],
        rows: [
          ['Comércio', '55.969', '0,53%'],
          ['Serviços', '29.232', '0,12%'],
          ['Agropecuária', 'menos 19.323', 'menos 1,04%'],
          ['Indústria', 'menos 36.691', 'menos 0,40%'],
          ['Construção', 'menos 41.933', 'menos 1,33%'],
        ],
      },
    },
    {
      heading: 'Salário de admissão: R$ 2.414,72 e quanto sobra no bolso',
      paragraphs: [
        'O salário médio real de admissão, o que ganha em média quem foi contratado no mês, ficou em R$ 2.414,72 em novembro. É R$ 15,84 a menos que em outubro (R$ 2.430,55, em valores de novembro), queda de 0,65%, e R$ 9,03 abaixo de novembro de 2025 (R$ 2.423,74), queda de 0,37%.',
        'Exemplo prático com a tabela do INSS de 2026: sobre um salário de R$ 2.414,72, o desconto é de 7,5% sobre os primeiros R$ 1.621,00 (R$ 121,58) e de 9% sobre os R$ 793,72 seguintes (R$ 71,43). Total de R$ 193,01, e o líquido fica em cerca de R$ 2.221,71, antes de vale-transporte e outros descontos. Em 2026 esse valor ainda não paga Imposto de Renda. A calculadora de salário líquido do portal refaz a conta para o seu caso.',
        'Quem perdeu o emprego pode ter direito ao seguro-desemprego, desde que cumpra os requisitos de tempo de trabalho e de prazo para pedir. A calculadora do portal estima valor e número de parcelas.',
      ],
    },
  ],
  faq: [
    {
      question: 'Quantos empregos formais o Brasil perdeu em novembro de 2026?',
      answer:
        'O saldo foi negativo em 12.751 vagas: 1.909.758 contratações menos 1.922.509 demissões, segundo o Novo Caged apresentado em 30/12.',
    },
    {
      question: 'O Brasil ainda cria empregos em 2026?',
      answer:
        'Sim. De janeiro a novembro o saldo é positivo em 1.248.384 vagas, embora menor que o de 2025.',
    },
    {
      question: 'Por que o Caged caiu e o desemprego do IBGE também caiu?',
      answer:
        'O Caged mede só vagas com carteira assinada em um mês. A Pnad do IBGE mede a população ocupada em três meses, inclusive sem carteira e por conta própria.',
    },
  ],
  sources: [
    {
      label:
        'Agência Gov: Brasil registra saldo positivo de 1,2 milhão de empregos formais de janeiro a novembro de 2026',
      url: 'https://agenciagov.ebc.com.br/noticias/202612/brasil-registra-saldo-positivo-de-1-2-milhao-de-empregos-formais-de-janeiro-a-novembro-de-2026',
    },
    {
      label: 'Agência Brasil: Brasil perde 12 mil empregos em novembro',
      url: 'https://agenciabrasil.ebc.com.br/economia/noticia/2026-12/brasil-perde-12-mil-empregos-em-novembro-saldo-do-ano-e-positivo',
    },
    {
      label: 'Ministério do Trabalho e Emprego: calendário do Novo Caged',
      url: 'https://www.gov.br/trabalho-e-emprego/pt-br/acesso-a-informacao/acoes-e-programas/programas-projetos-acoes-obras-e-atividades/estatisticas-trabalho/o-pdet/calendario-de-divulgacao-do-novo-caged',
    },
  ],
} as const satisfies NewsDocument;
