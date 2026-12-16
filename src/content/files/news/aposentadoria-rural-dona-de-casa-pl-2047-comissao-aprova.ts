import type { NewsDocument } from '../../types';

export const newsAposentadoriaRuralDonaDeCasa = {
  kind: 'news',
  slug: 'aposentadoria-rural-dona-de-casa-pl-2047-comissao-aprova',
  title:
    'Aposentadoria rural: comissão aprova que ser chamada de "do lar" não pode barrar o benefício',
  description:
    'PL 2.047/2023 passou na Comissão de Direitos Humanos do Senado em 16/12. Veja quais documentos a trabalhadora do campo pode usar.',
  category: 'beneficios',
  coverImage: {
    src: '/images/news/aposentadoria-rural-dona-de-casa-pl-2047-comissao-aprova.jpg',
    alt: 'Ilustração com documento sobre a mulher do campo, casa, carteira de produtora e plantas.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'thales-xavier',
  publishedAt: '2026-12-16',
  updatedAt: '2026-12-16',
  tags: [
    'aposentadoria-rural',
    'inss',
    'previdencia',
    'mulher-do-campo',
    'senado',
  ],
  featuredCalculators: ['contador-de-dias', 'decimo-salario'],
  highlights: [
    {
      value: '55 anos',
      label: 'Idade da mulher rural',
      note: 'Para o homem do campo, 60 anos.',
    },
    {
      value: '180 meses',
      label: 'Atividade no campo',
      note: 'Equivale a 15 anos de comprovação.',
    },
    {
      value: 'R$ 1.621',
      label: 'Benefício em 2026',
      note: 'Um salário mínimo para o segurado especial.',
    },
  ],
  sections: [
    {
      heading: 'O que a comissão do Senado aprovou',
      paragraphs: [
        'A Comissão de Direitos Humanos do Senado aprovou em 16/12 o PL 2.047/2023, que veio da Câmara. A proposta altera a Lei 8.213/1991, a lei de benefícios da Previdência.',
        'Pelo texto, o fato de a mulher aparecer em documentos como "do lar", "dona de casa" ou "doméstica" não pode, sozinho, servir para negar o reconhecimento como segurada especial. Essa é a categoria do INSS para trabalhadores do campo que cumprem os requisitos da lei, como quem produz em regime de economia familiar.',
        'O problema aparece quando o marido consegue se aposentar como trabalhador rural e a esposa, que trabalhou ao lado dele na mesma terra, tem o pedido negado porque a certidão a descreve como dona de casa. A Justiça já costuma reconhecer o direito nesses casos, mas sem regra expressa o resultado depende da interpretação de cada tribunal.',
        'A relatora foi a senadora Roberta Acioly (Republicanos-RR), com parecer favorável. O projeto ainda não virou lei: segue agora para a Comissão de Assuntos Sociais.',
      ],
    },
    {
      heading: 'Quais documentos podem ajudar a comprovar o trabalho',
      image: {
        src: '/images/news/aposentadoria-rural-dona-de-casa-pl-2047-comissao-aprova-detalhe.jpg',
        alt: 'Detalhe do documento com as etapas do projeto e as regras da aposentadoria rural.',
        caption:
          'O texto ainda precisa passar pela Comissão de Assuntos Sociais.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'O projeto lista caminhos para provar a atividade rural. A mulher pode apresentar documentos que a identifiquem como trabalhadora rural. Também pode usar papéis em que o marido ou companheiro apareça como agricultor ou trabalhador rural, pelo tempo que durar o casamento ou a união estável.',
        'Documentos de pais, avós ou outros ascendentes identificados como trabalhadores rurais também poderão ser aceitos, desde que ela seja dependente deles.',
      ],
      table: {
        caption: 'Provas previstas no texto',
        columns: ['Documento em nome de', 'Condição'],
        rows: [
          ['Da própria mulher', 'Que a identifique como trabalhadora rural'],
          [
            'Do marido ou companheiro',
            'Durante o casamento ou a união estável',
          ],
          ['De pais, avós ou ascendentes', 'Se ela for dependente'],
        ],
      },
    },
    {
      heading: 'Quem já pode pedir e quanto recebe',
      paragraphs: [
        'Não é preciso esperar o projeto virar lei para pedir a aposentadoria. A regra atual já garante a aposentadoria por idade rural à mulher a partir dos 55 anos e ao homem a partir dos 60, com comprovação de 180 meses de atividade no campo, o equivalente a 15 anos.',
        'Para o segurado especial que não contribui além do previsto, o valor é de um salário mínimo. Em 2026, são R$ 1.621 por mês. Somando o abono anual, o total é de 13 parcelas, ou R$ 21.073 em um ano completo de recebimento.',
        'O pedido pode ser feito pelo Meu INSS, no site ou no aplicativo, ou pela Central 135, de segunda a sábado, das 7h às 22h. Em geral, o processo começa pela autodeclaração rural, que o INSS confere em bases do governo. Se ela não bastar, são analisados outros papéis, como notas fiscais de venda, contrato de arrendamento ou parceria, cartão de produtor rural e comprovante de vacinação do gado.',
        'Vale juntar documentos de anos diferentes, para mostrar que o trabalho foi contínuo. Se o INSS negar o pedido, há prazo para recurso e é possível buscar a Justiça, inclusive com apoio da Defensoria Pública ou do sindicato de trabalhadores rurais.',
      ],
    },
  ],
  faq: [
    {
      question: 'O projeto já está em vigor?',
      answer:
        'Não. Passou pela Comissão de Direitos Humanos e ainda será analisado na Comissão de Assuntos Sociais.',
    },
    {
      question:
        'Quem aparece como "do lar" pode pedir a aposentadoria rural hoje?',
      answer:
        'Pode pedir, desde que comprove o trabalho no campo e cumpra os requisitos. A análise é feita caso a caso.',
    },
    {
      question: 'Certidão do marido agricultor serve como prova?',
      answer:
        'Pode ajudar, e o projeto torna essa possibilidade expressa enquanto durar o casamento ou a união estável.',
    },
  ],
  sources: [
    {
      label:
        'Agência Senado: avança aposentadoria para trabalhadora rural identificada como dona de casa',
      url: 'https://www12.senado.leg.br/noticias/materias/2026/12/16/aposentadoria-para-trabalhadora-rural-identificada-como-dona-de-casa-avanca',
    },
    {
      label: 'INSS: aposentadoria por idade do trabalhador rural',
      url: 'https://www.gov.br/inss/pt-br/direitos-e-deveres/aposentadorias/aposentadoria-por-idade-do-trabalhador-rural-1',
    },
    {
      label: 'INSS: requisitos do segurado especial',
      url: 'https://www.gov.br/inss/pt-br/noticias/segurado-especial-confira-os-requisitos-para-se-ter-acesso-aos-beneficios-do-inss',
    },
    {
      label: 'Planalto: Lei 8.213/1991, benefícios da Previdência',
      url: 'https://www.planalto.gov.br/ccivil_03/leis/l8213cons.htm',
    },
  ],
} as const satisfies NewsDocument;
