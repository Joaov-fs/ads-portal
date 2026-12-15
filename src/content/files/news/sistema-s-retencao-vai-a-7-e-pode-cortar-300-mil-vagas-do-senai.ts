import type { NewsDocument } from '../../types';

export const newsSistemaSRetencao7PorCentoSenai = {
  kind: 'news',
  slug: 'sistema-s-retencao-vai-a-7-e-pode-cortar-300-mil-vagas-do-senai',
  title:
    'Sistema S: retenção da Receita vai de 3,5% a 7% e pode cortar 300 mil vagas gratuitas do Senai em 2027',
  description:
    'Mudança no ajuste fiscal dobra a retenção sobre o Sistema S a partir de 2027. A CNI diz que 300 mil vagas gratuitas do Senai podem acabar e estuda recorrer.',
  category: 'economia',
  coverImage: {
    src: '/images/news/sistema-s-retencao-vai-a-7-e-pode-cortar-300-mil-vagas-do-senai.jpg',
    alt: 'Documento com a retenção de 3,5% e 7% do Sistema S, celular com 7% e cartão com queda de 20% nos cursos gratuitos.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'thales-xavier',
  publishedAt: '2026-12-15',
  updatedAt: '2026-12-15',
  tags: ['sistema-s', 'senai', 'ajuste-fiscal', 'orcamento-2027', 'economia'],
  featuredCalculators: ['porcentagem'],
  highlights: [
    {
      value: '3,5% a 7%',
      label: 'Retenção sobre o Sistema S',
      note: 'Valeria a partir de 2027.',
    },
    {
      value: '300 mil',
      label: 'Vagas gratuitas do Senai',
      note: 'Em risco, segundo a CNI.',
    },
    {
      value: 'R$ 1,5 bi',
      label: 'Receita extra em 2027',
      note: 'Perda de R$ 6,4 bi até 2030, diz a CNI.',
    },
  ],
  sections: [
    {
      heading: 'O que mudou no pacote de ajuste fiscal',
      paragraphs: [
        'O Congresso aprovou, dentro do pacote de ajuste fiscal, uma mudança que dobra de 3,5% para 7% a parcela que a Receita Federal retém da arrecadação do Sistema S. A regra começaria a valer em 2027, segundo informou a Confederação Nacional da Indústria (CNI) em 15/12.',
        'O Sistema S reúne entidades como Sesi, Senai, Sesc, Senac, Sest, Senat, Senar e Sescoop, financiadas por contribuições pagas pelas empresas sobre a folha de pagamento. A Receita cobra e repassa esses valores e fica com um percentual pelo serviço. É esse percentual que passaria a ser o dobro.',
        'Segundo a Agência Brasil, a proposta não constava da versão original do governo. Ela foi incluída pela Câmara dos Deputados, em troca de os deputados desistirem do Imposto de Renda mínimo de 10% para produtores rurais com renda acima de R$ 600 mil. O relatório passou pela Comissão Mista de Orçamento.',
      ],
    },
    {
      heading: 'Quanto o governo ganha e o que a CNI diz que se perde',
      image: {
        src: '/images/news/sistema-s-retencao-vai-a-7-e-pode-cortar-300-mil-vagas-do-senai-detalhe.jpg',
        alt: 'Detalhe da ilustração com a retenção de 3,5% e 7%, as 300 mil vagas do Senai e os valores de R$ 1,5 bi e R$ 6,4 bi.',
        caption:
          'Números citados pela CNI: 300 mil vagas, R$ 1,5 bi em 2027 e R$ 6,4 bi até 2030.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'Para o governo, a medida representa cerca de R$ 1,5 bilhão a mais em 2027. Esse valor aparece na revisão da receita do Orçamento do próximo ano, que já havia sido noticiada pelo PortalFina. A novidade é o que a indústria projeta como efeito sobre os cursos.',
        'A CNI estima que o corte pode eliminar 300 mil vagas gratuitas em cursos de curta duração do Senai a partir de 2027, o que equivale a uma queda de 20% nas matrículas gratuitas previstas. No Sesi, a entidade fala em 83 mil vagas a menos na educação de jovens e adultos, 15 mil vagas a menos no ensino médio e o cancelamento da construção de 10 escolas.',
        'Somando as oito entidades, a CNI calcula perda de R$ 1,5 bilhão em 2027 e de R$ 6,4 bilhões acumulados até 2030. São estimativas da própria confederação, e não números oficiais do governo.',
      ],
      table: {
        caption: 'Números do caso, segundo a CNI e a Agência Brasil',
        columns: ['Item', 'Valor'],
        rows: [
          ['Retenção atual da Receita', '3,5%'],
          ['Retenção prevista a partir de 2027', '7%'],
          ['Vagas gratuitas do Senai em risco', '300 mil'],
          ['Queda nas matrículas gratuitas do Senai', '20%'],
          ['Efeito em 2027', 'R$ 1,5 bilhão'],
          ['Perda acumulada até 2030 (CNI)', 'R$ 6,4 bilhões'],
        ],
      },
    },
    {
      heading: 'Como ficam as contas: exemplo com R$ 100,00',
      paragraphs: [
        'A conta é simples. Para cada R$ 100,00 arrecadados pelo Sistema S, a Receita hoje retém R$ 3,50 e as entidades ficam com R$ 96,50. Com a retenção de 7%, a Receita ficaria com R$ 7,00 e as entidades, com R$ 93,00. A diferença é de R$ 3,50 a menos para cada R$ 100,00, ou seja, uma redução de cerca de 3,6% do valor que chega às entidades.',
        'Parece pouco por unidade, mas o volume é grande. Por isso a CNI diz que o efeito alcança as vagas gratuitas, que dependem desse recurso. Quem paga um curso do Senai ou do Senac não é diretamente atingido por esta mudança de repasse, mas as vagas gratuitas são justamente as que dependem do dinheiro das contribuições.',
        'Para o trabalhador e para o aluno, o efeito prático só aparece em 2027, quando as entidades definirem o número de vagas. Ainda não há lista de cursos cortados nem de cidades afetadas.',
      ],
    },
    {
      heading: 'O que pode acontecer agora',
      paragraphs: [
        'A CNI avalia recorrer à Justiça ou pedir ao presidente Lula o veto à mudança, e ainda não informou quando definirá a estratégia. O presidente da entidade, Ricardo Alban, disse que a judicialização pode levar de 10 a 15 anos sem solução, o que mostra que a confederação também aposta na negociação política.',
        'Enquanto isso, a legislação atual segue em vigor. Quem pretende fazer curso gratuito em 2027 deve acompanhar os editais e as inscrições de cada entidade na sua cidade, porque o número de vagas pode mudar. Ainda é cedo para dizer qual será o tamanho do corte, caso a regra siga adiante sem alterações.',
      ],
    },
  ],
  faq: [
    {
      question: 'A mudança já está valendo?',
      answer:
        'Não. Segundo a CNI, a retenção de 7% valeria a partir de 2027, e a entidade avalia recorrer à Justiça ou pedir veto.',
    },
    {
      question: 'Quem paga curso do Senai ou do Senac perde algo?',
      answer:
        'A mudança é no repasse das contribuições. A CNI diz que o efeito atinge principalmente as vagas gratuitas, como as 300 mil de curta duração do Senai.',
    },
    {
      question: 'Os 300 mil são números oficiais do governo?',
      answer:
        'Não. São estimativas da CNI, divulgadas em 15/12. O governo estima receita extra de R$ 1,5 bilhão em 2027.',
    },
  ],
  sources: [
    {
      label:
        'Agência Brasil: mudança aprovada no Congresso pode cortar 300 mil vagas do Senai',
      url: 'https://agenciabrasil.ebc.com.br/economia/noticia/2026-12/mudanca-aprovada-no-congresso-pode-cortar-300-mil-vagas-do-senai',
    },
    {
      label: 'Congresso Nacional: orçamento federal',
      url: 'https://www.congressonacional.leg.br/orcamento',
    },
    {
      label: 'Receita Federal',
      url: 'https://www.gov.br/receitafederal/',
    },
  ],
} as const satisfies NewsDocument;
