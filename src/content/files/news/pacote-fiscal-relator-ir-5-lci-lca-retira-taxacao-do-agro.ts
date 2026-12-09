import type { NewsDocument } from '../../types';

export const newsPacoteFiscalRelatorLciLca = {
  kind: 'news',
  slug: 'pacote-fiscal-relator-ir-5-lci-lca-retira-taxacao-do-agro',
  title:
    'Pacote fiscal: relator troca IOF por IR de 5% em LCI e LCA e retira taxação extra do agro',
  description:
    'Parecer de 9/12 cria Imposto de Renda de 5% para novas LCI, LCA, CRI e CRA, mantém imposto sobre big techs e alta da taxa dos bancos.',
  category: 'politica',
  coverImage: {
    src: '/images/news/pacote-fiscal-relator-ir-5-lci-lca-retira-taxacao-do-agro.jpg',
    alt: 'Ilustração do parecer do pacote fiscal com os principais pontos, calculadora, moedas e cédulas.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'pedro-bueno-salvador',
  publishedAt: '2026-12-09',
  updatedAt: '2026-12-09',
  tags: ['ajuste-fiscal', 'lci-lca', 'impostos', 'congresso', 'investimentos'],
  featuredCalculators: ['lci-lca', 'cdb-liquido'],
  highlights: [
    {
      value: '5%',
      label: 'IR proposto sobre LCI e LCA',
      note: 'Só para títulos emitidos depois da lei.',
    },
    {
      value: 'R$ 6 bi',
      label: 'Receita do agro retirada do texto',
      note: 'De R$ 18 bilhões esperados para 2027.',
    },
    {
      value: '25%',
      label: 'CSLL dos bancos no parecer',
      note: 'Hoje a alíquota é de 20%.',
    },
  ],
  sections: [
    {
      heading: 'O que mudou no parecer apresentado em 9/12',
      paragraphs: [
        'O deputado Claudio Cajado (PP-BA), relator do PL 6.155/2026 na Câmara, apresentou em 9 de dezembro um novo texto para o projeto que integra o segundo pacote fiscal do governo. A principal retirada é a que atingia produtores rurais: saiu do parecer a inclusão da renda agrícola no imposto mínimo de 10% cobrado de quem ganha mais de R$ 600 mil por ano.',
        'Esse ponto respondia por R$ 6 bilhões dos R$ 18 bilhões que o governo esperava arrecadar com o projeto em 2027. Sem ele, a previsão de receita diminui, e nenhum novo total havia sido informado até a noite de 9/12.',
        'A principal novidade para quem investe é a troca de instrumento. Em 7 de dezembro, o governo havia anunciado que cobraria IOF, por decreto, sobre títulos hoje isentos. O parecer põe no próprio projeto um Imposto de Renda de 5% sobre os rendimentos de LCI, LCA, CRI e CRA de pessoas físicas, com retenção na fonte a partir de 1º de janeiro de 2027. Nada disso vale ainda: o texto precisa ser aprovado na Câmara e no Senado e virar lei.',
      ],
    },
    {
      heading: 'Quanto pesaria o IR de 5% em LCI e LCA',
      image: {
        src: '/images/news/pacote-fiscal-relator-ir-5-lci-lca-retira-taxacao-do-agro-detalhe.jpg',
        alt: 'Detalhe do parecer: IR de 5% em LCI e LCA, agro fora do imposto mínimo e bancos com CSLL de 25%.',
        caption:
          'Pontos do parecer apresentado em 9 de dezembro de 2026, em ilustração do PortalFina.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'Pelo parecer, quem já tem esses papéis não é atingido. A isenção continua para títulos emitidos até a publicação da lei, inclusive quando são negociados depois no mercado secundário. Debêntures incentivadas, fundos imobiliários e Fiagros ficam fora da mudança.',
        'Veja uma simulação, com rendimento escolhido só para o exemplo. Uma aplicação de R$ 50.000 em uma LCA nova que rendesse R$ 6.000 no período pagaria R$ 300 de Imposto de Renda, e sobrariam R$ 5.700 de ganho. Pela regra atual, os R$ 6.000 ficam inteiros com o investidor.',
        'Um CDB com o mesmo ganho bruto de R$ 6.000, resgatado entre 361 e 720 dias, paga 17,5% de imposto, ou R$ 1.050, e deixa R$ 4.950. Na hipótese, a LCA tributada continuaria R$ 750 à frente. Na prática, a vantagem depende da taxa que cada banco oferece, já que LCI e LCA costumam pagar um percentual do CDI menor que o do CDB.',
      ],
      table: {
        caption: 'Ganho bruto de R$ 6.000 em uma aplicação de mais de um ano',
        columns: ['Aplicação', 'Imposto', 'Ganho líquido'],
        rows: [
          ['LCI ou LCA, regra atual', 'Isenta', 'R$ 6.000'],
          ['LCI ou LCA nova, pelo parecer', 'R$ 300', 'R$ 5.700'],
          ['CDB (alíquota de 17,5%)', 'R$ 1.050', 'R$ 4.950'],
        ],
      },
    },
    {
      heading: 'Big techs, bancos e outros pontos do texto',
      paragraphs: [
        'O parecer mantém a contribuição sobre serviços digitais, chamada de CIDE-Digital, com alíquota geral de 5% sobre a receita obtida no Brasil por empresas com faturamento global acima de R$ 3 bilhões por ano. Nos marketplaces, a cobrança recai só sobre a remuneração da plataforma, sem os valores repassados a vendedores. Empresas com uso intensivo de mão de obra no país poderão pagar metade, 2,5%.',
        'Para os bancos, a Contribuição Social sobre o Lucro Líquido (CSLL) sobe de 20% para 25%, como no texto original. O relator também incorporou ao projeto a Medida Provisória 1.399, que define o Imposto Seletivo, cobrado a partir de 2 de fevereiro de 2027 sobre itens como veículos, bebidas alcoólicas, bebidas açucaradas e cigarros.',
        'Outra mudança dobra, de 3,5% para 7%, a parcela que a Receita Federal retém para arrecadar as contribuições de entidades do Sistema S, como Sesi, Senai e Sesc. Segundo o relator, isso reduz o repasse às entidades sem aumentar o que as empresas pagam.',
      ],
    },
    {
      heading: 'Quais são os próximos passos',
      paragraphs: [
        'A urgência do projeto foi aprovada em 8 de dezembro, o que permite levar o texto direto ao Plenário. A votação na Câmara era esperada para a noite de 9 de dezembro. Depois da Câmara, a proposta segue para o Senado e, se aprovada, para a sanção presidencial. O conteúdo ainda pode mudar em qualquer dessas etapas.',
        'Quem pensa em aplicar em LCI ou LCA não precisa decidir com pressa. Esses títulos costumam ter carência, período em que o dinheiro não pode ser resgatado, e a reserva de emergência não deve ficar presa. Compare a taxa oferecida com a de um CDB já descontado o imposto antes de escolher.',
      ],
    },
  ],
  faq: [
    {
      question: 'O IR de 5% em LCI e LCA já está valendo?',
      answer:
        'Não. É uma proposta no parecer do relator e precisa passar pela Câmara e pelo Senado antes de virar lei.',
    },
    {
      question: 'Quem já tem LCI ou LCA vai pagar?',
      answer:
        'Pelo parecer, não. Os títulos emitidos até a publicação da lei continuam isentos.',
    },
    {
      question: 'O imposto mínimo para o produtor rural foi aprovado?',
      answer:
        'Não. O relator retirou do texto a inclusão da renda agrícola nessa cobrança, e a regra atual fica mantida.',
    },
  ],
  sources: [
    {
      label:
        'Agência Brasil: relator exclui taxação de alta renda do agro do pacote fiscal',
      url: 'https://agenciabrasil.ebc.com.br/politica/noticia/2026-12/relator-exclui-taxacao-de-alta-renda-do-agro-de-pacote-fiscal',
    },
    {
      label:
        'InfoMoney: relator troca IOF por Imposto de Renda de 5% em LCI e LCA',
      url: 'https://www.infomoney.com.br/politica/relator-retira-taxacao-do-agro-e-troca-iof-por-imposto-de-renda-de-5-em-lci-e-lca/',
    },
    {
      label: 'Câmara dos Deputados: tramitação do PL 6.155/2026',
      url: 'https://www.camara.leg.br/proposicoesWeb/fichadetramitacao?idProposicao=2662639',
    },
  ],
} as const satisfies NewsDocument;
