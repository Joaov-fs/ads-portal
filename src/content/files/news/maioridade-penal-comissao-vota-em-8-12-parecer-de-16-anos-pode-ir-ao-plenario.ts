import type { NewsDocument } from '../../types';

export const newsMaioridadeComissaoVota8Dezembro = {
  kind: 'news',
  slug: 'maioridade-penal-comissao-vota-em-8-12-parecer-de-16-anos-pode-ir-ao-plenario',
  title:
    'Maioridade penal: comissão da Câmara vota o parecer de 16 anos na terça, 8/12',
  description:
    'Comissão especial da Câmara tem votação do parecer que reduz a maioridade penal para 16 anos marcada para 8/12. Nada muda antes de plenário, Senado e promulgação.',
  category: 'politica',
  coverImage: {
    src: '/images/news/maioridade-penal-comissao-vota-em-8-12-parecer-de-16-anos-pode-ir-ao-plenario.jpg',
    alt: 'Documento sobre a PEC 32/2015, calendário de dezembro com o dia 8 marcado e lupa.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'sara-souza',
  publishedAt: '2026-12-06',
  updatedAt: '2026-12-06',
  tags: ['camara', 'pec', 'maioridade-penal', 'comissao-especial', 'congresso'],
  featuredCalculators: ['contador-de-dias'],
  highlights: [
    {
      value: '8/12',
      label: 'Votação na comissão especial',
      note: 'Terça-feira, após pedido de vista em 2/12.',
    },
    {
      value: '16 anos',
      label: 'Idade proposta no parecer',
      note: 'Para qualquer crime, segundo a Agência Câmara.',
    },
    {
      value: 'R$ 9,6 bi',
      label: 'Reforço previsto até 2029',
      note: 'Para os fundos de segurança e penitenciário.',
    },
  ],
  sections: [
    {
      heading: 'O que mudou desde a leitura do parecer',
      paragraphs: [
        'Em 2/12, o relator da comissão especial, deputado Mendonça Filho (PL-PE), apresentou o parecer que reduz a maioridade penal de 18 para 16 anos. Um pedido de vista adiou a votação, e o presidente da comissão, deputado Aluisio Mendes (Republicanos-MA), marcou a nova data: terça-feira, 8/12. A informação é da Agência Câmara, que também registra que o presidente da Casa, Hugo Motta, indicou que a proposta pode ir ao Plenário no mesmo dia da aprovação na comissão.',
        'Na notícia anterior do portal, a votação estava sem data fixa. Agora há data, mas votação marcada não significa aprovação: o resultado depende do voto dos membros da comissão e pode haver novo adiamento.',
      ],
    },
    {
      heading: 'O que diz o parecer que será votado',
      image: {
        src: '/images/news/maioridade-penal-comissao-vota-em-8-12-parecer-de-16-anos-pode-ir-ao-plenario-detalhe.jpg',
        alt: 'Detalhe do documento com votação em 8/12, idade de 16 anos e quórum de 308 e 49 votos.',
        caption: 'Pontos do parecer e do caminho da PEC no Congresso.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'O texto reúne a PEC 32/2015 e as PECs 8/2026 e 9/2026. Reduz a maioridade penal para 16 anos em qualquer crime, e não apenas nos mais graves. Jovens de 16 e 17 anos condenados cumpririam pena em estabelecimentos separados dos adultos, e as penas poderiam ser menores. Reincidência e prescrição seguiriam os mesmos critérios.',
        'Depois da promulgação, o Congresso teria até seis meses para aprovar uma lei detalhando as regras. A mudança mais severa não se aplicaria a atos praticados antes de a emenda entrar em vigor. O parecer prevê ainda R$ 9,6 bilhões até 2029 para o Fundo Nacional de Segurança Pública e o Funpen, com o percentual de superávits do Fundo Social do Pré-Sal subindo de 10% para 15%.',
        'Críticos da proposta defendem que a Constituição não permite a alteração e que não há comprovação de queda da violência; defensores sustentam que jovens de 16 anos já têm discernimento para responder pelos atos. O debate segue aberto no Congresso.',
      ],
      table: {
        caption: 'Regra atual e proposta do parecer',
        columns: ['Ponto', 'Hoje', 'Parecer'],
        rows: [
          ['Idade penal', '18 anos', '16 anos'],
          ['Jovem de 16 ou 17 anos', 'Medidas do ECA', 'Pena criminal'],
          ['Onde cumpre', 'Unidade de internação', 'Separado dos adultos'],
          [
            'Lei regulamentadora',
            'Não se aplica',
            'Até seis meses após a emenda',
          ],
        ],
      },
    },
    {
      heading: 'Quais são os próximos passos',
      paragraphs: [
        'Se a comissão aprovar o parecer em 8/12, o texto vai ao Plenário da Câmara, onde são necessários 308 votos favoráveis, entre os 513 deputados, em cada um dos dois turnos. Depois segue ao Senado, com no mínimo 49 votos dos 81 senadores, também em dois turnos. Só então a emenda seria promulgada.',
        'Um exemplo: se a PEC receber 307 votos no Plenário da Câmara, ela não passa, porque falta um voto para os três quintos. O recesso parlamentar está previsto para 23/12, e deputados e senadores falam em encerrar os trabalhos até 18/12, o que limita o tempo disponível.',
        'Para as famílias, a informação central é que nada mudou: a responsabilização penal continua a partir dos 18 anos, e adolescentes seguem sob o Estatuto da Criança e do Adolescente. A agenda das reuniões é divulgada no portal da Câmara.',
      ],
    },
  ],
  faq: [
    {
      question: 'A maioridade penal já foi reduzida?',
      answer:
        'Não. A comissão especial da Câmara tem a votação do parecer marcada para 8/12 e a PEC ainda precisa passar pelo Plenário da Câmara e pelo Senado.',
    },
    {
      question: 'Quantos votos a PEC precisa?',
      answer:
        'No Plenário, 308 votos na Câmara e 49 no Senado, em dois turnos em cada Casa.',
    },
    {
      question: 'O parecer vale só para crimes graves?',
      answer:
        'Não. Segundo a Agência Câmara, o texto reduz a idade para 16 anos para qualquer crime.',
    },
  ],
  sources: [
    {
      label:
        'Agência Câmara: relator propõe reduzir maioridade penal de 18 para 16 anos para todos os crimes; votação será no dia 8',
      url: 'https://www.camara.leg.br/noticias/1325227-relator-propoe-reduzir-maioridade-penal-de-18-para-16-anos-para-todos-os-crimes-votacao-sera-no-dia-8',
    },
    {
      label:
        'Agência Brasil: relator apresenta parecer por redução da maioridade penal para 16 anos',
      url: 'https://agenciabrasil.ebc.com.br/politica/noticia/2026-12/relator-apresenta-parecer-por-reducao-da-maioridade-penal-para-16-anos',
    },
    {
      label: 'Câmara dos Deputados: agenda de eventos legislativos',
      url: 'https://www.camara.leg.br/agenda',
    },
  ],
} as const satisfies NewsDocument;
