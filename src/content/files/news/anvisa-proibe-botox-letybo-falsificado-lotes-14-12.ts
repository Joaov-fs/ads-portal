import type { NewsDocument } from '../../types';

export const newsAnvisaBotoxLetyboFalsificado = {
  kind: 'news',
  slug: 'anvisa-proibe-botox-letybo-falsificado-lotes-14-12',
  title:
    'Anvisa proíbe lotes falsos do botox Letybo e ácido hialurônico sem registro',
  description:
    'Resoluções de 14/12 barram dois lotes falsificados de Letybo 200 UI, um ácido hialurônico sem registro e três lotes de oxigênio. Veja os números.',
  category: 'brasil',
  coverImage: {
    src: '/images/news/anvisa-proibe-botox-letybo-falsificado-lotes-14-12.jpg',
    alt: 'Ilustração de dois frascos com os lotes HGB25045 e HGA25094, seringa, lupa e a lista do alerta sanitário.',
    credit: 'Ilustração: PortalFina',
  },
  authorId: 'pedro-bueno-salvador',
  publishedAt: '2026-12-14',
  updatedAt: '2026-12-14',
  tags: ['anvisa', 'saude', 'consumidor', 'estetica'],
  featuredCalculators: ['porcentagem', 'contador-de-dias'],
  highlights: [
    {
      value: '2 lotes',
      label: 'Letybo 200 UI falsificados',
      note: 'HGB25045 e HGA25094.',
    },
    {
      value: '1/1/2020',
      label: 'Alcance no ácido hialurônico',
      note: 'Todos os lotes feitos desde essa data.',
    },
    {
      value: '3 lotes',
      label: 'Oxigênio medicinal recolhido',
      note: 'Cilindros com válvula Drava.',
    },
  ],
  sections: [
    {
      heading: 'O que a Anvisa proibiu',
      paragraphs: [
        'A Agência Nacional de Vigilância Sanitária (Anvisa) publicou no Diário Oficial da União de 14/12 medidas contra três tipos de produto: dois lotes falsificados da toxina botulínica Letybo 200 UI, um ácido hialurônico injetável sem registro e três lotes de oxigênio medicinal. As informações citam as resoluções 4.847 e 4.863, de 2026.',
        'No caso da toxina botulínica, conhecida popularmente como botox, o problema é falsificação. A própria empresa responsável pelo produto no Brasil, a Global Regulatory Partners Brasil, comunicou à agência que encontrou unidades falsas com os lotes HGB25045 e HGA25094. Esses frascos não podem ser vendidos, distribuídos nem aplicados.',
        'A medida sobre o Letybo vale para as unidades falsificadas identificadas nesses dois lotes. Ela não é uma proibição geral da marca. Quem tem consulta marcada não precisa presumir que todo frasco é irregular, mas deve conferir a embalagem e o número do lote antes da aplicação.',
      ],
    },
    {
      heading: 'Como identificar os lotes e os produtos atingidos',
      image: {
        src: '/images/news/anvisa-proibe-botox-letybo-falsificado-lotes-14-12-detalhe.jpg',
        alt: 'Detalhe da lista com o produto falsificado, os dois números de lote e a data de publicação.',
        caption:
          'Os dois números de lote que devem ser conferidos no frasco e na caixa.',
        credit: 'Ilustração: PortalFina',
      },
      paragraphs: [
        'Segundo a descrição divulgada, as unidades falsas apresentam diferenças na impressão do lote e da validade, na cor da tampa e no aspecto da borracha de vedação, além da falta do número do lote no lacre de alumínio. O lote HGB25045 aparece com fabricação em 28/2/2025 e validade até 26/2/2028. O HGA25094, com fabricação em 7/8/2025 e validade até 6/8/2028.',
        'O ácido hialurônico atingido é atribuído ao Instituto Fenix e informa no rótulo 30 mg de ácido hialurônico e 300 mg de hidroxiapatita de cálcio por mililitro. O produto não tem registro na Anvisa, e a empresa não tem a Autorização de Funcionamento exigida. A decisão determina a apreensão de todos os lotes fabricados desde 1/1/2020 e proíbe fabricar, vender, divulgar e usar o item.',
        'Já o oxigênio medicinal é um recolhimento voluntário da White Martins, depois de um desvio de qualidade nas válvulas. Os lotes são o 25/42, o 25/44 e o 25/49, em cilindros com válvula Drava. A venda, a distribuição e o uso desses lotes estão suspensos.',
      ],
      table: {
        caption: 'Produtos atingidos pelas medidas de 14/12',
        columns: ['Produto', 'Lotes', 'Motivo'],
        rows: [
          [
            'Letybo 200 UI (toxina botulínica)',
            'HGB25045 e HGA25094',
            'Unidades falsificadas',
          ],
          [
            'Ácido hialurônico do Instituto Fenix',
            'Todos desde 1/1/2020',
            'Sem registro',
          ],
          [
            'Oxigênio medicinal White Martins',
            '25/42, 25/44 e 25/49',
            'Desvio de qualidade na válvula',
          ],
        ],
      },
    },
    {
      heading: 'O que fazer antes de um procedimento estético',
      paragraphs: [
        'Peça para ver a caixa e o frasco antes da aplicação. Anote o nome do produto, o lote e a validade, e compare com os números acima. Fotografe a embalagem quando possível. Um profissional que usa produto regular não tem motivo para esconder essas informações.',
        'Exija nota fiscal ou recibo com o nome do produto e a data do atendimento. Se o procedimento for pago em parcelas, guarde também o contrato e os comprovantes. Esses documentos ajudam a reclamar no Procon caso o material aplicado esteja entre os proibidos.',
        'Desconfie de preço muito abaixo do praticado na sua cidade. Um exemplo de conta simples: se a aplicação costuma sair por R$ 1.200 e alguém oferece por R$ 600, o desconto é de 50%. Preço baixo sozinho não prova fraude, mas é um motivo a mais para conferir a origem do produto.',
        'Quem já fez o procedimento e tem um dos lotes anotado, ou sente dor intensa, inchaço fora do esperado, dificuldade para engolir ou respirar, deve procurar atendimento médico sem demora e levar o que tiver sobre o produto.',
      ],
    },
    {
      heading: 'Onde consultar e denunciar',
      paragraphs: [
        'O portal da Anvisa permite consultar se um medicamento ou produto para saúde está regularizado, pelo nome ou pelo número de registro. Suspeitas de falsificação podem ser comunicadas pelos canais de atendimento da agência e pela vigilância sanitária do município.',
        'Reações depois do uso de um produto devem ser informadas ao profissional responsável e notificadas à vigilância sanitária. A notificação ajuda a localizar outras unidades do mesmo lote em circulação.',
        'Para hospitais, clínicas e pacientes que usam oxigênio em casa, a orientação prática é verificar o lote do cilindro e pedir a troca ao fornecedor. Não interrompa o uso de oxigênio por conta própria: fale antes com a equipe de saúde e com a empresa que faz a entrega.',
      ],
    },
  ],
  faq: [
    {
      question: 'Todo Letybo está proibido?',
      answer:
        'Não. A medida trata das unidades falsificadas dos lotes HGB25045 e HGA25094.',
    },
    {
      question: 'Onde vejo o lote do produto aplicado?',
      answer:
        'Na caixa e no frasco. Peça ao profissional antes da aplicação e solicite que o lote conste no seu prontuário.',
    },
    {
      question: 'Posso continuar usando meu cilindro de oxigênio?',
      answer:
        'Se for dos lotes 25/42, 25/44 ou 25/49, peça a troca ao fornecedor, sem interromper o tratamento por conta própria.',
    },
  ],
  sources: [
    {
      label:
        'CNN Brasil: Anvisa determina apreensão de ácido hialurônico injetável sem registro',
      url: 'https://www.cnnbrasil.com.br/saude/anvisa-determina-apreensao-de-acido-hialuronico-injetavel-sem-registro/',
    },
    {
      label:
        'Metrópoles: Anvisa recolhe toxina botulínica falsa e proíbe ácido hialurônico irregular',
      url: 'https://www.metropoles.com/saude/anvisa-recolhe-toxina-botulinica-falsa-e-proibe-acido-hialuronico-irregular',
    },
    {
      label:
        'Diário do Nordeste: Anvisa proíbe venda de lotes de toxina botulínica falsificada',
      url: 'https://diariodonordeste.verdesmares.com.br/ser-saude/anvisa-proibe-venda-de-lotes-de-toxina-botulinica-falsificada-e-acido-hialuronico-clandestino-1.3811726',
    },
  ],
} as const satisfies NewsDocument;
