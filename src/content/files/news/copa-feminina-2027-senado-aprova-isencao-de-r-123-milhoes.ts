import type { NewsDocument } from '../../types';

export const newsCopaFemininaIsencaoFiscal = {
  kind: 'news',
  slug: 'copa-feminina-2027-senado-aprova-isencao-de-r-123-milhoes',
  title:
    'Copa Feminina 2027: Senado aprova isenção de impostos de R$ 123,97 milhões',
  description:
    'PL 5.742/2026 vai à sanção e suspende tributos federais ligados ao evento entre 2026 e 2028. Veja quem é beneficiado e o que muda para você.',
  category: 'economia',
  coverImage: {
    src: '/images/news/copa-feminina-2027-senado-aprova-isencao-de-r-123-milhoes.jpg',
    alt: 'Ilustração com ficha sobre isenção fiscal, bola de futebol, pote de moedas e cédula de real.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'thales-xavier',
  publishedAt: '2026-12-16',
  updatedAt: '2026-12-16',
  tags: ['impostos', 'senado', 'contas-publicas', 'isencao-fiscal', 'economia'],
  featuredCalculators: ['porcentagem', 'irrf'],
  highlights: [
    {
      value: 'R$ 123,97 mi',
      label: 'Renúncia estimada pelo governo',
      note: 'Soma de 2026 a 2028.',
    },
    {
      value: 'US$ 2,2 mil',
      label: 'Limite por bem durável importado',
      note: 'Valor por unidade, para uso no evento.',
    },
    {
      value: 'PL 5.742',
      label: 'Projeto que vai à sanção',
      note: 'Aprovado pelo Senado em 15/12.',
    },
  ],
  sections: [
    {
      heading: 'O que o Senado aprovou em 15/12',
      paragraphs: [
        'O plenário do Senado aprovou em 15/12 o Projeto de Lei 5.742/2026, enviado pelo governo federal, que concede benefícios tributários e aduaneiros ligados à Copa do Mundo de Futebol Feminino de 2027. A relatora, senadora Leany Lemos (PSB-DF), deu parecer favorável.',
        'O texto segue agora para a sanção do presidente da República. A regra só passa a valer depois de sancionada e publicada, e os detalhes de aplicação dependem do texto final da lei.',
        'Segundo a estimativa do governo, o país deixará de arrecadar R$ 123,97 milhões entre 2026 e 2028. Esse valor é chamado de renúncia fiscal: imposto que a lei permite não cobrar.',
        'Durante o debate, o senador Eduardo Girão (Novo-CE) anunciou voto contrário. A senadora Teresa Leitão (PT-PE), líder do governo, e o senador Jorge Seif (PL-SC) defenderam a proposta.',
      ],
    },
    {
      heading: 'Quais impostos e quem é beneficiado',
      image: {
        src: '/images/news/copa-feminina-2027-senado-aprova-isencao-de-r-123-milhoes-detalhe.jpg',
        alt: 'Detalhe da ficha ilustrada com o projeto, a renúncia estimada e o período.',
        caption: 'A estimativa de renúncia vale para o período de 2026 a 2028.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'A lista alcança o Imposto de Renda, o IOF, o IPI, a CSLL, o PIS/Pasep, a Cofins e contribuições sociais e de intervenção no domínio econômico. Entre os beneficiados estão a Fifa e suas subsidiárias, confederações, associações filiadas e prestadores de serviço do evento.',
        'Na importação, ficam livres de tributos federais alimentos, suprimentos médicos, combustível, material promocional e bens duráveis de até US$ 2,2 mil por unidade destinados à competição.',
        'Jogadoras, árbitros, voluntários e integrantes de delegações que não moram no Brasil não pagarão Imposto de Renda sobre salários e prêmios ligados ao torneio.',
      ],
      table: {
        caption: 'Principais pontos do projeto',
        columns: ['Quem ou o quê', 'Tratamento previsto'],
        rows: [
          [
            'Fifa e entidades ligadas ao evento',
            'Benefício em tributos federais',
          ],
          ['Bem durável importado de até US$ 2,2 mil', 'Sem tributos federais'],
          ['Não residente em delegação', 'Sem IR sobre salários e prêmios'],
          ['Torcedor e contribuinte comum', 'Nenhuma isenção nova'],
        ],
      },
    },
    {
      heading: 'Quanto isso representa em reais',
      paragraphs: [
        'Para dar escala ao número, dá para dividir a renúncia pelo período. São três anos, de 2026 a 2028, o que dá uma média de cerca de R$ 41,32 milhões por ano. A divisão é apenas ilustrativa: a perda de arrecadação não precisa ser igual em cada ano.',
        'Outra comparação usa a população de moradores de domicílios contada pelo IBGE no Censo 2022, de 202,1 milhões de pessoas. Nessa conta, os R$ 123,97 milhões equivalem a cerca de R$ 0,61 por habitante no período inteiro.',
        'Isso não significa que alguém receberá uma cobrança de R$ 0,61. O valor apenas ajuda a medir o tamanho do benefício. Renúncia é receita que deixa de entrar no caixa, e não uma despesa paga diretamente.',
      ],
    },
    {
      heading: 'O que muda para o cidadão',
      paragraphs: [
        'O projeto não altera a tabela do Imposto de Renda de quem mora no Brasil, nem reduz o preço de produtos comprados pelo consumidor comum. A isenção está presa às atividades do evento e às entidades e pessoas descritas na lei.',
        'Quem pretende prestar serviço para a organização deve esperar a sanção e a regulamentação antes de contar com qualquer benefício, e conferir se a empresa ou a atividade se enquadra. Um contador pode ajudar a ver o que continua sendo tributado.',
        'Para o torcedor, a recomendação é comprar ingressos e pacotes somente em canais oficiais e desconfiar de ofertas que prometam desconto por causa de uma suposta isenção.',
      ],
    },
  ],
  faq: [
    {
      question: 'A isenção já está valendo?',
      answer:
        'Não. O projeto foi aprovado pelo Senado em 15/12 e ainda depende de sanção presidencial e publicação.',
    },
    {
      question: 'Brasileiro que trabalhar no evento fica isento de IR?',
      answer:
        'A isenção de IR sobre salários e prêmios citada pelo Senado vale para integrantes de delegações, árbitros, jogadoras e voluntários que não moram no Brasil.',
    },
  ],
  sources: [
    {
      label:
        'Agência Senado: Senado aprova isenções para a Copa Feminina de 2027',
      url: 'https://www12.senado.leg.br/noticias/materias/2026/12/15/senado-aprova-isencoes-tributarias-para-copa-feminina-de-futebol-de-2027',
    },
    {
      label: 'Agência Senado: prioridades da última semana de votações',
      url: 'https://www12.senado.leg.br/noticias/materias/2026/12/14/governo-anuncia-prioridades-para-ultima-semana-de-votacoes-no-congresso',
    },
  ],
} as const satisfies NewsDocument;
